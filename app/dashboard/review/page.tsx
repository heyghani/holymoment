'use client';

// import modules
import React from 'react';
import Image from 'next/image';
import {
  Avatar,
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  FormControl,
  IconButton,
  Link,
  MenuItem,
  Select,
  Stack,
  Toolbar,
  Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { ContentSignUpComponent, WrapperSignUpComponent } from '@/components/pages/auth/signup/content';
import { Circle, CheckCircle, CaretRight, CaretLeft, ShoppingCart } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

const CartPage = () => {
  const router = useRouter();
  const items = [1, 2, 3, 4, 5];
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
        <h2>Review Payment</h2>
        <Box width={32}></Box>
      </Stack>
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'}>
        <Box className="active" />
        <Box className="active" />
        <Box />
      </Stack>
      <Box mt={8} className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item xs={7}>
            <Stack divider={<Divider />} flexDirection={'column'} gap={3}>
              {items.map(item => (
                <Stack key={item} className="cartList" flexDirection={'row'} alignItems={'center'} gap={4}>
                  <Checkbox
                    icon={<Circle size={32} color="#ffffff" weight="light" />}
                    checkedIcon={<CheckCircle size={32} color="#FFC90D" weight="light" />}
                  />
                  <img
                    src={
                      'https://customer-api-files.s3.ap-southeast-3.amazonaws.com/hwmomentv2/2024/May/23/sX3NCsV8c4fe637a-0ef7-47cd-8a01-715a7ec356e5.jpg?w=248&fit=crop&auto=format'
                    }
                    alt=""
                  />
                  <Box>
                    <Typography noWrap component="h4" fontWeight={700}>
                      DSC00132.jpg
                    </Typography>
                    <Typography noWrap component="p" gutterBottom>
                      HW Helen’s Night Mart
                    </Typography>
                    <Typography noWrap component="p" gutterBottom>
                      By @jktnightphotos
                    </Typography>
                    <Typography noWrap mt={2}>
                      Premium - IDR250,000
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={5}>
            <Box className="cardComponent" sx={{ gap: '0px !important' }}>
              <h2>Checkout</h2>
              <Stack mt={4} divider={<Divider />} flexDirection={'column'} gap={3}>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Sub Total
                    </Typography>
                    <Typography noWrap component="p">
                      2 Free Photos
                    </Typography>
                    <Typography noWrap component="p">
                      2 Paid Photos
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    IDR400,000
                  </Typography>
                </Stack>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Tax
                    </Typography>
                    <Typography noWrap component="p">
                      10% VAT
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    IDR400,000
                  </Typography>
                </Stack>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Discount
                    </Typography>
                    <Typography noWrap component="p">
                      CODE: HWG100K
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    - IDR100,000
                  </Typography>
                </Stack>
              </Stack>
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
                    <h4>HAVE DISCOUNT CODE?</h4>
                    <p>Click to apply</p>
                  </Stack>
                </Stack>
                <CaretRight size={20} color="#FFC90D" />
              </Stack>

              <Button
                color="primary"
                sx={{ mt: 5, mb: 0.5 }}
                variant="contained"
                className="btn btnPrimary"
                onClick={() => router.push(`/dashboard/payment`)}
              >
                Place Order
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default CartPage;
