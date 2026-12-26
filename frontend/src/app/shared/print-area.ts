/**
 * Paper a page prints and does not show: only the `.print-area` given to `printArea` goes on
 * paper, black on white. The page adds these styles with `ViewEncapsulation.None`.
 */
export const PRINT_AREA_STYLES = `
  .print-area {
    display: none;
  }
  .print-area table {
    width: 100%;
    border-collapse: collapse;
  }
  .print-area th,
  .print-area td {
    padding: 0.375rem;
    border: 1px solid #999;
    text-align: left;
    vertical-align: top;
  }
  @media print {
    body.printing-area * {
      visibility: hidden;
    }
    /* What only hides keeps its space, and prints as blank pages. */
    body.printing-area:has(.print-area.printing) :not(:has(.print-area.printing), .print-area.printing, .print-area.printing *) {
      display: none;
    }
    body.printing-area .print-area.printing,
    body.printing-area .print-area.printing * {
      visibility: visible;
    }
    body.printing-area .print-area.printing {
      display: block;
      position: absolute;
      inset: 0 0 auto 0;
      color: #000;
      background: #fff;
    }
  }
`;

export function printArea(area: HTMLElement): void {
  area.classList.add('printing');
  document.body.classList.add('printing-area');
  const done = (): void => {
    document.body.classList.remove('printing-area');
    area.classList.remove('printing');
    window.removeEventListener('afterprint', done);
  };
  window.addEventListener('afterprint', done);
  // After the content is on the page.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.print();
    });
  });
}
