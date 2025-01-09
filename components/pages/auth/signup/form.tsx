'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Field, Form, FormikProvider } from 'formik';
import { Box, Button, Link, Stack } from '@mui/material';

// import components
import FormikField, { FormikFieldType } from '@/components/fields/FormikField';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import services
import { signUpService } from '@/libs/services';

// import validations
import { signUpSchema } from '@/libs/validations';
import { useCleverTap } from '@/hooks/useClevertap';
import CountryFlag from '@/components/form/CountryFlag';
import { phoneNumberUtils } from '@/utils';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';
import { updateLoginOTP } from '@/store/slices/loginOtpSlice';
import { countries } from '@/components/form/CountryFlag/countries';

const FormSignUp = () => {
  const { captureEvent } = useCleverTap();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const formik = useCustomFormik({
    initialValues: {
      country_code: 'ID',
      phone_number: '',
      email: '',
      fullname: ''
    },
    validationSchema: signUpSchema(),
    onSubmit: async payload => {
      const nextRoute = '/auth/user/verification';
      const validatePhone = phoneNumberUtils(payload.phone_number);
      const phoneCode = countries.find(option => option.code === payload.country_code);
      const phoneNumber = `+${phoneCode?.phone}${validatePhone}`;
      const data = {
        email: payload.email,
        fullname: payload.fullname,
        phone_number: phoneNumber
      };
      const res = await signUpService(data);
      if (res.isSuccess) {
        captureEvent('Signup successfully', {
          'Phone Number': phoneNumber,
          Email: formik.values.email,
          Status: true
        });
        dispatch(
          updateLoginOTP({
            phone_number: phoneNumber
          })
        );
        router.push(nextRoute);
      } else {
        captureEvent('Signup failed', {
          Status: false
        });
      }

      dispatch(
        updateNotification({
          show: true,
          message: res.message || '',
          type: res.isSuccess ? 'success' : 'error',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  });

  return (
    <FormikProvider value={formik}>
      <Form>
        <Stack mt={4} mb={4} flexDirection="column" spacing={2}>
          <Box display="flex" alignItems={'center'}>
            <Field
              component={CountryFlag}
              size="small"
              type="text"
              name="country_code"
              value={formik.values.country_code}
            />
            <FormikField
              name="phone_number"
              fieldType={FormikFieldType.TextField}
              placeholder="Enter Mobile Number"
              helperText="Mobile Number"
              type="text"
              inputMode="numeric"
              htmlAttributes={{ min: 0 }}
              sx={{ ml: 2, flex: 1 }}
            />
          </Box>
          <FormikField
            name="fullname"
            fieldType={FormikFieldType.TextField}
            placeholder="Enter Name"
            helperText="Full Name"
            type="text"
          />
          <FormikField
            name="email"
            fieldType={FormikFieldType.TextField}
            placeholder="Enter Email Address"
            helperText="Email Address"
            type="text"
          />
        </Stack>
        <Button
          type="submit"
          color="primary"
          sx={{ mt: 0.5, mb: '12px' }}
          variant="contained"
          className="btn btnPrimary"
          disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
        >
          Continue
        </Button>
        <p className="label">
          By registering, I agree to HW Group{' '}
          <Link color="primary" onClick={() => router.push('/tnc')}>
            Terms & Conditions
          </Link>
        </p>
      </Form>
    </FormikProvider>
  );
};

export default FormSignUp;
