'use client';

// import modules
import React from 'react';
import { Box, Stack, IconButton, Typography } from '@mui/material';
import { CaretLeft } from '@phosphor-icons/react';

import { useRouter } from 'next/navigation';

import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import MuiAccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import { IResponseFAQ } from '@/libs/interfaces/common';

interface FaqContentProps {
  content?: IResponseFAQ[];
}

const Accordion = styled((props: AccordionProps) => <MuiAccordion disableGutters elevation={0} square {...props} />)(
  ({ theme }) => ({
    backgroundColor: 'transparent',
    '&:not(:last-child)': {
      borderBottom: 0
    },
    '&::before': {
      display: 'none'
    }
  })
);

const AccordionSummary = styled((props: AccordionSummaryProps) => (
  <MuiAccordionSummary expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }} />} {...props} />
))(({ theme }) => ({
  backgroundColor: 'transparent',
  flexDirection: 'row-reverse',
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(90deg)'
  },
  '& .MuiAccordionSummary-content': {
    marginLeft: theme.spacing(1)
  }
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2)
}));

const FaqContent: React.FC<FaqContentProps> = props => {
  const router = useRouter();
  const { content } = props;

  return (
    <>
      <Stack
        mt={6}
        mb={8}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <IconButton aria-label="back" onClick={() => router.back()}>
          <CaretLeft size={24} />
        </IconButton>
        <h2>FAQ</h2>
        <Box width={32}></Box>
      </Stack>
      <Stack flexDirection={'column'} gap={8}>
        {content?.map(item => (
          <Box key={item.name} className="accordionComponent">
            <h2 style={{ marginBottom: 20 }}>{item.name}</h2>
            {item.items.map(child => (
              <Accordion key={child.title}>
                <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
                  <Typography>{child.title}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>{child.content}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        ))}
      </Stack>
    </>
  );
};

export default FaqContent;
