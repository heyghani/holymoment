'use client';
// import modules
import React, { Suspense } from 'react';
import { Box, Container, Grid, Stack } from '@mui/material';

// import components
import NoNotificationComponent from '@/components/pages/photographer/notification/noNotification';
import NotificationContent from '@/components/pages/notification/content';

// import interfaces
import { INotificationList } from '@/libs/interfaces/common';

// import services
import { photographerNotifService } from '@/libs/services';

const PhotographerNotificationPage = () => {
  const [notificationList, setNotificationList] = React.useState<INotificationList | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchData() {
      const dataNotification = await photographerNotifService();

      if (dataNotification.data?.notification) {
        setNotificationList(dataNotification.data?.notification);
      }

      setIsLoading(false);
    }
    fetchData();
  }, []);

  return (
    <Box className="withPadding" sx={{ minHeight: '100vh' }}>
      <Stack mt={6} mb={4}>
        <h1>NOTIFICATIONS</h1>
      </Stack>
      <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}>
        <Suspense fallback={<div></div>}>
          {!isLoading && notificationList && notificationList.notification.length > 0 ? (
            <NotificationContent />
          ) : (
            <NoNotificationComponent />
          )}
        </Suspense>
      </Container>
    </Box>
  );
};

export default PhotographerNotificationPage;
