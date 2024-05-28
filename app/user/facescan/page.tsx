'use client';
// import modules
import React from 'react';
import dynamic from 'next/dynamic';

// import components
// Use dynamic import for your FaceCamera component
const FaceCameraComponent = dynamic(() => import('@/components/pages/user/facescan/faceCamera'), { ssr: false });
import FacePromptComponent from '@/components/pages/user/facescan/facePrompt';
import FaceDeniedComponent from '@/components/pages/user/facescan/faceDenied';

const FaceScanPage = () => {
  const [accessCamera, setAccessCamera] = React.useState<'granted' | 'prompt' | 'denied'>('prompt');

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
    checkCameraPermission();
  }, []);

  if (accessCamera === 'granted') {
    return <FaceCameraComponent />;
  } else if (accessCamera === 'prompt') {
    return <FacePromptComponent />;
  } else if (accessCamera === 'denied') {
    return <FaceDeniedComponent />;
  }

  return <div>Loading...</div>; // Loading indicator while checking permission
};

export default FaceScanPage;
