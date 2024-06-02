'use client';
import React from 'react';
import Image from 'next/image';
import { AppBar, Box, Container, ListItemIcon, Stack, Toolbar } from '@mui/material';

const NoMobileComponent = () => {
  return (
    <Box sx={{ display: { xs: 'flex', sm: 'none' } }}>
      <AppBar
        position="fixed"
        sx={{
          display: { xs: 'block', sm: 'none' },
          background: 'none!important',
          border: 'none!important',
          boxShadow: 'none!important'
        }}
      >
        <Toolbar>
          <ListItemIcon>
            <Image width={176.23} height={28} alt="icon" src={'/assets/logo.png'} />
          </ListItemIcon>
        </Toolbar>
      </AppBar>
      <Container className="contentDashboard" maxWidth={false} sx={{ p: '0 !important' }}>
        <Box className="statusOverlay notDetected"></Box>
        <Stack
          className="conditinalContent"
          height={'100vh'}
          textAlign={'center'}
          justifyContent="center"
          alignItems="center"
        >
          <Image src={'/assets/AccessDenied.png'} width={268.8} height={220} alt="center" priority={true} />
          <Box maxWidth={550} mt={8} mx={3}>
            <h2 style={{ marginBottom: 1 }}>PLEASE ACCESS VIA DESKTOP</h2>
            <p>
              Our photographer site is optimized for desktop use only. Please access it using a desktop browser for the
              best experience.
            </p>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default NoMobileComponent;
