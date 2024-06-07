'use client';
// import modules
import Image from 'next/image';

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
import { CaretLeft, CheckCircle, Circle, DownloadSimple, Plus, PlusCircle } from '@phosphor-icons/react';
import { ArrowForwardIos } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { StoreContext } from '@/contexts/context';
import useCustomFormik from '@/hooks/useCustomFormik';

interface ReportContentProps {}
interface IPhotosList {
  file: Blob | null;
  name: string;
  resolution: string;
}

const ReportContent: React.FC<ReportContentProps> = props => {
  const { actions } = React.useContext(StoreContext);
  const [image, setImage] = React.useState<IPhotosList | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string>('');

  const router = useRouter();
  const dummy = [1, 2, 3, 4, 5];

  const handleSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const maxSizeInBytes = 3 * 1024 * 1024; // 3 MB as an example, adjust as needed
      if (selectedFile.size > maxSizeInBytes) {
        actions.UPDATE_NOTIFICATION({
          message: 'Over maximum size allowed (3Mb)',
          position: {
            vertical: 'top',
            horizontal: 'center'
          },
          show: true,
          type: 'error'
        });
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
      // formik.setFieldValue('photo', selectedFile);
      event.currentTarget.value = '';
    }
  };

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
