'use client';
// import modules
import React from 'react';
import NotificationDetail from '@/components/pages/notification/detail';
import { INotification } from '@/libs/interfaces/common';
import { Box, Container, CircularProgress } from '@mui/material';
import NoNotificationComponent from '@/components/pages/photographer/notification/noNotification';
import { notificationIdService } from '@/libs/services';

// import context
import { StoreContext } from '@/contexts/context';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface NotificationDetailPageProps {
  params: {
    id: string;
  };
}

const NotificationDetailPage: React.FC<NotificationDetailPageProps> = props => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [notificationData, setNotificationData] = React.useState<INotification | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const res = await notificationIdService(props.params.id);

        if (!res.isSuccess) {
          throw new Error(res.message);
        }

        if (res.data?.notificationDetail) {
          setNotificationData(res.data.notificationDetail);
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
        }, 1000);
      }
    };

    fetchData();
  }, []);
  if (isLoading && !notificationData) {
    return (
      <Box className="withPadding" sx={{ minHeight: '100vh' }}>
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
          </Box>
        </Container>
      </Box>
    );
  }

  if (!isLoading && notificationData) {
    return <NotificationDetail data={notificationData} />;
  }

  if (!isLoading && !notificationData) {
    return <NoNotificationComponent />;
  }
};

export default NotificationDetailPage;
