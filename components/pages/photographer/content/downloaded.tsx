/* eslint-disable @next/next/no-img-element */
'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { Box, CircularProgress, Grid, IconButton, ImageList, ImageListItem, Stack, Typography } from '@mui/material';
import { CurrencyDollarSimple, DownloadSimple, ShoppingCart } from '@phosphor-icons/react';
import { useInView } from 'react-intersection-observer';

// import context
import { StoreContext } from '@/contexts/context';

// import interfaces
import { IPhotoList } from '@/libs/interfaces/photographer';

// import services
import {
  photoListService,
  totalDownloadService,
  totalEarningService,
  totalSoldService,
  totalUploadedService
} from '@/libs/services';

// import utils
import { formatPrice } from '@/utils/convertNumber';
import { IPhotoData } from '@/libs/interfaces/user';

interface DownloadInfoState {
  earningsTotal: number;
  uploadedTotal: number;
  downloadedTotal: number;
  soldTotal: number;
  list: IPhotoList;
}

const DownloadContentComponent = () => {
  const { state, actions } = React.useContext(StoreContext);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [bottomList, setBottomList] = React.useState<boolean>(false);
  const [ref, inView] = useInView({ threshold: 1, rootMargin: '100px' });
  const [downloadData, setDownloadData] = React.useState<DownloadInfoState>({
    earningsTotal: 0,
    uploadedTotal: 0,
    downloadedTotal: 0,
    soldTotal: 0,
    list: {
      content: [],
      page: 0,
      lastPage: 0,
      total: 0
    }
  });

  const fetchData = async () => {
    try {
      const { page } = downloadData.list;
      const nextPage = page + 1;
      const [resEarning, resUploaded, resDownloaded, resSold, resList] = await Promise.all([
        totalEarningService(),
        totalUploadedService(),
        totalDownloadService(),
        totalSoldService(),
        photoListService(nextPage)
      ]);

      setDownloadData(prevData => ({
        ...prevData,
        earningsTotal:
          resEarning.data?.total_earning !== undefined ? Number(resEarning.data.total_earning) : prevData.earningsTotal,
        uploadedTotal:
          resUploaded.data?.total_uploaded_photo !== undefined
            ? Number(resUploaded.data.total_uploaded_photo)
            : prevData.uploadedTotal,
        downloadedTotal:
          resDownloaded.data?.total_downloaded !== undefined
            ? Number(resDownloaded.data.total_downloaded)
            : prevData.downloadedTotal,
        soldTotal: resSold.data?.sold !== undefined ? Number(resSold.data.sold) : prevData.soldTotal,
        list: resList.data?.photoList
          ? {
              content: [...prevData.list.content, ...resList.data.photoList.content],
              page: resList.data.photoList.page,
              lastPage: resList.data.photoList.lastPage,
              total: resList.data.photoList.total
            }
          : prevData.list
      }));
    } catch (error) {
      actions.UPDATE_NOTIFICATION({
        show: true,
        message: 'Something Went Wrong',
        type: 'error',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    const initialFetchData = async () => {
      setIsLoading(true);
      await fetchData();
      setIsLoading(false);
    };

    initialFetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const { page, lastPage } = downloadData.list;

    if (inView && !isLoading) {
      if (page + 1 <= lastPage) {
        setIsLoading(true);
        setTimeout(async () => {
          await fetchData();
          setIsLoading(false);
        }, 3000);
      } else {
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
        setIsLoading(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <>
      {isLoading && !downloadData.list.content ? (
        <Stack alignItems="center" justifyContent="center" height={640}>
          <Image src={'/assets/gif/photos-frame.gif'} alt="Image" width={240} height={240} unoptimized />
          <Typography fontSize="20px">Loading...</Typography>
        </Stack>
      ) : (
        <Grid container mt={5} spacing={3}>
          <Grid item xs={12}>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Stack
                  flexDirection={'row'}
                  alignItems={'flex-start'}
                  justifyContent={'space-between'}
                  sx={{
                    borderRadius: '15px',
                    border: '1px solid #ffffff10',
                    padding: '20px',
                    backgroundColor: '#101010cc'
                  }}
                >
                  <Box>
                    <Typography sx={{ fontSize: '16px', color: '#8D8D8D' }}>Total Download</Typography>
                    <Typography sx={{ fontSize: '24px', color: '#FFFFFF', fontWeight: '600' }}>
                      {downloadData.downloadedTotal} Photos
                    </Typography>
                    <Typography sx={{ fontSize: '16px', color: '#8D8D8D', mt: 2 }}>
                      <Typography component="span" sx={{ fontSize: '16px', color: '#7CFC00', fontWeight: '600' }}>
                        +8.5%
                      </Typography>{' '}
                      from last month
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton sx={{ borderRadius: '12px', background: '#FFFFFF1A' }}>
                      <DownloadSimple size={32} />
                    </IconButton>
                  </Box>
                </Stack>
              </Grid>
              <Grid item xs={4}>
                <Stack
                  flexDirection={'row'}
                  alignItems={'flex-start'}
                  justifyContent={'space-between'}
                  sx={{
                    borderRadius: '15px',
                    border: '1px solid #ffffff10',
                    padding: '20px',
                    backgroundColor: '#101010cc'
                  }}
                >
                  <Box>
                    <Typography sx={{ fontSize: '16px', color: '#8D8D8D' }}>Photo Sold</Typography>
                    <Typography sx={{ fontSize: '24px', color: '#FFFFFF', fontWeight: '800' }}>
                      {downloadData.soldTotal} Photos
                    </Typography>
                    <Typography sx={{ fontSize: '16px', color: '#8D8D8D', mt: 2 }}>
                      <Typography component="span" sx={{ fontSize: '16px', color: '#FF4500', fontWeight: '800' }}>
                        -3%
                      </Typography>{' '}
                      from last month
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton sx={{ borderRadius: '12px', background: '#FFFFFF1A' }}>
                      <ShoppingCart size={32} />
                    </IconButton>
                  </Box>
                </Stack>
              </Grid>
              <Grid item xs={4}>
                <Stack
                  flexDirection={'row'}
                  alignItems={'flex-start'}
                  justifyContent={'space-between'}
                  sx={{
                    borderRadius: '15px',
                    border: '1px solid #ffffff10',
                    padding: '20px',
                    backgroundColor: '#101010cc'
                  }}
                >
                  <Box>
                    <Typography sx={{ fontSize: '16px', color: '#8D8D8D' }}>Total Revenue</Typography>
                    <Typography sx={{ fontSize: '24px', color: '#FFFFFF', fontWeight: '800' }}>
                      Rp{formatPrice(downloadData.earningsTotal.toString(), ',')}
                    </Typography>
                    <Typography sx={{ fontSize: '16px', color: '#8D8D8D', mt: 2 }}>
                      <Typography component="span" sx={{ fontSize: '16px', color: '#FF4500', fontWeight: '800' }}>
                        -6%
                      </Typography>{' '}
                      from last month
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton sx={{ borderRadius: '12px', background: '#FFFFFF1A' }}>
                      <CurrencyDollarSimple size={32} />
                    </IconButton>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <ImageList
              variant="masonry"
              className="imgGrid"
              cols={downloadData.list.content && downloadData.list.content.length > 1 ? 2 : 1}
              gap={20}
              sx={{ columnWidth: '100px' }}
            >
              {downloadData.list && downloadData.list?.content.length > 0 ? (
                downloadData.list?.content.map((item: IPhotoData) => (
                  <ImageListItem key={item.id}>
                    <Box position={'relative'} width={'100%'}>
                      <img
                        src={`${item.url}?w=248&fit=crop&auto=format`}
                        alt={item.filename}
                        loading="lazy"
                        onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
                      />
                      <div className="imgOverlay" />
                    </Box>
                  </ImageListItem>
                ))
              ) : isLoading ? (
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
              ) : (
                <ImageListItem sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Stack alignItems="center" justifyContent="center" height={640}>
                    <Image
                      src={'/assets/gif/photos-frame.gif'}
                      alt="Image"
                      width={240}
                      height={240}
                      style={{ maxWidth: '240px' }}
                    />

                    <Typography fontSize="20px" fontWeight={600} mt={2} sx={{ color: 'white' }}>
                      No content available
                    </Typography>
                    <Typography fontSize="16px" fontWeight={400} sx={{ textAlign: 'center' }}>
                      Once recorded, your data will paint the picture.
                      <br />
                      Start uploading some content now
                    </Typography>
                  </Stack>
                </ImageListItem>
              )}
            </ImageList>
            {isLoading && downloadData.list.content && downloadData.list.content.length > 0 ? (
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
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default DownloadContentComponent;
