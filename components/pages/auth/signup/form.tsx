'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Form, FormikProvider } from 'formik';
import { Button, Link, Stack } from '@mui/material';

// import context
import { StoreContext } from '@/contexts/context';

// import components
import FormikField, { FormikFieldType } from '@/components/fields/FormikField';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import services
import { signUpService } from '@/libs/services';

// import validations
import { signUpSchema } from '@/libs/validations';
import { useCleverTap } from '@/hooks/useClevertap';

const FormSignUp = () => {
  const { captureEvent } = useCleverTap();
  const { actions } = React.useContext(StoreContext);
  const router = useRouter();

  const formik = useCustomFormik({
    initialValues: {
      phone_number: '',
      email: '',
      fullname: ''
    },
    validationSchema: signUpSchema(),
    onSubmit: async payload => {
      const nextRoute = '/auth/user/verification';
      const res = await signUpService(payload);
      if (res.isSuccess) {
        captureEvent('Signup successfully', {
          'Phone Number': payload.phone_number,
          Status: 'Sign-up success',
          'Data Type': 'String'
        });
        actions.LOGIN_OTP({
          phone_number: payload.phone_number
        });
        router.push(nextRoute);
      } else {
        captureEvent('Signup failed', {
          'Phone Number': payload.phone_number,
          Status: 'Sign-up failed',
          'Data Type': 'String'
        });
      }

      actions.UPDATE_NOTIFICATION({
        show: true,
        message: res.message || '',
        type: res.isSuccess ? 'success' : 'error',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
    }
  });

  return (
    <FormikProvider value={formik}>
      <Form>
        <Stack mt={4} mb={4} flexDirection="column" spacing={2}>
          <FormikField
            name="phone_number"
            adornmentFrontLabel={<Image width={16} height={16} alt="id" src={'/assets/flag.png'} />}
            fieldType={FormikFieldType.TextField}
            placeholder="628xxx"
            helperText="Mobile Number"
            type="text"
            inputMode="numeric"
            htmlAttributes={{ min: 0 }}
          />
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
        <p className="label">
          By registering, I agree to HW Group{' '}
          <Link color="primary" onClick={() => router.push('/tnc')}>
            Terms & Conditions
          </Link>
        </p>
        <Button
          type="submit"
          color="primary"
          sx={{ mt: 2, mb: 0.5 }}
          variant="contained"
          className="btn btnPrimary"
          disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
        >
          Continue
        </Button>
      </Form>
    </FormikProvider>
  );
};

export default FormSignUp;
