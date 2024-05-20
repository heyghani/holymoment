/* eslint-disable @next/next/no-img-element */
'use client';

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

  const [loading, setLoading] = React.useState(false);
  const [ref, inView] = useInView({ threshold: 1, rootMargin: '100px' });
  const [pageData, setPageData] = React.useState<IUserPhoto>({
    image: [],
    page: 0,
    lastPage: 0,
    total: 0
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await userPhotoService(1);

      const { data, status } = response;

      if (status >= 400) {
        throw new Error('Oops! Something Went Wrong');
      }

      setPageData({
        ...pageData,
        image: data?.image?.image!,
        page: 1,
        lastPage: data?.image?.lastPage!,
        total: data?.image?.total!
      });
    } catch (error: any) {
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: error.message || '',
        type: 'error',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchMoreData = async () => {
    setLoading(true);
    try {
      const response = await userPhotoService(pageData.page + 1);

      const { data, status } = response;

      if (status >= 400) {
        throw new Error('Oops! Something Went Wrong');
      }

      setPageData({
        ...pageData,
        image: [...pageData.image, ...data?.image?.image!],
        page: 1,
        lastPage: data?.image?.lastPage!,
        total: data?.image?.total!
      });
    } catch (error: any) {
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: error.message || '',
        type: 'error',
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
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    if (inView) {
      fetchMoreData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <Box>
      <Toolbar />
      <Stack spacing={1}>
        <h2>Result</h2>
        <p>Found {pageData?.total} moments that include you</p>
      </Stack>
      <Tabs value={value} onChange={handleChange} className="tabView">
        <Tab icon={<Rectangle size={24} />} iconPosition="start" label="Thumbnail" />
        <Tab icon={<GridFour size={24} />} iconPosition="start" label="Grid" />
      </Tabs>
      <Box position={'relative'}>
        {pageData && pageData.image.length > 0 ? (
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
        ) : null}
        {loading && (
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
        )}
        <div ref={ref} style={{ height: '1px' }} />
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
};

export default DashboardPage;
