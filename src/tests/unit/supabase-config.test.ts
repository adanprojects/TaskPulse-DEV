import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { createClient } = vi.hoisted(() => ({ createClient: vi.fn(() => ({})) }));
vi.mock('@supabase/supabase-js', () => ({ createClient }));

describe('Supabase configuration', () => {
  beforeEach(() => {
    vi.resetModules();
    createClient.mockClear();
  });
  afterEach(() => { vi.unstubAllEnvs(); });

  it('uses the configured URL and public key', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', ' https://example.supabase.co ');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', ' public-test-key ');
    await import('../../backend/database/client');
    expect(createClient).toHaveBeenCalledWith(
      'https://example.supabase.co', 'public-test-key', expect.any(Object),
    );
  });

  it('fails without configuration instead of using another project', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', '');
    await expect(import('../../backend/database/client')).rejects.toThrow(
      'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY',
    );
    expect(createClient).not.toHaveBeenCalled();
  });
});
