/* eslint-disable @next/next/no-img-element */
'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, CircularProgress, Grid, IconButton, ImageList, ImageListItem, Stack, Typography } from '@mui/material';
import { CurrencyDollarSimple, DownloadSimple, ShoppingCart } from '@phosphor-icons/react';

// import interfaces
import { IContentDetail } from '@/libs/interfaces/common';
import { IPhotoData } from '@/libs/interfaces/user';

// import services
import { contentDetailService } from '@/libs/services';

const DownloadContentComponent = () => {
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [contentDetail, setContentDetail] = React.useState<IContentDetail | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await contentDetailService('117');

      if (data.data?.contentDetail) {
        setContentDetail(data.data?.contentDetail);
      }
    };

    fetchData();
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const router = useRouter();
  return (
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
                <Typography sx={{ fontSize: '24px', color: '#FFFFFF', fontWeight: '600' }}>5134 Photos</Typography>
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
                <Typography sx={{ fontSize: '24px', color: '#FFFFFF', fontWeight: '800' }}>12 Photos</Typography>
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
                <Typography sx={{ fontSize: '24px', color: '#FFFFFF', fontWeight: '800' }}>Rp13,500,000</Typography>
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
        <ImageList variant="masonry" className="imgGrid" cols={2} gap={20} sx={{ columnWidth: '100px' }}>
          {contentDetail && contentDetail?.photos.length > 0 ? (
            contentDetail.photos.map((item: IPhotoData) => (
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
          ) : (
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
        </ImageList>
      </Grid>
    </Grid>
  );
};

export default DownloadContentComponent;
