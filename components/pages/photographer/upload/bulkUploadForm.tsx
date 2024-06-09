'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import {
  Backdrop,
  Box,
  Button,
  Chip,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  Typography
} from '@mui/material';
import { ArrowsInSimple, ArrowsOutSimple, PlusCircle, TrashSimple } from '@phosphor-icons/react';
import { FormikProvider, Form, Field } from 'formik';
import dayjs from 'dayjs';

// import context
import { StoreContext } from '@/contexts/context';

// import component
import Date from '@/components/form/Date';
import Time from '@/components/form/Time';
import AutoCompleted from '@/components/form/AutoCompleted';
import CurrencyComponent from '@/components/form/Currency';
import MultipleCompleted from '@/components/form/AutoCompleted/Multiple';
import ModalResponse from './modalResponse';
import ModalPreview from './modalPreview';
import ImageSwiper from './imageSwiper';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import interfaces
import { IResponseSelect } from '@/libs/interfaces/common';
import { BulkImage, IBulkUpload } from '@/libs/interfaces/photographer';

// import services
import { bulkUploadService, tempUploadService } from '@/libs/services';

// import validation
import { bulkFormSchema } from '@/libs/validations';
import { formatPrice } from '@/utils/convertNumber';

// custom parse format dayjs
const customParseFormat = require('dayjs/plugin/customParseFormat');
dayjs.extend(customParseFormat);

interface ImageData {
  location: string;
  date_taken: string;
  time_taken?: string;
  price: string;
  event_tags?: string[];
}

interface IPhotosList {
  name: string;
  resolution: string;
  photo: string;
  url: string;
  data: ImageData;
}

interface BulkUploadFormProps {
  data: ImageData;
  locationList: IResponseSelect[];
  eventList: IResponseSelect[];
}

const BulkUploadForm = (props: BulkUploadFormProps) => {
  const { data, locationList, eventList } = props;
  const { actions } = React.useContext(StoreContext);

  const [loadingSubmit, setLoadingSubmit] = React.useState<boolean>(false);
  const [imagesList, setImagesList] = React.useState<IPhotosList[]>([]);
  const [imagePreview, setImagePreview] = React.useState<IPhotosList | null>(null);
  const [openPreview, setOpenPreview] = React.useState<boolean>(false);
  const [openModal, setOpenModal] = React.useState<{ open: boolean; type: 'success' | 'failed' }>({
    open: false,
    type: 'failed'
  });

  const handleSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;

    if (selectedFiles) {
      const maxSizeInBytes = 3 * 1024 * 1024; // 3 MB as an example, adjust as needed

      Array.from(selectedFiles).forEach(async file => {
        if (file.size > maxSizeInBytes) {
          actions.UPDATE_NOTIFICATION({
            message: 'Over maximum size allowed (3Mb)',
            position: {
              vertical: 'top',
              horizontal: 'center'
            },
            show: true,
            type: 'error'
          });
          return; // Stop further execution if the file size exceeds the limit
        }

        // Get image resolution
        const img = new window.Image() as HTMLImageElement;
        img.onload = async () => {
          const resolution = `${img.width}px x ${img.height}px`;
          // Upload temp image and get session_id
          const formData = new FormData();
          formData.append('photo', file);
          const response = await tempUploadService(formData);

          if (response.isSuccess && response.data?.session_id) {
            setImagesList(prev => {
              if (prev) {
                return [
                  ...prev,
                  {
                    name: file.name,
                    resolution,
                    photo: response.data?.session_id as string,
                    url: URL.createObjectURL(file),
                    data
                  }
                ];
              } else {
                return [
                  {
                    name: file.name,
                    resolution,
                    photo: response.data?.session_id as string,
                    url: URL.createObjectURL(file),
                    data
                  }
                ];
              }
            });
            setImagePreview(
              imagesList.length > 0
                ? imagesList[0]
                : {
                    name: file.name,
                    resolution,
                    photo: response.data?.session_id as string,
                    url: URL.createObjectURL(file),
                    data
                  }
            );
          }
        };

        img.onerror = () => {
          actions.UPDATE_NOTIFICATION({
            message: 'Failed to load image',
            position: {
              vertical: 'top',
              horizontal: 'center'
            },
            show: true,
            type: 'error'
          });
        };

        img.src = URL.createObjectURL(file); // Set the src property to trigger the onload event
      });
    }
    event.currentTarget.value = '';
  };

  const handleDelete = (image: string) => {
    const item = imagesList.filter(item => item.url !== image);
    setImagesList(item);
    setImagePreview(item[0]);
  };

  const handleCloseModal = () => {
    setOpenModal({ open: false, type: 'failed' });
  };

  const handleMainImage = (image: string) => {
    const item = imagesList.filter(item => item.url === image);
    setImagePreview(item[0]);
    formik.setFieldValue('location', item[0].data.location);
    formik.setFieldValue('date_taken', item[0].data.date_taken);
    formik.setFieldValue('time_taken', item[0].data.time_taken);
    formik.setFieldValue('price', item[0].data.price);
    formik.setFieldValue('event_tags', item[0].data.event_tags);
  };

  React.useEffect(() => {
    if (imagePreview) {
      formik.setFieldValue('location', imagePreview.data.location);
      formik.setFieldValue('date_taken', imagePreview.data.date_taken);
      formik.setFieldValue('time_taken', imagePreview.data.time_taken);
      formik.setFieldValue('price', imagePreview.data.price);
      formik.setFieldValue('event_tags', imagePreview.data.event_tags);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagePreview]);

  const handlePreview = () => {
    setOpenPreview(true);
  };

  const handleClosePreview = () => {
    setOpenPreview(false);
  };

  const formik = useCustomFormik({
    initialValues: {
      location: data.location,
      date_taken: data.date_taken,
      time_taken: data.time_taken,
      price: data.price,
      event_tags: data.event_tags
    },
    validationSchema: bulkFormSchema,
    onSubmit: async payload => {
      setLoadingSubmit(true);

      const dataUpload: BulkImage[] = imagesList.map(item => ({
        photo: item.photo,
        location: item.data.location,
        date_taken: item.data.date_taken,
        price: item.data.price,
        time_taken: item.data.time_taken || '00:00:00',
        event_tags: item.data.event_tags || []
      }));

      const res = await bulkUploadService({ photos: dataUpload });

      if (res.isSuccess) {
        setLoadingSubmit(false);
        setOpenModal({ open: true, type: 'success' });
        formik.resetForm();
        setImagesList([]);
      }

      if (!res.isSuccess) {
        setLoadingSubmit(false);
        setOpenModal({ open: true, type: 'failed' });
      }
    }
  });

  const handleEarning = (price: string) => {
    if (price === '') return '0';

    const priceInt = parseInt(price.replace(/,/g, ''));
    const earning = priceInt - 20000;

    return formatPrice(earning.toString(), ',');
  };

  React.useEffect(() => {
    const updatedImagesList = imagesList.map(image => {
      if (image.url === imagePreview?.url) {
        return {
          ...image,
          data: {
            ...image.data,
            ...formik.values
          }
        };
      }
      return image;
    });

    setImagesList(updatedImagesList);
    setImagePreview(updatedImagesList.filter(item => imagePreview?.url === item.url)[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values]);

  return (
    <>
      <FormikProvider value={formik}>
        <Form>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12} md={12} lg={6} sx={{ height: '50vh' }}>
              {imagesList.length > 0 ? (
                <>
                  <Box sx={{ position: 'relative', width: '100%', height: '100%', maxHeight: '50vh' }}>
                    <Image
                      src={imagePreview ? imagePreview.url : imagesList[0].url}
                      layout="fill"
                      objectFit="cover"
                      alt="Selected image"
                      style={{ borderRadius: '20px' }}
                    />
                    <Chip
                      label="Delete Photos"
                      icon={<TrashSimple size={16} />}
                      onClick={() => handleDelete(imagePreview ? imagePreview.url : imagesList[0].url)}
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
                    {imagePreview ? (
                      <Typography sx={{ fontSize: '0.875rem', textAlign: 'left' }}>
                        {imagePreview?.resolution} | {imagePreview?.name}
                      </Typography>
                    ) : (
                      <Typography sx={{ fontSize: '0.875rem', textAlign: 'left' }}>
                        {imagesList[0]?.resolution} | {imagesList[0]?.name}
                      </Typography>
                    )}
                  </Box>
                  <ImageSwiper imagesList={imagesList} handleSelect={handleSelect} handleMainImage={handleMainImage} />
                </>
              ) : (
                <Box
                  sx={{
                    borderRadius: '20px',
                    border: '2px dashed rgba(255, 255, 255, 0.2)',
                    padding: '20px',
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
                      <input type="file" hidden accept="image/png,  image/jpeg" onChange={handleSelect} multiple />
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
                    You can upload up to 250 photo with maximum 3Mb of each photo
                  </Typography>
                </Box>
              )}
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={6}>
              <Box className="cardComponent" sx={{ gap: '0px !important' }}>
                <Stack flexDirection={'column'} gap={2} p={1.5}>
                  <Box>
                    <h2>PHOTO DETAILS</h2>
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
                            options={locationList}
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
                          <Field component={Time} size="small" name="time_taken" placeholder="Select photo time" />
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
                            options={eventList}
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
                    disabled={formik.isSubmitting || !formik.isValid || imagesList.length === 0}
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
      <ModalPreview
        open={openPreview}
        image={!imagePreview ? (imagesList.length > 0 ? imagesList[0].url : '') : imagePreview.url}
        handleClose={handleClosePreview}
      />
      <Backdrop sx={{ color: '#fff', zIndex: theme => theme.zIndex.drawer + 1 }} open={loadingSubmit}>
        <CircularProgress color="primary" />
      </Backdrop>
    </>
  );
};

export default BulkUploadForm;
