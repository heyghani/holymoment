'use client';
// import modules
import React from 'react';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Link,
  Stack,
  // TextField,
  Toolbar,
  Typography
} from '@mui/material';
import { CheckCircle, Circle } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { Field, Form, FormikProvider } from 'formik';

// import interfaces
import { IResponseReportContent } from '@/libs/interfaces/common';
import { IPhoto } from '@/libs/interfaces/user';

// import utils
import { dateUtils } from '@/utils';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import validations
import { reportSchema } from '@/libs/validations';

// import services
import { reportContentService } from '@/libs/services';

// import context
import { StoreContext } from '@/contexts/context';
import TextFieldComponent from '@/components/form/TextField';

interface MomentReportContentProps {
  reportContent?: IResponseReportContent;
  photo: IPhoto;
}

const MomentReportContent: React.FC<MomentReportContentProps> = props => {
  const { reportContent, photo } = props;
  const router = useRouter();
  const { state, actions } = React.useContext(StoreContext);

  const formik = useCustomFormik({
    initialValues: {
      type: '',
      photo_id: photo.photo.id,
      description: ''
    },
    validationSchema: reportSchema.reportContentSchema(),
    onSubmit: async payload => {
      try {
        await reportContentService.reportContent(payload);
        router.push(`/user/moment/report/status`);
        // actions.UPDATE_NOTIFICATION({
        //   show: true,
        //   message: 'Report Submitted' || '',
        //   type: 'success',
        //   position: {
        //     vertical: 'top',
        //     horizontal: 'center'
        //   }
        // });
      } catch (error: any) {
        actions.UPDATE_NOTIFICATION({
          show: true,
          message: error.message || '',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        });
      }
    }
  });

  return (
    <Box className="withPadding reportPage">
      <Toolbar />
      <h1>Report Content</h1>
      <Typography mt={1} component={'p'} fontSize={20} fontWeight={300}>
        We care about your experience<br></br>
        Report inappropriate or offensive photo content, or request the deletion of your moments.{' '}
      </Typography>
      <Stack mt={5} flexDirection={'column'} gap={5} divider={<Divider />}>
        <ImageList
          variant="masonry"
          className="imgGrid"
          cols={1}
          gap={20}
          sx={{ marginBottom: -6, columnWidth: '100px' }}
        >
          <ImageListItem>
            <Box position={'relative'} width={'100%'}>
              <img
                src={photo.photo.url}
                loading="lazy"
                onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
              />
              <div className="imgOverlay" />
            </Box>
            <ImageListItemBar
              title={
                <>
                  <Typography noWrap fontWeight={800} component={'h3'}>
                    {photo.photo.location}
                  </Typography>
                  <Typography component={'h3'}>{dateUtils(photo.photo.date_taken, 'MMMM DD, YYYY')}</Typography>
                </>
              }
              subtitle={<p>By {photo.photo.photographer.username}</p>}
              position={'below'}
            />
          </ImageListItem>
        </ImageList>
        <FormikProvider value={formik}>
          <Form>
            <Box>
              <h2>WHAT WOULD YOU LIKE TO REPORT?</h2>
              <Stack flexDirection={'column'} gap={3} mt={5}>
                {reportContent?.types.map(content => (
                  <Stack
                    key={content}
                    className="btnContent withBg"
                    flexDirection={'row'}
                    justifyContent={'flex-start !important'}
                    alignItems={'center'}
                    gap={2}
                  >
                    <Checkbox
                      icon={<Circle size={24} color="#E7E7E740" weight="light" />}
                      checkedIcon={<CheckCircle size={24} color="#FFC90D" weight="light" />}
                      onChange={e => formik.setFieldValue('type', formik.values.type == content ? '' : content)}
                      checked={content == formik.values.type ? true : false}
                    />

                    <Typography component={'h4'}>{content}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>
            <Box mt={8}>
              <h2>PLEASE SPECIFY</h2>
              <Field
                component={TextFieldComponent}
                sx={{ marginTop: 5, marginBottom: 5 }}
                fullWidth
                className="textarea"
                placeholder="Please Describe the Issue in Detail"
                multiline
                rows={4}
                name="description"
                variant="outlined"
                value={formik.values.description}
              />
              <Button
                type="submit"
                color="primary"
                variant="contained"
                className="btn btnPrimary "
                disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
                // onClick={() => router.push(`/user/payment`)}
              >
                Report
              </Button>
            </Box>
          </Form>
        </FormikProvider>
      </Stack>
    </Box>
  );
};

export default MomentReportContent;
