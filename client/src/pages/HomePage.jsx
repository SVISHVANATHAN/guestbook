import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import GuestbookForm from '../components/GuestbookForm.jsx';

export default function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' }, gap: { xs: 4, md: 8 }, alignItems: 'start' }}>
        <Stack spacing={2.5} sx={{ pt: { md: 3 } }}>
          <Typography variant="overline" color="primary.main" fontWeight={800}>A warm welcome</Typography>
          <Typography component="h1" variant="h1" sx={{ fontSize: { xs: '2.6rem', md: '4rem' }, lineHeight: 1.08 }}>
            Every note makes this place a little brighter.
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={400} sx={{ maxWidth: 520, lineHeight: 1.65 }}>
            Leave a thought, say hello, or share a moment. We would love to hear from you.
          </Typography>
          <Button component={RouterLink} to="/messages" variant="text" endIcon={<ArrowForwardRoundedIcon />} sx={{ alignSelf: 'flex-start' }}>
            Read the messages
          </Button>
        </Stack>
        <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 4 }, border: '1px solid', borderColor: 'divider', boxShadow: '0 16px 48px rgba(23,36,58,0.06)' }}>
          <Typography component="h2" variant="h5" gutterBottom>Sign the guestbook</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>Your message will be shared with our visitors.</Typography>
          <GuestbookForm />
        </Paper>
      </Box>
    </Container>
  );
}
