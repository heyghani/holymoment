/* eslint-disable @next/next/no-img-element */
'use client';

import Image from 'next/image';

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
  Toolbar
} from '@mui/material';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Rectangle, ArrowRight, GridFour, ShoppingCart } from '@phosphor-icons/react';
import { userPhotoService } from '@/_lib/services';
import { IPhoto, IUserPhoto } from '@/_lib/interfaces/user';
import { dateUtils } from '@/_utils';
import { StoreContext } from '@/_context/context';
import { useInView } from 'react-intersection-observer';

interface DashboardPageProps {
  children?: React.ReactNode;
}

const DashboardPage: React.FC<DashboardPageProps> = () => {
  const { state, actions } = React.useContext(StoreContext);

  const [value, setValue] = React.useState(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const [loading, setLoading] = React.useState<boolean>(false);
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
      const { page, lastPage } = pageData;
      const nextPage = page + 1;
      const response = await userPhotoService(nextPage);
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

  if (!loading && pageData && pageData.image.length > 0) {
    return (
      <Box>
        <Toolbar />
        <Stack spacing={1}>
          <h2>Result {loading}</h2>
          <p>Found {pageData?.total} moments that include you</p>
        </Stack>
        <Tabs value={value} onChange={handleChange} className="tabView">
          <Tab icon={<Rectangle size={24} />} iconPosition="start" label="Thumbnail" />
          <Tab icon={<GridFour size={24} />} iconPosition="start" label="Grid" />
        </Tabs>
        <Box position={'relative'}>
          <ImageList
            variant="masonry"
            className="imgGrid"
            cols={value == 0 ? 1 : 2}
            gap={20}
            sx={{ columnWidth: '100px' }}
          >
            {pageData?.image.map((item: IPhoto) => (
              <ImageListItem key={item.id}>
                <img
                  src={`${item.photo.url}?w=248&fit=crop&auto=format`}
                  alt={item.photo.uploaded_date}
                  loading="lazy"
                />
                <ImageListItemBar
                  title={value === 0 ? item.photo.location : ''}
                  subtitle={value === 0 ? `${dateUtils(item.photo.date_taken, 'MMMM DD, YYYY')}` : ''}
                  position={value === 0 ? 'below' : 'bottom'}
                  actionIcon={
                    <Chip
                      className="btnAddCart hide"
                      sx={{ marginRight: value === 0 ? 0 : 1 }}
                      label="On Cart"
                      icon={<ShoppingCart size={18} />}
                      onClick={() => {}}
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

        {pageData.image ? (
          <Button color="primary" variant="contained" className="btn btnPrimary btnCart" href="" onClick={() => {}}>
            <span>0 Photos Selected</span>
            <Stack flexDirection="row" alignItems="center" gap={'5px'}>
              <span>
                <strong>Checkout</strong>
              </span>
              <ArrowRight size={20} />
            </Stack>
          </Button>
        ) : null}
      </Box>
    );
  } else if (!loading && pageData && pageData.page == 1 && pageData.image.length == 0) {
    return (
      <Stack className="conditinalContent" justifyContent="center" alignItems="center">
        <Image src={'/assets/gif/photos-not-found.gif'} alt="searching photos" height={500 / 2} width={500 / 2} />
        <Box maxWidth={550} mt={2}>
          <h4>Oops! No moments found yet</h4>
          <p>
            It seems we do not have any moments together with you just yet. We will alert you once we found. Why not
            visit our outlet at the event tonight?
          </p>
        </Box>
        <div ref={ref} style={{ height: '1px', display: bottomList ? 'none' : 'block' }} />
      </Stack>
    );
  } else {
    return (
      <Stack className="conditinalContent" justifyContent="center" alignItems="center">
        <Image src={'/assets/gif/searching-photos.gif'} alt="searching photos" height={500 / 2} width={500 / 2} />
        <Box maxWidth={550}>
          <h4>Finding for your best moment at HWG</h4>
          <p>
            Sit tight while our system analyzes your photo and learns your unique features. You are free to close this
            page; we will alert you once we found our moment together
          </p>
        </Box>
        <div ref={ref} style={{ height: '1px', display: bottomList ? 'none' : 'block' }} />
      </Stack>
    );
  }
};

export default DashboardPage;
