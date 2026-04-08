import * as React from 'react';
import GlobalStyles from '@mui/joy/GlobalStyles';
import CssBaseline from '@mui/joy/CssBaseline';
import Box from '@mui/joy/Box';
import IconButton from '@mui/joy/IconButton';
import Typography from '@mui/joy/Typography';
import Menu from '@mui/joy/Menu';
import MenuItem from '@mui/joy/MenuItem';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import ColorSchemeToggle from "./resuables/ColorSchemeToggle";
import { useNavigate } from 'react-router-dom';
import { useUser } from "../context/UserContext"; 

interface HeaderProps {
  email?: string;
  role?: string;
  showProfile?: boolean;
   toggleTheme?: () => void;
   logout?: () => void; 
}

export default function Header({ email = '',role = '', showProfile = false,toggleTheme }: HeaderProps) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const { logout } = useUser(); 
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleClose();
     logout(); 
    navigate('/');
  };

  const handleProfile = () => {
    handleClose();
   navigate('/add-details', {state: { email, role } });
  };

  return (
    <>
      <CssBaseline />
      <GlobalStyles
        styles={{
          ':root': {
            '--Form-maxWidth': '700px',
            '--Transition-duration': '0.4s',
          },
        }}
      />
      <Box
        component="header"
        sx={(theme) => ({
          width: '100%',
          px: 2,
          py: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(255 255 255 / 0.9)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          [theme.getColorSchemeSelector('dark')]: {
            backgroundColor: "#515151ff",
          },
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 99,
        })}
      >
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' ,width: '100%', maxWidth: '600px',}}>
          <IconButton variant="soft" color="primary" size="sm">
            <BadgeRoundedIcon />
          </IconButton>
          <Typography
            level="title-lg"
            sx={{
              color: '#1976d2',
              fontWeight: 'bold',
              fontFamily: 'Harrington',
              letterSpacing: '2px',
            }}
          >
            CertiSign
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <ColorSchemeToggle onClick={toggleTheme} />
           {showProfile && (
            <>
          <Box
            onClick={handleClick}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              backgroundColor: 'rgba(182, 217, 243, 0.9)',
              px: 0.8,
              py:0.8,
              borderRadius: '29px',
              boxShadow: 1,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              '&:hover': { backgroundColor: 'rgba(129, 187, 249, 0.94)' },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: 'primary.500',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                textTransform: 'uppercase',
              }}
            >
              {role[0]}
            </Box>
            <Typography level="body-lg" 
            sx={(theme) => ({
              fontWeight: 'bold',
             color: 'grey',
          [theme.getColorSchemeSelector('dark')]: {
            color: "black",
          },
         
        })}>
              {role}
            </Typography>
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            placement="bottom-end"
            sx={{ mt: 1 }}
          >
            <MenuItem onClick={handleProfile}>Profile</MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
          </>
            )}
        </Box>
      </Box>

      <Box sx={{ height: '72px' }} />
    </>
  );
}
