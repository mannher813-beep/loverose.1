import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { supabase } from './lib/supabase';

export const isNative = Capacitor.isNativePlatform();
const REDIRECT = 'com.techsen237.loverose://login-callback';

export async function googleLoginNative() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: REDIRECT, skipBrowserRedirect: true },
  });
  if (error) throw error;
  if (data?.url) await Browser.open({ url: data.url });
}

if (isNative) {
  App.addListener('appUrlOpen', async ({ url }) => {
    if (!url.startsWith(REDIRECT)) return;
    await Browser.close().catch(() => {});
    const u = new URL(url);
    const code = u.searchParams.get('code');
    if (code) { await supabase.auth.exchangeCodeForSession(code); return; }
    const h = new URLSearchParams(u.hash.replace(/^#/, ''));
    const at = h.get('access_token');
    const rt = h.get('refresh_token');
    if (at && rt) await supabase.auth.setSession({ access_token: at, refresh_token: rt });
  });
}
