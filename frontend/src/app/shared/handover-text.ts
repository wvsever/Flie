import type { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { DossierChange, DossierLine, Section } from '../pages/handover-rules';

/** The words of a handover dossier's lines, the same for the office and the customer (BC40). */
export class HandoverText {
  constructor(private readonly i18n: I18n) {}

  sectionKey(section: Section): MessageKey {
    return `handover.section.${section}`;
  }

  /** A listed certificate shows its name; everything else is as somebody wrote it. */
  name(line: DossierLine): string {
    if (line.section === 'energy') return this.word('energy.part', line.name);
    if (line.section === 'documents' && line.state === 'not-recorded')
      return this.word('documents.kind', line.name);
    if (line.section !== 'certificates') return line.name;
    const [, kind = '', label = ''] = /^([a-z-]+)(?:: ([^]*))?$/.exec(line.name) ?? [];
    const text = this.word('certificates.kind', kind);
    if (text === kind) return line.name;
    return label === '' ? text : this.i18n.t('certificates.named', { kind: text, label });
  }

  status(line: DossierLine): string {
    switch (line.section) {
      case 'photos':
        return this.i18n.t('handover.photos', { count: line.detail });
      case 'materials':
        return `${line.detail.replace('.', this.decimal())} ${this.word('materials.unit', line.state)}`;
      case 'energy': {
        const [proofs = '0', ...facts] = line.detail.split(' · ');
        return [
          this.word('handover.state', line.state),
          ...facts,
          this.i18n.t('handover.proofs', { count: proofs }),
        ].join(' · ');
      }
      case 'documents': {
        const [kind = '', part = ''] = line.detail.split(' · ');
        return line.state === 'present'
          ? [this.word('documents.kind', kind), this.word('energy.part', part)]
              .filter((text) => text !== '' && !text.endsWith('.'))
              .join(' · ')
          : this.word('handover.state', line.state);
      }
      case 'work':
        return `${this.word('workOrderState', line.state)} · ${this.day(line.detail)}`;
      case 'snags':
        return this.word('snags.state', line.state);
      default:
        return [this.word('handover.state', line.state), ...line.detail.split(' · ')]
          .filter((part) => part !== '')
          .map((part) => this.day(part))
          .join(' · ');
    }
  }

  change(change: DossierChange): string {
    const now = this.status(change.line);
    if (change.kind === 'added') return this.i18n.t('handover.added', { now });
    if (change.before === null) return this.i18n.t('handover.gone', { before: now });
    const renamed = this.name(change.before) !== this.name(change.line);
    const before = this.status(change.before);
    return this.i18n.t('handover.changed', {
      before: renamed ? `${this.name(change.before)}, ${before}` : before,
      now,
    });
  }

  day(value: string): string {
    return /^\d{4}-\d\d-\d\d$/.test(value) ? this.i18n.formatLocalDate(value) : value;
  }

  private decimal(): string {
    return (1.5).toLocaleString(this.i18n.locale()).charAt(1);
  }

  /** The words for a code; a code an edited file made up shows as it is. */
  private word(prefix: string, code: string): string {
    const key = `${prefix}.${code}`;
    const text = this.i18n.t(key as MessageKey);
    return text === key ? code : text;
  }
}

/** Saves the dossier as a CSV file; built on the device. */
export function downloadCsv(csv: string, name: string): void {
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 0);
}
