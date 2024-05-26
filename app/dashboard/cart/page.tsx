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
        <h2>Cart</h2>
        <Box width={32}></Box>
      </Stack>
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'}>
        <Box className="active" />
        <Box />
        <Box />
      </Stack>
      <Box mt={8} className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item xs={7}>
            <Typography ml={1} noWrap component="h3" color={'#8D8D8D'}>
              Your image will start downloading after payment process done
            </Typography>
            <Stack mt={4} mb={2} flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'}>
              <Stack gap={4} flexDirection={'row'} alignItems={'center'}>
                <Checkbox
                  icon={<Circle size={24} color="#ffffff" weight="light" />}
                  checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                />
                <Typography noWrap component="p">
                  Select All
                </Typography>
              </Stack>
              <Link color={'#8D8D8D'}>Edit</Link>
            </Stack>
            <Stack divider={<Divider />} flexDirection={'column'} gap={3}>
              {items.map(item => (
                <Stack key={item} className="cartList" flexDirection={'row'} alignItems={'center'} gap={4}>
                  <Checkbox
                    icon={<Circle size={24} color="#ffffff" weight="light" />}
                    checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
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
                    <FormControl sx={{ minWidth: 120 }} size="small">
                      <Select
                        value={''}
                        displayEmpty
                        // onChange={handleChange}
                      >
                        <MenuItem value="">Select Package</MenuItem>
                        <MenuItem value={'free'}>Free Photos</MenuItem>
                        <MenuItem value={'premium'}>Premium - IDR250,000</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={5}>
            <Box className="cardComponent" sx={{ gap: '0px !important' }}>
              <h2>Checkout</h2>
              <Stack mt={4} flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                <Box>
                  <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                    Total
                  </Typography>
                  <Typography noWrap component="p">
                    0 Paid Photos
                  </Typography>
                </Box>
                <Typography noWrap component="h3">
                  IDR400,000
                </Typography>
              </Stack>

              <Button
                color="primary"
                sx={{ mt: 5, mb: 0.5 }}
                variant="contained"
                className="btn btnPrimary"
                onClick={() => router.push(`/dashboard/review`)}
              >
                Checkout
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default CartPage;
