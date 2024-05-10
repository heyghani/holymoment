'use client';

import Image from 'next/image';
import { useRef, useState, useCallback } from 'react';

import Webcam from 'react-webcam';
// import { CameraOptions, useFaceDetection } from 'react-use-face-detection';
// import FaceDetection from '@mediapipe/face_detection';
// import { Camera } from '@mediapipe/camera_utils';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Container, Stack } from '@mui/material';

interface FaceScanPageProps {}

const width = 500;
const height = 500;

const FaceScanPage: React.FC<FaceScanPageProps> = () => {
  const webcamRef = useRef<Webcam>(null);
  const [url, setUrl] = useState<string | null>(null);
  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setUrl(imageSrc);
    }
  }, [webcamRef]);

  // const { boundingBox, isLoading, detected, facesDetected } = useFaceDetection({
  //   faceDetectionOptions: {
  //     model: 'short'
  //   },
  //   faceDetection: new FaceDetection.FaceDetection({
  //     locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${file}`
  //   }),
  //   camera: ({ mediaSrc, onFrame }: CameraOptions) =>
  //     new Camera(mediaSrc, {
  //       onFrame,
  //       width,
  //       height
  //     })
  // });

  return (
    <main className="bgFace">
      {url ? (
        <Image src={url || ''} alt="Screenshot" fill objectPosition="center" objectFit="cover" className="photo" />
      ) : (
        <>
          {/* {boundingBox.map((box, index) => (
            <div
              key={`${index + 1}`}
              style={{
                border: '4px solid red',
                position: 'absolute',
                top: `${box.yCenter * 100}%`,
                left: `${box.xCenter * 100}%`,
                width: `${box.width * 100}%`,
                height: `${box.height * 100}%`,
                zIndex: 1
              }}
            />
          ))} */}
          <Webcam
            className="webcam"
            audio={false}
            width={'100%'}
            height={'100%'}
            // mirrored={true}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
          />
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
            <Image src={'/assets/center.png'} width={400} height={400} alt="center" />
          </Box>
          <Box className="bottom">
            <p>
              Please place your face in the center of the field to start the Face Scan process. The clearer your face
              appears in the photos, the more accurately we can search for your moments.
            </p>
            <Stack className="btnWrapper" gap={2}>
              {url && (
                <Button
                  color="primary"
                  variant="contained"
                  className="btn btnPrimary"
                  href=""
                  onClick={() => {
                    setUrl(null);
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
                onClick={capture}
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
