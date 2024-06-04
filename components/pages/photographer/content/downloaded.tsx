'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Grid, IconButton, Typography } from '@mui/material';
import { CaretLeft } from '@phosphor-icons/react';

const DownloadContentComponent = () => {
  const router = useRouter();
  return (
    <Grid container>
      <Grid item xs={12}>
        <Button startIcon={<CaretLeft size={16} />}>Back</Button>
      </Grid>
    </Grid>
  );
};

export default DownloadContentComponent;
