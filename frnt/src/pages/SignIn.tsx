import { useState } from 'react';
import { CssVarsProvider, extendTheme } from '@mui/joy/styles';
import GlobalStyles from '@mui/joy/GlobalStyles';
import CssBaseline from '@mui/joy/CssBaseline';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Divider from '@mui/joy/Divider';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import IconButton from '@mui/joy/IconButton';
import Link from '@mui/joy/Link';
import Input from '@mui/joy/Input';
import Typography from '@mui/joy/Typography';
import Stack from '@mui/joy/Stack';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import { useNavigate } from 'react-router-dom';
import ColorSchemeToggle from "../components/resuables/ColorSchemeToggle";
import Header from "../components/Header"; // ✅ Import your Header component

const customTheme = extendTheme({
  colorSchemes: { light: {}, dark: {} },
  cssVarPrefix: 'joy',
});

export default function SignIn() {
  const [selectedRole, setSelectedRole] = useState<'Male' | 'Female' | 'Both'>('Male');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email) return alert('Enter email first');
    if (!password) return alert('Enter password first');

    navigate('/add-details', { state: { email, role: selectedRole, password } });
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
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'flex-end',
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(255 255 255 / 0.1)',
          [theme.getColorSchemeSelector('dark')]: {
            backgroundColor: 'rgba(12 18 24 / 0.05)',
          },
        })}
      > <Header showProfile={false} />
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
              '& form': { display: 'flex', flexDirection: 'column', gap: 2 },
              [`& .MuiFormLabel-asterisk`]: { visibility: 'hidden' },
            }}
          >
            <Stack sx={{ gap: 4, mb: 2 }}>
              <Stack sx={{ gap: 1 }}>
                <Typography component="h1" level="h3">
                  Login
                </Typography>
                <Typography level="body-sm">
                  Already a member?{' '}
                  <Link href="/" level="title-sm">
                    Login!
                  </Link>
                </Typography>
              </Stack>
            </Stack>

            <Divider sx={{ textAlign: 'center' }}>or</Divider>

            <Stack sx={{ gap: 4, mt: 2 }}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleLogin();
                }}
              >
                <FormControl required>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                  />
                </FormControl>
                <FormControl required>
                  <FormLabel>Password</FormLabel>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                  />
                </FormControl>
                <FormLabel>Select your preference</FormLabel>
                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                  {[
                    { role: 'Male', label: 'Male', color: 'rgba(255, 99, 132, 0.2)' },
                    { role: 'Female', label: 'Female', color: 'rgba(54, 162, 235, 0.2)' },
                    { role: 'Both', label: 'Both', color: 'rgba(255, 206, 86, 0.2)' },
                  ].map(({ role, label, color }) => (
                    <Box
                      key={role}
                      sx={{
                        flex: 1,
                        p: 2,
                        borderRadius: 'md',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: selectedRole === role ? 'bold' : 'normal',
                        border: selectedRole === role ? '2px solid' : '1px solid rgba(0,0,0,0.2)',
                        borderColor: selectedRole === role ? 'primary.500' : 'rgba(0,0,0,0.2)',
                        backgroundColor: color,
                        transition: 'all 0.2s',
                        '&:hover': { transform: 'scale(1.05)' },
                      }}
                      onClick={() => setSelectedRole(role as 'Male' | 'Female' | 'Both')}
                    >
                      {label}
                    </Box>
                  ))}
                </Box>
                <Button type="submit" fullWidth sx={{ mt: 2 }}>
                  Login
                </Button>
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
          transition: 'background-image var(--Transition-duration)',
          backgroundColor: 'background.level1',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundImage: 'url("/main.jpg")',
          [theme.getColorSchemeSelector('dark')]: {
            backgroundImage: 'url(blackmain.webp)',
          },
        })}
      />
    </CssVarsProvider>
  );
}
