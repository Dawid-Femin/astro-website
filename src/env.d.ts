/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Google Analytics 4 Measurement ID, e.g. `G-XXXXXXXXXX`. Leave unset to disable tracking. */
  readonly PUBLIC_GA_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
