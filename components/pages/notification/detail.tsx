/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
'use client';

// import modules
import React from 'react';
import { Box, Grid, Stack, IconButton, SelectChangeEvent, Typography, Link } from '@mui/material';
import Image from 'next/image';
import { Circle, CheckCircle, CaretLeft } from '@phosphor-icons/react';

import { useRouter } from 'next/navigation';
import { ArrowBackIosNewOutlined } from '@mui/icons-material';
import { url } from 'inspector';

interface NotificationDetailProps {}

const NotificationDetail: React.FC<NotificationDetailProps> = props => {
  const router = useRouter();
  const img = true;

  return (
    <Box className={img ? 'withPadding notifPage withImg' : 'withPadding notifPage'}>
      {img ? (
        <Box className="imgWrap">
          <img src="https://s3-alpha-sig.figma.com/img/ef6d/4da2/7c8ceb9bbb5d2c72a6a119f38328c9d7?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Yg~LfbwkV9Q6kXEYiGLye9WyxD29-DyKd72fS~3Bt3K5TUbGIUrNNGfbmOjuIVg762XCKcF5G5gjZVkWgvPhS3jlnj3vLpFYOWi~5JF0mnJ6CKDT85i8Oh7g4wPmJezXU0hmfWO-~SDuMEVWtLbclDPGKQNzjyrSvBY7nkbFGHzBFB5EAV3Kifc1qdXMbPZ82a289vvzD1F7kaH~lI4WT2jS92IRhgjDpPtz75gmC72M703TdzJXobcuzLGvlejt9m3s2F-2DQIkxUKfRf6I1tWgugn1yRaa2OAllbJB9V7YPz4w4jdBRZlmUc86ggvAVCnuyWAduyHdPP2p13gVXw__" />
        </Box>
      ) : null}
      <Stack
        mt={6}
        mb={8}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <Link className="linkBack" onClick={() => router.back()} mb={0.5}>
          <ArrowBackIosNewOutlined sx={{ fontSize: '12px', color: 'white' }} />
          <span style={{ color: 'white' }}>Back</span>
        </Link>
        <h2></h2>
        <Box width={32}></Box>
      </Stack>
      <Box className="notifContent">
        <h1 style={{ textTransform: 'none', fontWeight: 600 }}>Welcome to the Community!</h1>
        <Typography mt={1} mb={6} fontSize={16} color={'#515151'} component={'h6'}>
          Last updated: April 29, 2024
        </Typography>
        <Typography mb={4} component={'p'} gutterBottom fontSize={18} lineHeight={'32px'} fontWeight={300}>
          We're thrilled to have you on board! As you embark on your journey with us, you're joining a vibrant community
          of passionate photographers, adventurers, and storytellers from around the world.
        </Typography>
        <Typography mb={4} component={'p'} gutterBottom fontSize={18} lineHeight={'32px'} fontWeight={300}>
          At Holymoment, we believe that every moment is an opportunity to create something special. Whether you're
          capturing the beauty of nature, the joy of family gatherings, or the excitement of new adventures, your photos
          have the power to inspire, connect, and make a difference.
        </Typography>
        <Typography mb={4} component={'p'} gutterBottom fontSize={18} lineHeight={'32px'} fontWeight={300}>
          Here, you'll find a supportive and creative environment where you can share your unique perspective, learn
          from others, and grow as a photographer. From breathtaking landscapes to intimate portraits, from candid
          snapshots to carefully composed masterpieces, every photo has a story to tell, and we can't wait to hear
          yours.
        </Typography>
      </Box>
    </Box>
  );
};

export default NotificationDetail;
