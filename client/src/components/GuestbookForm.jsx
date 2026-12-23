import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Snackbar,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { createMessage } from '../services/api.js';

const NAME_LIMIT = 80;
const MESSAGE_LIMIT = 1000;

export default function GuestbookForm({ onSubmitted }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState({ open: false, severity: 'success', text: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setNotice({ open: true, severity: 'error', text: 'Please enter your name and a message.' });
      return;
    }

    setSubmitting(true);
    try {
      const { message: created } = await createMessage({ name: cleanName, message: cleanMessage });
      setName('');
      setMessage('');
      setNotice({ open: true, severity: 'success', text: 'Your message has been added. Thank you!' });
      onSubmitted?.(created);
    } catch (error) {
      setNotice({ open: true, severity: 'error', text: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Box component="form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
        <Stack spacing={2.25}>
          <TextField
            id="guest-name"
            label="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            inputProps={{ maxLength: NAME_LIMIT, autoComplete: 'name' }}
            helperText={`${name.length}/${NAME_LIMIT} characters`}
            required
            fullWidth
          />
          <TextField
            id="guest-message"
            label="Your message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            inputProps={{ maxLength: MESSAGE_LIMIT, 'aria-describedby': 'message-count' }}
            helperText={<Typography id="message-count" component="span" variant="caption">{message.length}/{MESSAGE_LIMIT} characters</Typography>}
            required
            fullWidth
            multiline
            minRows={4}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            endIcon={<SendRoundedIcon />}
            disabled={submitting}
            sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' }, px: 3 }}
          >
            {submitting ? 'Sending…' : 'Sign the guestbook'}
          </Button>
          <Box role="status" aria-live="polite" sx={{ minHeight: 1 }}>
            {submitting && <Typography variant="body2" color="text.secondary">Sending your message…</Typography>}
          </Box>
        </Stack>
      </Box>
      <Snackbar
        open={notice.open}
        autoHideDuration={5000}
        onClose={() => setNotice((current) => ({ ...current, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={notice.severity}
          variant="filled"
          role={notice.severity === 'error' ? 'alert' : 'status'}
          onClose={() => setNotice((current) => ({ ...current, open: false }))}
        >
          {notice.text}
        </Alert>
      </Snackbar>
    </>
  );
}
