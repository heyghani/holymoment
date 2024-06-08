'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Box, Button, Container, Stack } from '@mui/material';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
  React.useEffect(() => {
    console.error(error);
  }, [error]);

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
        <Image src={'/assets/GeneralError.png'} width={304} height={220} alt="center" priority={true} />
        <Box maxWidth={550} mt={8} mx={3}>
          <h2 style={{ textTransform: 'capitalize' }}>Something Went Wrong</h2>
          <p>
            We`&apos;re sorry, but it seems like an error has occurred. Our team has been notified and is working to fix
            the issue.
          </p>
          <Button variant="contained" className="btn btnPrimary" sx={{ mt: 3 }} onClick={() => router.push('/')}>
            Back to Home
          </Button>
        </Box>
      </Stack>
    </Container>
  );
}
