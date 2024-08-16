import { useEffect, useState } from 'react';
import { initializeClevertap } from '@/libs/common/clevertap-utils';
import CleverTap from 'clevertap-web-sdk/clevertap';

export const useCleverTap = () => {
  const [cleverTapInstance, setCleverTapInstance] = useState<CleverTap | null>(null);

  useEffect(() => {
    const setupCleverTap = async () => {
      try {
        const clevertap = await initializeClevertap();
        setCleverTapInstance(clevertap);
      } catch (error) {
        console.log('CleverTap initialization failed:', error);
      }
    };

    setupCleverTap();
  }, []);

  const captureEvent = (eventName: string, eventData?: Record<string, any>) => {
    if (cleverTapInstance) {
      cleverTapInstance.event.push(eventName, eventData || {});
    } else {
      console.log('CleverTap is not initialized yet.');
    }
  };

  return { captureEvent };
};
