'use client';
//import modules
import { Box, Button, Container, Stack } from '@mui/material';
import { CancelOutlined, CheckCircleOutlined } from '@mui/icons-material';

// import components
import GuideList from '@/components/pages/user/information/guide';
import ResponsiveCardSwiper from '@/components/pages/user/information/card';

const InformationPage = () => {
  return (
    <>
      <Stack
        className="helpMainContent"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        sx={{
          backgroundImage: `
        url('/assets/logo-outlined.png'),
        url('/assets/gif/how-it-works.gif')
      `,
          backgroundSize: '50% auto, cover',
          backgroundPosition: 'center, center',
          backgroundRepeat: 'no-repeat, no-repeat',
          maskImage: 'radial-gradient(circle, black 0%, darkgray 0%, transparent 95%)'
        }}
      >
        <Box maxWidth={395}>
          <Stack gap={3} alignItems={'center'}>
            <Box>
              <h2>How It Works</h2>
            </Box>
            <Box>
              <p style={{ color: 'white' }}>
                Get a Sneak Peek behind the magic of our technologies to find your unforgettable Moments
              </p>
            </Box>
            <Box>
              <Button variant="contained" color="primary" href="#discover" className="btn btnPrimary" disableRipple>
                Learn More
              </Button>
            </Box>
          </Stack>
        </Box>
      </Stack>
      <Container id="discover" className="withPadding" maxWidth={false}>
        <h2>Discover Our Process</h2>
        <Box mt={2}>
          <ResponsiveCardSwiper />
        </Box>
      </Container>
      <Container className="withPadding" maxWidth={false}>
        <h2>Photo Guide</h2>
        <Box mt={2}>
          <p style={{ fontSize: '16px' }}>Follow our guide to start capturing your face.</p>
          <p style={{ fontSize: '16px' }}>
            The clearer your face appears in the photos, the more accurately we can search for your moments.{' '}
          </p>
        </Box>
        <Box mt={2} className="guideContainer">
          <GuideList />
        </Box>
      </Container>
      <Container className="withPadding" maxWidth={false}>
        <h2>Good Photo Example</h2>
        <Stack direction={'row'} gap={3} mt={3}>
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '450px',
              overflow: 'hidden',
              borderRadius: '6px'
            }}
          >
            <Box
              component="img"
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '100%',
                height: '100%',
                objectFit: 'cover', // Ensures the image covers the container
                objectPosition: 'center', // Centers the image
                transform: 'translate(-50%, -50%)'
              }}
              alt="Image 2"
              src={'/assets/good-image2.jpeg'}
            />
            <CheckCircleOutlined
              sx={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                color: 'green'
              }}
            />
          </Box>
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '450px',
              overflow: 'hidden',
              borderRadius: '6px'
            }}
          >
            <Box
              component="img"
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '100%',
                height: '100%',
                objectFit: 'cover', // Ensures the image covers the container
                objectPosition: 'center', // Centers the image
                transform: 'translate(-50%, -50%)'
              }}
              alt="Image 2"
              src={'/assets/good-image1.jpeg'}
            />
            <CheckCircleOutlined
              sx={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                color: 'green'
              }}
            />
          </Box>
        </Stack>
      </Container>
      <Container className="withPadding" maxWidth={false}>
        <h2>Bad Photo Example</h2>
        <Stack direction={'row'} gap={3} mt={3}>
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '450px',
              overflow: 'hidden',
              borderRadius: '6px'
            }}
          >
            <Box
              component="img"
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '100%',
                height: '100%',
                objectFit: 'cover', // Ensures the image covers the container
                objectPosition: 'center', // Centers the image
                transform: 'translate(-50%, -50%)'
              }}
              alt="Image 2"
              src={'/assets/bad-image2.jpeg'}
            />
            <CancelOutlined
              sx={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                color: 'red'
              }}
            />
          </Box>
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '450px',
              overflow: 'hidden',
              borderRadius: '6px'
            }}
          >
            <Box
              component="img"
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '100%',
                height: '100%',
                objectFit: 'cover', // Ensures the image covers the container
                objectPosition: 'center', // Centers the image
                transform: 'translate(-50%, -50%)'
              }}
              alt="Image 2"
              src={'/assets/bad-image1.jpeg'}
            />
            <CancelOutlined
              sx={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                color: 'red'
              }}
            />
          </Box>
        </Stack>
      </Container>
    </>
  );
};

export default InformationPage;
