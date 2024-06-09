/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */
'use client';
//import modules
import { Box, Button, Container, Divider, ImageList, ImageListItem, Stack } from '@mui/material';
import { CancelOutlined, CheckCircleOutlined } from '@mui/icons-material';

// import components
import GuideList from '@/components/pages/user/information/guide';
import ResponsiveCardSwiper from '@/components/pages/user/information/card';

const InformationPage = () => {
  return (
    <>
      <Stack className="helpMainContent" justifyContent="center" alignItems="center" flexDirection="column" gap={2}>
        <h1>How It Works</h1>
        <p style={{ color: 'white', fontSize: 20 }}>
          Get a Sneak Peek behind the magic of our technologies<br></br>to find your unforgettable Moments
        </p>
        <Button
          sx={{ maxWidth: 250 }}
          variant="contained"
          color="primary"
          href="#discover"
          className="btn btnPrimary"
          disableRipple
        >
          Learn More
        </Button>
        <Box
          sx={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            zIndex: -1,
            backgroundImage: `
          url('/assets/logo-outlined.png'),
          url('/assets/gif/how-it-works.gif')
        `,
            backgroundSize: '50% auto, cover',
            backgroundPosition: 'center, center',
            backgroundRepeat: 'no-repeat, no-repeat',
            maskImage: 'radial-gradient(circle, rgba(0,0,0,.5) 0%, rgba(0,0,0,0) 100%)'
          }}
        ></Box>
      </Stack>
      <Stack id="discover" sx={{ position: 'relative' }} gap={5} className="withPadding">
        <div>
          <h2>Discover Our Process</h2>
          <Box className="overflowSlide">
            <ResponsiveCardSwiper />
          </Box>
        </div>
        <Divider />
        <div>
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
        </div>
        <Divider />
        <div>
          <h2>Good Photo Example</h2>
          <ImageList cols={2} gap={8} sx={{ mt: 2 }}>
            <ImageListItem>
              <img style={{ borderRadius: 5 }} src={`/assets/good1.jpg`} loading="lazy" />
            </ImageListItem>
            <ImageListItem>
              <img style={{ borderRadius: 5 }} src={`/assets/good2.jpg`} loading="lazy" />
            </ImageListItem>
          </ImageList>
        </div>
        <div>
          <h2>Bad Photo Example</h2>
          <ImageList cols={2} gap={8} sx={{ mt: 2 }}>
            <ImageListItem>
              <img style={{ borderRadius: 5 }} src={`/assets/bad1.jpg`} loading="lazy" />
            </ImageListItem>
            <ImageListItem>
              <img style={{ borderRadius: 5 }} src={`/assets/bad2.jpg`} loading="lazy" />
            </ImageListItem>
          </ImageList>
        </div>
      </Stack>
    </>
  );
};

export default InformationPage;
