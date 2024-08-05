'use client';
// import modules
import Image from 'next/image';
import { Box, Container, Stack, Button, Alert } from '@mui/material';
import { ArrowRight, CheckCircle, XCircle } from '@phosphor-icons/react';

interface FaceScanProps {
  screenshot: string;
  faceDetected: boolean;
  retakeVideo: () => void;
  captureScreenshot: () => void;
  isRetake: boolean | null;
}

const FaceScanComponent = (props: FaceScanProps) => {
  const { screenshot, faceDetected, retakeVideo, captureScreenshot, isRetake } = props;

  return (
    <Container maxWidth="lg">
      <Stack spacing={2} className="stack">
        <Box className="top overlay">
          <h2>{isRetake ? 'Retake Selfie' : 'Face Scan'}</h2>
        </Box>
        <Box className="center">
          <Image
            style={{ position: 'relative' }}
            src={faceDetected ? '/assets/center.png' : '/assets/center-red.png'}
            width={400}
            height={400}
            alt="center"
            priority={true}
          />
        </Box>
        <Box className="bottom">
          {screenshot ? (
            <>
              <p>
                Are you ready to proceed with the Face Scan? Ensure your face is clearly positioned in the center of the
                frame for optimal accuracy
              </p>
              <Stack className="btnWrapper" gap={2}>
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

                <Button
                  color="primary"
                  endIcon={<ArrowRight />}
                  variant="contained"
                  className="btn btnPrimary btnIcon"
                  href=""
                  onClick={captureScreenshot}
                  disabled={!faceDetected}
                >
                  Continue
                </Button>
              </Stack>
            </>
          ) : faceDetected ? (
            <>
              <Alert icon={<CheckCircle />} variant="filled" severity="success" className="alertComponent">
                Face Detected
              </Alert>
              <p>
                Hold still, we are capturing your face
                <br></br>
                <br></br>
              </p>
            </>
          ) : (
            <>
              <Alert icon={<XCircle />} variant="filled" severity="error" className="alertComponent">
                Face not Detected
              </Alert>
              <p>
                Oops! We could not see your face clearly.<br></br>
                Please ensure your face is clearly visible to search your moment with us.
              </p>
            </>
          )}
        </Box>
      </Stack>
    </Container>
  );
};

export default FaceScanComponent;
