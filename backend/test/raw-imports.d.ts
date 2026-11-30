// Vite resolves `?raw` imports to the file contents as a string.
declare module '*.sql?raw' {
  const sql: string;
  export default sql;
}

declare module '*.yaml?raw' {
  const yaml: string;
  export default yaml;
}

declare module '*.jsonc?raw' {
  const jsonc: string;
  export default jsonc;
}

/** Synthetic provider fixtures, read as text and parsed by the test. */
declare module '*.json?raw' {
  const content: string;
  export default content;
}
