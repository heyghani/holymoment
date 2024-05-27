'use client';

// import modules
import React from 'react';
import { Avatar, Box, Button, Divider, IconButton, Link, Stack, Radio } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { Circle, CheckCircle, CaretRight, CaretLeft, ShoppingCart } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { localStorageUtils } from '@/utils';
import { ICartPhotos } from '@/libs/interfaces/cart';

// import utils
import { encryptUtils, dateUtils, numberUtils } from '@/utils';

// import interfaces
import { IPhotoData } from '@/libs/interfaces/user';

interface MomentPageProps {
  params: {
    id: number;
  };
  searchParams: {
    detail: string;
  };
}

const MomentPage: React.FC<MomentPageProps> = props => {
  const { params, searchParams } = props;
  const router = useRouter();
  const [planType, setPlanType] = React.useState<string>('');
  const photo: IPhotoData = JSON.parse(encryptUtils.decrypt(JSON.parse(searchParams.detail)));

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPlanType(event.target.value);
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
        <h2>Details</h2>
        <Box width={32}></Box>
      </Stack>
      <Box className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item xs={7}>
            <Stack justifyContent={'center'} height={550} alignContent={'center'}>
              <Box position={'relative'} width={'100%'}>
                <img
                  src={photo.url}
                  loading="lazy"
                  width={'100%'}
                  onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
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
                    <h4>IDR{numberUtils.formatPrice(photo.price, ',')}</h4>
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
                  <Radio
                    icon={<Circle size={24} color="#ffffff" weight="light" />}
                    checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                    checked={planType === 'free'}
                    onChange={handleChange}
                    value="free"
                    name="radio_plan_type"
                    inputProps={{ 'aria-label': 'Free' }}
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
                  <Radio
                    icon={<Circle size={24} color="#ffffff" weight="light" />}
                    checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                    checked={planType === 'paid'}
                    onChange={handleChange}
                    value="paid"
                    name="radio_plan_type"
                    inputProps={{ 'aria-label': 'Paid' }}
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
                onClick={() => {
                  const cartStorage = localStorageUtils.get('cartPhotos') || [];
                  const isSelected = cartStorage.some((cart: ICartPhotos) => cart.photoId === +params.id);
                  if (isSelected) {
                    const result = cartStorage.filter((cart: ICartPhotos) => cart.photoId !== +params.id);
                    localStorageUtils.set('cartPhotos', [
                      ...result,
                      { plan_type: planType || null, photoId: +params.id }
                    ]);
                  }

                  if (!isSelected) {
                    localStorageUtils.set('cartPhotos', [
                      ...cartStorage,
                      { plan_type: planType || null, photoId: +params.id }
                    ]);
                  }
                  router.push(`/dashboard`);
                }}
              >
                Add to Cart
              </Button>
            </Box>
          </Grid>
        </Grid>
        <Grid mt={4} container spacing={3}>
          <Grid item xs={7}>
            <h4 className="photoTitle">{photo.location || ''}</h4>
            <h4 className="photoSubtitle">{dateUtils(photo.date_taken, 'MMMM DD, YYYY')}</h4>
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
                <Avatar
                  sx={{ width: 48, height: 48 }}
                  alt="HolyCam Official"
                  src={photo.photographer.avatar || 'https://i.pravatar.cc/150?img=12'}
                />
                <Stack ml={2} flexDirection={'column'}>
                  <h3 style={{ fontSize: 18, fontWeight: 500 }}>{photo.photographer.name}</h3>
                  <p style={{ color: '#8D8D8D', fontSize: 16 }}>{photo.photographer.username || '@holycam_jkt'}</p>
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
