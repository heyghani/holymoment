'use client';

// import modules
import React from 'react';
import { Avatar, Box, Button, Checkbox, Container, Divider, IconButton, Link, Stack, Toolbar } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { ContentSignUpComponent, WrapperSignUpComponent } from '@/components/pages/auth/signup/content';
import { Circle, CheckCircle, CaretRight, CaretLeft, ShoppingCart } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

const MomentPage = () => {
  const router = useRouter();

  return (
    <Box className="withPadding">
      <Stack
        mt={6}
        mb={4}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <IconButton aria-label="back" onClick={() => router.back()}>
          <CaretLeft size={24} />
        </IconButton>
        <h2>Details</h2>
        <Box width={32}></Box>
      </Stack>
      <Box className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item xs={7}>
            <Stack justifyContent={'center'} height={550} alignContent={'center'}>
              <Box position={'relative'} width={'100%'}>
                <img
                  src={`https://customer-api-files.s3.ap-southeast-3.amazonaws.com/hwmomentv2/2024/May/23/sX3NCsV8c4fe637a-0ef7-47cd-8a01-715a7ec356e5.jpg?w=248&fit=crop&auto=format`}
                  loading="lazy"
                  width={'100%'}
                />
                <div className="imgOverlay" />
              </Box>
            </Stack>
          </Grid>
          <Grid item xs={5}>
            <Box className="cardComponent" height={550} sx={{ gap: '0px !important' }}>
              <h2>Checkout</h2>
              <Stack
                mt={4}
                className="btnContent withBg"
                flexDirection={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <Stack flexDirection={'row'} alignItems={'center'}>
                  <ShoppingCart size={36} color="#ffffff" weight="fill" />
                  <Stack ml={2} flexDirection={'column'}>
                    <h4>IDR50,000</h4>
                    <p>Direct checkout this photo</p>
                  </Stack>
                </Stack>
                <CaretRight size={20} color="#FFC90D" />
              </Stack>
              <Divider sx={{ my: 4 }} />
              <Stack
                className="btnContent withBg"
                flexDirection={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{ borderBottomLeftRadius: '0 !important', borderBottomRightRadius: '0 !important' }}
              >
                <Stack flexDirection={'row'} alignItems={'center'}>
                  <Checkbox
                    icon={<Circle size={24} color="#ffffff" weight="light" />}
                    checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                  />
                  <Stack ml={2} flexDirection={'column'}>
                    <h4>Free Photos</h4>
                    <p>Download low-resolution with watermark</p>
                  </Stack>
                </Stack>
              </Stack>
              <Stack
                className="btnContent withBg"
                flexDirection={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{ borderTopLeftRadius: '0 !important', borderTopRightRadius: '0 !important' }}
              >
                <Stack flexDirection={'row'} alignItems={'center'}>
                  <Checkbox
                    icon={<Circle size={24} color="#ffffff" weight="light" />}
                    checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                  />
                  <Stack ml={2} flexDirection={'column'}>
                    <h4>Premium Photos</h4>
                    <p>Buy premium full resolution photos</p>
                  </Stack>
                </Stack>
              </Stack>
              <Button
                color="primary"
                sx={{ mt: 5, mb: 0.5 }}
                endIcon={<ShoppingCart weight="bold" />}
                variant="contained"
                className="btn btnPrimary"
              >
                Add to Cart
              </Button>
            </Box>
          </Grid>
        </Grid>
        <Grid mt={4} container spacing={3}>
          <Grid item xs={7}>
            <h4 className="photoTitle">HW Helen’s Night Mart</h4>
            <h4 className="photoSubtitle">December 12, 2023</h4>
            <p className="label" style={{ marginTop: 30 }}>
              Something wrong on this photo? <Link color="primary">Report Here</Link>
            </p>
          </Grid>
          <Grid item xs={5}>
            <h4>CAPTURED BY</h4>
            <Stack
              mt={2}
              className="btnContent"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <Avatar sx={{ width: 48, height: 48 }} alt="HolyCam Official" src="https://i.pravatar.cc/150?img=12" />
                <Stack ml={2} flexDirection={'column'}>
                  <h3 style={{ fontSize: 18, fontWeight: 500 }}>HolyCam Official</h3>
                  <p style={{ color: '#8D8D8D', fontSize: 16 }}>@holycam_jkt</p>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default MomentPage;
