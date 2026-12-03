import type { ElementRef } from '@angular/core';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Material, MaterialUnit, Signature, SignatureList, WorkOrder } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { CompanyProfile } from '../company/company.service';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { CustomerCopy } from './customer-copy';
import {
  canonicalSummary,
  encodeStrokes,
  GRID_HEIGHT,
  GRID_WIDTH,
  sha256Hex,
  strokePath,
  summaryMaterials,
} from './signatures';

const REFUSALS = ['stale-version', 'not-signable', 'changed-since-shown', 'already-signed'];

/**
 * The customer's signature on a completed work order (E1, ADR 0027). The phone shows the
 * customer what they confirm, they type their name and may draw; the signature carries a digest
 * of exactly what was shown, and the server refuses it if the order changed meanwhile. The
 * worker's signature waits on the phone when offline; reviewers sign online.
 */
@Component({
  selector: 'flie-work-order-signature',
  imports: [CustomerCopy],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex-basis: 100%;
    }
    .drawing {
      display: block;
      width: 100%;
      max-width: 24rem;
      aspect-ratio: 5 / 2;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface, #fff);
    }
    canvas.drawing {
      touch-action: none;
      cursor: crosshair;
    }
    .panel {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem;
      margin-top: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .panel p,
    .panel ul {
      margin: 0;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
    .waiting {
      list-style: none;
      padding: 0;
      margin: 0.25rem 0;
    }
    .waiting li {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 0.75rem;
      align-items: center;
    }
  `,
  template: `
    <section [attr.aria-label]="i18n.t('signature.title')">
      @for (signature of signed(); track signature.id) {
        <p class="small">
          <strong>{{ i18n.t('signature.signedBy', { name: signature.signerName }) }}</strong>
          · {{ when(signature.signedAt) }}
          @if (!signature.current) {
            · <span class="badge">{{ i18n.t('signature.earlierVersion') }}</span>
          }
        </p>
        @if (signature.strokes !== '') {
          <svg
            class="drawing"
            [attr.viewBox]="viewBox"
            role="img"
            [attr.aria-label]="i18n.t('signature.drawingOf', { name: signature.signerName })"
          >
            <path
              [attr.d]="path(signature.strokes)"
              fill="none"
              stroke="currentColor"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        }
        @if (signature.current) {
          <button type="button" class="btn btn-secondary" (click)="copyShown.set(!copyShown())">
            {{ i18n.t(copyShown() ? 'copy.hide' : 'copy.show') }}
          </button>
          @if (copyShown()) {
            <flie-customer-copy
              [order]="order()"
              [signature]="signature"
              [materials]="rows()"
              [serverMail]="serverMail()"
              (emailed)="load()"
            />
          }
        }
      }
      @for (action of waiting(); track action.id) {
        <ul class="waiting small">
          <li>
            <span>{{ i18n.t('signature.signedBy', { name: waitingName(action) }) }}</span>
            @if (action.state === 'rejected') {
              <span class="notice notice-error" role="alert">{{ refusal(action.reason) }}</span>
              <button type="button" class="btn btn-secondary" (click)="discard(action)">
                {{ i18n.t('signature.discard') }}
              </button>
            } @else {
              <span class="badge">{{ i18n.t('signature.waiting') }}</span>
            }
          </li>
        </ul>
      }
      @if (message(); as m) {
        <p class="small" [class.notice]="m.error" [class.notice-error]="m.error" role="status">
          {{ m.text }}
        </p>
      }
      @if (canSign()) {
        @if (open()) {
          <form class="panel" novalidate (submit)="submit($event)">
            <p>
              <strong>{{ order().title }}</strong> · {{ order().worksiteLabel }}
            </p>
            @if (order().description) {
              <p class="small">{{ order().description }}</p>
            }
            @if (order().completionNote; as note) {
              <p class="small">{{ i18n.t('signature.note', { note }) }}</p>
            }
            @if (shownMaterials().length > 0) {
              <ul class="small">
                @for (m of shownMaterials(); track m.item + m.unit) {
                  <li>{{ amount(m.quantityThousandths, m.unit) }} · {{ m.item }}</li>
                }
              </ul>
            }
            <p class="small">{{ i18n.t('signature.today', { date: today() }) }}</p>
            <p>
              <strong>{{ i18n.t('signature.purpose') }}</strong>
            </p>
            <label>
              <span class="small">{{ i18n.t('signature.name') }}</span>
              <input
                type="text"
                name="signerName"
                maxlength="80"
                autocomplete="off"
                [value]="name()"
                (input)="name.set(value($event))"
              />
            </label>
            <label>
              <span class="small">{{ i18n.t('signature.email') }}</span>
              <input
                type="email"
                name="signerEmail"
                maxlength="254"
                autocomplete="off"
                inputmode="email"
                [value]="email()"
                (input)="email.set(value($event))"
              />
            </label>
            <span class="small">{{ i18n.t('signature.draw') }}</span>
            <canvas
              #pad
              class="drawing"
              [attr.width]="width"
              [attr.height]="height"
              role="img"
              [attr.aria-label]="i18n.t('signature.pad')"
              (pointerdown)="down($event)"
              (pointermove)="move($event)"
              (pointerup)="up()"
              (pointerleave)="up()"
            ></canvas>
            <p class="small muted">{{ i18n.t('signature.privacy') }}</p>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('signature.sign') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="clear()">
                {{ i18n.t('signature.clear') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="close()">
                {{ i18n.t('signature.cancel') }}
              </button>
            </div>
          </form>
        } @else {
          <button type="button" class="btn btn-secondary" (click)="start()">
            {{ i18n.t('signature.ask') }}
          </button>
        }
      }
    </section>
  `,
})
export class WorkOrderSignature implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly outbox = inject(Outbox);
  private readonly company = inject(CompanyProfile);
  readonly order = input.required<WorkOrder>();
  /** A supervisor or administrator: signs online. */
  readonly reviewer = input(false);

  protected readonly width = GRID_WIDTH;
  protected readonly height = GRID_HEIGHT;
  protected readonly viewBox = `0 0 ${String(GRID_WIDTH)} ${String(GRID_HEIGHT)}`;
  protected readonly signed = signal<Signature[]>([]);
  private readonly materials = signal<Material[]>([]);
  protected readonly open = signal(false);
  protected readonly copyShown = signal(false);
  protected readonly email = signal('');
  private readonly suggestedEmail = signal<string | null>(null);
  protected readonly serverMail = signal(false);
  /** The order's material rows, for the customer's copy. */
  protected readonly rows = computed(() => this.materials());
  protected readonly busy = signal(false);
  protected readonly name = signal('');
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  private readonly pad = viewChild<ElementRef<HTMLCanvasElement>>('pad');
  private strokes: [number, number][][] = [];
  private drawing = false;

  private readonly path_ = computed(() => `/work-orders/${this.order().id}/signatures`);
  private readonly materialsPath = computed(() => `/work-orders/${this.order().id}/materials`);
  protected readonly waiting = computed(() =>
    this.outbox.actions().filter((action) => action.path === this.path_()),
  );
  /** Material on the order, including bookings still waiting on this phone. */
  protected readonly shownMaterials = computed(() =>
    summaryMaterials([
      ...this.materials(),
      ...this.outbox
        .pending()
        .filter((action) => action.path === this.materialsPath())
        .flatMap((action) => {
          const { item, unit, quantityThousandths } = action.body;
          return typeof item === 'string' &&
            typeof unit === 'string' &&
            typeof quantityThousandths === 'number'
            ? [{ item, unit: unit as MaterialUnit, quantityThousandths }]
            : [];
        }),
    ]),
  );
  protected readonly canSign = computed(
    () =>
      this.order().state === 'completed' &&
      !this.signed().some((s) => s.current) &&
      !this.waiting().some((action) => action.body['version'] === this.order().version),
  );

  constructor() {
    // Read the signatures again once one waiting on the phone has been confirmed.
    let before = 0;
    effect(() => {
      const pending = this.waiting().filter((action) => action.state === 'pending').length;
      if (pending < before) void untracked(() => this.load());
      before = pending;
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.load();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  /** The connection often returns in steps, so a failed send is tried again a few times. */
  private readonly onOnline = (): void => {
    void this.sendWaiting(3);
  };

  private async sendWaiting(attemptsLeft: number): Promise<void> {
    if (!this.waiting().some((action) => action.state === 'pending')) return;
    const outcome = await this.outbox.sync();
    if (outcome === 'offline' && attemptsLeft > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.sendWaiting(attemptsLeft - 1),
        (4 - attemptsLeft) * 3000,
      );
    }
  }

  async load(): Promise<void> {
    try {
      const [signatures, materials] = await Promise.all([
        this.api.get<SignatureList>(this.path_()),
        this.api.get<{ materials: Material[] }>(this.materialsPath()),
      ]);
      this.signed.set([...signatures.signatures]);
      this.suggestedEmail.set(signatures.suggestedEmail);
      this.serverMail.set(signatures.serverMail);
      this.materials.set(materials.materials);
    } catch {
      // Offline: keep what was shown; the summary uses the material last seen.
    }
  }

  protected path(strokes: string): string {
    return strokePath(strokes);
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected when(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected today(): string {
    return this.i18n.formatDate(new Date(), this.company.timeZone());
  }

  protected amount(thousandths: number, unit: string): string {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 });
    return `${number.format(thousandths / 1000)} ${this.i18n.t(`materials.unit.${unit}` as MessageKey)}`;
  }

  protected waitingName(action: OutboxAction): string {
    const name = action.body['signerName'];
    return typeof name === 'string' ? name : '';
  }

  protected refusal(reason: string | null): string {
    return reason !== null && REFUSALS.includes(reason)
      ? this.i18n.t(`signature.refused.${reason}` as MessageKey)
      : this.i18n.t('signature.refused.other');
  }

  protected start(): void {
    this.message.set(null);
    this.name.set('');
    // The last address given at this site, which the customer may change or clear.
    this.email.set(this.suggestedEmail() ?? '');
    this.strokes = [];
    this.open.set(true);
  }

  protected close(): void {
    this.open.set(false);
  }

  /** The pointer's position on the 1,000 by 400 grid. */
  private point(event: PointerEvent): [number, number] | null {
    const canvas = this.pad()?.nativeElement;
    if (canvas === undefined) return null;
    const box = canvas.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return null;
    const x = Math.round(((event.clientX - box.left) / box.width) * GRID_WIDTH);
    const y = Math.round(((event.clientY - box.top) / box.height) * GRID_HEIGHT);
    return [Math.min(Math.max(x, 0), GRID_WIDTH), Math.min(Math.max(y, 0), GRID_HEIGHT)];
  }

  protected down(event: PointerEvent): void {
    const point = this.point(event);
    if (point === null) return;
    this.drawing = true;
    this.strokes.push([point]);
    this.paint();
  }

  protected move(event: PointerEvent): void {
    if (!this.drawing) return;
    const point = this.point(event);
    const stroke = this.strokes.at(-1);
    if (point === null || stroke === undefined) return;
    const last = stroke.at(-1);
    // Skip points closer than a few grid units: smaller, and the line looks the same.
    if (last !== undefined && Math.abs(last[0] - point[0]) + Math.abs(last[1] - point[1]) < 4)
      return;
    stroke.push(point);
    this.paint();
  }

  protected up(): void {
    this.drawing = false;
  }

  protected clear(): void {
    this.strokes = [];
    this.paint();
  }

  private paint(): void {
    const canvas = this.pad()?.nativeElement;
    const context = canvas?.getContext('2d');
    if (canvas === undefined || context === null || context === undefined) return;
    context.clearRect(0, 0, GRID_WIDTH, GRID_HEIGHT);
    context.lineWidth = 4;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = getComputedStyle(canvas).color;
    context.stroke(new Path2D(strokePath(encodeStrokes(this.strokes))));
  }

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    const signerName = this.name().trim().replace(/\s+/g, ' ');
    if (signerName === '') {
      this.message.set({ text: this.i18n.t('signature.nameMissing'), error: true });
      return;
    }
    const signerEmail = this.email().trim().toLowerCase();
    if (signerEmail !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signerEmail)) {
      this.message.set({ text: this.i18n.t('signature.emailInvalid'), error: true });
      return;
    }
    const order = this.order();
    const body = {
      id: crypto.randomUUID(),
      version: order.version,
      signerName,
      strokes: encodeStrokes(this.strokes),
      ...(signerEmail === '' ? {} : { signerEmail }),
      shownDigest: await sha256Hex(canonicalSummary(order, this.shownMaterials())),
    };
    this.busy.set(true);
    try {
      if (this.reviewer()) {
        await this.api.send('POST', this.path_(), body);
        await this.load();
      } else {
        // The worker's signature waits on the phone and goes after their earlier actions.
        await this.outbox.add(this.path_(), body);
        void this.outbox.sync();
      }
      this.open.set(false);
      this.message.set({ text: this.i18n.t('signature.thanks'), error: false });
    } catch (error: unknown) {
      this.message.set({
        text:
          error instanceof ApiError && error.reason !== null && REFUSALS.includes(error.reason)
            ? this.refusal(error.reason)
            : this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }

  protected async discard(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
  }
}
