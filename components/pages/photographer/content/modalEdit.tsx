'use client';
//import modules
import React, { Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { FormikProvider, Form, Field } from 'formik';
import { Box, Button, Dialog, DialogContent, Grid, InputAdornment, Stack, Typography } from '@mui/material';
let _ = require('lodash');

// import components
import AutoCompleted from '@/components/form/AutoCompleted';
import MultipleCompleted from '@/components/form/AutoCompleted/Multiple';
import CurrencyComponent from '@/components/form/Currency';
import Time from '@/components/form/Time';
import Date from '@/components/form/Date';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import interfaces
import { IResponseSelect } from '@/libs/interfaces/common';
import { IPhotoData } from '@/libs/interfaces/user';

// import services
import { photoLocationService, photoEventService, updatePhotoDetailService, commissionService } from '@/libs/services';

// import validation
import { bulkFormSchema } from '@/libs/validations';
import { formatPrice } from '@/utils/convertNumber';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface ModalBulkProps {
  open: boolean;
  handleClose: () => void;
  data: IPhotoData | null;
  id: string;
}

const ModalEdit = (props: ModalBulkProps) => {
  const dispatch = useAppDispatch();
  const { open, handleClose, data } = props;

  const [location, setLocation] = React.useState<IResponseSelect[]>([{ id: 1, name: 'Select Location' }]);
  const [event, setEvent] = React.useState<IResponseSelect[]>([{ id: 1, name: 'Select Event' }]);
  const [percentage, setPercentage] = React.useState<number>(0);
  const [updated, setUpdated] = React.useState<boolean>(true);

  const formatInitialValue = {
    location: data?.location || '',
    date_taken: data?.date_taken || '',
    time_taken: data?.time_taken || '',
    price: formatPrice(data?.price.toString() as string, ',') || '',
    event_tags: []
  };

  const formik = useCustomFormik({
    initialValues: {
      location: formatInitialValue.location,
      date_taken: formatInitialValue.date_taken,
      time_taken: formatInitialValue.time_taken,
      price: formatInitialValue.price,
      event_tags: formatInitialValue.event_tags
    },
    validationSchema: bulkFormSchema,
    onSubmit: async payload => {
      const formData = new FormData();
      formData.append('location', payload.location);
      formData.append('date_taken', payload.date_taken);
      formData.append('price', payload.price.replace(/,/g, ''));
      formData.append('time_taken', payload.time_taken ? payload.time_taken : '00:00:00');

      if (payload.event_tags.length > 0) {
        payload.event_tags.forEach(tag => formData.append('event_tags[]', tag));
      }

      if (data?.id) {
        const res = await updatePhotoDetailService(data.id.toString() as string, formData);

        if (res.isSuccess) {
          formik.resetForm();
          dispatch(
            updateNotification({
              show: true,
              message: res.message || 'Photo details updated successfully!',
              type: 'success',
              position: {
                vertical: 'top',
                horizontal: 'center'
              }
            })
          );
          window.location.href = `/photographer/content/${props.id}`;
          handleClose();
        }

        if (!res.isSuccess) {
          dispatch(
            updateNotification({
              show: true,
              message: res.message,
              type: 'error',
              position: {
                vertical: 'top',
                horizontal: 'center'
              }
            })
          );
        }
      }
    }
  });

  React.useEffect(() => {
    async function fetchData() {
      const dataLocation = await photoLocationService();
      const dataEvent = await photoEventService();

      if (dataLocation.data?.location!) {
        setLocation(dataLocation.data.location);
      }

      if (dataEvent.data?.event!) {
        setEvent(dataEvent.data?.event);
      }
    }
    fetchData();
  }, []);

  const handleEarning = (price: string) => {
    if (price === '') return '0';

    const priceInt = parseInt(price.replace(/,/g, ''));
    const earning = Math.round((percentage * priceInt) / 100);
    return formatPrice(earning.toString(), ',');
  };

  // checking is value updated or not
  React.useEffect(() => {
    const formValue = formik.values;

    const initialValue = {
      location: data?.location || '',
      date_taken: data?.date_taken || '',
      time_taken: data?.time_taken || '',
      price: data?.price.toString() || '',
      event_tags: []
    };

    const isEqual = _.isEqual(formValue, initialValue);
    setUpdated(isEqual);
  }, [data, formik.values]);

  React.useEffect(() => {
    async function fetchData() {
      const dataCommission = await commissionService();

      if (dataCommission.data?.commission) {
        setPercentage(
          typeof dataCommission.data?.commission === 'string'
            ? parseInt(dataCommission.data.commission)
            : dataCommission.data.commission
        );
      }
    }
    fetchData();
  }, []);

  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={() => {
          handleClose();
          formik.resetForm();
        }}
        maxWidth={'md'}
        PaperProps={{
          sx: {
            position: 'relative',
            background: '#0A0A0A',
            borderRadius: '12px',
            border: '1px solid #FFFFFF12',
            padding: '58px 18px 18px 18px',
            overflow: 'visible'
          }
        }}
      >
        <Box
          component="img"
          src={'/assets/BulkUpload.png'}
          alt=""
          sx={{ width: '200px', position: 'absolute', top: '-70px', left: '30px', zIndex: '9999' }}
        />
        <DialogContent sx={{ p: 2, mb: 2 }}>
          <Box sx={{ mb: 2 }}>
            <h2>EDIT {data?.filename} DETAIL</h2>
          </Box>
          <FormikProvider value={formik}>
            <Form>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Stack flexDirection={'column'} gap={2}>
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
                            disabled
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
                            disabled
                          />
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
                <Stack flexDirection={'column'} gap={2}>
                  <Box>
                    <Typography sx={{ fontFamily: 'Work Sans', fontSize: '18px', fontWeight: 600, color: 'white' }}>
                      General Price
                    </Typography>
                  </Box>
                  <Box>
                    <Suspense fallback={<div></div>}>
                      {formatInitialValue.price && (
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
                      )}
                    </Suspense>
                  </Box>
                </Stack>
                <Stack flexDirection={'column'} gap={2}>
                  <Button
                    color="primary"
                    sx={{ mt: 2, mb: 0.5 }}
                    variant="contained"
                    className="btn btnPrimary"
                    type="submit"
                    disabled={formik.isSubmitting || !formik.isValid || !formik.dirty || updated}
                  >
                    Upload
                  </Button>
                </Stack>
              </Box>
            </Form>
          </FormikProvider>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalEdit;
