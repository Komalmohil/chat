import Snackbar from '@mui/joy/Snackbar';
import Box from '@mui/joy/Box';

interface PopupProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function Popup({ open, message, onClose }: PopupProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      sx={{ zIndex: 1500 }} 
    >
        <Box sx={{  p: 2, borderRadius: 3, color: 'black',minWidth: 300,textAlign: 'center',}}>
        {message}
      </Box>
    </Snackbar>
  );
}
