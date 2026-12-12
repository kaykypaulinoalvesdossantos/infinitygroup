// Tipagem do require.context do webpack (usado em src/i18n.ts para carregar
// src/messages/<locale>/*.json). Declarado como augmentation global.
interface WebpackRequireContext {
  keys(): string[];
  (id: string): any;
}

declare namespace NodeJS {
  interface Require {
    context(directory: string, useSubdirectories?: boolean, regExp?: RegExp): WebpackRequireContext;
  }
}
