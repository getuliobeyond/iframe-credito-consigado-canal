/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CANAL_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
