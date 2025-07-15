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
  ButtonBase,
  Typography,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { ArrowRight, ShoppingCart, CaretDown, DownloadSimple, CurrencyDollar } from '@phosphor-icons/react';
import { useInView } from 'react-intersection-observer';
import { useRouter } from 'next/navigation';

// import components
import FindContentComponent from '@/components/pages/user/main/findContent';
import NoContentComponent from '@/components/pages/user/main/noContent';

// import interfaces
import { IPhoto, IPhotoData, IUserPhoto } from '@/libs/interfaces/user';

// import services
import { resultPhotoService, cartService, downloadService } from '@/libs/services';

// import utils
import { dateUtils, encryptUtils } from '@/utils';
import { useAppDispatch } from '@/store';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';
import { fetchCurrentCart, setTotalCart } from '@/store/slices/cartSlice';
import { updateNotification } from '@/store/slices/notificationSlice';
import Switch from '@/components/form/Switch';
import FilterOutlet from '@/components/pages/user/main/filterOutlet';
import { fetchOutletLocation, fetchOutletPhotos, Outlet } from '@/store/slices/filterSlice';
import { IPhotoDownload } from '@/libs/interfaces/download';
import { useCleverTap } from '@/hooks/useClevertap';
import { setIn } from 'formik';

interface DashboardPageProps {
  children?: React.ReactNode;
}

const DashboardPage: React.FC<DashboardPageProps> = () => {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const dispatch = useAppDispatch();
  const { captureEvent } = useCleverTap();

  const [downloadingID, setDownloadingId] = React.useState<number | null>(null);
  const [isDownloading, setIsDownloading] = React.useState<boolean>(false);
  const { currentCart, totalCart, isLoading: isLoadingCart } = useSelector((state: RootState) => state.cart);
  const { filterOutlet } = useSelector((state: RootState) => state.filter);
  const [selectedItems, setSelectedItems] = React.useState<Outlet[]>([]);
  const [inProgress, setInProgress] = React.useState<boolean>(false);

  const [value, setValue] = React.useState(0);
  const handleChange = (newValue: number) => {
    setValue(newValue);
  };

  const [isOpen, setIsOpen] = React.useState(false);

  const openFilter = () => setIsOpen(true);
  const closeFilter = () => setIsOpen(false);

  const resetFilter = async () => {
    dispatch(fetchOutletPhotos(''));
    setSelectedItems([]);
  };

  const submitFilter = async () => {
    const outletIds = selectedItems.map(item => item.id).join(',');
    setLoading(true);
    setBottomList(false);
    try {
      let response;
      let data;
      do {
        response = await resultPhotoService(null, outletIds);
        data = response.data;

        // Re-fetch if the response status is 202
        if (data?.inProgress) {
          // Wait for 15 seconds before re-fetching
          await new Promise(resolve => setTimeout(resolve, 15000));
        }
      } while (data?.inProgress);

      if (response.status == 200) {
        setInProgress(data?.inProgress || false);
        setPageData({
          image: data?.image?.image!,
          page: data?.image?.page!,
          lastPage: data?.image?.lastPage!,
          total: data?.image?.total!
        });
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
      setLoading(false);
      if (!firstLoad) {
        setFirstLoad(true);
      }
    }
  };

  const [loading, setLoading] = React.useState<boolean>(true);
  const [firstLoad, setFirstLoad] = React.useState<boolean>(false);
  const [bottomList, setBottomList] = React.useState<boolean>(false);
  const [ref, inView] = useInView({ threshold: 1, rootMargin: '100px' });
  const [pageData, setPageData] = React.useState<IUserPhoto>({
    image: [],
    page: 0,
    lastPage: 1,
    total: 0
  });

  const fetchData = async () => {
    const outletIds = selectedItems.map(item => item.id).join(',');
    setLoading(true);
    try {
      const { page } = pageData;
      const nextPage = page + 1;
      let response;
      let data;

      do {
        response = await resultPhotoService(nextPage, outletIds);
        data = response.data;

        // Re-fetch if the response status is 202
        if (data?.inProgress) {
          // Wait for 15 seconds before re-fetching
          await new Promise(resolve => setTimeout(resolve, 15000));
        }
      } while (data?.inProgress);

      if (response.status == 200 && nextPage === data?.image?.page!) {
        setInProgress(data?.inProgress || false);
        setPageData({
          ...pageData,
          image: [...pageData.image, ...data?.image?.image!],
          page: data?.image?.page!,
          lastPage: data?.image?.lastPage!,
          total: data?.image?.total!
        });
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
      dispatch(
        updateNotification({
          show: true,
          message: 'Oops! That we have for now',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
      setBottomList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  React.useEffect(() => {
    dispatch(fetchCurrentCart());
    dispatch(fetchOutletLocation());
  }, []);

  React.useEffect(() => {
    const outletIds = selectedItems.map(item => item.id).join(',');
    dispatch(fetchOutletPhotos(outletIds));
  }, [selectedItems]);

  const handleCart = async (param: { is_at_cart: boolean; photoId: number; is_paid_premium: boolean }) => {
    try {
      const { photoId, is_at_cart, is_paid_premium } = param;
      setPageData(prevState => {
        return {
          ...prevState,
          image: pageData.image.map(item =>
            item.photo.id === param.photoId ? { ...item, is_at_cart: is_at_cart ? false : true } : item
          )
        };
      });
      dispatch(setTotalCart(is_at_cart));

      const cart = currentCart?.photos.find(item => item.photo.id === photoId);
      if (cart) {
        const response = await cartService.removePhoto({ photoId: cart?.photo_id || 0 });
        await dispatch(fetchCurrentCart());
        if (!response.isSuccess) {
          throw new Error(response.message || 'Oops! Something went wrong');
        }
        return;
      }

      if (!is_at_cart || (is_at_cart && !is_paid_premium)) {
        const response = await cartService.addPhoto({ photo_ids: [photoId] });
        await dispatch(fetchCurrentCart());
        if (response.isSuccess) {
          dispatch(
            updateNotification({
              show: true,
              message: `1 moment has been added to your cart`,
              type: 'info',
              position: {
                vertical: 'top',
                horizontal: 'center'
              }
            })
          );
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

  const downloadImage = async (photo: IPhotoData) => {
    try {
      setIsDownloading(true);
      setDownloadingId(photo.id);

      setTimeout(async () => {
        try {
          const response = await downloadService.downloadPhoto(photo.download_free_url);

          if (response.status === 200) {
            window.location.href = response.data;
            captureEvent('Download Success', {
              url: photo.download_free_url,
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
                },
                duration: 5000
              })
            );
          }
        } catch (error) {
          captureEvent('Download Failed', { Status: false });
          dispatch(
            updateNotification({
              show: true,
              message: 'Something went wrong',
              type: 'warning',
              position: {
                vertical: 'top',
                horizontal: 'center'
              }
            })
          );
        } finally {
          setIsDownloading(false);
        }
      }, 1500);
    } catch (error) {
      captureEvent('Download Failed', { Status: false });
      dispatch(
        updateNotification({
          show: true,
          message: 'Something went wrong',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
      setIsDownloading(false);
    }
  };

  if ((loading && !firstLoad) || inProgress) {
    return <FindContentComponent bottomList={bottomList} customRef={ref} />;
  }

  if (!loading && !inProgress && pageData.page == 1 && pageData.image.length == 0) {
    return <NoContentComponent bottomList={bottomList} customRef={ref} />;
  }

  return (
    <Box className="withPadding contentOverlayRight">
      <Toolbar />
      <Stack spacing={1}>
        <h1>Result</h1>
        <Typography component={'p'} fontSize={20} fontWeight={400}>
          Found {pageData?.total} moments that include you
        </Typography>
      </Stack>
      <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'} mt={2} mb={2}>
        <Switch onChange={handleChange} value={value} />
        <button className="btn-outlet" onClick={openFilter}>
          Outlet
          <CaretDown size={20} />
        </button>
      </Stack>
      {/* Buttom Sheet */}
      <FilterOutlet
        data={filterOutlet?.outlets}
        totalPhotos={filterOutlet?.photos!}
        isLoading={filterOutlet?.isLoading}
        selectedItems={selectedItems}
        setSelectedItems={item => setSelectedItems(item)}
        isOpen={isOpen}
        onClose={closeFilter}
        onSubmit={submitFilter}
        onReset={resetFilter}
      />
      <Box position={'relative'} mb={4}>
        <ImageList
          variant="masonry"
          className="imgGrid"
          cols={value == 0 ? 1 : 2}
          gap={20}
          sx={{ columnWidth: '100px' }}
        >
          {pageData?.image.map((item: IPhoto) => {
            return (
              <ImageListItem key={item.id}>
                <ButtonBase
                  focusRipple
                  onClick={() => {
                    if (item.is_paid_premium && item.is_purchased) {
                      router.push(`/user/download`);
                      return;
                    }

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
                    {!item.is_free && (
                      <div className="flex items-center justify-center absolute top-3 left-3 py-1 px-2 bg-black/80 gap-1 rounded-md">
                        {' '}
                        <CurrencyDollar size={14} color={theme.palette.primary.main} />
                        {isMobile && value == 1 ? (
                          ''
                        ) : (
                          <p className="text-[#FFC90D] text-sm font-normal">Pay to get your photo</p>
                        )}
                      </div>
                    )}
                    <div className="imgOverlay" />
                  </Box>
                </ButtonBase>
                <ImageListItemBar
                  title={item.photo.location}
                  subtitle={`${dateUtils(item.photo.date_taken, 'MMMM DD, YYYY')}`}
                  position={'below'}
                  actionIcon={
                    isDownloading && downloadingID == item.photo.id ? (
                      <CircularProgress size={25} />
                    ) : item.photo.is_free ? (
                      <Chip
                        className={`btnAddCart`}
                        label={isMobile ? undefined : value == 0 ? 'Download' : ''}
                        sx={{
                          borderRadius: '100px',
                          padding: '12px 8px 12px 8px',
                          backgroundColor: '#303030',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: isMobile ? '32px !important' : value == 0 ? 'fit-content' : '32px !important',
                          '.MuiChip-label': {
                            display: isMobile ? 'none' : 'flex',
                            alignItems: 'center',
                            marginLeft: isMobile ? undefined : value == 0 ? '4px' : '',
                            marginRight: isMobile ? undefined : value == 0 ? '4px' : '',
                            flexGrow: 1
                          }
                        }}
                        icon={<DownloadSimple size={18} color={theme.palette.primary.main} className="mx-auto" />}
                        disabled={(isDownloading && downloadingID !== item.photo.id) || !item.photo.download_free_url}
                        onClick={() => {
                          downloadImage(item.photo);
                        }}
                      />
                    ) : (
                      <Chip
                        className={`btnAddCart ${getLabel(item) ? '' : 'hide'}`}
                        sx={{
                          borderRadius: '100px',
                          padding: '12px 8px 12px 8px',
                          backgroundColor: '#303030',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: isMobile ? '32px !important' : value == 0 ? 'fit-content' : '32px !important',
                          '.MuiChip-label': {
                            display: isMobile ? 'none' : 'flex',
                            alignItems: 'center',
                            marginLeft: isMobile ? undefined : value == 0 ? '4px' : '',
                            marginRight: isMobile ? undefined : value == 0 ? '4px' : '',
                            flexGrow: 1
                          }
                        }}
                        label={getLabel(item)}
                        icon={
                          item.is_paid_premium && item.is_purchased ? undefined : (
                            <ShoppingCart size={18} color={theme.palette.primary.main} className="mx-auto" />
                          )
                        }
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
            );
          })}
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
    </Box>
  );
};

export default DashboardPage;
