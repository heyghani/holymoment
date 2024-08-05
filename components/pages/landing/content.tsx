'use client';
// import comoponents
import Image from 'next/image';
import { Box, Container, Stack, Button, Link, ButtonBase, Typography } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { initializeClevertap } from '@/libs/common/clevertap-utils';
import clevertap from 'clevertap-web-sdk';

const ContentLandingComponent = () => {
  const router = useRouter();

  useEffect(() => {
    clevertapInit();
  }, []);

  const clevertapInit = async () => {
    const clevertap = await initializeClevertap();
    clevertap.event.push('Landing Page');
  };

  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="logoContainer">
            <Image src={'/assets/logo.png'} width={393.03} height={62} alt="logo" />
          </Box>
          <Box className="cardComponent overlay">
            <h2>Perfect moment at HWG, Captured.</h2>
            <p>
              Scan, smile, and find! Your photos are just a face recognition away to find your best moment at HW Group.
            </p>
            <Button
              color="primary"
              sx={{ mt: 5, mb: 0.5 }}
              endIcon={<ArrowForward />}
              variant="contained"
              className="btn btnPrimary btnIcon"
              onClick={() => router.push(`/auth/user/signup`)}
            >
              Get Started
            </Button>

            <Link
              onClick={() => router.push(`/auth/user/signin`)}
              sx={{
                textAlign: 'center',
                textDecoration: 'none',
                color: '#8d8d8d',
                fontSize: '14px'
              }}
            >
              Already have Holywings apps account?{' '}
              <Typography component={'span'} sx={{ textDecoration: 'underline', color: '#FFC90D', fontSize: '14px' }}>
                Sign In
              </Typography>
            </Link>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default ContentLandingComponent;
