'use client';
// import modules
import React, { Suspense } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Box, Grid, Button, Link, Stack } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { CaretRight, PlusCircle } from '@phosphor-icons/react';

// import interfaces
import { IContentList, IMetricData } from '@/libs/interfaces/common';

// import services
import {
  contentListService,
  totalDownloadService,
  totalEarningService,
  totalSoldService,
  totalUploadedService
} from '@/libs/services';

// import utils
import { formatPrice } from '@/utils/convertNumber';
import dayjs from 'dayjs';

interface DashboardDataState {
  earningsTotal: IMetricData;
  uploadedTotal: IMetricData;
  downloadedTotal: IMetricData;
  soldTotal: IMetricData;
  contentList: IContentList;
}

const PhotographerDashboardPage = () => {
  const router = useRouter();
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const [dashboardData, setDashboardData] = React.useState<DashboardDataState>({
    earningsTotal: {
      total_earning: 0,
      this_month: 0,
      last_month: 0,
      percentage: 0,
      level: ''
    },
    uploadedTotal: {
      total_uploaded_photo: 0,
      this_month: 0,
      last_month: 0,
      percentage: 0,
      level: ''
    },
    downloadedTotal: {
      total_downloaded: 0,
      this_month: 0,
      last_month: 0,
      percentage: 0,
      level: ''
    },
    soldTotal: {
      sold: 0,
      this_month: 0,
      last_month: 0,
      percentage: 0,
      level: ''
    },
    contentList: {
      content: [],
      page: 1,
      lastPage: 0,
      total: 0
    }
  });

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const [resEarning, resUploaded, resDownloaded, resSold, resContent] = await Promise.all([
          totalEarningService(),
          totalUploadedService(),
          totalDownloadService(),
          totalSoldService(),
          contentListService({ page: '1', query: '', start_date: '', end_date: '' })
        ]);

        setDashboardData(prevData => ({
          ...prevData,
          earningsTotal: {
            ...prevData.earningsTotal,
            total_earning:
              resEarning.data?.total_earning?.total_earning !== undefined
                ? Number(resEarning.data.total_earning.total_earning)
                : prevData.earningsTotal.total_earning,
            this_month:
              resEarning.data?.total_earning?.this_month !== undefined
                ? Number(resEarning.data?.total_earning?.this_month)
                : prevData.earningsTotal.this_month,
            last_month:
              resEarning.data?.total_earning?.last_month !== undefined
                ? Number(resEarning.data?.total_earning?.last_month)
                : prevData.earningsTotal.last_month,
            percentage:
              resEarning.data?.total_earning?.percentage !== undefined
                ? Number(resEarning.data?.total_earning?.percentage)
                : prevData.earningsTotal.percentage,
            level:
              resEarning.data?.total_earning?.level !== undefined
                ? resEarning.data?.total_earning?.level
                : prevData.earningsTotal.level
          },
          uploadedTotal: {
            ...prevData.uploadedTotal,
            total_uploaded_photo:
              resUploaded.data?.total_uploaded_photo?.total_uploaded_photo !== undefined
                ? Number(resUploaded.data.total_uploaded_photo.total_uploaded_photo)
                : prevData.uploadedTotal.total_uploaded_photo,
            this_month:
              resUploaded.data?.total_uploaded_photo?.this_month !== undefined
                ? Number(resUploaded.data?.total_uploaded_photo?.this_month)
                : prevData.uploadedTotal.this_month,
            last_month:
              resUploaded.data?.total_uploaded_photo?.last_month !== undefined
                ? Number(resUploaded.data?.total_uploaded_photo?.last_month)
                : prevData.uploadedTotal.last_month,
            percentage:
              resUploaded.data?.total_uploaded_photo?.percentage !== undefined
                ? Number(resUploaded.data?.total_uploaded_photo?.percentage)
                : prevData.uploadedTotal.percentage,
            level:
              resUploaded.data?.total_uploaded_photo?.level !== undefined
                ? resUploaded.data?.total_uploaded_photo?.level
                : prevData.uploadedTotal.level
          },
          downloadedTotal: {
            ...prevData.downloadedTotal,
            total_downloaded:
              resDownloaded.data?.total_downloaded?.total_downloaded !== undefined
                ? Number(resDownloaded.data?.total_downloaded?.total_downloaded)
                : prevData.downloadedTotal.total_downloaded,
            this_month:
              resDownloaded.data?.total_downloaded?.this_month !== undefined
                ? Number(resDownloaded.data?.total_downloaded?.this_month)
                : prevData.downloadedTotal.this_month,
            last_month:
              resDownloaded.data?.total_downloaded?.last_month !== undefined
                ? Number(resDownloaded.data?.total_downloaded?.last_month)
                : prevData.downloadedTotal.last_month,
            percentage:
              resDownloaded.data?.total_downloaded?.percentage !== undefined
                ? Number(resDownloaded.data?.total_downloaded?.percentage)
                : prevData.downloadedTotal.percentage,
            level:
              resDownloaded.data?.total_downloaded?.level !== undefined
                ? resDownloaded.data?.total_downloaded?.level
                : prevData.downloadedTotal.level
          },
          soldTotal: {
            ...prevData.soldTotal,
            sold: resSold.data?.sold?.sold !== undefined ? Number(resSold.data?.sold.sold) : prevData.soldTotal.sold,
            this_month:
              resSold.data?.sold?.this_month !== undefined
                ? Number(resSold.data?.sold.this_month)
                : prevData.soldTotal.this_month,
            last_month:
              resSold.data?.sold?.last_month !== undefined
                ? Number(resSold.data?.sold.last_month)
                : prevData.soldTotal.last_month,
            percentage:
              resSold.data?.sold?.percentage !== undefined
                ? Number(resSold.data?.sold.percentage)
                : prevData.soldTotal.percentage,
            level: resSold.data?.sold?.level !== undefined ? resSold.data?.sold.level : prevData.soldTotal.level
          },
          contentList: resContent.data?.content ?? prevData.contentList
        }));
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box className="withPadding">
      <Stack
        mt={6}
        mb={4}
        justifyContent={'space-between'}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
      >
        <h1>Dashboard</h1>
        <Button
          sx={{ maxWidth: 200 }}
          variant="contained"
          color="primary"
          className="btn btnPrimary"
          endIcon={<PlusCircle size={24} weight="bold" />}
          onClick={() => router.push('/photographer/upload')}
        >
          Upload Photos
        </Button>
      </Stack>

      <Box className="contentWrapper">
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Box className="cardComponent">
              <Grid container spacing={3}>
                <Grid item xs={5}>
                  <p>Total Earnings</p>
                  <Suspense fallback={<h2>IDR0</h2>}>
                    <h2>IDR{formatPrice(dashboardData.earningsTotal.total_earning!.toString(), ',')}</h2>
                  </Suspense>
                  <Link
                    mt={4}
                    gap={1}
                    display={'flex'}
                    alignItems={'center'}
                    flexDirection={'row'}
                    onClick={() => router.push('/photographer/content/download')}
                  >
                    View Detail
                    <CaretRight size={18} color="#FFC90D" />
                  </Link>
                </Grid>
                <Grid item xs={2.333}>
                  <Stack className="btnContent withBg" height={'100%'} justifyContent={'flex-start !important'}>
                    <p>Uploaded Photos</p>
                    <Suspense fallback={<h1>0</h1>}>
                      <h1>{dashboardData.uploadedTotal.total_uploaded_photo!.toString()}</h1>
                    </Suspense>
                  </Stack>
                </Grid>
                <Grid item xs={2.333}>
                  <Stack className="btnContent withBg" height={'100%'} justifyContent={'flex-start !important'}>
                    <p>Downloaded</p>
                    <Suspense fallback={<h1>0</h1>}>
                      <h1>{dashboardData.downloadedTotal.total_downloaded!.toString()}</h1>
                    </Suspense>
                  </Stack>
                </Grid>
                <Grid item xs={2.333}>
                  <Stack className="btnContent withBg" height={'100%'} justifyContent={'flex-start !important'}>
                    <p>Sold</p>
                    <Suspense fallback={<h1>0</h1>}>
                      <h1>{dashboardData.soldTotal.sold!.toString()}</h1>
                    </Suspense>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid item md={12} lg={5} xl={6}>
            <Stack
              className="cardComponent"
              height={'100%'}
              justifyContent={'center'}
              gap={'0 !important'}
              alignItems={'center'}
              onClick={() => router.push('/photographer/upload')}
            >
              <Image src={'/assets/gif/photos-frame.gif'} alt="searching photos" height={250} width={250} unoptimized />
              <h3 style={{ fontSize: 18, fontWeight: 600, marginTop: 20, marginBottom: 5 }}>Upload Photos</h3>
              <p>Click to start uploading your photos</p>
            </Stack>
          </Grid>
          <Grid item md={12} lg={7} xl={6}>
            <Box className="cardComponent" sx={{ paddingLeft: '0 !important', paddingRight: '0 !important' }}>
              <h3 style={{ marginLeft: '30px' }}>RECENT UPLOAD</h3>
              <TableContainer>
                <Table size="medium">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ paddingLeft: 4 }}>ID</TableCell>
                      <TableCell>Location</TableCell>
                      <TableCell>Upload Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <Suspense fallback={<div></div>}>
                      {dashboardData.contentList.content.map(item => (
                        <TableRow key={item.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                          <TableCell sx={{ paddingLeft: 4 }}>{item.id}</TableCell>
                          <TableCell>{item.location}</TableCell>
                          <TableCell>{dayjs(item.photo_date).format('DD MMMM YYYY')}</TableCell>
                        </TableRow>
                      ))}
                    </Suspense>
                  </TableBody>
                </Table>
              </TableContainer>
              <Link
                mt={3}
                gap={1}
                fontSize={16}
                fontWeight={600}
                display={'flex'}
                justifyContent={'center'}
                flexDirection={'row'}
                onClick={() => router.push('/photographer/content')}
              >
                View more content
                <CaretRight size={18} color="#FFC90D" />
              </Link>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default PhotographerDashboardPage;
