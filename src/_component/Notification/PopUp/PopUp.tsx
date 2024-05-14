'use client';

import { useContext } from 'react';
import { Dialog, IconButton, Stack, Button } from '@mui/material';
import { StoreContext } from '@/_context/context';
import React from 'react';
import CloseIcon from '@mui/icons-material/Close';

interface PopUpNotificationProps {}

const PopUpNotification: React.FC<PopUpNotificationProps> = () => {
  const { state, actions } = useContext(StoreContext);

  const handleClose = () => {
    actions.UPDATE_NOTIFICATION({
      ...state.notification,
      show: false
    });
  };

  return (
    <>
      <Dialog
        open={state.notification.show}
        onClose={handleClose}
        fullWidth={true}
        maxWidth={'xs'}
        PaperProps={{ sx: { maxWidth: 360, borderRadius: '20px', padding: '2.5px', background: '#FFF' } }}
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            color: '#000',
            position: 'absolute',
            top: 10,
            right: 10
          }}
        >
          <CloseIcon sx={{ width: '1.5rem', height: '1.5rem', padding: 0 }} />
        </IconButton>
        <Stack direction="column" sx={{ padding: '0 25px' }} justifyContent="center" alignItems="center">
          <p style={{ fontSize: '12px', color: '#536580', textAlign: 'center' }}>{state.notification.message}</p>
        </Stack>
        <Stack style={{ padding: '15px', marginTop: '10px', width: '100%' }} direction="column" spacing={1}>
          <Button className="btn-primary" fullWidth variant="contained" onClick={handleClose}>
            Tutup
          </Button>
        </Stack>
      </Dialog>
    </>
  );
};

export default PopUpNotification;
