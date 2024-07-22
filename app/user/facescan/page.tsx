'use client';
// import modules
import React from 'react';
import dynamic from 'next/dynamic';

// import components
// Use dynamic import for your FaceCamera component
const FaceCameraComponent = dynamic(() => import('@/components/pages/user/facescan/faceCamera'), { ssr: false });
import FacePromptComponent from '@/components/pages/user/facescan/facePrompt';
import FaceDeniedComponent from '@/components/pages/user/facescan/faceDenied';
import NotSupportComponent from '@/components/pages/user/facescan/notSupport';
import { useSearchParams } from 'next/navigation';

const FaceScanPage = () => {
  const searchParams = useSearchParams();
  const isRetake = Boolean(searchParams.get('is_retake')) || null;

  const [accessCamera, setAccessCamera] = React.useState<'granted' | 'prompt' | 'denied'>('prompt');
  const [isWebGL2Available, setIsWebGL2Available] = React.useState(true);
  const [isRender, setIsRender] = React.useState(false);

  const checkWebGL2Availability = (): boolean => {
    // Simulasi fungsi WebGL.isWebGL2Available()
    const canvas = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
  };

  const checkCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setAccessCamera('granted');
      stream.getTracks().forEach(track => track.stop());
    } catch (err: any) {
      if (err.name === 'NotAllowedError') {
        setAccessCamera('denied');
      } else if (err.name === 'NotFoundError') {
        setAccessCamera('prompt');
      } else {
        setAccessCamera('prompt');
      }
    }
  };

  React.useEffect(() => {
    const checkWebGL = checkWebGL2Availability();
    if (!checkWebGL) {
      setIsWebGL2Available(false);
    } else {
      setIsRender(true);
      checkCameraPermission();
    }
  }, []);

  if (!isWebGL2Available) {
    return <NotSupportComponent />;
  } else if (isWebGL2Available && isRender && accessCamera === 'granted') {
    return <FaceCameraComponent isRetake={isRetake} />;
  } else if (isWebGL2Available && isRender && accessCamera === 'prompt' && !isRetake) {
    return <FacePromptComponent />;
  } else if (isWebGL2Available && isRender && accessCamera === 'denied' && !isRetake) {
    return <FaceDeniedComponent />;
  }

  return <div>Loading...</div>; // Loading indicator while checking permission
};

export default FaceScanPage;
