import { Container, Paper, Stack, Typography } from '@mui/material';

export default function AboutPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 7 } }}>
      <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, border: '1px solid', borderColor: 'divider' }}>
        <Stack spacing={2}>
          <Typography component="h1" variant="h3" sx={{ fontSize: { xs: '2rem', sm: '2.6rem' } }}>About this guestbook</Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
            A guestbook is a simple way to leave a hello and read the kind words others have shared. Add a message on the home page, or browse recent notes on the Messages page.
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
            Please keep messages thoughtful and respectful. Names and messages are limited in length so the guestbook stays easy for everyone to read.
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
}
