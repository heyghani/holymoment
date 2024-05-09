'use client';

import Image from 'next/image';
import { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { Box, Button, Container, Stack } from '@mui/material';

interface FaceScanPageProps {}

const FaceScanPage: React.FC<FaceScanPageProps> = () => {
  const [isCaptureEnable, setCaptureEnable] = useState<boolean>(false);
  const webcamRef = useRef<Webcam>(null);
  const [url, setUrl] = useState<string | null>(null);
  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setUrl(imageSrc);
    }
  }, [webcamRef]);

  return (
    <main className="bgFace">
      <Webcam
        className="webcam"
        audio={false}
        width={'100%'}
        height={'100%'}
        mirrored={true}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
      />
      {/* {url && (
        <>
          <div>
            <button
              onClick={() => {
                setUrl(null);
              }}
            >
              delete
            </button>
          </div>
          <div>
            <img src={url} alt="Screenshot" />
          </div>
        </>
      )} */}
      <Box
        className="statusOverlay"
        sx={{
          background: 'linear-gradient(300deg, rgba(230,62,62,1) 20%, rgba(243,248,12,1) 100%)'
        }}
      ></Box>
      <Container maxWidth="lg">
        <Stack spacing={2} className="stack">
          <Box className="top overlay">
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
              {/* <Button
                  color="primary"
                  variant="contained"
                  className="btn btnPrimary"
                  href=""
                  onClick={capture}
                >
                  Retake
                </Button> */}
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
