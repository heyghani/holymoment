'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import { Form, FormikProvider } from 'formik';
import { Box, Button, Grid, Link, Stack, Checkbox } from '@mui/material';

// import context
import { StoreContext } from '@/contexts/context';

// import components
import FormikField, { FormikFieldType } from '@/components/fields/FormikField';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import services
import { signInPhotographerService } from '@/libs/services';

// import validations
import { signInPhotgrapherSchema } from '@/libs/validations';

const FormLoginPhotographer = () => {
  const { actions } = React.useContext(StoreContext);
  const router = useRouter();

  const formik = useCustomFormik({
    initialValues: {
      username: '',
      password: ''
    },
    validationSchema: signInPhotgrapherSchema(),
    onSubmit: async payload => {
      const nextRoute = '/photographer';
      const res = await signInPhotographerService(payload);
      if (res.isSuccess) {
        router.push(nextRoute);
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
        <Stack mt={4} mb={4} flexDirection="column" spacing={4}>
          <h2>Login</h2>
          <FormikField
            name="username"
            fieldType={FormikFieldType.TextField}
            placeholder="Enter Email Address"
            helperText="Email Address"
            type="text"
          />
          <FormikField
            name="password"
            fieldType={FormikFieldType.TextField}
            placeholder="Enter Password"
            helperText="Password"
            type="password"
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
                <p className="label">
                  <Link color="secondary">Forgot Password ?</Link>
                </p>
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
