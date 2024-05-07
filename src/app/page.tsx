'use client';

import Image from 'next/image';
import { Box, Button, Container, Link, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import styles from './page.module.css';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Home() {
  return (
    <Box className="bg-carousel" position="relative">
      <Swiper
        spaceBetween={30}
        effect={'fade'}
        autoplay={{ delay: 5000 }}
        loop={true}
        pagination={true}
        modules={[EffectFade, Autoplay, Pagination]}
      >
        <SwiperSlide>
          <Image
            src={'/assets/background/landing1.jpeg'}
            alt=""
            fill
            style={{ opacity: 0.6 }}
            objectPosition="-20vw center"
            objectFit="cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={'/assets/background/landing2.jpeg'}
            alt=""
            fill
            style={{ opacity: 0.6 }}
            objectPosition="-20vw center"
            objectFit="cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={'/assets/background/landing3.jpeg'}
            alt=""
            fill
            style={{ opacity: 0.6 }}
            objectFit="cover"
            objectPosition="-20vw center"
          />
        </SwiperSlide>
      </Swiper>
      <Box className="content-wrapper">
        <Container className="containerPrimary" maxWidth="xl">
          <Stack spacing={2} className="stackPrimary">
            <Box className="logoContainer">
              <Image src={'/assets/logo.png'} width={393.03} height={62} alt="logo" />
            </Box>
            <Box className="cardPrimary overlay">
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
              >
                Get Started
              </Button>
              <p style={{ fontSize: 12, textAlign: 'center' }}>
                Already have FlyHWG account? <Link className="link-color">Sign In</Link>
              </p>
            </Box>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
