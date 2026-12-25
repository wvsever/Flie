import type { ElementRef } from '@angular/core';
import { ChangeDetectionStrategy, Component, input, viewChild } from '@angular/core';
import { encodeStrokes, GRID_HEIGHT, GRID_WIDTH, strokePath } from './signatures';

/** An area to sign in with a finger, a pen or a mouse (ADR 0027). The owner reads the drawing. */
@Component({
  selector: 'flie-signature-pad',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    canvas {
      display: block;
      width: 100%;
      max-width: 24rem;
      aspect-ratio: 5 / 2;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface, #fff);
      touch-action: none;
      cursor: crosshair;
    }
  `,
  template: `
    <canvas
      #pad
      [attr.width]="width"
      [attr.height]="height"
      role="img"
      [attr.aria-label]="label()"
      (pointerdown)="down($event)"
      (pointermove)="move($event)"
      (pointerup)="up()"
      (pointerleave)="up()"
    ></canvas>
  `,
})
export class SignaturePad {
  readonly label = input.required<string>();

  protected readonly width = GRID_WIDTH;
  protected readonly height = GRID_HEIGHT;
  private readonly pad = viewChild<ElementRef<HTMLCanvasElement>>('pad');
  private strokes: [number, number][][] = [];
  private drawing = false;

  /** The drawing as compact stroke points; empty when nothing was drawn. */
  encoded(): string {
    return encodeStrokes(this.strokes);
  }

  clear(): void {
    this.strokes = [];
    this.paint();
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

  private paint(): void {
    const canvas = this.pad()?.nativeElement;
    const context = canvas?.getContext('2d');
    if (canvas === undefined || context === null || context === undefined) return;
    context.clearRect(0, 0, GRID_WIDTH, GRID_HEIGHT);
    context.lineWidth = 4;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = getComputedStyle(canvas).color;
    context.stroke(new Path2D(strokePath(this.encoded())));
  }
}
