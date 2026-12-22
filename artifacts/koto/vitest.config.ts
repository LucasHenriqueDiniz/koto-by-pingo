import path from 'path';
import { defineConfig } from 'vitest/config';

// Study days are local days, so the tests run in the timezone of most learners. Its midnight is 03:00
// in UTC, which is what tells a local day from a UTC one.
process.env.TZ = 'America/Sao_Paulo';

export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // Some tests replay a year of practice, which a busy machine takes seconds to do.
    testTimeout: 30_000,
  },
});
