/* eslint-disable @next/next/no-img-element */
'use client';

import * as React from 'react';
import { Box, Button, Chip, ImageList, ImageListItem, ImageListItemBar, Stack, Toolbar } from '@mui/material';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Rectangle, ArrowRight, GridFour, ShoppingCart } from '@phosphor-icons/react';
import { userPhotoService } from '@/_lib/services';
import { IPhoto, IUserPhoto } from '@/_lib/interfaces/user';
import { dateUtils } from '@/_utils';
import dayjs from 'dayjs';

interface DashboardPageProps {
  children?: React.ReactNode;
}

const DashboardPage: React.FC<DashboardPageProps> = () => {
  const [value, setValue] = React.useState(0);
  const [pageData, setPageData] = React.useState<IUserPhoto | null>(null);
  const [loading, setLoading] = React.useState(true);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  React.useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await userPhotoService();
        if (data.data?.image) {
          setPageData(data.data?.image);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
                  srcSet={`${item.photo.url}?w=248&fit=crop&auto=format&dpr=2 2x`}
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
      </Box>
      <Button color="primary" variant="contained" className="btn btnPrimary btnCart" href="" onClick={() => {}}>
        <span>0 Photos Selected</span>
        <Stack flexDirection="row" alignItems="center" gap={'5px'}>
          <span>
            <strong>Checkout</strong>
          </span>
          <ArrowRight size={20} />
        </Stack>
      </Button>
    </Box>
  );
};

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1549388604-817d15aa0110',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1525097487452-6278ff080c31',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1588436706487-9d55d73a39e3',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1574180045827-681f8a1a9622',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1530731141654-5993c3016c77',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  },
  {
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4',
    title: 'HW Helen’s Night Mart',
    date: 'December 12, 2023'
  }
];

export default DashboardPage;
