'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { Box, Button, Chip, FilledInput, Grid, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import useCustomFormik from '@/hooks/useCustomFormik';
import { FormikProvider, Form, Field } from 'formik';

// import context
import { StoreContext } from '@/contexts/context';

// import component
import AutoCompleted from '@/components/form/AutoCompleted';
import Date from '@/components/form/Date';
import Time from '@/components/form/Time';
import TextFieldComponent from '@/components/form/TextField';
import CurrencyComponent from '@/components/form/Currency';

// import services
import { singleUploadService } from '@/libs/services';

// import validation
import { singleUploadSchema } from '@/libs/validations';
import { PlusCircle, TrashSimple } from '@phosphor-icons/react';

interface IPhotosList {
  file: Blob | null;
  name: string;
  resolution: string;
}

const SingleUploadForm = () => {
  const { actions } = React.useContext(StoreContext);

  const [image, setImage] = React.useState<IPhotosList | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string>('');

  const formik = useCustomFormik({
    initialValues: {
      photo: null,
      location: '',
      date_taken: '',
      time_taken: '',
      price: '',
      event_tags: ''
    },
    validationSchema: singleUploadSchema,
    onSubmit: async payload => {
      if (payload.photo) {
        const formData = new FormData();
        formData.append('photo', payload.photo);
        formData.append('location', payload.location);
        formData.append('date_taken', payload.date_taken);
        formData.append('time_taken', payload.time_taken);
        formData.append('price', payload.price);
        formData.append('event_tags', payload.event_tags);

        const res = await singleUploadService(formData);
        if (res.isSuccess) {
        }
      }
    }
  });

  const handleSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const maxSizeInBytes = 5 * 1024 * 1024; // 5 MB as an example, adjust as needed
      if (selectedFile.size > maxSizeInBytes) {
        actions.UPDATE_NOTIFICATION({
          message: 'Melebihi ukuran file gambar (5 MB).',
          position: {
            vertical: 'top',
            horizontal: 'center'
          },
          show: true,
          type: 'error'
        });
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

  return (
    <FormikProvider value={formik}>
      <Form>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            {imagePreview ? (
              <>
                <Box sx={{ position: 'relative', width: '100%', height: '100%', maxHeight: '60vh' }}>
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
                  maxHeight: '60vh',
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
          <Grid item xs={12} sm={6}>
            <Box className="cardComponent" sx={{ gap: '0px !important' }}>
              <Stack flexDirection={'column'} gap={2} p={2}>
                <Box>
                  <h2>PHOTO DETAILS</h2>
                </Box>
                <Box>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <Stack gap={1} flexDirection={'column'}>
                        <Typography sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}>
                          Photo Location
                        </Typography>
                        <Field
                          component={AutoCompleted}
                          size="small"
                          type="text"
                          name="location"
                          placeholder="Type photo location"
                          options={[
                            { id: 1, name: 'test' },
                            { id: 2, name: 'test2' }
                          ]}
                          value={formik.values.location}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={8}>
                      <Stack gap={1} flexDirection={'column'}>
                        <Typography sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}>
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
                    <Grid item xs={4}>
                      <Stack gap={1} flexDirection={'column'}>
                        <Typography sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}>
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
                        <Typography sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}>
                          Event Tag (Optional)
                        </Typography>
                        <Field
                          component={TextFieldComponent}
                          size="small"
                          name="event_tags"
                          placeholder="Type event tag for this photo"
                          value={formik.values.event_tags}
                        />
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
              </Stack>
              <Stack flexDirection={'column'} gap={2} p={2}>
                <Box>
                  <h2>PHOTO PRICE</h2>
                </Box>
                <Box>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Stack
                        gap={1}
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
                          Your earnings: Rp{parseInt(formik.values.price.replace(',', '')) - 20000 || 0}
                        </Typography>
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
              </Stack>
              <Stack flexDirection={'column'} gap={2} p={2}>
                <Button
                  color="primary"
                  sx={{ mt: 5, mb: 0.5 }}
                  variant="contained"
                  className="btn btnPrimary"
                  type="submit"
                >
                  Upload
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Form>
    </FormikProvider>
  );
};

export default SingleUploadForm;
