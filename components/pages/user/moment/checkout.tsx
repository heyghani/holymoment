/* eslint-disable @next/next/no-img-element */
'use client';
// import modules
import React from 'react';
import { Avatar, Box, Button, Divider, IconButton, Link, Stack, Radio, ButtonBase, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { Circle, CheckCircle, CaretRight, CaretLeft, ShoppingCart } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import services
import { cartService } from '@/libs/services';

// import utils
import { encryptUtils, dateUtils, numberUtils, localStorageUtils } from '@/utils';

// import interfaces
import { IPhotoData } from '@/libs/interfaces/user';
import { IResponseCart } from '@/libs/interfaces/common';

// import context
import { StoreContext } from '@/contexts/context';
import { ICartPhotos } from '@/libs/interfaces/cart';
import { IResponseReportContent } from '@/libs/interfaces/common';
import { IPhoto } from '@/libs/interfaces/user';
import ModalDiscount from '@/components/pages/user/discount/modalDiscount';

interface DirectCheckoutContentProps {
  searchParams?: string;
  photo: IPhoto;
  cart?: IResponseCart;
}

const DirectCheckoutContent: React.FC<DirectCheckoutContentProps> = props => {
  const { searchParams, photo, cart } = props;

  const router = useRouter();
  const { state, actions } = React.useContext(StoreContext);
  const [planType, setPlanType] = React.useState<string>('');
  const paid = cart?.paid_photos.reduce((sum, item) => sum + item.photo.price, 0) || 0;
  const [openModal, setOpenModal] = React.useState<{ open: boolean; type: 'success' | 'failed' }>({
    open: false,
    type: 'failed'
  });

  const handleCloseModal = () => {
    setOpenModal({ open: false, type: 'success' });
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPlanType(event.target.value);
  };

  const handleCart = async () => {
    try {
      const cartStorage = localStorageUtils.get('cartPhotos') || [];
      const isSelected = cartStorage.some((cart: ICartPhotos) => cart.photoId === photo.photo.id);
      if (isSelected) {
        const result = cartStorage.filter((cart: ICartPhotos) => cart.photoId !== photo.photo.id);
        localStorageUtils.set('cartPhotos', [...result, { plan_type: planType || null, photoId: photo.photo.id }]);
      }

      if (!isSelected) {
        localStorageUtils.set('cartPhotos', [...cartStorage, { plan_type: planType || null, photoId: photo.photo.id }]);
      }

      if (!photo.is_at_cart) {
        const response = await cartService.addPhoto({ photo_ids: [photo.photo.id] });
        if (!response.isSuccess) {
          throw new Error(response.message || 'Oops! Something went wrong');
        }
      }
    } catch (error: any) {
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: error.message || '',
        type: 'warning',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
    } finally {
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: '1 moment has been added to your cart',
        type: 'info',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
      router.push(`/user`);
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
        <Box />
      </Stack>
      <Box mt={8} className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item md={12} lg={7}>
            <Stack justifyContent={'center'} alignContent={'center'}>
              <Box position={'relative'} width={'100%'}>
                <img
                  src={photo.photo.url}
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
                      {cart?.free_photos.length || 0} Free Photos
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
        <Grid mt={4} mb={{ xs: 12, sm: 4 }} container spacing={3}>
          <Grid item md={12} lg={7}>
            <h4 className="photoTitle">{photo.photo.location || ''}</h4>
            <h4 className="photoSubtitle">{dateUtils(photo.photo.date_taken, 'MMMM DD, YYYY')}</h4>
            <p className="label" style={{ marginTop: 30 }}>
              Something wrong on this photo?{' '}
              <Link
                color="primary"
                onClick={() => {
                  router.push(`/user/moment/report/${photo.photo.id}?detail=${searchParams}`);
                }}
              >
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
                  src={photo.photo.photographer.profile_image}
                />
                <Stack ml={2} flexDirection={'column'}>
                  <h3 style={{ fontSize: 18, fontWeight: 500 }}>{photo.photo.photographer.name}</h3>
                  <p style={{ color: '#8D8D8D', fontSize: 16 }}>@{photo.photo.photographer.username}</p>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Box>
      <ModalDiscount open={openModal.open} handleClose={handleCloseModal} />
    </Box>
  );
};

export default DirectCheckoutContent;
