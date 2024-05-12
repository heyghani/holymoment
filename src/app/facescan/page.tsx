'use client';

import Image from 'next/image';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Container, Stack } from '@mui/material';
import React, { useEffect, useState, useRef } from 'react';
import * as faceapi from 'face-api.js';

interface FaceScanPageProps {}

const FaceScanPage: React.FC<FaceScanPageProps> = () => {
  const [faceDetected, setFaceDetected] = React.useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const [screenshot, setScreenshot] = useState<string | null>(null);

  const streamRef = useRef<MediaStream | null>(null);

  const captureScreenshot = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);

      const screenshotUrl = canvas.toDataURL();
      setScreenshot(screenshotUrl);
      stopVideo();
    }
  };

  const stopVideo = () => {
    const stream = streamRef.current;
    if (stream) {
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const startVideo = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      setScreenshot(null);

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
      videoEl.addEventListener('play', async () => {
        const canvas = faceapi.createCanvasFromMedia(videoEl);
        const canvasContainer = canvasContainerRef.current;
        if (canvasContainer) {
          canvasContainer.appendChild(canvas);
        }
        const displaySize = { width: window.innerWidth, height: window.innerHeight };
        faceapi.matchDimensions(canvas, displaySize);

        const interval = setInterval(async () => {
          const detections = await faceapi
            .detectAllFaces(videoEl, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks();
          const resizedDetections = faceapi.resizeResults(detections, displaySize);
          canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
          faceapi.draw.drawDetections(canvas, resizedDetections);
          faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
          if (resizedDetections.length > 0) {
            setFaceDetected(true);
          } else {
            setFaceDetected(false);
          }
        }, 100);
        return () => clearInterval(interval);
      });
    }
  };

  const retakeVideo = async () => {
    loadModels().then(() => {
      startVideo().then(() => {
        detectFace();
      });
    });
  };

  useEffect(() => {
    loadModels().then(() => {
      startVideo().then(() => {
        detectFace();
      });
    });
  }, []);

  return (
    <main className="bgFace">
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

      {/* <Box
        className="statusOverlay"
        sx={{
          background: 'linear-gradient(300deg, rgba(230,62,62,1) 20%, rgba(243,248,12,1) 100%)'
        }}
      ></Box> */}

      <Container maxWidth="lg">
        <Stack spacing={2} className="stack">
          <Box className="top overlay">
            {/* <h2>{`Face Scan ${detected}`}</h2> */}
            <h2>Face Scan</h2>
          </Box>
          <Box className="center">
            <Image src={'/assets/center.png'} width={400} height={400} alt="center" priority={true} />
          </Box>
          <Box className="bottom">
            <p>
              Please place your face in the center of the field to start the Face Scan process. The clearer your face
              appears in the photos, the more accurately we can search for your moments.
            </p>
            <Stack className="btnWrapper" gap={2}>
              {screenshot && (
                <Button
                  color="primary"
                  variant="outlined"
                  className="btn btnOutline"
                  href=""
                  onClick={() => {
                    retakeVideo();
                  }}
                >
                  Retake
                </Button>
              )}

              <Button
                color="primary"
                endIcon={<ArrowForwardIcon />}
                variant="contained"
                className="btn btnPrimary btnIcon"
                href=""
                onClick={captureScreenshot}
              >
                Continue
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </main>
  );
};

export default FaceScanPage;
