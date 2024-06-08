'use client';
// import modules
import React from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Link,
  Stack,
  Toolbar,
  Typography
} from '@mui/material';
import { CaretLeft, DownloadSimple } from '@phosphor-icons/react';
import { ArrowForwardIos } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useInView } from 'react-intersection-observer';

import Image from 'next/image';

// import interfaces
import { IDownloadPhoto, IPhoto, IPhotoDownload } from '@/libs/interfaces/download';

// import context
import { StoreContext } from '@/contexts/context';

// import services
import { downloadService } from '@/libs/services';

// import components
// import FindContentComponent from '@/components/pages/user/main/findContent';
import NoContentComponent from '@/components/pages/user/main/noContent';

// import utils
import { dateUtils, encryptUtils } from '@/utils';
import { IResponseViewTransaction } from '@/libs/interfaces/common';

interface OrderPlacedListProps {
  purchasedPhoto?: IResponseViewTransaction;
}

const OrderPlacedList: React.FC<OrderPlacedListProps> = props => {
  const router = useRouter();

  const { state, actions } = React.useContext(StoreContext);
  const [clickDownload, setClickDownload] = React.useState<boolean>(false);
  const [purchasedPhoto, setPurchasedPhoto] = React.useState<IResponseViewTransaction | undefined>(
    props?.purchasedPhoto
  );

  const downloadImage = async (photo: IPhotoDownload) => {
    try {
      if (clickDownload) {
        throw new Error('to much click');
      }
      setClickDownload(true);
      const data = await downloadService.downloadPhoto(photo.download_url);
      const arrayBuffer = encryptUtils.base64ToArrayBuffer(data);

      const blob = new Blob([arrayBuffer], { type: 'image/png' });
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = photo.photo.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error: any) {
      console.error(error);
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: 'Something Went Wrong',
        type: 'warning',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
    } finally {
      setClickDownload(false);
    }
  };

  return (
    <Box className="withPadding downloadPage">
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
        <h2>Order Placed</h2>
        <Box width={32}></Box>
      </Stack>
      <Stack mb={3} className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'}>
        <Box className="active" />
        <Box className="active" />
        <Box className="active" />
      </Stack>
      <Image src={'/assets/gif/general-positive.gif'} alt="Payment Success" height={500 / 2} width={500 / 2} />
      <h1>
        Thank You for Capturing<br></br>Moments with Us!
      </h1>
      <Typography mt={2} component={'h3'} fontWeight={300} color={'#8D8D8D'}>
        Your purchase has been successfully processed. You can now download your captured moments here or from the
        Download Page.
      </Typography>
      <Stack mt={3} flexDirection={'column'} gap={4} divider={<Divider />}>
        <Box mt={4}>
          <h2>PAID PHOTOS</h2>
          <ImageList
            variant="masonry"
            className="imgGrid"
            cols={1}
            gap={20}
            sx={{ columnWidth: '100px', marginTop: 3 }}
          >
            {purchasedPhoto ? (
              purchasedPhoto?.paid.map(item => (
                <ImageListItem key={item.photo.filename}>
                  <Box position={'relative'} width={'100%'}>
                    <img src={item.photo.url} loading="lazy" />
                    <div className="imgOverlay" />
                  </Box>
                  <ImageListItemBar
                    title={
                      <>
                        <Typography noWrap fontWeight={800} component={'h3'}>
                          {item.photo.filename}
                        </Typography>{' '}
                        <Typography component={'h3'} color={'#8D8D8D'}>
                          {item.photo.location}
                        </Typography>
                      </>
                    }
                    position={'below'}
                    actionIcon={
                      <Button
                        color="primary"
                        // endIcon={<DownloadSimple size={32} />}
                        endIcon={<DownloadSimple weight="bold" />}
                        variant="contained"
                        className="btn btnPrimary"
                        disabled={clickDownload}
                        onClick={() => {
                          downloadImage(item);
                        }}
                      >
                        Download
                      </Button>
                    }
                  />
                </ImageListItem>
              ))
            ) : (
              <></>
            )}
          </ImageList>
          <h2>FREE PHOTOS</h2>
          <ImageList
            variant="masonry"
            className="imgGrid"
            cols={1}
            gap={20}
            sx={{ columnWidth: '100px', marginTop: 3 }}
          >
            {purchasedPhoto ? (
              purchasedPhoto?.free.map(item => (
                <ImageListItem key={item.photo.filename}>
                  <Box position={'relative'} width={'100%'}>
                    <img src={item.photo.url} loading="lazy" />
                    <div className="imgOverlay" />
                  </Box>
                  <ImageListItemBar
                    title={
                      <>
                        <Typography noWrap fontWeight={800} component={'h3'}>
                          {item.photo.filename}
                        </Typography>{' '}
                        <Typography component={'h3'} color={'#8D8D8D'}>
                          {item.photo.location}
                        </Typography>
                      </>
                    }
                    position={'below'}
                    actionIcon={
                      <Button
                        color="primary"
                        // endIcon={<DownloadSimple size={32} />}
                        endIcon={<DownloadSimple weight="bold" />}
                        variant="contained"
                        className="btn btnPrimary"
                        disabled={clickDownload}
                        onClick={() => {
                          downloadImage(item);
                        }}
                      >
                        Download
                      </Button>
                    }
                  />
                </ImageListItem>
              ))
            ) : (
              <></>
            )}
          </ImageList>
        </Box>
      </Stack>
      <Stack flexDirection={'row'} gap={2} className="rowFixed">
        <Button color="primary" variant="outlined" className="btn btnOutline btnBlur" onClick={() => router.push('/')}>
          Go Home
        </Button>
        <Button
          color="primary"
          variant="contained"
          className="btn btnPrimary"
          onClick={async () => {
            const nextRoute = '/user/cart';
            router.push(nextRoute);
          }}
        >
          Download All
        </Button>
      </Stack>
    </Box>
  );
};

export default OrderPlacedList;
