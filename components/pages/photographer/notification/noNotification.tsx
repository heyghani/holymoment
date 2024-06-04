'use client';
import React from 'react';
import Image from 'next/image';
import { Box, Grid } from '@mui/material';

const NoNotificationComponent = () => {
  return (
    <Grid container>
      <Grid item xs={12} sx={{ height: '20vh' }}></Grid>
      <Grid
        item
        xs={12}
        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3 }}
      >
        <Image src={'/assets/EmptyStateNotification.png'} width={137.74} height={143} alt="center" priority={true} />
        <Box maxWidth={550} sx={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: 1 }}>No notification yet</h2>
          <p>
            Looks like you don&apos;t have any notifications at the moment. <br />
            Check back later for updates or explore more of our app&apos;s features.
          </p>
        </Box>
      </Grid>
      <Grid item xs={12} sx={{ height: '20vh' }}></Grid>
    </Grid>
  );
};

export default NoNotificationComponent;
