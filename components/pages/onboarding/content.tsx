'use client';
// import comoponents
import Image from 'next/image';
import { Box, Container, Stack, Button, CircularProgress, useTheme } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useRouter, useSearchParams } from 'next/navigation';

import { signInTokenService } from '@/libs/services';
import { useState, useEffect } from 'react';

const ContentTokenComponent = () => {
  const router = useRouter();
  const theme = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [isSelfieReady, setIsSelfieReady] = useState(false);

  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    async function detectToken() {
      const response = await signInTokenService(token!, navigator.userAgent);

      if (response.isSuccess) {
        if (response.data?.type?.isSelfie) {
          setIsSelfieReady(true);
        }
      } else {
        router.push('/');
      }
      setIsLoading(true);
    }

    if (token != undefined) {
      detectToken();
    }
  }, []);

  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} alignItems={'center'} className="stack onboarding">
          {/* <Box className="logoContainer-wing">
            <Image src={'/assets/wing.png'} style={{ marginTop: 120 }} width={393.03} height={120} alt="logo" />
          </Box> */}
          <Box className="cardComponent overlay">
            <h2 style={{ fontSize: 32, lineHeight: '38px' }}>{theme.text.title}</h2>
            <p className="text-center">{theme.text.desc}</p>
            <Button
              color="primary"
              sx={{ mt: 2, mb: 0.5, py: 3 }}
              variant="contained"
              className="btn btnPrimary"
              disabled={!isLoading}
              onClick={() => (isSelfieReady ? router.push(`/user`) : router.push(`/user/facescan`))}
            >
              {isLoading ? (
                isSelfieReady ? (
                  'Go to Holymoment'
                ) : (
                  'Continue Face Scanning'
                )
              ) : (
                <CircularProgress size={20}></CircularProgress>
              )}
            </Button>
            <div style={{ marginTop: 20 }}></div>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default ContentTokenComponent;
