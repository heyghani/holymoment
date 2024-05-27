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
  ButtonBase
} from '@mui/material';
import { Rectangle, ArrowRight, GridFour, ShoppingCart } from '@phosphor-icons/react';
import { useInView } from 'react-intersection-observer';

import { useRouter } from 'next/navigation';

// import context
import { StoreContext } from '@/contexts/context';

// import components
import FindContentComponent from '@/components/pages/dashboard/main/findContent';
import NoContentComponent from '@/components/pages/dashboard/main/noContent';

// import interfaces
import { IPhoto, IUserPhoto } from '@/libs/interfaces/user';
import { ICartPhotos } from '@/libs/interfaces/cart';

// import services
import { resultPhotoService } from '@/libs/services';

// import utils
import { dateUtils, localStorageUtils, encryptUtils } from '@/utils';

interface DashboardPageProps {
  children?: React.ReactNode;
}

const DashboardPage: React.FC<DashboardPageProps> = () => {
  const router = useRouter();
  const { state, actions } = React.useContext(StoreContext);

  const [value, setValue] = React.useState(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const [cartPhoto, setCartPhoto] = React.useState<ICartPhotos[]>([]);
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
    setLoading(true);
    try {
      const { page } = pageData;
      const nextPage = page + 1;
      const response = await resultPhotoService(nextPage);
      const { data } = response;

      if (nextPage === data?.image?.page!) {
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

  // Load selected images from local storage when the component mounts
  React.useEffect(() => {
    const storedCartPhotos = localStorageUtils.get('cartPhotos');
    if (storedCartPhotos) {
      setCartPhoto(storedCartPhotos);
    }
  }, []);

  const addToCart = (photoId: number) => {
    setCartPhoto(prevSelected => {
      const isSelected = prevSelected.some(cart => cart.photoId === photoId);
      if (isSelected) {
        const result = prevSelected.filter(cart => cart.photoId !== photoId);
        localStorageUtils.set('cartPhotos', result);
        return result;
      }

      const result = [...prevSelected, { plan_type: null, photoId }];
      localStorageUtils.set('cartPhotos', result);
      return result;
    });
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
        <p>Found {pageData?.total} moments that include you</p>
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
                  const params = JSON.stringify(encryptUtils.encrypt(JSON.stringify(item.photo)));
                  router.push(`/dashboard/moment/${item.id}?detail=${params}`);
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
                  <Chip
                    className={`btnAddCart ${cartPhoto.some(cart => cart.photoId === item.id) ? '' : 'hide'}`}
                    sx={{ marginRight: value === 0 ? 0 : 1 }}
                    label="On Cart"
                    icon={<ShoppingCart size={18} />}
                    onClick={() => addToCart(item.id)}
                  />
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
          onClick={() => {
            if (cartPhoto.length > 0) router.push(`/dashboard/cart`);
          }}
        >
          <span>{cartPhoto.length} Photos Selected</span>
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
