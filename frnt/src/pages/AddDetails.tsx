import { CssVarsProvider } from '@mui/joy/styles';
import CssBaseline from '@mui/joy/CssBaseline';
import Box from '@mui/joy/Box';
import Header from "../components/Header"
import MyProfile from "../components/MyProfile"
import Previous from "../components/resuables/Previous";

export default function AddDetails() {
  return (
    <CssVarsProvider disableTransitionOnChange>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100dvh', flexDirection: 'column' }}>
      <Header  />
      
  <Box
    component="main"
    sx={{
      pt: '30px', 
      px: { xs: 2, md: 6 },
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 1,
      overflow: 'auto',
    }}
  >
    <Previous/>
    <MyProfile />
    </Box>
  </Box>
    </CssVarsProvider>
  );
}