'use client';

// import modules
import React from 'react';
import { Box, Stack, Divider } from '@mui/material';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import NotificationList from './list';

interface NotificationContentProps {}

const NotificationContent: React.FC<NotificationContentProps> = props => {
  const router = useRouter();

  return (
    <>
      <Box mb={8}>
        <h1>Notification</h1>
      </Box>
      <Stack divider={<Divider />} flexDirection={'column'} gap={4}>
        <NotificationList />
        <NotificationList />
        <NotificationList />
        <NotificationList />
      </Stack>
    </>
  );
};

export default NotificationContent;
