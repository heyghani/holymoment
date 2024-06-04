'use client';
// import modules
import React from 'react';
import {
  Box,
  Button,
  Divider,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Link,
  Stack,
  Toolbar,
  Typography
} from '@mui/material';
import { DownloadSimple } from '@phosphor-icons/react';
import { ArrowForwardIos } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

interface DownloadListContentProps {}

const DownloadListContent: React.FC<DownloadListContentProps> = props => {
  const router = useRouter();
  const dummy = [1, 2, 3, 4, 5];
  return (
    <Box className="withPadding downloadPage">
      <Toolbar />
      <h1>Download</h1>
      <Stack mt={3} flexDirection={'column'} gap={4} divider={<Divider />}>
        {dummy.map(item => (
          <Box mt={4} key={item}>
            <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'} mb={4}>
              <Box>
                <Typography component={'h4'} color={'#8D8D8D'}>
                  Purchased on
                </Typography>
                <h3>April 19, 2024</h3>
              </Box>
              <Link className="linkBack" onClick={() => router.push(`/user/download/1`)} mb={0.5}>
                <span>VIEW TRANSACTION</span>
                <ArrowForwardIos sx={{ fontSize: '12px' }} />
              </Link>
            </Stack>
            <ImageList variant="masonry" className="imgGrid" cols={1} gap={20} sx={{ columnWidth: '100px' }}>
              {dummy.map(child => (
                <ImageListItem key={child}>
                  <Box position={'relative'} width={'100%'}>
                    <img
                      src={`https://customer-api-files.s3.ap-southeast-3.amazonaws.com/hwmomentv2/2024/May/31/dwksd4Kj1c5db33e-a567-4dbf-82ab-91d73f3d8bce.jpg?w=248&fit=crop&auto=format`}
                      loading="lazy"
                      // onContextMenu={(event: React.MouseEvent<HTMLImageElement>) => event.preventDefault()}
                    />
                    <div className="imgOverlay" />
                  </Box>
                  <ImageListItemBar
                    title={
                      <>
                        <Typography noWrap fontWeight={800} component={'h3'}>
                          DSC00121.jpg
                        </Typography>
                        <Typography component={'h3'} color={'#8D8D8D'}>
                          HW Helen’s Night Mart
                        </Typography>
                        <Typography component={'h3'} color={'#8D8D8D'}>
                          December 12, 2023
                        </Typography>
                      </>
                    }
                    subtitle={<p>By @holycam_jkt</p>}
                    position={'below'}
                    actionIcon={
                      <Button
                        color="primary"
                        // endIcon={<DownloadSimple size={32} />}
                        endIcon={<DownloadSimple weight="bold" />}
                        variant="contained"
                        className="btn btnPrimary"
                        // onClick={handleCart}
                      >
                        Download
                      </Button>
                    }
                  />
                </ImageListItem>
              ))}
            </ImageList>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default DownloadListContent;
