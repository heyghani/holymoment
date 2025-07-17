'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Box, Button, Checkbox, Chip, Grid, IconButton, InputAdornment, Stack, Typography } from '@mui/material';
import { ArrowsInSimple, ArrowsOutSimple, PlusCircle, TrashSimple } from '@phosphor-icons/react';
import { FormikProvider, Form, Field } from 'formik';

// import component
import Date from '@/components/form/Date';
import Time from '@/components/form/Time';
import AutoCompleted from '@/components/form/AutoCompleted';
import CurrencyComponent from '@/components/form/Currency';
import MultipleCompleted from '@/components/form/AutoCompleted/Multiple';
import ModalResponse from './modalResponse';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import interface
import { IResponseSelect } from '@/libs/interfaces/common';

// import services
import {
  commissionService,
  photoEventService,
  photoLocationService,
  singleUploadService,
  getPaidModeService
} from '@/libs/services';

// import validation
import { singleUploadSchema } from '@/libs/validations';
import ModalPreview from './modalPreview';
import { encryptUtils } from '@/utils';
import { formatPrice } from '@/utils/convertNumber';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface IPhotosList {
  file: Blob | null;
  name: string;
  resolution: string;
}

const SingleUploadForm = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [image, setImage] = React.useState<IPhotosList | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string>('');
  const [location, setLocation] = React.useState<IResponseSelect[]>([{ id: 1, name: 'Select Location' }]);
  const [event, setEvent] = React.useState<IResponseSelect[]>([{ id: 1, name: 'Select Event' }]);
  const [openPreview, setOpenPreview] = React.useState<boolean>(false);
  const [percentage, setPercentage] = React.useState<number>(0);
  const [paidMode, setPaidMode] = React.useState<boolean>(false);
  const [openModal, setOpenModal] = React.useState<{ open: boolean; type: 'success' | 'failed' }>({
    open: false,
    type: 'failed'
  });

  const formik = useCustomFormik({
    initialValues: {
      photo: null,
      location: '',
      date_taken: '',
      time_taken: '',
      price: '',
      is_free: 1,
      event_tags: []
    },
    validationSchema: singleUploadSchema,
    onSubmit: async payload => {
      if (payload.photo) {
        const formData = new FormData();
        formData.append('photo', payload.photo);
        formData.append('location', payload.location);
        formData.append('date_taken', payload.date_taken);
        formData.append('price', payload.price.replace(/,/g, ''));
        formData.append('time_taken', payload.time_taken ? payload.time_taken : '00:00:00');
        formData.append('is_free', payload.is_free.toString());

        if (payload.event_tags.length > 0) {
          payload.event_tags.forEach(tag => formData.append('event_tags[]', tag));
        }

        // Log the FormData entries
        const res = await singleUploadService(formData);

        if (res.isSuccess) {
          setOpenModal({ open: true, type: 'success' });
          formik.resetForm();
          setImage(null);
          setImagePreview('');

          const data = res.data?.photo;
          setTimeout(() => {
            router.push(
              `/photographer/upload/success?detail=${encryptUtils.encodeBase64(JSON.stringify(encryptUtils.encrypt(JSON.stringify(data))))}`
            );
          }, 3000);
        }

        if (!res.isSuccess) {
          setOpenModal({ open: true, type: 'failed' });
        }
      }
    }
  });

  const handleSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const maxSizeInBytes = 3 * 1024 * 1024; // 3 MB as an example, adjust as needed
      if (selectedFile.size > maxSizeInBytes) {
        dispatch(
          updateNotification({
            message: 'Over maximum size allowed (3Mb)',
            position: {
              vertical: 'top',
              horizontal: 'center'
            },
            show: true,
            type: 'error'
          })
        );
        return;
      }

      const objectUrl = URL.createObjectURL(selectedFile);

      // Get image resolution
      const img = new window.Image() as HTMLImageElement;
      img.onload = () => {
        const resolution = `${img.width}px x ${img.height}px`;
        setImage({ file: selectedFile, name: selectedFile.name, resolution });
      };
      img.src = objectUrl;
      setImagePreview(objectUrl);
      formik.setFieldValue('photo', selectedFile);
      event.currentTarget.value = '';
    }
  };

  const handleDelete = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImage(null);
    setImagePreview('');
  };

  const handleCloseModal = () => {
    setOpenModal({ open: false, type: 'failed' });
  };

  const handlePreview = () => {
    setOpenPreview(true);
  };

  const handleClosePreview = () => {
    setOpenPreview(false);
  };

  const handleEarning = (price: string) => {
    if (price === '') return '0';

    const priceInt = parseInt(price.replace(/,/g, ''));
    const earning = Math.round((percentage * priceInt) / 100);
    return formatPrice(earning.toString(), ',');
  };

  React.useEffect(() => {
    async function fetchData() {
      const dataCommission = await commissionService();
      const dataLocation = await photoLocationService();
      const dataEvent = await photoEventService();
      const dataPaidMode = await getPaidModeService();

      if (dataCommission.data?.commission) {
        setPercentage(
          typeof dataCommission.data?.commission === 'string'
            ? parseInt(dataCommission.data.commission)
            : dataCommission.data.commission
        );
      }

      if (dataLocation.data?.location!) {
        setLocation(dataLocation.data.location);
      }

      if (dataEvent.data?.event!) {
        setEvent(dataEvent.data?.event);
      }

      if (dataPaidMode?.paid_mode) {
        setPaidMode(dataPaidMode.paid_mode);
      }
    }
    fetchData();
  }, []);

  const handlePhotoIsFree = () => {
    if (formik.values.is_free) {
      formik.setFieldValue('is_free', 0);
    } else {
      formik.setFieldValue('is_free', 1);
    }
  };

  return (
    <>
      <FormikProvider value={formik}>
        <Form>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12} md={12} lg={6}>
              {imagePreview ? (
                <>
                  <Box sx={{ position: 'relative', width: '100%', height: '100%', maxHeight: '50vh' }}>
                    <Image
                      src={imagePreview}
                      layout="fill"
                      objectFit="cover"
                      alt="Selected image"
                      style={{ borderRadius: '20px' }}
                    />
                    <Chip
                      label="Delete Photos"
                      icon={<TrashSimple size={16} />}
                      onClick={handleDelete}
                      variant="outlined"
                      sx={{
                        position: 'absolute',
                        bottom: '16px',
                        left: '16px',
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        padding: '5px'
                      }}
                    />
                    <IconButton
                      sx={{
                        position: 'absolute',
                        bottom: '16px',
                        right: '16px',
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        padding: '5px'
                      }}
                      onClick={handlePreview}
                    >
                      {openPreview ? <ArrowsInSimple /> : <ArrowsOutSimple />}
                    </IconButton>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: '0.875rem', textAlign: 'left' }}>
                      {image?.resolution} | {image?.name}
                    </Typography>
                  </Box>
                </>
              ) : (
                <Box
                  sx={{
                    border: '1px dashed rgba(255, 255, 255, 0.5)',
                    borderRadius: '20px',
                    height: '100%',
                    maxHeight: '50vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Button
                    component="label"
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: '1rem',
                      textTransform: 'inherit',
                      ':hover': {
                        background: 'none'
                      }
                    }}
                    disableRipple
                  >
                    <Stack alignItems="center" gap={2}>
                      <PlusCircle size={56} />
                      <input type="file" hidden accept="image/png,  image/jpeg" onChange={handleSelect} />
                      <Typography
                        sx={{
                          fontSize: '18px',
                          fontWeight: '600',
                          color: 'white'
                        }}
                      >
                        Click to add photos
                      </Typography>
                    </Stack>
                  </Button>
                  <Typography sx={{ fontSize: '0.875rem', textAlign: 'center' }}>
                    Max 1 Photos. To upload more content select bulk upload
                  </Typography>
                </Box>
              )}
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={6}>
              <Box className="cardComponent" sx={{ gap: '0px !important' }}>
                <Stack flexDirection={'column'} gap={2} p={1.5}>
                  <Box>
                    <h2>PHOTO DETAIL</h2>
                  </Box>
                  <Box>
                    <Grid container spacing={1}>
                      <Grid item xs={12}>
                        <Stack gap={1} flexDirection={'column'}>
                          <Typography
                            sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}
                          >
                            Photo Location
                          </Typography>
                          <Field
                            component={AutoCompleted}
                            size="small"
                            type="text"
                            name="location"
                            placeholder="Type photo location"
                            options={location}
                            value={formik.values.location}
                          />
                        </Stack>
                      </Grid>
                      <Grid item xs={7}>
                        <Stack gap={1} flexDirection={'column'}>
                          <Typography
                            sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}
                          >
                            Photo Date
                          </Typography>
                          <Field
                            component={Date}
                            size="small"
                            name="date_taken"
                            placeholder="Select photo date"
                            value={formik.values.date_taken}
                          />
                        </Stack>
                      </Grid>
                      <Grid item xs={5}>
                        <Stack gap={1} flexDirection={'column'}>
                          <Typography
                            sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}
                          >
                            Time (Optional)
                          </Typography>
                          <Field
                            component={Time}
                            size="small"
                            name="time_taken"
                            placeholder="Select photo time"
                            value={formik.values.time_taken}
                          />
                        </Stack>
                      </Grid>
                      <Grid item xs={12}>
                        <Stack gap={1} flexDirection={'column'}>
                          <Typography
                            sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}
                          >
                            Event Tag (Optional)
                          </Typography>
                          <Field
                            component={MultipleCompleted}
                            size="small"
                            type="text"
                            name="event_tags"
                            options={event}
                            value={formik.values.event_tags}
                            placeholder="Type event tag for this photo"
                          />
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
                <Stack flexDirection={'column'} gap={2} p={1.5}>
                  <Box>
                    <h2>PHOTO PRICE</h2>
                  </Box>
                  <Box>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Stack
                          flexDirection={'column'}
                          sx={{ background: 'rgba(255, 255, 255, 0.09)', borderRadius: '12px' }}
                        >
                          <Field
                            component={CurrencyComponent}
                            size="small"
                            name="price"
                            value={formik.values.price}
                            inputMode="numeric"
                            InputProps={{
                              startAdornment: <InputAdornment position="start">Rp</InputAdornment>
                            }}
                          />
                          <Typography
                            sx={{ fontFamily: 'Work Sans', fontSize: '14px', fontWeight: 400, ml: 1.5, mb: 1.5 }}
                          >
                            Your earnings: Rp{handleEarning(formik.values.price)}
                          </Typography>
                        </Stack>
                      </Grid>
                      {paidMode && (
                        <Grid
                          item
                          xs={6}
                          sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', marginTop: '15px' }}
                        >
                          <Stack gap={1} flexDirection={'column'}>
                            <Typography
                              sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}
                            >
                              Pricing Option
                            </Typography>
                            <Box sx={{ display: 'flex' }}>
                              <Checkbox
                                sx={{
                                  '& .MuiSvgIcon-root': {
                                    fontSize: '1.5rem'
                                  },
                                  padding: '0',
                                  mr: '5px'
                                }}
                                checked={formik.values.is_free == 1}
                                onChange={handlePhotoIsFree}
                              />
                              <Typography
                                sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}
                              >
                                Free
                              </Typography>
                            </Box>
                          </Stack>
                        </Grid>
                      )}
                    </Grid>
                  </Box>
                </Stack>
                <Stack flexDirection={'column'} gap={2} p={1.5}>
                  <Button
                    color="primary"
                    sx={{ mt: 2, mb: 0.5 }}
                    variant="contained"
                    className="btn btnPrimary"
                    type="submit"
                    disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
                  >
                    Upload
                  </Button>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Form>
      </FormikProvider>
      <ModalResponse type={openModal.type} open={openModal.open} handleClose={handleCloseModal} />
      <ModalPreview open={openPreview} image={imagePreview} handleClose={handleClosePreview} />
    </>
  );
};

export default SingleUploadForm;
