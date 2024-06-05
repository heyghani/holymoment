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
  TextField,
  Toolbar,
  Typography
} from '@mui/material';
import { CheckCircle, Circle, DownloadSimple } from '@phosphor-icons/react';
import { ArrowForwardIos } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

interface MomentReportContentProps {}

const MomentReportContent: React.FC<MomentReportContentProps> = props => {
  const router = useRouter();
  const dummy = [1, 2, 3, 4, 5];
  return (
    <Box className="withPadding downloadPage">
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
                src={`https://customer-api-files.s3.ap-southeast-3.amazonaws.com/hwmomentv2/2024/May/31/dwksd4Kj1c5db33e-a567-4dbf-82ab-91d73f3d8bce.jpg?w=248&fit=crop&auto=format`}
                loading="lazy"
                // onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
              />
              <div className="imgOverlay" />
            </Box>
            <ImageListItemBar
              title={
                <>
                  <Typography noWrap fontWeight={800} component={'h3'}>
                    HW Helen’s Night Mart
                  </Typography>
                  <Typography component={'h3'}>December 12, 2023</Typography>
                </>
              }
              subtitle={<p>By @holycam_jkt</p>}
              position={'below'}
            />
          </ImageListItem>
        </ImageList>
        <Box>
          <h2>WHAT WOULD YOU LIKE TO REPORT?</h2>
          <Stack flexDirection={'column'} gap={3} mt={5}>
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
              />

              <Typography component={'h4'}>I am in this photo and would like it removed.</Typography>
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
              />

              <Typography component={'h4'}>I am not in this photo</Typography>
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
              />

              <Typography component={'h4'}>Inappropriate Content</Typography>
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
              />

              <Typography component={'h4'}>Other (please specify)</Typography>
            </Stack>
          </Stack>
        </Box>
        <Box>
          <h2>PLEASE SPECIFY</h2>
          <TextField
            sx={{ marginTop: 5, marginBottom: 5 }}
            fullWidth
            className="textarea"
            placeholder="Please Describe the Issue in Detail"
            multiline
            rows={4}
            variant="outlined"
          />
          <Button
            color="primary"
            variant="contained"
            className="btn btnPrimary "
            onClick={() => router.push(`/user/payment`)}
          >
            Report
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default MomentReportContent;
