'use client';

// import modules
import React from 'react';
import { Box, Stack, Typography, Link, Button, ButtonBase, useTheme } from '@mui/material';
import Image from 'next/image';
import { ListBullets, File, LockSimple, CaretRight, WhatsappLogo, Bug } from '@phosphor-icons/react';
import { usePathname, useRouter } from 'next/navigation';
import { IResponseDirectChat } from '@/libs/interfaces/common';

interface HelpContentProps {
  directChat?: IResponseDirectChat;
}

const HelpContent: React.FC<HelpContentProps> = props => {
  const { directChat } = props;
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();

  const masterPath = pathname === '/user/help' ? 'user' : 'photographer';

  return (
    <>
      <Stack flexDirection={'column'} gap={4}>
        <Box>
          <h1>Help Center</h1>
          <Typography mt={1} component={'p'} fontSize={20} fontWeight={300}>
            Explore FAQs and find answer to the most common question or reach out directly for assistance
          </Typography>
        </Box>
        <Box>
          <ButtonBase className="btnHelp" onClick={() => router.push(`/${masterPath}/faq`)}>
            <Stack
              className="btnContent withBg"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
              sx={{ borderBottomLeftRadius: '0 !important', borderBottomRightRadius: '0 !important' }}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <ListBullets size={24} color="white" />
                <Box ml={2}>
                  <h4>FAQs</h4>
                  <p>Find our most common question</p>
                </Box>
              </Stack>
              <CaretRight size={18} color={theme.palette.primary.main} />
            </Stack>
          </ButtonBase>
          <ButtonBase className="btnHelp" onClick={() => router.push(`/${masterPath}/privacy`)}>
            <Stack
              className="btnContent withBg"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
              sx={{ borderRadius: '0 !important', borderTop: '0 !important' }}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <LockSimple size={24} color="white" />
                <Box ml={2}>
                  <h4>Privacy Concern</h4>
                  <p>Learn how your data used on our platform</p>
                </Box>
              </Stack>
              <CaretRight size={18} color={theme.palette.primary.main} />
            </Stack>
          </ButtonBase>
          <ButtonBase className="btnHelp" onClick={() => router.push(`/${masterPath}/tnc`)}>
            <Stack
              className="btnContent withBg"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
              sx={{ borderRadius: '0 !important', borderTop: '0 !important' }}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <File size={24} color="white" />
                <Box ml={2}>
                  <h4>Terms of Service</h4>
                  <p>Explore our Terms of Service details</p>
                </Box>
              </Stack>
              <CaretRight size={18} color={theme.palette.primary.main} />
            </Stack>
          </ButtonBase>
          <ButtonBase
            className="btnHelp"
            onClick={() => {
              if (directChat) window.open(directChat.direct_chat_link, '_blank');
            }}
          >
            <Stack
              className="btnContent withBg"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
              sx={{ borderRadius: '0 !important', borderTop: '0 !important' }}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <WhatsappLogo size={24} color={'white'} />
                <Box ml={2}>
                  <h4>Direct chat</h4>
                  <p>Chat with our customer service now</p>
                </Box>
              </Stack>
              <CaretRight size={18} color={theme.palette.primary.main} />
            </Stack>
          </ButtonBase>
          <ButtonBase className="btnHelp" onClick={() => router.push(`/${masterPath}/report`)}>
            <Stack
              className="btnContent withBg"
              flexDirection={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
              sx={{
                borderTopLeftRadius: '0 !important',
                borderTopRightRadius: '0 !important',
                borderTop: '0 !important'
              }}
            >
              <Stack flexDirection={'row'} alignItems={'center'}>
                <Bug size={24} color="white" />
                <Box ml={2}>
                  <h4>Report bug</h4>
                  <p>Found a bug or want to share ideas?</p>
                </Box>
              </Stack>
              <CaretRight size={18} color={theme.palette.primary.main} />
            </Stack>
          </ButtonBase>
        </Box>
        <ButtonBase className="btnHelp" href="https://holywings.com" target="_blank">
          <Stack
            className="btnContent withBg"
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
          >
            <Stack flexDirection={'row'} alignItems={'center'}>
              <Image src={'/assets/logo-notext.png'} alt={''} height={24} width={24} />

              <Box ml={2}>
                <h4>Go to HW Group Website</h4>
                <p>https://holywings.com</p>
              </Box>
            </Stack>
            <CaretRight size={18} color={theme.palette.primary.main} />
          </Stack>
        </ButtonBase>
      </Stack>
    </>
  );
};

export default HelpContent;
