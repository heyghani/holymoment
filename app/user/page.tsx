/* eslint-disable @next/next/no-img-element */
'use client';
// import modules
import * as React from 'react';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Stack,
  Toolbar,
  Tabs,
  Tab,
  ButtonBase,
  Typography
} from '@mui/material';
import { Rectangle, ArrowRight, GridFour, ShoppingCart } from '@phosphor-icons/react';
import { useInView } from 'react-intersection-observer';
import { useRouter } from 'next/navigation';

// import context
import { StoreContext } from '@/contexts/context';

// import components
import FindContentComponent from '@/components/pages/user/main/findContent';
import NoContentComponent from '@/components/pages/user/main/noContent';

// import interfaces
import { IPhoto, IUserPhoto } from '@/libs/interfaces/user';
import { IResponseCart } from '@/libs/interfaces/common';

// import services
import { resultPhotoService, cartService } from '@/libs/services';

// import utils
import { dateUtils, encryptUtils } from '@/utils';
import { useAppDispatch } from '@/store';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';
import { fetchCurrentCart } from '@/store/slices/cartSlice';

interface DashboardPageProps {
  children?: React.ReactNode;
}

const DashboardPage: React.FC<DashboardPageProps> = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cart = useSelector((state: RootState) => state.cart);
  console.log(cart);
  const { state, actions } = React.useContext(StoreContext);

  const [value, setValue] = React.useState(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const [totalCart, setTotalCart] = React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [firstLoad, setFirstLoad] = React.useState<boolean>(false);
  const [bottomList, setBottomList] = React.useState<boolean>(false);
  const [ref, inView] = useInView({ threshold: 1, rootMargin: '100px' });
  const [currentCart, setCurrentCart] = React.useState<IResponseCart>();
  const [pageData, setPageData] = React.useState<IUserPhoto>({
    image: [],
    page: 0,
    lastPage: 1,
    total: 0
  });
  const [isLoadingCart, setIsLoadingCart] = React.useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { page } = pageData;
      const nextPage = page + 1;
      let response;
      let data;

      do {
        response = await resultPhotoService(nextPage);
        data = response.data;

        // Re-fetch if the response status is 202
        if (data?.inProgress) {
          // Wait for 15 seconds before re-fetching
          await new Promise(resolve => setTimeout(resolve, 15000));
        }
      } while (data?.inProgress);

      if (response.status == 200 && nextPage === data?.image?.page!) {
        setPageData({
          ...pageData,
          image: [...pageData.image, ...data?.image?.image!],
          page: data?.image?.page!,
          lastPage: data?.image?.lastPage!,
          total: data?.image?.total!
        });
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
      setLoading(false);
      if (!firstLoad) {
        setFirstLoad(true);
      }
    }
  };

  React.useEffect(() => {
    if (inView && pageData.page + 1 <= pageData.lastPage) {
      fetchData();
    }

    if (inView && pageData.page + 1 > pageData.lastPage) {
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: 'Oops! That we have for now',
        type: 'warning',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
      setBottomList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  React.useEffect(() => {
    dispatch(fetchCurrentCart());
    getCurrentCart();
  }, []);

  const getCurrentCart = async () => {
    try {
      const response = await cartService.getCurrentCart({ promo_code: '' });
      const { data } = response;
      setCurrentCart(data?.cart);
      setTotalCart(data?.cart?.photos.length || 0);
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
    }
  };

  const handleCart = async (param: { is_at_cart: boolean; photoId: number; is_paid_premium: boolean }) => {
    try {
      setIsLoadingCart(true);
      const { photoId, is_at_cart, is_paid_premium } = param;
      setPageData(prevState => {
        return {
          ...prevState,
          image: pageData.image.map(item =>
            item.photo.id === param.photoId ? { ...item, is_at_cart: is_at_cart ? false : true } : item
          )
        };
      });
      setTotalCart(prevState => {
        const value = is_at_cart ? prevState - 1 : prevState + 1;
        return value;
      });

      const cart = currentCart?.photos.find(item => item.photo.id === photoId);
      if (cart) {
        const response = await cartService.removePhoto({ photoId: cart?.photo_id || 0 });
        await getCurrentCart();
        if (!response.isSuccess) {
          throw new Error(response.message || 'Oops! Something went wrong');
        }
        return;
      }

      if (!is_at_cart || (is_at_cart && !is_paid_premium)) {
        const response = await cartService.addPhoto({ photo_ids: [photoId] });
        await getCurrentCart();
        if (response.isSuccess) {
          actions.UPDATE_NOTIFICATION({
            show: true,
            message: `1 moment has been added to your cart`,
            type: 'info',
            position: {
              vertical: 'top',
              horizontal: 'center'
            }
          });
        }
        if (!response.isSuccess) {
          throw new Error(response.message || 'Oops! Something went wrong');
        }
      }
    } catch (error: any) {
      setPageData(prevState => {
        return {
          ...prevState,
          image: pageData.image.map(item =>
            item.photo.id === param.photoId ? { ...item, is_at_cart: param.is_at_cart ? true : false } : item
          )
        };
      });
      setTotalCart(prevState => {
        const value = param.is_at_cart ? prevState + 1 : prevState - 1;
        return value;
      });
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
      setIsLoadingCart(false);
    }
  };

  const getLabel = (item: IPhoto) => {
    if (item.is_paid_premium && item.is_purchased) {
      return 'Purchased';
    }
    if (currentCart?.photos.some(o => o.photo.id == item.photo.id)) {
      return 'On Cart';
    }
    if (item.is_purchased && !item.is_paid_premium) {
      return 'Claimed';
    }
    return null;
  };

  if (loading && !firstLoad) {
    return <FindContentComponent bottomList={bottomList} customRef={ref} />;
  }

  if (!loading && pageData.page == 1 && pageData.image.length == 0) {
    return <NoContentComponent bottomList={bottomList} customRef={ref} />;
  }

  return (
    <Box className="withPadding">
      <Toolbar />
      <Stack spacing={1}>
        <h1>Result</h1>
        <Typography component={'p'} fontSize={20} fontWeight={300}>
          Found {pageData?.total} moments that include you
        </Typography>
      </Stack>
      <Tabs value={value} onChange={handleChange} className="tabView">
        <Tab icon={<Rectangle size={24} />} iconPosition="start" label="Thumbnail" />
        <Tab icon={<GridFour size={24} />} iconPosition="start" label="Grid" />
      </Tabs>
      <Box position={'relative'} mb={4}>
        <ImageList
          variant="masonry"
          className="imgGrid"
          cols={value == 0 ? 1 : 2}
          gap={20}
          sx={{ columnWidth: '100px' }}
        >
          {pageData?.image.map((item: IPhoto) => (
            <ImageListItem key={item.id}>
              <ButtonBase
                focusRipple
                onClick={() => {
                  const cart = currentCart?.photos.find(o => o.photo.id === item.photo.id);
                  const params = JSON.stringify(
                    encryptUtils.encrypt(
                      JSON.stringify({ is_at_cart: item.is_at_cart, photo_id: cart?.photo_id || null })
                    )
                  );
                  router.push(`/user/moment/${item.photo.id}?detail=${params}`);
                }}
              >
                <Box position={'relative'} width={'100%'}>
                  <img
                    src={`${item.photo.url}?w=248&fit=crop&auto=format`}
                    alt={item.photo.uploaded_date}
                    loading="lazy"
                    onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
                  />
                  <div className="imgOverlay" />
                </Box>
              </ButtonBase>
              <ImageListItemBar
                title={value === 0 ? item.photo.location : ''}
                subtitle={value === 0 ? `${dateUtils(item.photo.date_taken, 'MMMM DD, YYYY')}` : ''}
                position={value === 0 ? 'below' : 'bottom'}
                actionIcon={
                  isLoadingCart ? (
                    <CircularProgress size={25} />
                  ) : (
                    <Chip
                      className={`btnAddCart ${getLabel(item) ? '' : 'hide'}`}
                      sx={{ marginRight: value === 0 ? 0 : 1, padding: '10px' }}
                      label={getLabel(item)}
                      icon={item.is_paid_premium && item.is_purchased ? undefined : <ShoppingCart size={18} />}
                      disabled={isLoadingCart ? true : false}
                      onClick={() => {
                        if (item.is_paid_premium && item.is_purchased) {
                          router.push(`/user/download`);
                          return;
                        }

                        handleCart({
                          is_at_cart: item.is_at_cart,
                          photoId: item.photo.id,
                          is_paid_premium: item.is_paid_premium
                        });
                      }}
                    />
                  )
                }
              />
            </ImageListItem>
          ))}
        </ImageList>
        {loading && pageData && pageData.image.length > 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              height: '150px'
            }}
          >
            <CircularProgress />
          </Box>
        ) : null}
        <div ref={ref} style={{ height: '1px', display: bottomList ? 'none' : 'block' }} />
      </Box>

      {pageData.image && (
        <Button
          color="primary"
          variant="contained"
          className="btn btnPrimary btnCart"
          style={{ display: totalCart > 0 ? '' : 'none' }}
          onClick={async () => {
            const nextRoute = '/user/cart';
            router.push(nextRoute);
          }}
        >
          <span>{totalCart} Photos Selected</span>
          <Stack flexDirection="row" alignItems="center" gap={'5px'}>
            <span>
              <strong>Checkout</strong>
            </span>
            <ArrowRight size={20} />
          </Stack>
        </Button>
      )}
    </Box>
  );
};

export default DashboardPage;
