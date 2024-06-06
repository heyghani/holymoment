// import modules
import React from 'react';
import { Box, Stack, Toolbar } from '@mui/material';
import NotificationContent from '@/components/pages/notification/content';

interface NotificationPageProps {}

const NotificationPage: React.FC<NotificationPageProps> = async props => {
  return (
    <Box className="withPadding">
      <Toolbar />
      <NotificationContent />
    </Box>
  );
};

export default NotificationPage;
