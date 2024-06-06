// import modules
import React from 'react';
import { Box, Stack, Toolbar } from '@mui/material';
import NotificationDetail from '@/components/pages/notification/detail';

interface NotificationDetailPageProps {}

const NotificationDetailPage: React.FC<NotificationDetailPageProps> = async props => {
  return <NotificationDetail />;
};

export default NotificationDetailPage;
