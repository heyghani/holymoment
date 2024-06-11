'use client';
// import modules
import React, { Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, Box, Button, Divider, Grid, Stack, Typography } from '@mui/material';
import { encryptUtils } from '@/utils';
import { IPhotoData } from '@/libs/interfaces/user';
import dayjs from 'dayjs';
import { formatPrice } from '@/utils/convertNumber';

interface SuccessPageProps {
  searchParams: {
    detail: string;
  };
}

const UploadSuccessPage: React.FC<SuccessPageProps> = props => {
  const router = useRouter();
  const detailDecode = encryptUtils.decodeBase64(props.searchParams.detail);
  const detailData: IPhotoData = JSON.parse(encryptUtils.decrypt(JSON.parse(detailDecode)));

  const [resolution, setResoulution] = React.useState<string>('');

  React.useEffect(() => {
    const findResolution = () => {
      const img = new window.Image() as HTMLImageElement;
      img.src = detailData.url;
      img.onload = () => {
        const resImage = `${img.width}px x ${img.height}px`;
        setResoulution(resImage);
      };
    };

    findResolution();
  }, [detailData.url]);

  return (
    <Box className="withPadding">
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'} mt={6} mb={1}>
        <Box className="active" />
        <Box className="active" />
        <Box className="active" />
      </Stack>
      <Stack className="contentHeader" flexDirection={'row'} alignItems={'center'}>
        <Box component="img" src={'/assets/GeneralSuccess.png'} alt="" sx={{ width: '150px' }} />
        <Box>
          <h3>UPLOAD SUCCESS</h3>
          <Typography>
            Your moments has been successfully uploaded to our server. You can now track your content status on
            dashboard
          </Typography>
        </Box>
      </Stack>
      <Box mt={3} className="contentWrapper">
        <Suspense fallback={<div></div>}>
          {detailData && resolution && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={detailData.url} alt="" style={{ width: '100%' }} />
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid xs={6}>
                    <Box>
                      <h3>{detailData.location}</h3>
                      <Typography>{dayjs(detailData.date_taken).format('DD MMMM YYYY')}</Typography>
                    </Box>
                  </Grid>
                  <Grid xs={6}>
                    <Box>
                      <h3>File Information</h3>
                      <Typography>
                        {resolution} | {detailData.filename}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Divider />
              </Grid>
              {/* <Grid item xs={12}>
                <Grid container>
                  <Grid xs={6}>
                    <Box>
                      <h3>CAPTURED BY</h3>
                      <Stack flexDirection={'row'} alignItems={'center'} gap={2} mt={2}>
                        <Avatar src={detailData.photographer.profile_image} sx={{ height: '50px', width: '50px' }} />
                        <Box>
                          <h3>{detailData.photographer.name}</h3>
                          <Typography>@{detailData.photographer.username}</Typography>
                        </Box>
                      </Stack>
                    </Box>
                  </Grid>
                  <Grid xs={6}>
                    <Box>
                      <h3>PHOTO PRICE</h3>
                      <Stack
                        sx={{
                          borderRadius: '4px',
                          padding: '12px',
                          backgroundColor: '#1E1E1E',
                          mt: 2
                        }}
                        flexDirection={'row'}
                        justifyContent={'space-between'}
                      >
                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                          <Typography
                            style={{
                              fontSize: '24px',
                              fontWeight: '800',
                              color: '#FFFFFF'
                            }}
                          >
                            Rp{formatPrice(detailData.price.toString(), ',')}
                          </Typography>
                          <Typography sx={{ fontFamily: 'Work Sans', fontSize: '14px', fontWeight: 400 }}>
                            Your earnings: Rp{formatPrice((detailData.price - 20000 || 0).toString(), ',')}
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>
                  </Grid>
                </Grid>
              </Grid> */}
              <Grid item xs={12}>
                <Button variant="contained" className="btn btnPrimary" onClick={() => router.push('/')}>
                  View Dashboard
                </Button>
              </Grid>
            </Grid>
          )}
        </Suspense>
      </Box>
    </Box>
  );
};

export default UploadSuccessPage;
