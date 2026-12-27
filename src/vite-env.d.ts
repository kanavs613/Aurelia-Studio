/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Optional. URL of a form endpoint (your own API, Formspree, Basin, etc.)
   * that accepts a JSON POST. When unset, the enquiry forms run in demo mode.
   */
  readonly VITE_ENQUIRY_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
