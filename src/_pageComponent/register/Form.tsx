'use client';

import React from 'react';
import { Button, Link, Stack } from '@mui/material';
import { Form, FormikProvider } from 'formik';
import FormikField, { FormikFieldType } from '@/_component/FormikField';
import useCustomFormik from '@/_hooks/useCustomFormik';
import Image from 'next/image';

interface FormRegisterProps {}

const FormRegister: React.FC<FormRegisterProps> = () => {
  const formik = useCustomFormik({
    initialValues: {
      phone_number: '',
      email: '',
      fullname: ''
    },
    onSubmit: (payload: Record<string, unknown>) => {}
    // validationSchema: OutgoingMailSchema
  });

  return (
    <>
      <FormikProvider value={formik}>
        <Form>
          <Stack mt={4} mb={4} flexDirection="column" spacing={2}>
            <FormikField
              name="phone_number"
              adornmentFrontLabel={<Image width={16} height={16} alt="id" src={'/assets/flag.png'} />}
              fieldType={FormikFieldType.TextField}
              placeholder="+62xxx"
              helperText="Mobile Number"
              type="text"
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
            By registering, I agree to HW Group <Link color="primary">Terms & Conditions</Link>
          </p>
          <Button
            href="/auth/otp"
            color="primary"
            sx={{ mt: 1.5, mb: 0.5 }}
            variant="contained"
            className="btn btnPrimary"
          >
            Continue
          </Button>
        </Form>
      </FormikProvider>
    </>
  );
};

export default FormRegister;
