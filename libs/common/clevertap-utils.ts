import CleverTap from 'clevertap-web-sdk/clevertap';
import { CLEVERTAP_ACCOUNT_ID, CLEVERTAP_REGION, PUBLIC_BASE_URL } from './constant';

type Region = 'in1' | 'us1' | 'sg1' | 'aps3' | 'mec1';

function isValidRegion(region: string | undefined): region is Region {
  return ['in1', 'us1', 'sg1', 'aps3', 'mec1'].includes(region as Region);
}

export async function initializeClevertap(): Promise<CleverTap> {
  const clevertap = await import('clevertap-web-sdk');

  if (!isValidRegion(CLEVERTAP_REGION)) {
    throw new Error(`Invalid CleverTap region: ${CLEVERTAP_REGION}`);
  }

  clevertap.default.init(CLEVERTAP_ACCOUNT_ID, CLEVERTAP_REGION);
  clevertap.privacy.push({ optOut: false });
  clevertap.privacy.push({ useIP: false });
  clevertap.default.setLogLevel(3);

  return clevertap.default;
}
