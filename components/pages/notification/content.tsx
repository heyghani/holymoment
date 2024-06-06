'use client';

// import modules
import React from 'react';
import { Box, Stack, Divider, CircularProgress } from '@mui/material';
import NotificationList from './list';
import { INotification } from '@/libs/interfaces/common';

interface NotificationContentProps {
  page: number;
  loading: boolean;
  data: INotification[];
  bottomList: boolean;
  pageRef: (node?: Element | null | undefined) => void;
}

const NotificationContent: React.FC<NotificationContentProps> = props => {
  return (
    <>
      <Stack divider={<Divider />} flexDirection={'column'} gap={4}>
        {props.data.map((item: INotification, index: number) => (
          <NotificationList key={item.id} data={item} />
        ))}
        {props.loading && props.data && props.data.length > 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              height: '150px'
            }}
          >
            <CircularProgress />
          </Box>
        ) : null}
        <div ref={props.pageRef} style={{ height: '1px', display: props.bottomList ? 'none' : 'block' }} />
      </Stack>
    </>
  );
};

export default NotificationContent;
