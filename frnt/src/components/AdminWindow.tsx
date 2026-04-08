import { useState, useEffect } from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import StatCardGrid from "./subs/StatCardGrid";
import AdminTable from "./subs/AdminTable";
import CourtDrawer from "./subs/CourtDrawer";
import Popup from "./resuables/Popup";

interface Court {
  courtName: string;
  officerCount?: number;
  readerCount?: number;
}

interface AdminWindowProps {
  role: string;
}

export default function AdminWindow({ role }: AdminWindowProps) {
  const [courts, setCourts] = useState<Court[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [popup, setPopup] = useState({ open: false, message: "" });

  const showPopup = (message: string) => setPopup({ open: true, message });

  const refreshStats = () => setRefreshKey((prev) => prev + 1);

  const fetchCourts = async () => {
    try {
      const res = await fetch("http://localhost:3000/court-details");
      const data = await res.json();

      const formatted = data.map((c: any) => ({
        courtName: c.courtName || c.name,
        officerCount: c.officerCount || 0,
        readerCount: c.readerCount || 0,
      }));

      setCourts(formatted);
    } catch (err) {
      console.error(err);
      showPopup("Failed to load courts");
    }
  };

  useEffect(() => {
    fetchCourts();
  }, []);

  const handleCourtAdded = async () => {
    await fetchCourts();
    showPopup("Court added successfully!");
  };

  return (
    <Box sx={{ flex: 1, p: 3 }}>
      <StatCardGrid role={role} refreshKey={refreshKey} />
      <Box sx={{ mt: -2, p: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Court Overview</h2>
          <Button onClick={() => setDrawerOpen(true)}>+ Add New Court</Button>
        </Box>
        <AdminTable role={role} courts={courts}
          onUpdateCourts={(updatedCourts) => setCourts(updatedCourts)}
          showPopup={showPopup} onMemberAdded={refreshStats} />
      </Box>

      <CourtDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} 
      onCourtAdded={handleCourtAdded} showPopup={showPopup}/>

      <Popup
        open={popup.open}
        message={popup.message}
        onClose={() => setPopup({ open: false, message: "" })}
      />
    </Box>
  );
}
