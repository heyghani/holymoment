/* eslint-disable @next/next/no-img-element */
'use client';
// import modules
import React from 'react';
import { Avatar, Box, Button, Divider, IconButton, Link, Stack, ButtonBase, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { CaretRight, CaretLeft } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import services
import { cartService } from '@/libs/services';

// import utils
import { dateUtils, numberUtils, localStorageUtils } from '@/utils';

// import interfaces
import { IResponseDirectCheckout } from '@/libs/interfaces/common';

import { IDirectCheckoutPhoto, IPrecheckBodyPayment } from '@/libs/interfaces/cart';

import ModalDiscount from '@/components/pages/user/discount/modalDiscount';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface DirectCheckoutContentProps {
  cart?: IResponseDirectCheckout;
}

const DirectCheckoutContent: React.FC<DirectCheckoutContentProps> = props => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isPredefinePromo, setIsPredefinePromo] = React.useState(false);
  const paid = props.cart?.paid_photos.reduce((sum, item) => sum + item.photo.price, 0) || 0;
  const [cart, setCart] = React.useState(props.cart);
  const [promoCode, setPromoCode] = React.useState<string>('');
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

  const fetchPrePromoCode = async () => {
    try {
      const response = await cartService.preDefinedPromo();

      if (response.data?.code! != null) {
        const res = await cartService.checkPromo({ promo_code: response.data?.code! });
        if (res.isSuccess) {
          return res.data?.promo;
        }
      }
    } catch (error: any) {}

    return null;
  };

  const fetchData = async (promo_code?: string) => {
    const predefinePromo = await fetchPrePromoCode();

    try {
      const discount_code = promo_code || predefinePromo?.code || '';

      if (predefinePromo?.code == discount_code) {
        setIsPredefinePromo(true);
        localStorageUtils.set('promo_code', JSON.stringify(predefinePromo));
      }

      const body: IDirectCheckoutPhoto = {
        photo: cart?.paid_photos[0].photo.id || 0
      };
      setPromoCode(discount_code);
      if (discount_code) body.promo_code = discount_code;
      const response = await cartService.directCheckoutPhoto(body);
      const { data } = response;
      setCart(data?.direct_checkout);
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

  const handlePreCheckPayment = async () => {
    try {
      const body: IPrecheckBodyPayment = {
        session_id: cart?.session_id
      };
      if (promoCode) body.promo_code = promoCode;
      const response = await cartService.preCheckPayment(body);
      const { data, isSuccess } = response;

      if (!response.isSuccess) {
        throw new Error(response.message || 'Oops! Something went wrong');
      }

      if (isSuccess) {
        if (data?.preCheckPayment?.bypass_payment) {
          router.push(`/user/orderplaced?session_id=${data.preCheckPayment.session_id}`);
          return;
        }

        router.push(`/user/payment?id=${cart?.paid_photos[0].photo.id}&is_direct_checkout=true`);
      }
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
        <h2>Direct Checkout</h2>
        <Box width={32}></Box>
      </Stack>
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'}>
        <Box className="active" />
        <Box />
      </Stack>
      <Box mt={8} className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item md={12} lg={7}>
            <Stack justifyContent={'center'} alignContent={'center'}>
              <Box position={'relative'} width={'100%'}>
                <img
                  src={cart?.paid_photos[0].photo.url || ''}
                  loading="lazy"
                  width={'100%'}
                  onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
                  alt=""
                />
                <div className="imgOverlay" />
              </Box>
            </Stack>
          </Grid>
          <Grid item md={12} lg={5}>
            <Box className="cardComponent" sx={{ gap: '0px !important' }}>
              <h2>Order Summary</h2>
              <Stack mt={4} divider={<Divider />} flexDirection={'column'} gap={3}>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Sub Total
                    </Typography>
                    <Typography noWrap component="p">
                      {cart?.paid_photos.length || 0} Paid Photos
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    IDR{numberUtils(paid || 0, ',')}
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
                className="btnContent withBg"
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
                    <Stack ml={2} flexDirection={'column'} alignItems={'flex-start'} textAlign={'left'}>
                      <h4>HAVE DISCOUNT CODE?</h4>
                      <p>Click to apply</p>
                    </Stack>
                  </Stack>
                </ButtonBase>
                <CaretRight size={20} color="#FFC90D" />
              </Stack>

              <Button
                color="primary"
                sx={{ mt: 5, mb: 0.5 }}
                variant="contained"
                className="btn btnPrimary"
                onClick={handlePreCheckPayment}
              >
                Place Orders
              </Button>
            </Box>
          </Grid>
        </Grid>
        <Grid mt={4} mb={{ xs: 12, sm: 4 }} container spacing={3}>
          <Grid item md={12} lg={7}>
            <h4 className="photoTitle">{cart?.paid_photos[0].photo.location || ''}</h4>
            <h4 className="photoSubtitle">
              {cart && dateUtils(cart?.paid_photos[0].photo.date_taken, 'MMMM DD, YYYY')}
            </h4>
            <p className="label" style={{ marginTop: 30 }}>
              Something wrong on this photo?{' '}
              <Link color="primary" onClick={() => router.push(`/user/moment/report/${cart?.paid_photos[0].photo.id}`)}>
                Report Here
              </Link>
            </p>
          </Grid>
          <Grid item md={12} lg={5}>
            <h4>CAPTURED BY</h4>
            <Stack
              mt={2}
              className="btnContent"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <Avatar
                  sx={{ width: 48, height: 48 }}
                  alt="HolyCam Official"
                  src={cart?.paid_photos[0].photo.photographer.profile_image}
                />
                <Stack ml={2} flexDirection={'column'}>
                  <h3 style={{ fontSize: 18, fontWeight: 500 }}>{cart?.paid_photos[0].photo.photographer.name}</h3>
                  <p style={{ color: '#8D8D8D', fontSize: 16 }}>@{cart?.paid_photos[0].photo.photographer.username}</p>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Box>
      <ModalDiscount fetchCurrentCart={fetchData} open={openModal.open} handleClose={handleCloseModal} cart={cart} />
    </Box>
  );
};

export default DirectCheckoutContent;
