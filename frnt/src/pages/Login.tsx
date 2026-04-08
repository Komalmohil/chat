import * as React from 'react';
import { CssVarsProvider, extendTheme } from '@mui/joy/styles';
import GlobalStyles from '@mui/joy/GlobalStyles';
import CssBaseline from '@mui/joy/CssBaseline';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Checkbox from '@mui/joy/Checkbox';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import IconButton from '@mui/joy/IconButton';
import Link from '@mui/joy/Link';
import Input from '@mui/joy/Input';
import Typography from '@mui/joy/Typography';
import Stack from '@mui/joy/Stack';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import ColorSchemeToggle from "../components/resuables/ColorSchemeToggle"
import Popup from "../components/resuables/Popup";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useUser } from "../context/UserContext";
import Divider from '@mui/joy/Divider';
interface FormElements extends HTMLFormControlsCollection {
  email: HTMLInputElement;
  password: HTMLInputElement;
  persistent: HTMLInputElement;
}
interface SignInFormElement extends HTMLFormElement {
  readonly elements: FormElements;
}

const customTheme = extendTheme({
  colorSchemes: {
    light: {},
    dark: {},
  },
  cssVarPrefix: 'joy',
});

export default function Login() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const navigate = useNavigate();
  const { setUser } = useUser(); 
  const handleLogin = async (event: React.FormEvent<SignInFormElement>) => {
    event.preventDefault();
    const formElements = event.currentTarget.elements;
    const data = {
      email: formElements.email.value,
      password: formElements.password.value,
      persistent: formElements.persistent.checked,
    };

    try {
      const res = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      setPopupMessage(result.message);
      setPopupOpen(true);
      if (res.ok && result.success) {
        setUser(data.email, result.role);
        setTimeout(() => {
          navigate('/home');
        },700);
      }
    } catch (err) {
      console.error(err);
      setPopupMessage('Login failed. Please try again.');
      setPopupOpen(true);
    }
  };
  return (

    <CssVarsProvider theme={customTheme} disableTransitionOnChange>
      <CssBaseline />
      <GlobalStyles
        styles={{
          ':root': {
            '--Form-maxWidth': '800px',
            '--Transition-duration': '0.4s',
          },
        }}
      />
      <Box
        sx={(theme) => ({
          width: { xs: '100%', md: '50vw' },
          transition: 'width var(--Transition-duration)',
          transitionDelay: 'calc(var(--Transition-duration) + 0.1s)',
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'flex-end',
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(255, 255, 255, 0.10)',
          borderRadius: '12px',
          [theme.getColorSchemeSelector('dark')]: {
            backgroundColor: 'rgba(230, 227, 227, 0.15)',
          },
        })}
      >
        <Popup
          open={popupOpen}
          message={popupMessage}
          onClose={() => setPopupOpen(false)}
        />
      
           
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100dvh',
            width: '100%',
            px: 2,
          }}
        >
          <Box
            component="header"
            sx={{ py: 3, display: 'flex', justifyContent: 'space-between' }}
          >
            <Box sx={{ gap: 2, display: 'flex', alignItems: 'center' }}>
              <IconButton variant="soft" color="primary" size="sm">
                <BadgeRoundedIcon />
              </IconButton>
              <Typography level="title-lg" sx={{
                color: '#1976d2',
                fontWeight: 'bold',
                fontFamily: 'Harrington',
                letterSpacing: '2px',
              }}>CertiSign</Typography>
            </Box>
            <ColorSchemeToggle />
          </Box>
          <Box
            component="main"
            sx={{
              my: 'auto',
              py: 2,
              pb: 5,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              width: 400,
              maxWidth: '100%',
              mx: 'auto',
              borderRadius: 'sm',
              '& form': {
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              },
              [`& .MuiFormLabel-asterisk`]: {
                visibility: 'hidden',
              },
            }}
          >
             <Stack sx={{ gap: 4, mb: 2 }}>
              <Stack sx={{ gap: 1 }}>
                <Typography component="h1" level="h3">
                  Sign-up
                </Typography>
                <Typography level="body-sm">
                  New member?{' '}
                  <Link href="/signin" level="title-sm">
                    Sigin-up!
                  </Link>
                </Typography>
              </Stack>
            </Stack>

            <Divider sx={{ textAlign: 'center' }}>or</Divider>
            <Stack sx={{ gap: 4, mt: 2 }}>
              <form onSubmit={handleLogin} >
                <FormControl required>
                  <FormLabel>Email</FormLabel>
                  <Input type="email" name="email"
                    sx={(theme) => ({
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      [theme.getColorSchemeSelector('dark')]: {
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      },
                    })}
                  />
                </FormControl>
                <FormControl required>
                  <FormLabel>Password</FormLabel>
                  <Input type="password" name="password"
                    sx={(theme) => ({
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      [theme.getColorSchemeSelector('dark')]: {
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      },
                    })}
                  />
                </FormControl>
                <Stack sx={{ gap: 4, mt: 2 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Checkbox size="sm" label="Remember me" name="persistent" />
                    <Link level="title-sm" href="/forgot">
                      Forgot your password?
                    </Link>
                  </Box>
                  <Button type="submit" fullWidth>
                    Login in
                  </Button>
                </Stack>
              </form>
            </Stack>
          </Box>
          <Box component="footer" sx={{ py: 3 }}>
            <Typography level="body-xs" sx={{ textAlign: 'center' }}>
              © CertiSign {new Date().getFullYear()}
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box
        sx={(theme) => ({
          height: '100%',
          position: 'fixed',
          right: 0,
          top: 0,
          bottom: 0,
          left: { xs: 0, md: '50vw' },
          transition:
            'background-image var(--Transition-duration), left var(--Transition-duration) !important',
          transitionDelay: 'calc(var(--Transition-duration) + 0.1s)',
          backgroundColor: 'background.level1',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundImage:
            'url(https://images.unsplash.com/photo-1527181152855-fc03fc7949c8?auto=format&w=1000&dpr=2)',
          [theme.getColorSchemeSelector('dark')]: {
            backgroundImage:
              'url(https://images.unsplash.com/photo-1572072393749-3ca9c8ea0831?auto=format&w=1000&dpr=2)',
          },
        })}
      />
    </CssVarsProvider>
  );
}