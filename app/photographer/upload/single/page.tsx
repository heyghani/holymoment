'use client';
// import modules
import { useRouter } from 'next/navigation';
import { Box, Grid, Stack, Typography, IconButton } from '@mui/material';
import { CaretRight } from '@phosphor-icons/react';
import SingleUploadForm from '@/components/pages/photographer/upload/singleUploadForm';

const SingleUploadPage = () => {
  const router = useRouter();

  return (
    <Box className="withPadding">
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'} mt={6} mb={4}>
        <Box className="active" />
        <Box className="active" />
        <Box />
      </Stack>
      <Stack className="contentHeader" flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'}>
        <h1>SINGLE UPLOAD</h1>
        <Box width={32}></Box>
      </Stack>
      <Box mt={4} className="contentWrapper">
        <SingleUploadForm />
      </Box>
    </Box>
  );
};

export default SingleUploadPage;
