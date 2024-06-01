'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import * as faceapi from 'face-api.js';
import { useRouter } from 'next/navigation';
import { Box, Container } from '@mui/material';

// import context
import { StoreContext } from '@/contexts/context';

// import components
import FaceScanComponent from '@/components/pages/user/facescan/content';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import utils
import { URLtoFileUtils, fileNameUtils } from '@/utils';

// import service
import { faceScanService } from '@/libs/services';

// import validation
import { faceScanSchema } from '@/libs/validations';

const FaceCameraComponent = () => {
  const { actions } = React.useContext(StoreContext);
  const router = useRouter();

  const [faceDetected, setFaceDetected] = React.useState<boolean>(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasContainerRef = React.useRef<HTMLDivElement>(null);

  const [screenshot, setScreenshot] = React.useState<string | null>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  const captureScreenshot = () => {
    if (screenshot) {
      formik.handleSubmit();
      return;
    }

    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);
      const filename = fileNameUtils();

      const screenshotUrl = canvas.toDataURL();
      setScreenshot(screenshotUrl);
      formik.setFieldValue('selfie', URLtoFileUtils(screenshotUrl, `${filename}.png`));
      stopVideo();
      return;
    }
  };

  const stopVideo = () => {
    const stream = streamRef.current;
    if (stream) {
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      setFaceDetected(true);
    }
  };

  const startVideo = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
        }
      } catch (err) {
        console.error('Error accessing the camera:', err);
      }
    }
  };

  const loadModels = async () => {
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
      faceapi.nets.faceLandmark68Net.loadFromUri('/models')
    ]);
  };

  const detectFace = async () => {
    if (videoRef.current) {
      const videoEl = videoRef.current;

      // Ensure the event listener is not added multiple times
      videoEl.removeEventListener('play', detectFaceHandler);
      videoEl.addEventListener('play', detectFaceHandler);
    }
  };

  const detectFaceHandler = async () => {
    if (!videoRef.current || !canvasContainerRef.current) return;

    const displaySize = { width: window.innerWidth, height: window.innerHeight };

    const interval = setInterval(async () => {
      if (!videoRef.current) return;
      const detections = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions());
      const resizedDetections = faceapi.resizeResults(detections, displaySize);
      if (resizedDetections.length > 0) {
        setFaceDetected(true);
        if (screenshot) {
          return () => clearInterval(interval);
        }
      } else {
        setFaceDetected(false);
      }
    }, 500);

    return () => clearInterval(interval);
  };

  const retakeVideo = async () => {
    loadModels().then(() => {
      setScreenshot(null);
      startVideo().then(() => {
        detectFace();
      });
    });
  };

  React.useEffect(() => {
    loadModels().then(() => {
      startVideo().then(() => {
        detectFace();
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formik = useCustomFormik({
    initialValues: {
      selfie: null
    },
    validationSchema: faceScanSchema,
    onSubmit: async payload => {
      const nextRoute = '/user';
      if (payload.selfie) {
        const formData = new FormData();
        formData.append('selfie', payload.selfie);

        const res = await faceScanService(formData);
        if (res.isSuccess) {
          router.push(nextRoute);
        }

        actions.UPDATE_NOTIFICATION({
          show: true,
          message: res.message || 'Welcome',
          type: res.isSuccess ? 'success' : 'error',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        });
      }
    }
  });
  return (
    <Container className="bgFace" maxWidth={false} sx={{ p: '0 !important' }}>
      {screenshot ? (
        <Image
          src={screenshot || ''}
          alt="Screenshot"
          fill
          objectPosition="center"
          objectFit="cover"
          className="photo"
        />
      ) : (
        <>
          <video className="webcam" ref={videoRef} playsInline width={'100%'} height={'100%'} autoPlay muted></video>
          <div className="canvas-container" ref={canvasContainerRef}></div>
        </>
      )}

      <Box className={faceDetected ? 'statusOverlay bold detected' : 'statusOverlay bold notDetected'}></Box>

      <FaceScanComponent
        screenshot={screenshot || ''}
        faceDetected={faceDetected}
        retakeVideo={retakeVideo}
        captureScreenshot={captureScreenshot}
      />
    </Container>
  );
};

export default FaceCameraComponent;
