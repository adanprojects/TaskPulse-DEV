import { defineConfig } from 'vitest/config';
import path from 'node:path';

// Isolated tests: do not load integration cleanup or contact a Supabase project.
export default defineConfig({
  test: {
    environment: 'jsdom',
    include: [
      'src/tests/unit/recurrence.service.test.ts',
      'src/tests/unit/supabase-config.test.ts',
      'src/tests/unit/timer-integration.test.ts',
    ],
  },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});
