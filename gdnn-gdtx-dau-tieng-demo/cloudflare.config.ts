import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    "name": "gdnn-gdtx-dau-tieng-demo",
    "compatibilityDate": "2026-12-17",
    "observability": {
      "enabled": true
    }
  }
} satisfies CloudflareConfig;
