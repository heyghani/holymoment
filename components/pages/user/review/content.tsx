'use client';

// import modules
import React from 'react';
import { Box, Button, Divider, IconButton, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { CaretRight, CaretLeft, ShoppingCart } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import interface
import { IResponseCart } from '@/libs/interfaces/common';

// import utils
import { numberUtils } from '@/utils';

interface ReviewContentProps {
  cart?: IResponseCart;
}

const ReviewContent: React.FC<ReviewContentProps> = props => {
  const { cart } = props;
  const router = useRouter();
  const paid = cart?.paid_photos.reduce((sum, item) => sum + item.photo.price, 0) || 0;

  return (
    <>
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
          <Grid item md={12} lg={7} maxWidth={'100vw'}>
            <Stack divider={<Divider />} flexDirection={'column'} gap={3}>
              {cart?.free_photos.map(item => (
                <Stack key={item.photo_id} className="cartList" flexDirection={'row'} alignItems={'center'} gap={4}>
                  <img src={item.photo.url} alt="" />
                  <Box maxWidth={'50%'} className="cartListDetail">
                    <Typography noWrap component="h4" fontWeight={700}>
                      {item.photo.filename}
                    </Typography>
                    <Typography noWrap component="p" gutterBottom>
                      {item.photo.location}
                    </Typography>
                    <Typography noWrap component="p" gutterBottom>
                      By @{item.photo.photographer.username}
                    </Typography>
                    <Typography noWrap mt={2}>
                      {'Free Photos'}
                    </Typography>
                  </Box>
                </Stack>
              ))}
              {cart?.paid_photos.map(item => (
                <Stack key={item.photo_id} className="cartList" flexDirection={'row'} alignItems={'center'} gap={4}>
                  <img src={item.photo.url} alt="" />
                  <Box maxWidth={'50%'} className="cartListDetail">
                    <Typography noWrap component="h4" fontWeight={700}>
                      {item.photo.filename}
                    </Typography>
                    <Typography noWrap component="p" gutterBottom>
                      {item.photo.location}
                    </Typography>
                    <Typography noWrap component="p" gutterBottom>
                      By @{item.photo.photographer.username}
                    </Typography>
                    <Typography noWrap mt={2}>
                      {`Premium - IDR${numberUtils(item.photo.price, ',')}`}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Grid>
          <Grid item md={12} lg={5} width={'100vw'} className="summaryCard">
            <Box className="cardComponent" sx={{ gap: '0px !important' }}>
              <h2>Checkout</h2>
              <Stack mt={4} divider={<Divider />} flexDirection={'column'} gap={3}>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Sub Total
                    </Typography>
                    <Typography noWrap component="p">
                      {cart?.free_photos.length || 0} Free Photos
                    </Typography>
                    <Typography noWrap component="p">
                      {cart?.free_photos.length || 0} Paid Photos
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    IDR{numberUtils(paid || 0, ',')}
                  </Typography>
                </Stack>
                {cart?.taxes.map(tax => {
                  const taxPercentage = parseFloat(tax.value) / 100;
                  const totalPaid: number = paid * taxPercentage;
                  return (
                    <Stack key={tax.id} flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                      <Box>
                        <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                          Tax
                        </Typography>
                        <Typography noWrap component="p">
                          {tax.value + ' ' + tax.name}
                        </Typography>
                      </Box>
                      <Typography noWrap component="h3">
                        IDR{numberUtils(totalPaid, ',')}
                      </Typography>
                    </Stack>
                  );
                })}
                {cart?.promos.map(promo => {
                  const discountPercentage = parseFloat(promo.value) / 100;
                  const totalPaid: number = paid * discountPercentage;
                  return (
                    <Stack
                      key={promo.code}
                      flexDirection={'row'}
                      justifyContent={'space-between'}
                      alignItems={'flex-end'}
                    >
                      <Box>
                        <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                          Discount
                        </Typography>
                        <Typography noWrap component="p">
                          CODE: {promo.code}
                        </Typography>
                      </Box>
                      <Typography noWrap component="h3">
                        - IDR{numberUtils(totalPaid, ',') || ''}
                      </Typography>
                    </Stack>
                  );
                })}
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
                className="btn btnPrimary mobileHidden"
                onClick={() => router.push(`/user/payment`)}
              >
                Place Order
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <Stack className="btnCheckoutMobile" flexDirection={'row'} justifyContent={'space-between'}>
        <Box>
          <Typography noWrap component="p">
            Total Payment
          </Typography>
          <Typography noWrap component="h3">
            IDR{numberUtils(cart?.total_price || 0, ',')}
          </Typography>
        </Box>
        <Button
          color="primary"
          variant="contained"
          className="btn btnPrimary "
          onClick={() => router.push(`/user/payment`)}
        >
          Place Order
        </Button>
      </Stack>
    </>
  );
};

export default ReviewContent;
