'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, Stack, IconButton, Typography } from '@mui/material';
import { CaretRight } from '@phosphor-icons/react';

// import components
import ModalBulkUpload from '@/components/pages/photographer/upload/modalBulkUpload';

const UploadPage = () => {
  const router = useRouter();

  const [modalBulk, setModalBulk] = React.useState<boolean>(false);

  const handleBulkClose = () => {
    setModalBulk(false);
  };
  const handleBulkOpen = () => {
    setModalBulk(true);
  };

  return (
    <Box className="withPadding">
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'} mt={6} mb={4}>
        <Box className="active" />
        <Box />
        <Box />
      </Stack>
      <Stack className="contentHeader" flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'}>
        <h1>UPLOAD METHOD</h1>
        <Box width={32}></Box>
      </Stack>
      <Box mt={4} className="contentWrapper">
        <Box className="cardComponent" sx={{ gap: '0px !important', mb: 2 }} onClick={handleBulkOpen}>
          <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} gap={2}>
            <Box>
              <h2 style={{ textTransform: 'capitalize' }}>Bulk Upload</h2>
              <Typography noWrap component="p" mt={2}>
                You can upload up to 250 photo with maximum 3Mb of each photo
              </Typography>
            </Box>
            <IconButton aria-label="back" onClick={handleBulkOpen} color="primary">
              <CaretRight size={32} />
            </IconButton>
          </Stack>
        </Box>
        <Box
          className="cardComponent"
          sx={{ gap: '0px !important' }}
          onClick={() => router.push('/photographer/upload/single')}
        >
          <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} gap={2}>
            <Box>
              <h2 style={{ textTransform: 'capitalize' }}>Single Upload</h2>
              <Typography noWrap component="p" mt={2}>
                Max 1 Photos. To upload more content select bulk upload
              </Typography>
            </Box>
            <IconButton aria-label="back" onClick={() => router.push('/photographer/upload/single')} color="primary">
              <CaretRight size={32} />
            </IconButton>
          </Stack>
        </Box>
      </Box>
      <ModalBulkUpload open={modalBulk} handleClose={handleBulkClose} />
    </Box>
  );
};

export default UploadPage;
