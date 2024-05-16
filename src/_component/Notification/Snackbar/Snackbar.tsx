'use client';

import React, { useContext } from 'react';
import { StoreContext } from '@/_context/context';
import { Alert, Snackbar } from '@mui/material';

const SnackbarNotification = () => {
  const { state, actions } = useContext(StoreContext);

  const handleClose = () => {
    actions.UPDATE_NOTIFICATION({
      ...state.notification,
      show: false
    });
  };

  return (
    <Snackbar
      anchorOrigin={state.notification.position}
      open={state.notification.show}
      autoHideDuration={5000}
      onClose={handleClose}
      message={state.notification.message}
    >
      <Alert onClose={handleClose} variant="filled" severity={state.notification.type}>
        {state.notification.message}
      </Alert>
    </Snackbar>
  );
};

export default SnackbarNotification;
