import { useState } from 'react';
import { Link as RouterLink, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Messages', to: '/messages' },
  { label: 'About', to: '/about' }
];

export default function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  function closeDrawer() {
    setDrawerOpen(false);
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          top: -100,
          left: 16,
          zIndex: (theme) => theme.zIndex.tooltip,
          p: 1.5,
          bgcolor: 'background.paper',
          color: 'primary.main',
          borderRadius: 1,
          '&:focus': { top: 8 }
        }}
      >
        Skip to content
      </Box>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 68, justifyContent: 'space-between' }}>
            <Typography component={RouterLink} to="/" variant="h6" color="primary.main" fontWeight={800} sx={{ textDecoration: 'none' }}>
              Guestbook
            </Typography>
            <Box component="nav" aria-label="Main navigation" sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
              {links.map((link) => (
                <Button
                  component={NavLink}
                  key={link.to}
                  to={link.to}
                  color={location.pathname === link.to ? 'primary' : 'inherit'}
                  aria-current={location.pathname === link.to ? 'page' : undefined}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
            <IconButton
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation"
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: 'inline-flex', sm: 'none' } }}
            >
              <MenuRoundedIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="right" open={drawerOpen} onClose={closeDrawer}>
        <Box id="mobile-navigation" component="nav" aria-label="Mobile navigation" sx={{ width: 280 }} role="presentation">
          <Typography variant="h6" sx={{ px: 2, py: 2 }}>Guestbook</Typography>
          <Divider />
          <List>
            {links.map((link) => (
              <ListItemButton
                component={NavLink}
                to={link.to}
                key={link.to}
                selected={location.pathname === link.to}
                aria-current={location.pathname === link.to ? 'page' : undefined}
                onClick={closeDrawer}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box component="main" id="main-content" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Box component="footer" sx={{ py: 3, borderTop: '1px solid', borderColor: 'divider', mt: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary">A little space for kind words.</Typography>
        </Container>
      </Box>
    </Box>
  );
}
