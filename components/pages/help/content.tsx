'use client';

// import modules
import React from 'react';
import {
  Box,
  Grid,
  Stack,
  Button,
  Typography,
  Link,
  Checkbox,
  Divider,
  FormControl,
  MenuItem,
  Select,
  IconButton,
  SelectChangeEvent
} from '@mui/material';
import { Circle, CheckCircle, CaretLeft } from '@phosphor-icons/react';

// import utils
import { numberUtils } from '@/utils';

interface HelpContentProps {}

const HelpContent: React.FC<HelpContentProps> = props => {
  return (
    <>
      <Stack flexDirection={'column'} gap={4}>
        <Box>
          <h1>Help Page</h1>
          <p>Explore FAQs and find answer to the most common question or reach out directly for assistance</p>
        </Box>
      </Stack>
    </>
  );
};

export default HelpContent;
