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
import { DownloadSimple } from '@phosphor-icons/react';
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

  if (!loading && pageData.page == 1 && pageData.image.length == 0) {
    return <NoContentComponent bottomList={bottomList} customRef={ref} />;
  }

  return (
    <Box className="withPadding downloadPage">
      <Toolbar />
      <h1>Download</h1>
      <Stack mt={3} flexDirection={'column'} gap={4} divider={<Divider />}>
        {pageData?.image.map((item: IPhoto) => (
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
