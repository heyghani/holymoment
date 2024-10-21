'use client';
import React from 'react';
import Image from 'next/image';
import { Box, Container, Link, Stack } from '@mui/material';

const FacePromptComponent = () => {
  return (
    <Container className="bgFace2" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="statusOverlay"></Box>
      <Stack
        className="conditinalContent"
        height={'100vh'}
        textAlign={'center'}
        justifyContent="center"
        alignItems="center"
      >
        <Image src={'/assets/CameraAccess.png'} width={304} height={220} alt="center" priority={true} />
        <Box maxWidth={550} mt={8} mx={3}>
          <h2>We need your permission</h2>
          <p>
            We need your permission to access your camera. Your photos remain private and only used for scanning
            purposes within our secure platform. <Link color="primary">Learn more</Link>
          </p>
          <p style={{ fontSize: '12px' }}>
            By Allowing, you agree to our <Link color="primary">Term of Service</Link>
          </p>
        </Box>
      </Stack>
    </Container>
  );
};

export default FacePromptComponent;
