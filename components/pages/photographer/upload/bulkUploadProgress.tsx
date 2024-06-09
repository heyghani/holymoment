'use client';
import React from 'react';
import Image from 'next/image';
import { Box, Button, LinearProgress, Stack, Typography } from '@mui/material';
import { API_URL } from '@/libs/common/constant';
import { tokenService } from '@/libs/services';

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
  event_tags?: string[];
}

interface BulkUploadProgressProps {
  index: number;
  image: IPhotosList;
  upload: boolean;
  setSessionId: (index: number, sessionId: string) => void;
}

const BulkUploadProgress: React.FC<BulkUploadProgressProps> = props => {
  const { image, index, setSessionId, upload } = props;
  const [progress, setProgress] = React.useState(0);
  const [error, setError] = React.useState(false);
  const [retry, setRetry] = React.useState<boolean>(true);

  const uploadFile = async (
    file: File,
    setRetry: (retry: boolean) => void,
    setError: (error: boolean) => void,
    setProgress: (percentage: number) => void
  ): Promise<string> => {
    try {
      const token = await tokenService();
      return new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${API_URL}/api/photographer/temporary/photo`);
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);

        xhr.onload = function () {
          if (xhr.status >= 200 && xhr.status < 300) {
            console.log('Upload successful');
            setRetry(false);
            setError(false);
            try {
              const response = JSON.parse(xhr.responseText);
              const sessionId = response.data.session_id;
              resolve(sessionId);
            } catch (error) {
              setRetry(true);
              setError(true);
              reject(new Error('Response parsing error'));
            }
          } else {
            setRetry(true);
            setError(true);
            reject(new Error('Upload failed'));
          }
        };

        xhr.onerror = function (evt) {
          setRetry(true);
          setError(true);
          reject(new Error('XHR request error'));
        };

        xhr.upload.onprogress = function (event) {
          if (event.lengthComputable) {
            const percentCompleted = Math.round((event.loaded * 100) / event.total);
            setProgress(percentCompleted);
          }
        };

        const formData = new FormData();
        formData.append('photo', file);

        xhr.send(formData);
      });
    } catch (error) {
      setRetry(true);
      setError(true);
      throw new Error('Token fetch error');
    }
  };

  React.useEffect(() => {
    const uploadImage = async () => {
      if (upload) {
        const res = await uploadFile(image.photo, setRetry, setError, setProgress);
        setSessionId(index, res);
      }
    };

    uploadImage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRetry = async () => {
    setRetry(true);
    await uploadFile(image.photo, setRetry, setError, setProgress);
  };

  return (
    <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'start'} gap={2}>
      <Image
        src={image.url}
        height={100}
        width={100}
        alt=""
        style={{ objectFit: 'cover', borderRadius: '6px', marginRight: '12px' }}
      />
      <Stack
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
        sx={{ width: 'calc(100% - 100px)' }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'start', gap: 1, width: '100%' }}>
          <Typography sx={{ oveflow: 'hidden', textWrap: 'nowrap', textOverflow: 'ellipsis' }}>{image.name}</Typography>
          <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: 1, alignItems: 'center' }}>
            <Typography>{(image.photo?.size! / 1000000).toFixed(2)} Mb</Typography>
            <Typography>|</Typography>
            <Typography>{progress > 99 ? 'Uploaded' : `Uploading ${progress}%`}</Typography>
          </Box>
          {error && retry ? (
            <Typography sx={{ color: '#D42B2B' }}>Failed to Upload</Typography>
          ) : progress === 100 ? (
            <div style={{ height: '4px' }}></div>
          ) : (
            <LinearProgress variant="determinate" value={progress} sx={{ width: '100%', mt: 2 }} />
          )}
        </Box>
        {error && retry && (
          <Button onClick={() => handleRetry()} sx={{ mb: 2 }}>
            Retry
          </Button>
        )}
      </Stack>
    </Stack>
  );
};

export default BulkUploadProgress;
