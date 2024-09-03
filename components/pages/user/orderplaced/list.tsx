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
  Stack,
  Typography
} from '@mui/material';
import { DownloadSimple, ShareNetwork } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

import Image from 'next/image';

// import interfaces
import { IPhotoDownload } from '@/libs/interfaces/download';

// import services
import { downloadService } from '@/libs/services';

// import utils
import { encryptUtils } from '@/utils';
import { IResponseViewTransaction } from '@/libs/interfaces/common';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface OrderPlacedListProps {
  purchasedPhoto?: IResponseViewTransaction;
}

const OrderPlacedList: React.FC<OrderPlacedListProps> = props => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [clickDownload, setClickDownload] = React.useState<boolean>(false);
  const [purchasedPhoto, setPurchasedPhoto] = React.useState<IResponseViewTransaction | undefined>(
    props?.purchasedPhoto
  );
  const isHolywingsApp = window.navigator.userAgent.includes('holywings');

  const ableToShare = () => {
    try {
      return navigator.canShare;
    } catch (e) {}

    return false;
  };

  const share = async (title: string, text: string, blob: Blob) => {
    const filename = `${title}.png`;
    const data = {
      files: [
        new File([blob], filename, {
          type: 'image/png'
        })
      ],
      title: title,
      text: text
    };
    try {
      if (!navigator.canShare(data)) {
        dispatch(
          updateNotification({
            show: true,
            message: 'We doesnt have permission to share',
            type: 'warning',
            position: {
              vertical: 'top',
              horizontal: 'center'
            }
          })
        );
      }
      await navigator.share(data);
      dispatch(
        updateNotification({
          show: true,
          message: 'Successfully share your image',
          type: 'success',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    } catch (err) {
      console.error(err);
    }
  };

  const shareImage = async (photo: IPhotoDownload) => {
    try {
      const response = await downloadService.downloadPhoto(photo.download_url);

      if (response.status == 200) {
        const data = await fetch(response.data);
        const blob = await data.blob();

        share(photo.photo.filename, photo.photo.date_taken, blob);
      }
    } catch (error: any) {
      dispatch(
        updateNotification({
          show: true,
          message: 'Something Went Wrong' + error.message,
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  };

  const downloadImage = async (photo: IPhotoDownload) => {
    try {
      if (clickDownload) {
        throw new Error('to much click');
      }
      setClickDownload(true);
      const response = await downloadService.downloadPhoto(photo.download_url);

      if (response.status == 200) {
        window.location.href = response.data;
        dispatch(
          updateNotification({
            show: true,
            message: 'Your download has been started',
            type: 'success',
            position: {
              vertical: 'top',
              horizontal: 'center'
            }
          })
        );
      }
    } catch (error: any) {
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
    <Box className="withPadding downloadPage">
      <Stack
        mt={6}
        mb={4}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <IconButton aria-label="back"></IconButton>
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
          {purchasedPhoto && purchasedPhoto.paid.length > 0 && (
            <>
              <h2>PAID PHOTOS</h2>
              <ImageList
                variant="masonry"
                className="imgGrid"
                cols={1}
                gap={20}
                sx={{ columnWidth: '100px', marginTop: 3 }}
              >
                {purchasedPhoto?.paid.map(item => (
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
                        <Stack flexDirection={'row'} gap={2}>
                          {ableToShare() && (
                            <Button
                              color="secondary"
                              endIcon={clickDownload ? undefined : <ShareNetwork weight="bold" />}
                              variant="outlined"
                              className="btn"
                              sx={{ color: '#FFFFFF' }}
                              disabled={clickDownload}
                              onClick={() => {
                                shareImage(item);
                              }}
                            >
                              Share
                            </Button>
                          )}
                          <Button
                            color="primary"
                            endIcon={clickDownload ? undefined : <DownloadSimple weight="bold" />}
                            variant="contained"
                            className="btn btnPrimary"
                            disabled={clickDownload}
                            onClick={() => {
                              downloadImage(item);
                            }}
                          >
                            {clickDownload ? (
                              <CircularProgress size={20} />
                            ) : isHolywingsApp ? (
                              `Share & Download`
                            ) : (
                              'Download'
                            )}
                          </Button>
                        </Stack>
                      }
                    />
                  </ImageListItem>
                ))}
              </ImageList>
            </>
          )}
          {purchasedPhoto && purchasedPhoto.free.length > 0 && (
            <>
              <h2>FREE PHOTOS</h2>
              <ImageList
                variant="masonry"
                className="imgGrid"
                cols={1}
                gap={20}
                sx={{ columnWidth: '100px', marginTop: 3 }}
              >
                {purchasedPhoto?.free.map(item => (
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
                          <Typography noWrap component={'h3'} color={'#8D8D8D'}>
                            {item.photo.location}
                          </Typography>
                        </>
                      }
                      position={'below'}
                      actionIcon={
                        <Stack flexDirection={'row'} marginLeft={1} gap={1}>
                          {ableToShare() && (
                            <Button
                              color="secondary"
                              endIcon={clickDownload ? undefined : <ShareNetwork weight="bold" />}
                              variant="outlined"
                              className="btn"
                              sx={{ color: '#FFFFFF' }}
                              disabled={clickDownload}
                              onClick={() => {
                                shareImage(item);
                              }}
                            >
                              Share
                            </Button>
                          )}
                          <Button
                            color="primary"
                            endIcon={clickDownload ? undefined : <DownloadSimple weight="bold" />}
                            variant="contained"
                            className="btn btnPrimary"
                            disabled={clickDownload}
                            onClick={() => {
                              downloadImage(item);
                            }}
                          >
                            {clickDownload ? (
                              <CircularProgress size={20} />
                            ) : isHolywingsApp ? (
                              `Share & Download`
                            ) : (
                              'Download'
                            )}
                          </Button>
                        </Stack>
                      }
                    />
                  </ImageListItem>
                ))}
              </ImageList>
            </>
          )}
        </Box>
      </Stack>
      <Stack flexDirection={'row'} gap={2} className="rowFixed">
        <Button color="primary" variant="outlined" className="btn btnOutline btnBlur" onClick={() => router.push('/')}>
          Go Home
        </Button>
      </Stack>
    </Box>
  );
};

export default OrderPlacedList;
