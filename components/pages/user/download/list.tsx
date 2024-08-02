'use client';
// import modules
import React from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Link,
  Stack,
  Toolbar,
  Typography
} from '@mui/material';
import { DownloadSimple, Info, Share } from '@phosphor-icons/react';
import { ArrowForwardIos } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useInView } from 'react-intersection-observer';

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

interface DownloadListContentProps {
  purchasedPhoto: IDownloadPhoto;
}

const DownloadListContent: React.FC<DownloadListContentProps> = props => {
  const router = useRouter();

  const { state, actions } = React.useContext(StoreContext);
  const [clickDownload, setClickDownload] = React.useState<boolean>(false);
  const [pageData, setPageData] = React.useState<IDownloadPhoto>(props.purchasedPhoto);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [ref, inView] = useInView({ threshold: 1, rootMargin: '100px' });
  const [bottomList, setBottomList] = React.useState<boolean>(false);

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
        actions.UPDATE_NOTIFICATION({
          show: true,
          message: 'Your download has been started',
          type: 'success',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        });
      }
    } catch (error: any) {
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

  const share = async (title: string, text: string, blob: Blob) => {
    const data = {
      files: [
        new File([blob], 'file.png', {
          type: blob.type
        })
      ],
      title: title,
      text: text
    };
    try {
      if (!navigator.canShare(data)) {
        actions.UPDATE_NOTIFICATION({
          show: true,
          message: 'We doesnt have permission to share',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        });
      }
      await navigator.share(data);
    } catch (err) {
      console.error(err);
    }
  };

  const shareImage = async (photo: IPhotoDownload) => {
    try {
      if (clickDownload) {
        throw new Error('to much click');
      }
      setClickDownload(true);
      const response = await downloadService.downloadPhoto(photo.download_url);

      if (response.status == 200) {
        const data = await fetch(response.data);
        const blob = await data.blob();

        share('Test', 'Text', blob);

        actions.UPDATE_NOTIFICATION({
          show: true,
          message: 'Your download has been started',
          type: 'success',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        });
      }
    } catch (error: any) {
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: 'Something Went Wrong test' + error.message,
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
              <ImageList variant="masonry" className="imgGrid" cols={1} gap={20} sx={{ columnWidth: '100px' }}>
                {item.photos.map((child, index: number) => {
                  if (child.status > 0) {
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
                              <Typography component={'h3'} color={'#8D8D8D'}>
                                {child.photo.location}
                              </Typography>
                              <Typography component={'h3'} color={'#8D8D8D'}>
                                {dateUtils(child.photo.date_taken, 'MMMM DD, YYYY')}
                              </Typography>
                            </>
                          }
                          subtitle={<p>By {child.photo.photographer.username}</p>}
                          position={'below'}
                          actionIcon={
                            <>
                              <Button
                                color="primary"
                                // endIcon={<DownloadSimple size={32} />}
                                endIcon={clickDownload ? undefined : <DownloadSimple weight="bold" />}
                                variant="contained"
                                className="btn btnPrimary"
                                disabled={clickDownload}
                                onClick={() => {
                                  downloadImage(child);
                                }}
                              >
                                {clickDownload ? <CircularProgress size={20} /> : `Download`}
                              </Button>
                              {ableToShare() && (
                                <Button
                                  color="secondary"
                                  // endIcon={<DownloadSimple size={32} />}
                                  endIcon={clickDownload ? undefined : <Share weight="bold" />}
                                  variant="contained"
                                  className="btn mt-5"
                                  disabled={clickDownload}
                                  onClick={() => {
                                    shareImage(child);
                                    // downloadImage(child);
                                  }}
                                >
                                  {clickDownload ? <CircularProgress size={20} /> : `Share`}
                                </Button>
                              )}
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
