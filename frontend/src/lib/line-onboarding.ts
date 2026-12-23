import { api } from '@/lib/api-client';

export const LINE_ONBOARDING_URL = '/dashboard/merchant/line?onboarding=1';

// Our own support LINE OA — shown to merchants who get stuck during LINE setup.
export const SUPPORT_LINE_URL = 'https://line.me/R/ti/p/@201lnswm';
export const LINE_SETUP_GUIDE_PDF = '/install_webhook.pdf';

export const lineOnboardingStepKey = (merchantId: string) => `line-onboarding-step:${merchantId}`;
export const lineOnboardingCompleteKey = (merchantId: string) => `line-onboarding-complete:${merchantId}`;

export async function getPostLoginDestination(role: string): Promise<string> {
  if (role === 'admin') return '/admin?tab=analytics';

  try {
    const response = await api.getLINEWebhookConfig();
    return response.data?.config?.is_configured ? '/dashboard' : LINE_ONBOARDING_URL;
  } catch {
    // A temporary API failure must not block sign-in.
    return '/dashboard';
  }
}
