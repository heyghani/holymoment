'use client';
// import modules
import Image from 'next/image';

import React from 'react';
import { Box, Button, Checkbox, Divider, IconButton, Stack, Typography } from '@mui/material';
import { CaretLeft, CheckCircle, Circle, Plus } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import useCustomFormik from '@/hooks/useCustomFormik';
import { Field, Form, FormikProvider } from 'formik';
import { reportBugSchema } from '@/libs/validations';
import TextFieldComponent from '@/components/form/TextField';
import TextAreaComponent from '@/components/form/TextField/textArea';
import { reportBugService } from '@/libs/services';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface ReportContentProps {}
interface IPhotosList {
  file: Blob | null;
  name: string;
  resolution: string;
}

const ReportContent: React.FC<ReportContentProps> = props => {
  const dispatch = useAppDispatch();
  const [image, setImage] = React.useState<IPhotosList | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string>('');
  const [checked, setChecked] = React.useState<{ bug: boolean; idea: boolean }>({ bug: false, idea: false });

  const router = useRouter();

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
      formik.setFieldValue('screenshot', selectedFile);
      event.currentTarget.value = '';
    }
  };

  const handleChange = (e: any) => {
    if (e.target.name === 'idea') {
      setChecked({ bug: false, idea: true });
    }

    if (e.target.name === 'bug') {
      setChecked({ bug: true, idea: false });
    }
  };

  const formik = useCustomFormik({
    initialValues: {
      type: '',
      description: '',
      screenshot: null
    },
    validationSchema: reportBugSchema,
    onSubmit: async payload => {
      if (payload.screenshot) {
        const formData = new FormData();
        formData.append('screenshot', payload.screenshot);
        formData.append('type', payload.type);
        formData.append('description', payload.description);

        // Log the FormData entries
        let res = await reportBugService(formData);

        if (res.isSuccess) {
          formik.resetForm();
          setImage(null);
          setImagePreview('');
          router.push('/');
        }

        dispatch(
          updateNotification({
            message: res.message,
            position: {
              vertical: 'top',
              horizontal: 'center'
            },
            show: true,
            type: res.isSuccess ? 'success' : 'error'
          })
        );
      }
    }
  });

  React.useEffect(() => {
    if (checked.bug) {
      formik.setFieldValue('type', 'I found bug on HolyMoment');
    }

    if (checked.idea) {
      formik.setFieldValue('type', 'Just sharing some ideas');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  return (
    <Box className="withPadding reportPage">
      <Stack
        mt={6}
        mb={8}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <IconButton aria-label="back" onClick={() => router.back()}>
          <CaretLeft size={24} />
        </IconButton>
        <h2>Report Bug</h2>
        <Box width={32}></Box>
      </Stack>
      <FormikProvider value={formik}>
        <Form>
          <Stack mt={5} flexDirection={'column'} gap={5} divider={<Divider />}>
            <Box>
              <h2>WHAT WOULD YOU LIKE TO REPORT?</h2>
              <Stack flexDirection={'column'} gap={3} mt={5}>
                <Field
                  component={TextFieldComponent}
                  size="small"
                  name="type"
                  value={formik.values.type}
                  sx={{ display: 'none' }}
                />
                <Stack
                  className="btnContent withBg"
                  flexDirection={'row'}
                  justifyContent={'flex-start !important'}
                  alignItems={'center'}
                  gap={2}
                >
                  <Checkbox
                    icon={<Circle size={24} color="#E7E7E740" weight="light" />}
                    checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                    name="bug"
                    checked={checked.bug}
                    onChange={e => handleChange(e)}
                  />

                  <Typography component={'h4'}>I found bug on Holymoment</Typography>
                </Stack>
                <Stack
                  className="btnContent withBg"
                  flexDirection={'row'}
                  justifyContent={'flex-start !important'}
                  alignItems={'center'}
                  gap={2}
                >
                  <Checkbox
                    icon={<Circle size={24} color="#E7E7E740" weight="light" />}
                    checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                    name="idea"
                    checked={checked.idea}
                    onChange={e => handleChange(e)}
                  />

                  <Typography component={'h4'}>Just sharing some ideas</Typography>
                </Stack>
              </Stack>
            </Box>
            <Box>
              <h2>TELL US THE DETAILS</h2>
              <Field
                component={TextAreaComponent}
                fullWidth
                name="description"
                className="textarea"
                placeholder="Please Describe the Issue in Detail"
                rows={5}
                sx={{ mt: 2 }}
                value={formik.values.description}
              />
            </Box>
            <Box>
              <h2>UPLOAD SCREENSHOT</h2>
              {imagePreview ? (
                <Box
                  component="label"
                  className="withBorder"
                  sx={{
                    margin: '40px 0',
                    backgroundImage: `url(${imagePreview}) !important`,
                    ':hover': {
                      backgroundColor: '#ffffff10'
                    }
                  }}
                ></Box>
              ) : (
                <Button
                  component="label"
                  className="withBorder"
                  disableRipple
                  sx={{
                    margin: '40px 0',
                    ':hover': {
                      backgroundColor: '#ffffff10'
                    }
                  }}
                >
                  <Stack alignItems="center" gap={2}>
                    <Plus size={32} color="white" />
                    <input type="file" hidden accept="image/png, image/jpeg" onChange={handleSelect} />
                  </Stack>
                </Button>
              )}
              <Button
                color="primary"
                variant="contained"
                className="btn btnPrimary"
                type="submit"
                disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
              >
                Report
              </Button>
            </Box>
          </Stack>
        </Form>
      </FormikProvider>
    </Box>
  );
};

export default ReportContent;
