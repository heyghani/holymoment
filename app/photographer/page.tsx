'use client';

import { Avatar, Box, Grid, Button, Divider, IconButton, Link, Stack, Radio, Typography, Paper } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { CaretRight, PlusCircle } from '@phosphor-icons/react';
import Image from 'next/image';

const PhotographerDashboardPage = () => {
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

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
                  <h2>IDR12,932,000</h2>
                  <Link mt={4} gap={1} display={'flex'} alignItems={'center'} flexDirection={'row'}>
                    View Detail
                    <CaretRight size={18} color="#FFC90D" />
                  </Link>
                </Grid>
                <Grid item xs={2.333}>
                  <Stack className="btnContent withBg" height={'100%'} justifyContent={'flex-start !important'}>
                    <p>Uploaded Photos</p>
                    <h1>582</h1>
                  </Stack>
                </Grid>
                <Grid item xs={2.333}>
                  <Stack className="btnContent withBg" height={'100%'} justifyContent={'flex-start !important'}>
                    <p>Downloaded</p>
                    <h1>44</h1>
                  </Stack>
                </Grid>
                <Grid item xs={2.333}>
                  <Stack className="btnContent withBg" height={'100%'} justifyContent={'flex-start !important'}>
                    <p>Sold</p>
                    <h1>12</h1>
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
                      <TableCell>Folder</TableCell>
                      <TableCell>Upload Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map(row => (
                      <TableRow key={row} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell sx={{ paddingLeft: 4 }}>360</TableCell>
                        <TableCell>The H Club SCBD, Jakarta</TableCell>
                        <TableCell>1 April 2024</TableCell>
                      </TableRow>
                    ))}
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
