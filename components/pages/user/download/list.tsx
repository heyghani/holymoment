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
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography
} from '@mui/material';
import { DownloadSimple, Info, ShareNetwork } from '@phosphor-icons/react';
import { ArrowForwardIos, MoreVert } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useInView } from 'react-intersection-observer';

// import interfaces
import { IDownloadPhoto, IPhoto, IPhotoDownload } from '@/libs/interfaces/download';

// import services
import { downloadService } from '@/libs/services';

// import components
// import FindContentComponent from '@/components/pages/user/main/findContent';
import NoContentComponent from '@/components/pages/user/main/noContent';

// import utils
import { dateUtils, encryptUtils } from '@/utils';
import { useCleverTap } from '@/hooks/useClevertap';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface DownloadListContentProps {
  purchasedPhoto: IDownloadPhoto;
}

const DownloadListContent: React.FC<DownloadListContentProps> = props => {
  const dispatch = useAppDispatch();
  const { captureEvent } = useCleverTap();
  const router = useRouter();

  const [clickDownload, setClickDownload] = React.useState<boolean>(false);
  const [pageData, setPageData] = React.useState<IDownloadPhoto>(props.purchasedPhoto);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [ref, inView] = useInView({ threshold: 1, rootMargin: '100px' });
  const [bottomList, setBottomList] = React.useState<boolean>(false);
  const [anchorEl, setAnchorEl] = React.useState<{ [key: string]: HTMLElement | null }>({});

  const isHolywingsApp = window.navigator.userAgent.includes('Holywings');

  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>, photoId: string) => {
    setAnchorEl(prev => ({ ...prev, [photoId]: event.currentTarget }));
  };

  const handleMenuClose = (photoId: string) => {
    setAnchorEl(prev => ({ ...prev, [photoId]: null }));
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const { page } = pageData;
      const nextPage = page + 1;
      const response = await downloadService.getPurchasedPhoto(nextPage);
      const { data } = response;

      if (nextPage === data?.image?.page!) {
        setPageData({
          ...pageData,
          image: [...pageData.image, ...data?.download?.image!],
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
    }
  };

  React.useEffect(() => {
    if (inView && pageData.page + 1 <= pageData.lastPage) {
      fetchData();
    }

    if (inView && pageData.page + 1 > pageData.lastPage) {
      setBottomList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  React.useEffect(() => {
    if (bottomList) {
      setLoading(false);
    }
  }, [bottomList]);

  const ableToShare = () => {
    try {
      return navigator.canShare;
    } catch (e) {}

    return false;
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
        captureEvent('Download Success', {
          Method: 'User clicked download',
          Status: 'Download success'
        });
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
      captureEvent('Download Failed', {
        Method: 'User clicked download',
        Status: 'Download Failed'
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
        captureEvent('Share Image', {
          Method: 'User clicked share',
          Status: 'Share image success'
        });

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

  if (!loading && pageData.page == 1 && pageData.image.length == 0) {
    return <NoContentComponent bottomList={bottomList} customRef={ref} />;
  }

  return (
    <Box className="withPadding downloadPage">
      <Toolbar />
      <h1>Download</h1>
      <Box mt={2} p={2} border={1} borderColor={'#8D8D8D'} borderRadius={'6px'}>
        <Stack flexDirection={'row'} gap={2} justifyContent={'flex-start'}>
          <h3>
            <Info size={24} weight="bold" />
          </h3>
          <Typography component={'h4'} color={'#8D8D8D'}>
            <h3>Photos will be saved to Files</h3>
            Due to iOS permissions, photos you download are saved in the &quot;Files&quot; app instead of the Gallery.
            To save your photos to your Gallery go to the &quot;Files&quot; app, search Holywings folder, locate your
            photos, and move them to your Gallery.
          </Typography>
        </Stack>
      </Box>
      <Stack>
        {pageData?.image
          .filter((item: IPhoto) => item.is_pending)
          .map((item: IPhoto) => {
            return (
              <Box mt={4} key={item.session_id}>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} mb={4}>
                  <Box>
                    <Typography component={'h4'} color={'#8D8D8D'}>
                      Transaction on
                    </Typography>
                    <h3>{dateUtils(item.purchased_at, 'MMMM DD, YYYY • HH:mm A')}</h3>
                  </Box>
                  <Box padding={1} bgcolor={'#E5C14433'} borderRadius={'4px'}>
                    <Typography component={'h4'} color={'#FFC90D'}>
                      Pending Payment
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            );
          })}
      </Stack>
      <Stack mt={3} flexDirection={'column'} gap={4} divider={<Divider />}>
        {pageData?.image
          .filter((item: IPhoto) => !item.is_pending)
          .map((item: IPhoto) => (
            <Box mt={4} key={item.session_id}>
              <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} mb={4}>
                <Box>
                  <Typography component={'h4'} color={'#8D8D8D'}>
                    Purchased on
                  </Typography>
                  <h3>{dateUtils(item.purchased_at, 'MMMM DD, YYYY')}</h3>
                </Box>
                <Link
                  className="linkBack"
                  onClick={() => {
                    router.push(`/user/download/${item.session_id}`);
                  }}
                  mb={0.5}
                >
                  <span>VIEW TRANSACTION</span>
                  <ArrowForwardIos sx={{ fontSize: '12px' }} />
                </Link>
              </Stack>
              <ImageList variant="masonry" className="imgGrid" cols={2} gap={20} sx={{ columnWidth: '100px' }}>
                {item.photos.map(child => {
                  if (child.status > 0) {
                    const photoId = child.photo.filename;
                    return (
                      <ImageListItem key={child.photo.filename}>
                        <Box position={'relative'} width={'100%'}>
                          <img src={child.photo.url} loading="lazy" />
                          <div className="imgOverlay" />
                        </Box>
                        <ImageListItemBar
                          title={
                            <>
                              <Typography noWrap fontWeight={800} component={'h3'}>
                                {child.photo.filename}
                              </Typography>{' '}
                              <Typography noWrap component={'h3'} color={'#8D8D8D'}>
                                {child.photo.location}
                              </Typography>
                              <Typography component={'h3'} color={'#8D8D8D'}>
                                {dateUtils(child.photo.date_taken, 'MMMM DD, YYYY')}
                              </Typography>
                            </>
                          }
                          subtitle={
                            <Typography component={'h3'} color={'#8D8D8D'}>
                              By {child.photo.photographer.username}
                            </Typography>
                          }
                          position={'below'}
                          actionIcon={
                            <>
                              <IconButton
                                aria-label="more"
                                aria-controls="ellipsis-menu"
                                aria-haspopup="true"
                                onClick={event => handleMenuClick(event, photoId)}
                              >
                                <MoreVert sx={{ fontSize: '18px' }} />
                              </IconButton>
                              <Menu
                                id={`ellipsis-menu-${photoId}`}
                                anchorEl={anchorEl[photoId]}
                                open={Boolean(anchorEl[photoId])}
                                onClose={() => handleMenuClose(photoId)}
                              >
                                {ableToShare() && (
                                  <MenuItem>
                                    <Link
                                      className="linkBack"
                                      onClick={() => {
                                        shareImage(child);
                                        handleMenuClose(photoId);
                                      }}
                                      mb={0.5}
                                    >
                                      <ShareNetwork color="#FFFFFF" size={14} weight="bold" />
                                      <Typography component={'h4'}>Share</Typography>
                                    </Link>
                                  </MenuItem>
                                )}
                                <MenuItem>
                                  <Link
                                    className="linkBack"
                                    onClick={() => {
                                      downloadImage(child);
                                      handleMenuClose(photoId);
                                    }}
                                    mb={0.5}
                                  >
                                    <DownloadSimple color="#FFFFFF" size={14} weight="bold" />
                                    <Typography component={'h4'}>
                                      {isHolywingsApp ? `Share & Download` : `Download`}
                                    </Typography>
                                  </Link>
                                </MenuItem>
                              </Menu>
                            </>
                          }
                        />
                      </ImageListItem>
                    );
                  }
                  return null;
                })}
              </ImageList>
            </Box>
          ))}
      </Stack>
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
  );
};

export default DownloadListContent;
