/* eslint-disable @next/next/no-img-element */
'use client';
// import modules
import React, { Suspense } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  ButtonBase,
  Chip,
  CircularProgress,
  Grid,
  ImageList,
  ImageListItem,
  Stack,
  Tooltip,
  TooltipProps,
  Typography,
  styled,
  tooltipClasses
} from '@mui/material';
import { CaretLeft, PencilSimple } from '@phosphor-icons/react';
import dayjs from 'dayjs';

// import modules
import { IContentDetail } from '@/libs/interfaces/common';
import { IPhotoData } from '@/libs/interfaces/user';

// import service
import { contentDetailService } from '@/libs/services';
import ModalEdit from './modalEdit';

interface ContentDetailProps {
  id: string;
}

interface EditModalProps {
  open: boolean;
  data: IPhotoData | null;
}

const BootstrapTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} arrow classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: '#FFC90D'
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: '#FFC90D',
    color: 'black',
    padding: '12px',
    fontSize: '12px'
  }
}));

const ContentDetail = (props: ContentDetailProps) => {
  const router = useRouter();
  const [openEditModal, setOpenEditModal] = React.useState<EditModalProps>({ open: false, data: null });
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [contentDetail, setContentDetail] = React.useState<IContentDetail | null>(null);

  const handleOpenEditModal = (data: IPhotoData) => {
    data.date_taken = dayjs(data?.date_taken).format('DD-MM-YYYY');
    setOpenEditModal({ open: true, data: data });
  };

  const handleCloseEditModal = () => {
    setOpenEditModal({ open: false, data: null });
  };

  React.useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await contentDetailService(props.id);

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

  return (
    <>
      {isLoading ? (
        <Grid container mt={3}>
          <Grid item xs={12} mb={2}>
            <Button
              sx={{
                color: 'white',
                textTransform: 'capitalize',
                fontSize: '20px',
                fontWeight: '400',
                ':hover': {
                  background: 'none',
                  border: 'none'
                },
                ':active': {
                  background: 'none',
                  border: 'none'
                }
              }}
              variant="text"
              disableRipple
              startIcon={<CaretLeft size={20} />}
              onClick={() => router.push('/photographer/content')}
            >
              Back
            </Button>
          </Grid>
          <Grid item xs={12} mb={2}>
            <Stack alignItems="center" justifyContent="center" height={640}>
              <Image src={'/assets/gif/photos-frame.gif'} alt="Image" width={240} height={240} unoptimized />
              <Typography fontSize="20px">Loading...</Typography>
            </Stack>
          </Grid>
        </Grid>
      ) : (
        <Grid container mt={3}>
          <Grid item xs={12} mb={2}>
            <Button
              sx={{
                color: 'white',
                textTransform: 'capitalize',
                fontSize: '20px',
                fontWeight: '400',
                ':hover': {
                  background: 'none',
                  border: 'none'
                },
                ':active': {
                  background: 'none',
                  border: 'none'
                }
              }}
              variant="text"
              disableRipple
              startIcon={<CaretLeft size={20} />}
              onClick={() => router.push('/photographer/content')}
            >
              Back
            </Button>
          </Grid>
          <Grid item xs={12} p={1} mb={3}>
            <Grid container>
              <Grid item xs={6}>
                <Stack flexDirection={'column'} alignItems={'start'}>
                  <Typography sx={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                    {contentDetail?.location}
                  </Typography>
                  <Typography sx={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                    {dayjs(contentDetail?.session_uploaded_at).format('ddd, DD MMMM YYYY')}
                  </Typography>
                </Stack>
              </Grid>
              <Grid item xs={6}>
                <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'}>
                  <Stack flexDirection={'column'} alignItems={'start'}>
                    <Typography sx={{ fontSize: '16px' }}>ID</Typography>
                    <Typography sx={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                      {contentDetail?.id}
                    </Typography>
                  </Stack>
                  <Stack flexDirection={'column'} alignItems={'start'}>
                    <Typography sx={{ fontSize: '16px' }}>Photo</Typography>
                    <Typography sx={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                      {contentDetail?.total_photos}
                    </Typography>
                  </Stack>
                  <Stack flexDirection={'column'} alignItems={'start'}>
                    <Typography sx={{ fontSize: '16px' }}>Upload Date</Typography>
                    <Typography sx={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                      {dayjs(contentDetail?.photo_date).format('ddd, DD MMMM YYYY')}
                    </Typography>
                  </Stack>
                  <Stack flexDirection={'column'} alignItems={'start'}>
                    <Chip
                      label="Edit"
                      icon={<PencilSimple size={16} />}
                      //   onClick={handleOpenEditModal}
                      variant="outlined"
                      sx={{
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        padding: '8px',
                        fontSize: '16px'
                      }}
                    />
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} p={1} mb={3}>
            <ImageList
              variant="masonry"
              className="imgGrid"
              cols={contentDetail && contentDetail?.photos.length > 1 ? 2 : 1}
              gap={20}
              sx={{ columnWidth: '100px' }}
            >
              {contentDetail && contentDetail?.photos.length > 0 ? (
                contentDetail.photos.map((item: IPhotoData) => (
                  <ImageListItem key={item.id}>
                    <BootstrapTooltip
                      arrow
                      title="Click photos to set individual photo settings"
                      placement="bottom-start"
                    >
                      <ButtonBase focusRipple onClick={() => handleOpenEditModal(item)}>
                        <Box position={'relative'} width={'100%'}>
                          <img
                            src={`${item.url}?w=248&fit=crop&auto=format`}
                            alt={item.filename}
                            loading="lazy"
                            onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
                          />
                          <div className="imgOverlay" />
                        </Box>
                      </ButtonBase>
                    </BootstrapTooltip>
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
      )}
      <Suspense fallback={<div></div>}>
        {openEditModal.data && (
          <ModalEdit
            open={openEditModal.open}
            data={openEditModal.data}
            handleClose={handleCloseEditModal}
            id={props.id}
          />
        )}
      </Suspense>
    </>
  );
};

export default ContentDetail;
