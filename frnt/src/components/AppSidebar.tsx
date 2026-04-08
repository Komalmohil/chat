import { useState } from "react";
import { RiPieChart2Fill } from "react-icons/ri";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import { useTheme } from '@mui/joy/styles';

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const theme = useTheme(); 

  const isDark = theme.palette.mode === 'dark';

  const sidebarBg = isDark ? "rgba(94, 94, 94, 0.9)" : "rgba(255,255,255,0.9)";
  const borderColor = isDark ? "rgba(103, 101, 101, 0.1)" : "rgba(102, 102, 102, 0.1)";
  const textColor = isDark ? "#fff" : "#515151ff";

  return (
    <Box sx={{  width: open ? 200 : 60,
        height: "100vh",  backgroundColor: sidebarBg,
        transition: "width 0.3s",  display: "flex", flexDirection: "column",
        py: 0, px: 1, borderRight: `1px solid ${borderColor}`,
      }}
    >
      <Box sx={{  display: "flex",  alignItems: "center",  
          justifyContent: open ? "flex-start" : "center",  gap: 1,
          mb: 2,  px: open ? 2 : 0, py:2, cursor: "pointer",  color: textColor,
        }}
        onClick={() => setOpen(!open)}
      >
        <RiPieChart2Fill size={20} />
        {open && <Typography level="body-md">{`Overview`}</Typography>}
      </Box>

    </Box>
  );
}
