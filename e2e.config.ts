import type { E2EConfig } from 'e2e';
import { defineEngine } from 'e2e/engine';

const api = defineEngine({
  name: 'api',
  version: '1.0.0',
  platform: 'api',
  appIdentity: () => 'api',
  async start() {
    return {
      async launch() {
        return { baseUrl: 'http://127.0.0.1:4567', async dispose() {} };
      },
      async dispose() {},
    };
  },
});

export default { targets: [{ name: 'api', engine: api }] } satisfies E2EConfig;
