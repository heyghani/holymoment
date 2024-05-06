import Image from 'next/image';
import { Box, Button, Container, Link, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Home() {
  return (
    <Container maxWidth="xl">
      <Stack spacing={2} className="stackPrimary">
        <Box>
          <Image src={'/assets/logo.png'} width={393.03 / 1.25} height={62 / 1.25} alt="logo" />
        </Box>
        <Box className="cardPrimary">
          <h2>Perfect moment at HWG, Captured.</h2>
          <p>
            Scan, smile, and find! Your photos are just a face recognition away to find your best moment at HW Group.
          </p>
          <Button
            sx={{ mt: 5, mb: 0.5 }}
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            className="btn btnPrimary btnIcon"
          >
            Get Started
          </Button>
          <p style={{ fontSize: 12, textAlign: 'center' }}>
            Already have FlyHWG account? <Link className="link-color">Sign In</Link>
          </p>
        </Box>
      </Stack>
    </Container>
  );
}
