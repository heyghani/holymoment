'use client';
// import modules
import React, { Suspense } from 'react';
import { Box, CircularProgress, Container, Grid, Stack } from '@mui/material';
import { useInView } from 'react-intersection-observer';

// import components
import NoNotificationComponent from '@/components/pages/photographer/notification/noNotification';
import NotificationContent from '@/components/pages/notification/content';

// import interfaces
import { INotificationList } from '@/libs/interfaces/common';

// import services
import { notificationService, photographerNotifService } from '@/libs/services';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

const NotificationPage = () => {
  const dispatch = useAppDispatch();

  const [isLoading, setIsLoading] = React.useState(true);
  const [bottomList, setBottomList] = React.useState<boolean>(false);
  const [firstLoad, setFirstLoad] = React.useState<boolean>(false);
  const [ref, inView] = useInView({ threshold: 1, rootMargin: '100px' });
  const [pageData, setPageData] = React.useState<INotificationList>({
    notification: [],
    page: 0,
    lastPage: 1,
    total: 0
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const { page } = pageData;
      const nextPage = page + 1;
      const res = await notificationService(nextPage);

      if (!res.isSuccess) {
        throw new Error(res.message);
      }

      if (res.data?.notification) {
        setPageData({
          notification: [...pageData.notification, ...res.data.notification.notification],
          page: res.data.notification?.page!,
          lastPage: res.data.notification?.lastPage!,
          total: res.data.notification?.total!
        });
      }
    } catch (error: any) {
      dispatch(
        updateNotification({
          show: true,
          message: error.message || '',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    } finally {
      setTimeout(() => {
        setIsLoading(false);
        if (!firstLoad) {
          setFirstLoad(true);
        }
      }, 1000);
    }
  };

  React.useEffect(() => {
    if (inView && pageData.page + 1 <= pageData.lastPage) {
      fetchData();
    }

    if (inView && pageData.page + 1 > pageData.lastPage) {
      dispatch(
        updateNotification({
          show: true,
          message: 'Oops! That we have for now',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
      setBottomList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (isLoading && !firstLoad) {
    return (
      <Box className="withPadding" sx={{ minHeight: '100vh' }}>
        <Stack mt={6} mb={6}>
          <h1>NOTIFICATION</h1>
        </Stack>
        <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              height: '150px',
              mt: 5
            }}
          >
            <CircularProgress />
            <div ref={ref} style={{ height: '1px', display: bottomList ? 'none' : 'block' }} />
          </Box>
        </Container>
      </Box>
    );
  }

  if (!isLoading && pageData.page == 1 && pageData.notification.length == 0) {
    return <NoNotificationComponent />;
  }

  return (
    <Box className="withPadding notificationPage" sx={{ minHeight: '100vh' }}>
      <Stack mt={6} mb={6}>
        <h1>NOTIFICATION</h1>
      </Stack>
      <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}>
        <NotificationContent
          loading={isLoading}
          page={pageData.page}
          data={pageData.notification}
          pageRef={ref}
          bottomList={bottomList}
        />
      </Container>
    </Box>
  );
};

export default NotificationPage;
