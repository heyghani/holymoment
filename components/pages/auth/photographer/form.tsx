'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import { Form, FormikProvider } from 'formik';
import { Box, Button, Grid, Link, Stack, Checkbox, IconButton } from '@mui/material';

// import components
import FormikField, { FormikFieldType } from '@/components/fields/FormikField';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import services
import { signInPhotographerService } from '@/libs/services';

// import validations
import { signInPhotgrapherSchema } from '@/libs/validations';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

const FormLoginPhotographer = () => {
  const dispatch = useAppDispatch();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const router = useRouter();

  const [showPassword, setShowPassword] = React.useState<boolean>(false);

  const formik = useCustomFormik({
    initialValues: {
      username: '',
      password: ''
    },
    validationSchema: signInPhotgrapherSchema(),
    onSubmit: async payload => {
      const nextRoute = '/photographer';
      if (!executeRecaptcha) {
        console.log('Not available to execute recaptcha');
        return;
      }

      const gRecaptchaToken = await executeRecaptcha('login');

      const data = {
        username: payload.username,
        password: payload.password
        // 'g-recaptcha-response': gRecaptchaToken
      };

      const res = await signInPhotographerService(data, navigator.userAgent);
      if (res.isSuccess) {
        router.push(nextRoute);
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
        <Stack mt={4} mb={4} flexDirection="column" spacing={4}>
          <h2>Login</h2>
          <FormikField
            name="username"
            fieldType={FormikFieldType.TextField}
            placeholder="Enter Username"
            helperText="Username"
            type="text"
          />
          <FormikField
            name="password"
            fieldType={FormikFieldType.TextField}
            placeholder="Enter Password"
            helperText="Password"
            type={showPassword ? 'text' : 'password'}
            adornmentEndLabel={
              showPassword ? (
                <IconButton onClick={() => setShowPassword(false)}>
                  <Visibility />
                </IconButton>
              ) : (
                <IconButton onClick={() => setShowPassword(true)}>
                  <VisibilityOff />
                </IconButton>
              )
            }
          />
          <Box>
            <Grid container>
              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                <Checkbox
                  sx={{
                    '& .MuiSvgIcon-root': {
                      fontSize: '1.2rem'
                    },
                    padding: '0',
                    mr: '5px'
                  }}
                />
                <p className="label">Remember me</p>
              </Grid>
              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'end' }}>
                {/* <p className="label">
                  <Link color="secondary">Forgot Password ?</Link>
                </p> */}
              </Grid>
            </Grid>
          </Box>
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
        </Stack>
      </Form>
    </FormikProvider>
  );
};

export default FormLoginPhotographer;
