import AspectRatio from '@mui/joy/AspectRatio';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Divider from '@mui/joy/Divider';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import IconButton from '@mui/joy/IconButton';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import Card from '@mui/joy/Card';
import CardActions from '@mui/joy/CardActions';
import CardOverflow from '@mui/joy/CardOverflow';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { useLocation,useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Popup from './resuables/Popup';
export default function MyProfile() {
  const location = useLocation();
  const state = location.state as { email?: string; role?: string; password?: string };


  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email] = useState(state?.email || '');
  const [role] = useState(state?.role || '');
  const [password] = useState(state?.password || '');
   const navigate = useNavigate();
    const [popupOpen, setPopupOpen] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const handleSave = async () => {
  try {
    console.log("in req",firstName,
        lastName,
        phone,
        email,
        role,
        password )
    const res = await fetch('http://localhost:3000/save-details', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName,
        lastName,
        phone,
        email,
        role,
        password, 
      }),
    });
    const data = await res.json();
      if (res.ok && data.success) {
        console.log("ok");
        navigate('/home');
      }
    } catch (err) {
      console.error(err);
      setPopupMessage('Error saving details');
      setPopupOpen(true);
    }
};


  return (
    <Box sx={{ flex: 1, width: '100%' }}>
      <Popup
        open={popupOpen}
        message={popupMessage}
        onClose={() => setPopupOpen(false)}
      />
      <Stack
        spacing={4}
        sx={{
          display: 'flex',
          maxWidth: '800px',
          mx: 'auto',
          px: { xs: 2, md: 6 },
          py: { xs: 2, md: 3 },
        }}
      >
        <Card>
          <Box sx={{ mb: 1 }}>
            <Typography level="title-md">Personal info</Typography>
            <Typography level="body-sm">
              Customize how your profile information will appear to the networks.
            </Typography>
          </Box>
          <Divider />

          <Stack direction="row" spacing={3} sx={{ my: 1 }}>
            <Stack direction="column" spacing={1}>
              <AspectRatio
                ratio="1"
                maxHeight={150}
                sx={{ flex: 1, minWidth: 120, borderRadius: '100%' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=286"
                  loading="lazy"
                  alt="Profile"
                />
              </AspectRatio>
              <IconButton
                aria-label="upload new picture"
                size="sm"
                variant="outlined"
                color="neutral"
                sx={{
                  bgcolor: 'background.body',
                  position: 'absolute',
                  zIndex: 2,
                  borderRadius: '50%',
                  left: 100,
                  top: 170,
                  boxShadow: 'sm',
                }}
              >
                <EditRoundedIcon />
              </IconButton>
            </Stack>

            <Stack spacing={2} sx={{ flexGrow: 1 }}>
              <Stack direction="row" spacing={2}>
                <FormControl>
                  <FormLabel>First Name</FormLabel>
                  <Input
                    size="sm"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </FormControl>

                <FormControl sx={{ flexGrow: 1 }}>
                  <FormLabel>Last Name</FormLabel>
                  <Input
                    size="sm"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </FormControl>
              </Stack>

              <Stack spacing={2}>
                <FormLabel>Phone No</FormLabel>
                <FormControl sx={{ display: 'flex', gap: 2 }}>
                  <Input
                    size="sm"
                    placeholder="Phone no"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </FormControl>
              </Stack>

              <Stack direction="row" spacing={3}>
                <FormControl>
                  <FormLabel>Role</FormLabel>
                  <Input size="sm" value={role} readOnly />
                </FormControl>
                <FormControl sx={{ flexGrow: 1 }}>
                  <FormLabel>Email</FormLabel>
                  <Input
                    size="sm"
                    type="email"
                    startDecorator={<EmailRoundedIcon />}
                    value={email}
                    readOnly
                  />
                </FormControl>
              </Stack>
            </Stack>
          </Stack>

          <CardOverflow sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
            <CardActions sx={{ alignSelf: 'flex-end', pt: 2 }}>
              <Button size="sm" variant="outlined" color="neutral">
                Cancel
              </Button>
              <Button size="sm" variant="solid" onClick={handleSave}>
                Save
              </Button>
            </CardActions>
          </CardOverflow>
        </Card>
      </Stack>
    </Box>
  );
}
