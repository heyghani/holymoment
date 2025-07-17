'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import {
  Backdrop,
  Box,
  Button,
  Checkbox,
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

// import component
import Date from '@/components/form/Date';
import Time from '@/components/form/Time';
import AutoCompleted from '@/components/form/AutoCompleted';
import CurrencyComponent from '@/components/form/Currency';
import MultipleCompleted from '@/components/form/AutoCompleted/Multiple';
import ModalResponse from './modalResponse';
import ModalPreview from './modalPreview';
import ImageSwiper from './imageSwiper';
import ModalUploadProgress from './bulkUploadModal';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import interfaces
import { IResponseSelect } from '@/libs/interfaces/common';

// import validation
import { bulkFormSchema } from '@/libs/validations';
import { formatPrice } from '@/utils/convertNumber';
import { commissionService, getPaidModeService } from '@/libs/services';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

// custom parse format dayjs
const customParseFormat = require('dayjs/plugin/customParseFormat');
dayjs.extend(customParseFormat);

interface ImageData {
  location: string;
  date_taken: string;
  time_taken?: string;
  price: string;
  is_free: number;
  event_tags?: string[];
}

interface IPhotosList {
  session_id: string;
  name: string;
  resolution: string;
  photo: File;
  url: string;
  data: ImageData;
}

interface BulkUploadFormProps {
  data: ImageData;
  locationList: IResponseSelect[];
  eventList: IResponseSelect[];
}

const BulkUploadForm = (props: BulkUploadFormProps) => {
  const dispatch = useAppDispatch();
  const { data, locationList, eventList } = props;

  const [openPreview, setOpenPreview] = React.useState<boolean>(false);
  const [imagesList, setImagesList] = React.useState<IPhotosList[]>([]);
  const [showUpload, setShowUpload] = React.useState<boolean>(false);
  const [imagePreview, setImagePreview] = React.useState<IPhotosList | null>(null);
  const [percentage, setPercentage] = React.useState<number>(0);
  const [paidMode, setPaidMode] = React.useState<boolean>(false);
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
          return; // Stop further execution if the file size exceeds the limit
        }

        // Get image resolution
        const img = new window.Image() as HTMLImageElement;
        img.onload = async () => {
          const resolution = `${img.width}px x ${img.height}px`;

          setImagesList(prev => {
            if (prev) {
              return [
                ...prev,
                {
                  session_id: '',
                  name: file.name,
                  resolution,
                  photo: file,
                  url: URL.createObjectURL(file),
                  data: {
                    ...data,
                    is_free: 1
                  }
                }
              ];
            } else {
              return [
                {
                  session_id: '',
                  name: file.name,
                  resolution,
                  photo: file,
                  url: URL.createObjectURL(file),
                  data: {
                    ...data,
                    is_free: 1
                  }
                }
              ];
            }
          });
          setImagePreview(
            imagesList.length > 0
              ? imagesList[0]
              : {
                  session_id: '',
                  name: file.name,
                  resolution,
                  photo: file,
                  url: URL.createObjectURL(file),
                  data: {
                    ...data,
                    is_free: 1
                  }
                }
          );
        };

        img.onerror = () => {
          dispatch(
            updateNotification({
              message: 'Failed to load image',
              position: {
                vertical: 'top',
                horizontal: 'center'
              },
              show: true,
              type: 'error'
            })
          );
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
    formik.setFieldValue('price', formatPrice(item[0].data.price, ','));
    formik.setFieldValue('event_tags', item[0].data.event_tags);
  };

  React.useEffect(() => {
    if (imagePreview) {
      formik.setFieldValue('location', imagePreview.data.location);
      formik.setFieldValue('date_taken', imagePreview.data.date_taken);
      formik.setFieldValue('time_taken', imagePreview.data.time_taken);
      formik.setFieldValue('price', formatPrice(imagePreview.data.price, ','));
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

  const handleCloseUpload = () => {
    setShowUpload(false);
  };

  const handleOpenResponse = (open: boolean, type: 'success' | 'failed') => {
    setOpenModal({ open, type });
  };

  const handleReset = () => {
    formik.resetForm();
    setImagesList([]);
  };

  const handleEarning = (price: string) => {
    if (price === '') return '0';

    const priceInt = parseInt(price.replace(/,/g, ''));
    const earning = Math.round((percentage * priceInt) / 100);
    return formatPrice(earning.toString(), ',');
  };

  const handleUpdateSession = (index: number, sessionId: string) => {
    setImagesList(prevImagesList => {
      const updatedList = [...prevImagesList];
      if (index >= 0 && index < updatedList.length) {
        updatedList[index] = { ...updatedList[index], session_id: sessionId };
      }
      return updatedList;
    });
  };

  const formik = useCustomFormik({
    initialValues: {
      location: data.location,
      date_taken: data.date_taken,
      time_taken: data.time_taken,
      price: formatPrice(data.price, ','),
      is_free: 1,
      event_tags: data.event_tags
    },
    validationSchema: bulkFormSchema,
    onSubmit: async payload => {
      const checkData = validationData(imagesList);

      if (checkData) {
        setShowUpload(true);
      }

      if (!checkData) {
        dispatch(
          updateNotification({
            message: 'Some of photo(s) missing required information',
            position: {
              vertical: 'top',
              horizontal: 'center'
            },
            show: true,
            type: 'error'
          })
        );
      }
    }
  });

  const validationData = (data: IPhotosList[]): boolean => {
    const isValidImageData = (imageData: ImageData): boolean => {
      return (
        typeof imageData.location === 'string' &&
        imageData.location.trim() !== '' &&
        typeof imageData.date_taken === 'string' &&
        imageData.date_taken.trim() !== '' &&
        typeof imageData.price === 'string' &&
        imageData.price.trim() !== ''
      );
    };

    const isValidPhoto = (photo: IPhotosList): boolean => {
      return (
        typeof photo.session_id === 'string' &&
        typeof photo.name === 'string' &&
        typeof photo.resolution === 'string' &&
        photo.photo instanceof File &&
        typeof photo.url === 'string' &&
        isValidImageData(photo.data)
      );
    };

    return data.every(isValidPhoto);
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

  React.useEffect(() => {
    async function fetchData() {
      const dataCommission = await commissionService();
      const dataPaidMode = await getPaidModeService();
      if (dataCommission.data?.commission) {
        setPercentage(
          typeof dataCommission.data?.commission === 'string'
            ? parseInt(dataCommission.data.commission)
            : dataCommission.data.commission
        );
      }

      if (dataPaidMode.paid_mode) {
        setPaidMode(dataPaidMode.paid_mode);
      }
    }
    fetchData();
  }, []);

  const handlePhotoIsFree = () => {
    let updatedImageList;

    if (formik.values.is_free) {
      formik.setFieldValue('is_free', 0);
      updatedImageList = imagesList.map(image => {
        return {
          ...image,
          data: {
            ...image.data,
            is_free: 0
          }
        };
      });
    } else {
      formik.setFieldValue('is_free', 1);
      updatedImageList = imagesList.map(image => {
        return {
          ...image,
          data: {
            ...image.data,
            is_free: 1
          }
        };
      });
    }
    setImagesList(updatedImageList);
  };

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
                    disabled={formik.isSubmitting || !formik.isValid || imagesList.length === 0 || showUpload}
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
      <ModalUploadProgress
        show={showUpload}
        uploadList={imagesList}
        handleReset={handleReset}
        handleClose={handleCloseUpload}
        setUploadList={handleUpdateSession}
        handleOpenResponse={handleOpenResponse}
      />
    </>
  );
};

export default BulkUploadForm;
