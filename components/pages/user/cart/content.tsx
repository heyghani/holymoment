'use client';

// import modules
import React from 'react';
import {
  Box,
  Grid,
  Stack,
  Button,
  Typography,
  Link,
  Checkbox,
  Divider,
  FormControl,
  MenuItem,
  Select,
  IconButton,
  SelectChangeEvent,
  Chip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { Circle, CheckCircle, CaretLeft, MinusCircleIcon } from '@phosphor-icons/react';

// import interfaces
import { IResponseCart } from '@/libs/interfaces/common';
import { ICartPhotos, ICheckoutPhoto, IPhotos, PlanType } from '@/libs/interfaces/cart';

// import utils
import { numberUtils, localStorageUtils } from '@/utils';

// import services
import { cartService } from '@/libs/services';
import { cartSchema } from '@/libs/validations';
import { useCleverTap } from '@/hooks/useClevertap';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface CartContentProps {
  cart?: IResponseCart;
}

const CartContent: React.FC<CartContentProps> = props => {
  const dispatch = useAppDispatch();
  const { captureEvent } = useCleverTap();
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [cartPhoto, setCartPhoto] = React.useState<IResponseCart>();
  const [edit, setEdit] = React.useState(false);
  const [selectedPhoto, setSelectedPhoto] = React.useState<IPhotos[]>([]);
  const [errors, setErrors] = React.useState<boolean>(false);

  React.useEffect(() => {
    fetchData();
  }, []);

  React.useEffect(() => {
    if (cartPhoto) {
      setSelectedPhoto(cartPhoto.photos);

      const cartStorage = localStorageUtils.get('cartPhotos') || [];
      const photo = cartPhoto;
      cartStorage.map((cart: ICartPhotos) => {
        const photoIdx = cartPhoto.photos.findIndex(o => o.photo.id == cart.photoId);
        if (photoIdx > -1) {
          photo.photos[photoIdx].plan_type = cart.plan_type as PlanType;
          setSelectedPhoto(prevSelectedPhotos => {
            if (prevSelectedPhotos.some(o => o.photo_id == photo.photos[photoIdx].photo_id)) {
              const prev = prevSelectedPhotos.filter(img => img.photo_id != photo.photos[photoIdx].photo_id);
              return [...prev, photo.photos[photoIdx]];
            } else {
              return [...prevSelectedPhotos, photo.photos[photoIdx]];
            }
          });
        }
      });

      const selectedStorage = localStorageUtils.get('selected_cart') || [];
      if (selectedStorage.length > 0) {
        setSelectedPhoto(selectedStorage);
        localStorageUtils.remove('selected_cart');
      }
    }
  }, [cartPhoto]);

  const fetchData = async (promo_code?: string) => {
    try {
      const discount_code = promo_code || '';
      const response = await cartService.getCurrentCart({ promo_code: discount_code });
      const { data } = response;
      setCartPhoto(data?.cart);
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

  const handleSelectPhoto = (item: IPhotos) => {
    setSelectedPhoto(prevSelectedPhotos => {
      if (prevSelectedPhotos.some(o => o.photo_id === item.photo_id)) {
        return prevSelectedPhotos.filter(img => img.photo_id !== item.photo_id);
      } else {
        return [...prevSelectedPhotos, item];
      }
    });
  };

  const selectAllPhoto = () => {
    if (selectedPhoto.length === cartPhoto?.photos.length) {
      setSelectedPhoto([]);
    } else {
      cartPhoto && setSelectedPhoto(cartPhoto.photos);
    }
  };

  const handleSelectPlan = (e: SelectChangeEvent, item: IPhotos) => {
    setSelectedPhoto(prevSelectedPhotos => {
      if (prevSelectedPhotos.some(o => o.photo_id === item.photo_id)) {
        const prev = prevSelectedPhotos.filter(img => img.photo_id !== item.photo_id);
        return [...prev, { ...item, plan_type: e.target.value as PlanType }];
      }

      return [...prevSelectedPhotos, { ...item, plan_type: e.target.value as PlanType }];
    });
  };

  const getTotals = () => {
    let totalPrice = 0;
    let paidCount = 0;
    let freeCount = 0;

    selectedPhoto.forEach(item => {
      if (item.plan_type === 'premium') {
        totalPrice += item.photo.price;
        paidCount += 1;
      }
      if (item.plan_type === 'free') freeCount += 1;
    });

    return { totalPrice, paidCount, freeCount };
  };

  const { totalPrice, paidCount, freeCount } = getTotals();

  const handleCheckout = async () => {
    try {
      const nextRouter = '/user/review';
      if (selectedPhoto.length > 0) {
        cartSchema.checkoutSchema.validateSync(selectedPhoto, { abortEarly: false });
        const body: ICheckoutPhoto = {
          paid: [],
          free: []
        };
        selectedPhoto.map(item => {
          if (item.plan_type == 'free') body.free.push(item.photo_id);
          if (item.plan_type == 'premium') body.paid.push(item.photo_id);
        });
        const response = await cartService.checkoutPhoto(body);
        if (response.isSuccess) {
          captureEvent('Cart checkout', {
            Total_Photos: selectedPhoto.length,
            Total_Price: totalPrice,
            Status: true
          });
          localStorageUtils.set('selected_cart', selectedPhoto);
          router.push(nextRouter);
        }
      }
    } catch (err: any) {
      setErrors(true);
      captureEvent('Cart checkout', {
        Status: false
      });
      dispatch(
        updateNotification({
          show: true,
          message: err.inner[0].errors[0] || err.message || '',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  };

  const handleRemoveCart = async (item: IPhotos) => {
    try {
      const response = await cartService.removePhoto({ photoId: item.photo_id });
      if (response.isSuccess) {
        captureEvent('Remove Cart', {
          Status: true
        });
        fetchData();
        setSelectedPhoto(prevSelectedPhotos => {
          if (prevSelectedPhotos.some(o => o.photo_id === item.photo_id)) {
            return prevSelectedPhotos.filter(img => img.photo_id !== item.photo_id);
          } else {
            return [...prevSelectedPhotos];
          }
        });
      }
      if (!response.isSuccess) {
        captureEvent('Remove Cart', {
          Status: false
        });
        throw new Error(response.message || 'Oops! Something went wrong');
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
        <h2>Cart</h2>
        <Box width={32}></Box>
      </Stack>
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'}>
        <Box className="active" />
        <Box />
        <Box />
      </Stack>
      <Box mt={8} className="contentWrapper cartComponent">
        <Grid container spacing={5}>
          <Grid item md={12} lg={7} maxWidth={'100vw'}>
            <Typography ml={1} component="h3" color={'#8D8D8D'}>
              Your image will start downloading after payment process done
            </Typography>
            <Stack mt={4} mb={3} flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'}>
              <Stack className="cartSelect" gap={4} flexDirection={'row'} alignItems={'center'}>
                <Checkbox
                  icon={<Circle size={24} color="#ffffff" weight="light" />}
                  checkedIcon={<CheckCircle size={24} color={theme.palette.primary.main} weight="light" />}
                  checked={selectedPhoto.length === cartPhoto?.photos.length}
                  onChange={selectAllPhoto}
                  indeterminate={selectedPhoto.length > 0 && selectedPhoto.length < (cartPhoto?.photos.length ?? 0)}
                />
                <Typography noWrap component="p">
                  Select All
                </Typography>
              </Stack>
              <Link
                onClick={() => {
                  setEdit(!edit);
                }}
                color={!edit ? '#8D8D8D' : '#ffffff'}
              >
                {'Edit'}
              </Link>
            </Stack>
            <Stack divider={<Divider />} flexDirection={'column'} gap={3}>
              {cartPhoto?.photos.map(item => {
                const photo = selectedPhoto.find(o => o.photo_id === item.photo_id);
                const plan_type = item.photo.is_purchased && !item.photo.is_paid_premium ? 'premium' : 'free';
                if (!item.plan_type) item.plan_type = plan_type;

                return (
                  <Stack
                    position={'relative'}
                    key={item.photo_id}
                    className="cartList lg:gap-8 flex-grow"
                    flexDirection={'row'}
                    alignItems={'center'}
                  >
                    <Checkbox
                      icon={<Circle size={24} color="#ffffff" weight="light" />}
                      checkedIcon={<CheckCircle size={24} color={theme.palette.primary.main} weight="light" />}
                      checked={selectedPhoto.some(o => o.photo_id === item.photo_id)}
                      onChange={() => handleSelectPhoto(item)}
                    />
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
                      <FormControl sx={{ minWidth: 120 }} size="small">
                        <Select
                          error={photo && errors && !photo?.plan_type ? true : false}
                          displayEmpty
                          value={photo?.plan_type || plan_type || ''}
                          onChange={e => handleSelectPlan(e, item)}
                          defaultValue={plan_type}
                        >
                          {/* <MenuItem value="">Select Package</MenuItem> */}
                          {plan_type == 'premium' ? null : <MenuItem value={'free'}>Free Photos</MenuItem>}
                          <MenuItem value={'premium'}>Premium - IDR{numberUtils(item.photo.price, ',')}</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                    {edit &&
                      (isMobile ? (
                        <MinusCircleIcon
                          className="absolute right-0 bottom-[5px]"
                          size={24}
                          color="#ff470d"
                          onClick={() => handleRemoveCart(item)}
                        />
                      ) : (
                        <Chip className={`btnDelete`} label={'Remove'} onClick={() => handleRemoveCart(item)} />
                      ))}
                  </Stack>
                );
              })}
            </Stack>
          </Grid>
          <Grid item md={12} lg={5} width={'100vw'}>
            <Box className="cardComponent mobileHidden" sx={{ gap: '0px !important', zIndex: 3 }}>
              <h2>Checkout</h2>
              <Stack mt={4} flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                <Box>
                  <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                    Total
                  </Typography>
                  <Typography noWrap component="p">
                    {freeCount} Free Photos
                  </Typography>
                  <Typography noWrap component="p">
                    {paidCount} Paid Photos
                  </Typography>
                </Box>
                <Typography noWrap component="h3">
                  IDR{numberUtils(totalPrice, ',')}
                </Typography>
              </Stack>
              <Button
                color="primary"
                sx={{ mt: 5, mb: 0.5 }}
                variant="contained"
                className="btn btnPrimary"
                disabled={selectedPhoto.length > 0 ? false : true}
                onClick={() => handleCheckout()}
              >
                Checkout
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <Stack className="btnCheckoutMobile" flexDirection={'row'} justifyContent={'space-between'}>
        <Box>
          <Typography noWrap component="p" fontSize={'12px !important'}>
            {freeCount} Free, {paidCount} Paid Photos
          </Typography>
          <Typography noWrap component="h3">
            IDR{numberUtils(totalPrice, ',')}
          </Typography>
        </Box>
        <Button
          color="primary"
          variant="contained"
          className="btn btnPrimary"
          disabled={selectedPhoto.length > 0 ? false : true}
          onClick={() => handleCheckout()}
        >
          Checkout
        </Button>
      </Stack>
    </>
  );
};

export default CartContent;
