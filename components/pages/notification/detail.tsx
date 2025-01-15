/* eslint-disable @next/next/no-img-element */
'use client';

// import modules
import React from 'react';
import { Box, Stack, Typography, Link } from '@mui/material';
import { useRouter } from 'next/navigation';
import { ArrowBackIosNewOutlined } from '@mui/icons-material';
import { INotification } from '@/libs/interfaces/common';
import dayjs from 'dayjs';
interface NotificationDetailProps {
  data: INotification;
}

const NotificationDetail: React.FC<NotificationDetailProps> = props => {
  const { data } = props;
  const router = useRouter();

  return (
    <Box className={data.banner_image ? 'withPadding notifPage withImg' : 'withPadding notifPage'}>
      {data.banner_image ? (
        <Box className="imgWrap">
          <img src={data.banner_image} alt="" />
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
        <h1 style={{ textTransform: 'none', fontWeight: 600 }}>{data.title}</h1>
        <Typography mt={1} mb={6} fontSize={16} color={'#515151'} component={'h6'}>
          Last updated: {dayjs(data.created_at).format('MMMM DD, YYYY')}
        </Typography>
        <Typography mb={4} component={'p'} gutterBottom fontSize={18} lineHeight={'32px'} fontWeight={300}>
          {data.content}
        </Typography>
      </Box>
    </Box>
  );
};

export default NotificationDetail;
