import Image from 'next/image';
import { Box, Button, Container, Link, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Swiper from '@/_pageComponent/landingPage/Swiper';

const LandingPageUser = () => {
  return (
    <main className="bgCarousel">
      <Swiper />
      <Box className="contentWrapper">
        <Container maxWidth="xl" className="container">
          <Stack spacing={2} className="stack">
            <Box className="logoContainer">
              <Image src={'/assets/logo.png'} width={393.03} height={62} alt="logo" />
            </Box>
            <Box className="card overlay">
              <h2>Perfect moment at HWG, Captured.</h2>
              <p>
                Scan, smile, and find! Your photos are just a face recognition away to find your best moment at HW
                Group.
              </p>
              <Button
                color="primary"
                sx={{ mt: 5, mb: 0.5 }}
                endIcon={<ArrowForwardIcon />}
                variant="contained"
                className="btn btnPrimary btnIcon"
                href="/auth/register"
              >
                Get Started
              </Button>
              <p className="label">
                Already have FlyHWG account?{' '}
                <Link href="/auth/signin" color="primary">
                  Sign In
                </Link>
              </p>
            </Box>
          </Stack>
        </Container>
      </Box>
    </main>
  );
};

export default LandingPageUser;
