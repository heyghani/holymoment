'use client';
import React from 'react';
import Image from 'next/image';
import { Box, Container, Link, Stack } from '@mui/material';

const FacePromptComponent = () => {
  return (
    <Container className="bgFace2" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="statusOverlay"></Box>
      <Container maxWidth="lg">
        <Stack spacing={2} className="stack">
          <Box className="top overlay"></Box>
          <Box className="center" sx={{ textAlign: 'justify' }}>
            <Image src={'/assets/CameraAccess.png'} width={304} height={220} alt="center" priority={true} />
            <Stack>
              <h2>We need your permission</h2>
              <p>
                We need your permission to access your camera. Your photos remain private and only used for scanning
                purposes within our secure platform. <Link color="primary">Learn more</Link>
              </p>
              <p>
                By Allowing, you agree to our <Link color="primary">Term of Service</Link>
              </p>
            </Stack>
          </Box>
          <Box className="bottom"></Box>
        </Stack>
      </Container>
    </Container>
  );
};

export default FacePromptComponent;
