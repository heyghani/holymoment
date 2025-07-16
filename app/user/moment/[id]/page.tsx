/* eslint-disable @next/next/no-img-element */
'use client';
// import modules
import React from 'react';
import { Avatar, Box, Button, ButtonBase, Divider, IconButton, Link, Radio, Stack } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { CaretLeft, Flag, DownloadSimple, Circle, CheckCircle, ShoppingCart, CaretRight } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import services
import { cartService, downloadService } from '@/libs/services';

// import utils
import { encryptUtils, dateUtils, localStorageUtils, numberUtils } from '@/utils';

// import interfaces
import { ICartPhotos } from '@/libs/interfaces/cart';
import { IPhotoData } from '@/libs/interfaces/user';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';
import { useCleverTap } from '@/hooks/useClevertap';

interface MomentPageProps {
  params: {
    id: number;
  };
  searchParams: {
    detail: string;
  };
}

interface IDetail {
  is_at_cart: boolean;
  photo_id: number | null;
}

const MomentPage: React.FC<MomentPageProps> = props => {
  const { searchParams, params } = props;
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { captureEvent } = useCleverTap();

  const [clickDownload, setClickDownload] = React.useState<boolean>(false);
  const [planType, setPlanType] = React.useState<string>('');
  const [photo, setPhoto] = React.useState<IPhotoData>();
  const detail: IDetail = JSON.parse(encryptUtils.decrypt(JSON.parse(searchParams.detail)));
  const isPurchasedFree = photo?.is_purchased && !photo.is_paid_premium ? true : false;
  const [isAtCart, setIsAtCart] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await downloadService.detailPhoto(params.id);
      const res = await cartService.getCurrentCart({ promo_code: '' });
      const findCart = res.data?.cart?.photos.find(o => o.photo_id == detail.photo_id);
      if (findCart) setIsAtCart(true);
      const { data } = response;
      setPhoto(data?.detail_photo);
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

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPlanType(event.target.value);
  };

  const handleCart = async () => {
    try {
      setIsLoading(true);
      const cartStorage = localStorageUtils.get('cartPhotos') || [];
      const isSelected = cartStorage.some((cart: ICartPhotos) => cart.photoId === photo?.id);
      if (isSelected) {
        const result = cartStorage.filter((cart: ICartPhotos) => cart.photoId !== photo?.id);
        localStorageUtils.set('cartPhotos', [...result, { plan_type: planType || null, photoId: photo?.id }]);
      }

      if (!isSelected) {
        localStorageUtils.set('cartPhotos', [...cartStorage, { plan_type: planType || null, photoId: photo?.id }]);
      }

      if (!isAtCart && photo) {
        const response = await cartService.addPhoto({ photo_ids: [photo.id] });
        if (!response.isSuccess) {
          throw new Error(response.message || 'Oops! Something went wrong');
        }
        return;
      }

      if (isAtCart && detail.photo_id) {
        const response = await cartService.removePhoto({ photoId: detail.photo_id });
        if (!response.isSuccess) {
          throw new Error(response.message || 'Oops! Something went wrong');
        }
        return;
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
    } finally {
      if (!isAtCart) {
        dispatch(
          updateNotification({
            show: true,
            message: '1 moment has been added to your cart',
            type: 'info',
            position: {
              vertical: 'top',
              horizontal: 'center'
            }
          })
        );
      }
      router.push(`/user`);
    }
  };

  const downloadImage = async (url: string) => {
    try {
      if (clickDownload) {
        throw new Error('to much click');
      }
      setClickDownload(true);
      const response = await downloadService.downloadPhoto(url);

      if (response.status == 200) {
        window.location.href = response.data;
        captureEvent('Download Success', {
          url: url,
          Status: true
        });
        dispatch(
          updateNotification({
            show: true,
            message: 'Your download has been started, check your gallery for details',
            type: 'success',
            position: {
              vertical: 'top',
              horizontal: 'center'
            }
          })
        );
      }
    } catch (error: any) {
      captureEvent('Download Failed', {
        Status: false
      });
      dispatch(
        updateNotification({
          show: true,
          message: 'Something Went Wrong',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    } finally {
      setClickDownload(false);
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
        <h2>Detail</h2>
        <Box width={32}></Box>
      </Stack>
      <Box className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item md={12} lg={7}>
            <Stack justifyContent={'center'} alignContent={'center'}>
              <Box position={'relative'} width={'100%'}>
                <img
                  src={photo?.url}
                  loading="lazy"
                  width={'100%'}
                  onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
                  alt=""
                />
                <div className="imgOverlay" />
              </Box>
            </Stack>
          </Grid>
          {!photo?.is_free && (
            <Grid item md={12} lg={5}>
              <Box className="cardComponent cardMobile" sx={{ gap: '0px !important' }}>
                <h2 className="mobileHidden">Checkout</h2>
                <ButtonBase
                  onClick={() => {
                    router.push(`/user/moment/checkout/${params.id}`);
                  }}
                >
                  <Stack
                    mt={4}
                    className="btnContent withBg"
                    sx={{ width: '100%' }}
                    flexDirection={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                  >
                    <Stack flexDirection={'row'} alignItems={'center'}>
                      <ShoppingCart size={36} color="#ffffff" weight="fill" />
                      <Stack ml={2} flexDirection={'column'} alignItems={'flex-start'}>
                        <h4>IDR{numberUtils(photo?.price || 0, ',')}</h4>
                        <p>Direct checkout this photo</p>
                      </Stack>
                    </Stack>
                    <CaretRight size={20} color="#FFC90D" />
                  </Stack>
                </ButtonBase>
                <Divider sx={{ my: 4 }} />
                {isPurchasedFree ? null : (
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
                )}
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
                      checked={planType === 'premium'}
                      onChange={handleChange}
                      value="premium"
                      name="radio_plan_type"
                      inputProps={{ 'aria-label': 'Premium' }}
                    />
                    <Stack ml={2} flexDirection={'column'}>
                      <h4>Premium Photos</h4>
                      <p>Buy premium full resolution photos</p>
                    </Stack>
                  </Stack>
                </Stack>
                <Box className="btnMobileWrap">
                  <Button
                    color="primary"
                    sx={{ mt: 5, mb: 0.5 }}
                    endIcon={<ShoppingCart weight="bold" />}
                    variant="contained"
                    className="btn btnPrimary"
                    disabled={(!isAtCart && !planType) || isLoading ? true : false}
                    onClick={() => handleCart()}
                  >
                    {isAtCart ? 'Remove from Cart' : 'Add to Cart'}
                  </Button>
                </Box>
              </Box>
            </Grid>
          )}
          <Grid item xs={12} md={12} lg={5}>
            <div className="reportWrapper">
              <Flag size={24} color="#FFC90D" weight="fill" />
              <div className="flex flex-col">
                <h4 className="photoTitle">Something wrong?</h4>
                <p className="label">
                  <Link
                    color="primary"
                    onClick={() => {
                      router.push(`/user/moment/report/${params.id}`);
                    }}
                  >
                    Report this photos
                  </Link>
                </p>
              </div>
            </div>
          </Grid>
        </Grid>
        <Grid mt={2} mb={{ xs: 12, sm: 4 }} container spacing={3}>
          <Grid item xs={12} md={12} lg={7}>
            <h4 className="photoTitle">{photo?.location || ''}</h4>
            <h4 className="photoSubtitle">{photo && dateUtils(photo?.date_taken, 'MMMM DD, YYYY')}</h4>
          </Grid>
          <Grid item md={12} lg={5}>
            <h4>CAPTURED BY</h4>
            <Stack
              mt={2}
              mb={2}
              className="btnContent"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <Avatar sx={{ width: 48, height: 48 }} alt="HolyCam Official" src={photo?.photographer.profile_image} />
                <Stack ml={2} flexDirection={'column'}>
                  <h3 style={{ fontSize: 18, fontWeight: 500 }}>{photo?.photographer.name}</h3>
                  <p style={{ color: '#8D8D8D', fontSize: 16 }}>@{photo?.photographer.username}</p>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
          {photo?.is_free ? (
            <Grid item xs={12} md={12}>
              <Button
                color="primary"
                variant="contained"
                className="btn btnPrimary"
                onClick={() => downloadImage(photo?.download_free_url)}
                endIcon={<DownloadSimple size={24} />}
              >
                Download Now
              </Button>
            </Grid>
          ) : (
            ''
          )}
        </Grid>
      </Box>
    </Box>
  );
};

export default MomentPage;
