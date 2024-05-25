'use client';

// import modules
import React from 'react';
import { Box, Container, Stack, Toolbar } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { ContentSignUpComponent, WrapperSignUpComponent } from '@/components/pages/auth/signup/content';
import { CaretRight, ShoppingCart } from '@phosphor-icons/react';

const MomentPage = () => {
  return (
    <Box className="withPadding">
      <Toolbar />
      <Box className="contentHeader"></Box>
      <Box className="contentWrapper">
        <Grid container spacing={3}>
          <Grid item xs={6}>
            <Stack justifyContent={'center'} alignContent={'center'}>
              <img
                src={`https://customer-api-files.s3.ap-southeast-3.amazonaws.com/hwmomentv2/2024/May/23/sX3NCsV8c4fe637a-0ef7-47cd-8a01-715a7ec356e5.jpg?w=248&fit=crop&auto=format`}
                loading="lazy"
              />
            </Stack>
          </Grid>
          <Grid item xs={6}>
            <Box className="cardComponent" sx={{ padding: '30px !important' }}>
              <h2>Checkout</h2>
              <Stack
                className="btnContent withBg"
                flexDirection={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <Stack flexDirection={'row'} alignItems={'center'}>
                  <ShoppingCart size={36} color="#ffffff" weight="fill" />
                  <Stack ml={2} flexDirection={'column'}>
                    <h3>IDR50,000</h3>
                    <p>Direct checkout this photo</p>
                  </Stack>
                </Stack>
                <CaretRight size={20} color="#FFC90D" />
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default MomentPage;
