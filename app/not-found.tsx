'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Box, Button, Container, Stack } from '@mui/material';

export default function NotFoundPage() {
  const router = useRouter();
  return (
    <Container className="bgCarousel" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="statusOverlay"></Box>
      <Stack
        className="conditinalContent"
        height={'100vh'}
        textAlign={'center'}
        justifyContent="center"
        alignItems="center"
      >
        <Image src={'/assets/404NotFound.png'} width={304} height={220} alt="center" priority={true} />
        <Box maxWidth={550} mt={8} mx={3}>
          <h2 style={{ textTransform: 'capitalize' }}>Oops! Page Not Found</h2>
          <p>
            Looks like you&apos;ve taken a wrong turn. The page you&apos;re looking for may have been moved, deleted, or
            never existed in the first place.
          </p>
          <Button variant="contained" className="btn btnPrimary" sx={{ mt: 3 }} onClick={() => router.push('/')}>
            Back to Home
          </Button>
        </Box>
      </Stack>
    </Container>
  );
}
