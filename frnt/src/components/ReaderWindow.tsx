import { useState } from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import ReaderDrawer from "./subs/ReaderDrawer";
import ReaderTable from "./subs/ReaderTable";

interface RequestData {
  id: number;
  requestName: string;
  creationDate: string;
  totalDocuments: number;
  totalSignedDocuments: number;
}

export default function ReaderWindow() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [requests, setRequests] = useState<RequestData[]>([]);

  const handleAddRequest = (newRequest: Omit<RequestData, "id" | "creationDate">) => {
    const newEntry: RequestData = {
      id: requests.length + 1,
      creationDate: new Date().toLocaleString(),
      ...newRequest,
    };
    setRequests([...requests, newEntry]);
  };

  return (
    <Box sx={{ flex: 1, p: 3 }}>
      <Box sx={{ mt: -2, p: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <h2>Reader</h2>
          <Button onClick={() => setDrawerOpen(true)}>+ Add New Request</Button>
        </Box>
        <ReaderTable data={requests} />
      </Box>

      <ReaderDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onAddRequest={handleAddRequest}
      />
    </Box>
  );
}
