'use client';
import React from 'react';
import { Box, Button, CircularProgress, Dialog, DialogContent, DialogTitle, Grid, Typography } from '@mui/material';
import BulkUploadProgress from './bulkUploadProgress';
import { BulkImage } from '@/libs/interfaces/photographer';
import { bulkUploadService } from '@/libs/services';
import { FormikValues } from 'formik';

interface IPhotosList {
  session_id: string;
  name: string;
  resolution: string;
  photo: File;
  url: string;
  data: ImageData;
}

interface ImageData {
  location: string;
  date_taken: string;
  time_taken?: string;
  price: string;
  is_free: number;
  event_tags?: string[];
}

interface ModalUploadProgressProps {
  show: boolean;
  handleClose: () => void;
  uploadList: IPhotosList[];
  setUploadList: (index: number, sessionId: string) => void;
  handleOpenResponse: (open: boolean, type: 'success' | 'failed') => void;
  handleReset: () => void;
}

const ModalUploadProgress = (props: ModalUploadProgressProps) => {
  const { show, handleClose, uploadList, setUploadList, handleOpenResponse, handleReset } = props;
  const [dataUpload, setDataUpload] = React.useState<BulkImage[] | []>([]);
  const [retryUpload, setRetryUpload] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [currentUploadIndex, setCurrentUploadIndex] = React.useState<number>(0);

  React.useEffect(() => {
    let canUpload: boolean = false;
    if (uploadList.length > 0) {
      canUpload = uploadList.every(item => item.session_id);
    }

    if (canUpload) {
      const data: BulkImage[] = uploadList.map(item => ({
        photo: item.session_id,
        location: item.data.location,
        date_taken: item.data.date_taken,
        price: item.data.price.replace(',', ''),
        is_free: item.data.is_free,
        time_taken: item.data.time_taken || '00:00:00',
        event_tags: item.data.event_tags || []
      }));
      setDataUpload(data);
      setTimeout(() => {
        setIsLoading(true);
        uploadData(data);
      }, 1000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploadList]);

  const uploadData = async (dataUpload: BulkImage[]) => {
    const res = await bulkUploadService({ photos: dataUpload });

    if (res.isSuccess) {
      setIsLoading(false);
      handleOpenResponse(true, 'success');
      handleReset();
      handleClose();
    } else {
      setIsLoading(false);
      setRetryUpload(true);
      handleOpenResponse(true, 'failed');
    }
  };

  const handleRetry = async () => {
    setRetryUpload(false);
    await uploadData(dataUpload);
  };

  return (
    <React.Fragment>
      <Dialog
        open={show}
        onClose={handleClose}
        maxWidth={'sm'}
        PaperProps={{
          sx: {
            position: 'relative',
            background: '#0A0A0A',
            borderRadius: '12px',
            border: '1px solid #FFFFFF12',
            padding: '18px 18px',
            overflow: 'visible'
          }
        }}
      >
        <DialogContent>
          <h3>File Upload</h3>
          <Typography sx={{ textTransform: 'capitalize' }}>Uploading {uploadList.length} photos...</Typography>
        </DialogContent>
        <DialogContent sx={{ p: 2, mb: 2 }}>
          <Grid container spacing={2}>
            {isLoading ? (
              <Grid
                item
                xs={12}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '20px',
                  height: '150px',
                  width: '530px'
                }}
              >
                <CircularProgress />
                <Typography sx={{ fontSize: '16px' }}>File has been uploaded, please wait ...</Typography>
              </Grid>
            ) : uploadList && uploadList.length > 0 ? (
              uploadList.map((item, index) => (
                <Grid item xs={12} key={index}>
                  <BulkUploadProgress
                    image={item}
                    index={index}
                    setSessionId={setUploadList}
                    setUploadIndex={setCurrentUploadIndex}
                    upload={index === currentUploadIndex}
                  />
                </Grid>
              ))
            ) : (
              <></>
            )}
            {isLoading ? (
              <></>
            ) : (
              <Grid item xs={12}>
                <Button
                  disabled={!retryUpload}
                  onClick={() => handleRetry()}
                  variant="contained"
                  className="btn btnPrimary"
                >
                  Retry Upload
                </Button>
              </Grid>
            )}
          </Grid>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalUploadProgress;
