/** Only configured Stripe Payment Links are accepted. Review deployments never expose live links. */
export function cafePaymentLink(
  raw: string | undefined,
  demo: boolean,
  enabled: boolean,
): string | null {
  if (!raw || !enabled) return null;
  try {
    const url = new URL(raw);
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'buy.stripe.com' ||
      url.port ||
      url.username ||
      url.password
    )
      return null;
    if (!/^\/(?:test_)?[A-Za-z0-9]+$/.test(url.pathname)) return null;
    if (demo !== url.pathname.startsWith('/test_')) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function cafeStoreDemo() {
  const vercelEnv = process.env.VERCEL_ENV;
  return process.env.DEMO_MODE !== 'false' || Boolean(vercelEnv && vercelEnv !== 'production');
}
