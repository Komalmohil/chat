import { BrowserRouter } from "react-router-dom";
import Router from "../Router"
import { CssVarsProvider } from '@mui/joy/styles';
export default function App() {
  return (
    <BrowserRouter>
       <CssVarsProvider>
      <Router />
    </CssVarsProvider>
    </BrowserRouter>
  );
}
