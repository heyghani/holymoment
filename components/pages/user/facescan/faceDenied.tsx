'use client';
import React from 'react';
import Image from 'next/image';
import { Box, Container, Link, Stack } from '@mui/material';

const FaceDeniedComponent = () => {
  return (
    <Container className="bgFace2" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="statusOverlay notDetected"></Box>
      <Stack
        className="conditinalContent"
        height={'100vh'}
        textAlign={'center'}
        justifyContent="center"
        alignItems="center"
      >
        <Image src={'/assets/CameraDenied.png'} width={268.8} height={220} alt="center" priority={true} />
        <Box maxWidth={550} mt={8} mx={3}>
          <h2 style={{ marginBottom: 1 }}>COULDN’T ACCESS YOUR CAMERA</h2>
          <p>
            We&apos;re sorry, but we couldn&apos;t access your camera. To proceed, please grant permission for us to
            access your camera. Your photos remain private and only used for scanning purposes within our platform{' '}
            <Link color="primary">Learn more</Link>
          </p>
        </Box>
      </Stack>
    </Container>
  );
};

export default FaceDeniedComponent;
