/** Whether a typed Belgian enterprise number has ten digits and check digits that add up. */
export function enterpriseNumberLooksValid(typed: string): boolean {
  const digits = typed.replace(/[\s.\-/]/g, '');
  return (
    /^[01]\d{9}$/.test(digits) && 97 - (Number(digits.slice(0, 8)) % 97) === Number(digits.slice(8))
  );
}
