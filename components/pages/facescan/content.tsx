'use client';
// import modules
import Image from 'next/image';
import { ArrowForward } from '@mui/icons-material';
import { Box, Container, Stack, Button } from '@mui/material';

interface FaceScanProps {
  screenshot: string;
  faceDetected: boolean;
  retakeVideo: () => void;
  captureScreenshot: () => void;
}

const FaceScanComponent = (props: FaceScanProps) => {
  const { screenshot, faceDetected, retakeVideo, captureScreenshot } = props;

  return (
    <Container maxWidth="lg">
      <Stack spacing={2} className="stack">
        <Box className="top overlay">
          <h2>{faceDetected ? 'Face Detected' : 'Face Not Detected'}</h2>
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
              endIcon={<ArrowForward />}
              variant="contained"
              className="btn btnPrimary btnIcon"
              href=""
              onClick={captureScreenshot}
              disabled={!faceDetected}
            >
              Continue
            </Button>
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
};

export default FaceScanComponent;
