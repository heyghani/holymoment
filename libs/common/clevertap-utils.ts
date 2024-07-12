import CleverTap from 'clevertap-web-sdk/clevertap';
import { CLEVERTAP_ACCOUNT_ID, CLEVERTAP_REGION, PUBLIC_BASE_URL } from './constant';

export async function initializeClevertap(): Promise<CleverTap> {
  const clevertap = await import('clevertap-web-sdk');

  clevertap.default.init(CLEVERTAP_ACCOUNT_ID!, 'sg1', PUBLIC_BASE_URL!);
  clevertap.privacy.push({ optOut: false });
  clevertap.privacy.push({ useIP: false });
  clevertap.default.setLogLevel(3);

  return clevertap.default;
}
