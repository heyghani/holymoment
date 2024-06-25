'use client';
// import modules
import React, { Suspense } from 'react';
import { Box, Stack } from '@mui/material';

// import components
import BulkUploadForm from '@/components/pages/photographer/upload/bulkUploadForm';

// import interfaces
import { IResponseSelect } from '@/libs/interfaces/common';

// import services
import { photoEventService, photoLocationService, tempUploadService } from '@/libs/services';

// import utils
import { encryptUtils } from '@/utils';
import { useSearchParams } from 'next/navigation';

interface BulkUploadProps {
  searchParams: {
    detail: string;
  };
}

const BulkUploadPage: React.FC<BulkUploadProps> = props => {
  // const { searchParams } = props;
  const searchParams = useSearchParams();

  const [locationList, setLocationList] = React.useState<IResponseSelect[] | null>(null);
  const [eventList, setEventList] = React.useState<IResponseSelect[] | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchData() {
      const dataLocation = await photoLocationService();
      const dataEvent = await photoEventService();

      if (dataLocation.data?.location!) {
        setLocationList(dataLocation.data.location);
      }

      if (dataEvent.data?.event!) {
        setEventList(dataEvent.data?.event);
      }

      setIsLoading(false);
    }
    fetchData();
  }, []);

  // decrypt
  const decodeData = JSON.parse(encryptUtils.decodeBase64(searchParams.get('detail')!));
  const dataProps = JSON.parse(encryptUtils.decrypt({ iv: decodeData.iv, content: decodeData.content }));
  return (
    <Box className="withPadding">
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'} mt={6} mb={4}>
        <Box className="active" />
        <Box className="active" />
        <Box />
      </Stack>
      <Stack className="contentHeader" flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'}>
        <h1>BULK UPLOAD</h1>
        <Box width={32}></Box>
      </Stack>
      <Box mt={3} className="contentWrapper">
        <Suspense fallback={<div></div>}>
          {!isLoading && eventList && locationList && (
            <BulkUploadForm data={dataProps} eventList={eventList} locationList={locationList} />
          )}
        </Suspense>
      </Box>
    </Box>
  );
};

export default BulkUploadPage;
