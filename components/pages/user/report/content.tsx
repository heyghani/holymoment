'use client';
// import modules
import React from 'react';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  IconButton,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Link,
  Stack,
  TextField,
  Toolbar,
  Typography
} from '@mui/material';
import { CaretLeft, CheckCircle, Circle, DownloadSimple } from '@phosphor-icons/react';
import { ArrowForwardIos } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

interface ReportContentProps {}

const ReportContent: React.FC<ReportContentProps> = props => {
  const router = useRouter();
  const dummy = [1, 2, 3, 4, 5];
  return (
    <Box className="withPadding">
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
      <Stack mt={5} flexDirection={'column'} gap={5} divider={<Divider />}>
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
              />

              <Typography component={'h4'}>Just sharing some ideas</Typography>
            </Stack>
          </Stack>
        </Box>
        <Box>
          <h2>TELL US THE DETAILS</h2>
          <TextField
            sx={{ marginTop: 5, marginBottom: 1 }}
            fullWidth
            className="textarea"
            placeholder="Please Describe the Issue in Detail"
            multiline
            rows={4}
            variant="outlined"
          />
        </Box>
        <Box>
          <h2>Upload Screenshot</h2>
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

export default ReportContent;
