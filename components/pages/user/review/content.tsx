'use client';

// import modules
import React from 'react';
import { Box, Button, ButtonBase, Divider, IconButton, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { CaretRight, CaretLeft, ShoppingCart } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import interface
import { IPromos, IResponseCart } from '@/libs/interfaces/common';

// import utils
import { localStorageUtils, numberUtils } from '@/utils';
import ModalDiscount from '../discount/modalDiscount';

// import services
import { cartService } from '@/libs/services';

import { useCleverTap } from '@/hooks/useClevertap';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface ReviewContentProps {
  cart?: IResponseCart;
}

const ReviewContent: React.FC<ReviewContentProps> = props => {
  const dispatch = useAppDispatch();
  const { captureEvent } = useCleverTap();
  const router = useRouter();
  const [isPredefinePromo, setIsPredefinePromo] = React.useState(false);
  const [cart, setCart] = React.useState(props.cart);
  const [promoCode, setPromoCode] = React.useState<string>('');
  const paid = props.cart?.paid_photos.reduce((sum, item) => sum + item.photo.price, 0) || 0;

  const [openModal, setOpenModal] = React.useState<{ open: boolean; type: 'success' | 'failed' }>({
    open: false,
    type: 'failed'
  });

  React.useEffect(() => {
    localStorageUtils.remove('promo_code');
    fetchData();
  }, []);

  const handleCloseModal = () => {
    setOpenModal({ open: false, type: 'success' });
  };

  const fetchData = async (promo_code?: string) => {
    const predefinePromo = await fetchPrePromoCode();

    try {
      const discount_code = promo_code || predefinePromo || '';

      if (predefinePromo == discount_code) {
        setIsPredefinePromo(true);
      }

      setPromoCode(discount_code);
      const response = await cartService.getCurrentCart({ promo_code: discount_code });
      const { data } = response;
      setCart(data?.cart);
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
    }
  };

  const fetchPrePromoCode = async () => {
    try {
      const response = await cartService.preDefinedPromo();

      if (response.data?.code! != null) {
        // console.log(response.data?.code!, 'predefine-promocode')
        return response.data?.code!;
      }
    } catch (error: any) {}

    return null;
  };

  const handlePreCheckPayment = async () => {
    try {
      const body: { promo_code?: string } = {};
      if (promoCode) body.promo_code = promoCode;
      const response = await cartService.preCheckPayment(body);
      const { data, isSuccess } = response;

      if (!response.isSuccess) {
        throw new Error(response.message || 'Oops! Something went wrong');
      }

      if (isSuccess) {
        localStorageUtils.remove('selected_cart');
        captureEvent('Payment confirmed', {
          Method: 'User placed order',
          Status: 'Order confirmed'
        });
        if (data?.preCheckPayment?.bypass_payment) {
          router.push(`/user/orderplaced?session_id=${data.preCheckPayment.session_id}`);
          return;
        }

        router.push(`/user/payment`);
      }
    } catch (error: any) {
      captureEvent('Payment confirmed', {
        Method: 'User placed order',
        Status: 'Order failed to confirm'
      });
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
    }
  };

  const ButtonSubmit = () => {
    return (
      <React.Fragment>
        <Button color="primary" variant="contained" className="btn btnPrimary" onClick={handlePreCheckPayment}>
          Place Order
        </Button>
      </React.Fragment>
    );
  };

  const TotalPayment = () => {
    return (
      <React.Fragment>
        <Box className={'totalComponent'}>
          <Typography noWrap component="p">
            Total Payment
          </Typography>
          <Typography noWrap component="h3" fontWeight={700} gutterBottom>
            {cart?.total !== undefined && cart.total <= 0 ? 'Free' : `IDR${numberUtils(cart?.total || 0, ',')}`}
          </Typography>
        </Box>
      </React.Fragment>
    );
  };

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
              {cart?.photos.map(item => {
                if (item.status > 0) {
                  return (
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
                          {item.status == 1 ? 'Free Photos' : `Premium - IDR${numberUtils(item.photo.price, ',')}`}
                        </Typography>
                      </Box>
                    </Stack>
                  );
                }
                return null;
              })}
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
                      {cart?.paid_photos.length || 0} Paid Photos
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    {paid <= 0 ? 'Free' : `IDR${numberUtils(paid || 0, ',')}`}
                  </Typography>
                </Stack>
                {cart?.taxes.map(tax => {
                  let totalPaid: number = 0;
                  if (tax.discount_type == 'Percentage') {
                    const taxPercentage = parseFloat(tax.value) / 100;
                    totalPaid = paid * taxPercentage;
                  }

                  if (tax.discount_type == 'FixPrice') totalPaid = tax.raw_value;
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
                  let totalPaid: number = 0;
                  if (promo.discount_type == 'Percentage') {
                    const discountPercentage = parseFloat(promo.value) / 100;
                    totalPaid = paid * discountPercentage;
                  }

                  if (promo.discount_type == 'FixPrice') totalPaid = promo.raw_value;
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
                          CODE: {isPredefinePromo ? promo.name : promo.code}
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
                className="btnContent withBg btnDiscount"
                flexDirection={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <ButtonBase
                  onClick={() => {
                    setOpenModal({ open: true, type: 'success' });
                  }}
                >
                  <Stack flexDirection={'row'} alignItems={'center'}>
                    <Box component="img" src={'/assets/discount.png'} alt="" width={36} height={36} />
                    <Stack ml={2} flexDirection={'column'} alignItems={'flex-start'}>
                      <h4>HAVE DISCOUNT CODE?</h4>
                      <p>Click to apply</p>
                    </Stack>
                  </Stack>
                </ButtonBase>
                <CaretRight size={20} color="#FFC90D" />
              </Stack>
              <Box className="mobileHidden" mt={4}>
                <TotalPayment />
              </Box>
              <Box className="mobileHidden" mt={4}>
                <ButtonSubmit />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <Stack className="btnCheckoutMobile" flexDirection={'row'} justifyContent={'space-between'}>
        <TotalPayment />
        <ButtonSubmit />
      </Stack>
      <ModalDiscount open={openModal.open} handleClose={handleCloseModal} cart={cart} fetchCurrentCart={fetchData} />
    </>
  );
};

export default ReviewContent;
