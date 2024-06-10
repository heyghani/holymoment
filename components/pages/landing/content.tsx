'use client';
// import comoponents
import Image from 'next/image';
import { Box, Container, Stack, Button, Link, ButtonBase } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

const ContentLandingComponent = () => {
  const router = useRouter();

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
            <p className="label" style={{ textAlign: 'center' }}>
              Already have Holywings apps account?{' '}
              <Link onClick={() => router.push(`/auth/user/signin`)} color="primary">
                Sign In
              </Link>
            </p>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default ContentLandingComponent;
