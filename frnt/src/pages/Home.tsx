import { Link } from "react-router-dom";
import Box from "@mui/joy/Box";
import Header from "../components/Header";
import AppSidebar from "../components/AppSidebar";
import AdminWindow from "../components/AdminWindow";
import OfficerWindow from "../components/OfficerWindow";
import ReaderWindow from "../components/ReaderWindow";
import { useUser } from "../context/UserContext";

export default function Home() {
  const { email, role, theme, toggleTheme, logout } = useUser();

  return (
    <>
      <Header showProfile role={role ?? "User"} email={email ?? "guest"} toggleTheme={toggleTheme} logout={logout} />

      <Box sx={{ display: "flex", pt: 0 }}>
        <AppSidebar />
        <Box sx={{ flex: 1 }}>
          {role === "Admin" ? (
            <AdminWindow role={role ?? "Admin"} email={email ?? ""}/>
          ) : role === "Officer" ? (
            <OfficerWindow />
          ) : (
            <ReaderWindow />
          )}
          <Link to="/">Go to Login</Link>
        </Box>
      </Box>
    </>
  );
}
