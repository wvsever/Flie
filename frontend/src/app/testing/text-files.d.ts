// Specs import a fixture file `with { loader: 'text' }`; the Angular build hands it over as a string.
declare module '*.csv' {
  const text: string;
  export default text;
}
