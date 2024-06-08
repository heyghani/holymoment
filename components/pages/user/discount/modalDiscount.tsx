'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Dialog, DialogContent, DialogContentText, IconButton, Stack } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import FormDiscount from '@/components/form/Discount/form';
import { X } from '@phosphor-icons/react';

interface ModalDiscountProps {
  open: boolean;
  handleClose: () => void;
}

const ModalDiscount = (props: ModalDiscountProps) => {
  const { open, handleClose } = props;
  const router = useRouter();
  return (
    <React.Fragment>
      <Dialog
        open={open}
        maxWidth={'sm'}
        fullWidth
        onClose={handleClose}
        PaperProps={{
          sx: {
            position: 'relative',
            background: '#0A0A0A',
            borderRadius: '12px',
            border: '1px solid #FFFFFF12',
            padding: '58px 18px 18px 18px',
            overflow: 'visible'
          }
        }}
      >
        <>
          <Box
            component="img"
            src={'/assets/discount.png'}
            alt=""
            sx={{ width: '133px', position: 'absolute', top: '-65px', left: '5px', zIndex: '9999' }}
          />
          <DialogContent sx={{ p: 1, mb: 2 }}>
            <Stack flexDirection={'row'} justifyContent={'space-between'}>
              <Box sx={{ mb: 2 }}>
                <h3>DISCOUNT</h3>
              </Box>
              <IconButton aria-label="back" onClick={handleClose}>
                <X size={24} />
              </IconButton>
            </Stack>

            <FormDiscount />
          </DialogContent>
        </>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalDiscount;
