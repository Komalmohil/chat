import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Box from "@mui/joy/Box";
import Header from "../components/Header";
import AppSidebar from "../components/AppSidebar";
import CommonTable from "../components/resuables/CommonTable";
import Previous from "../components/resuables/Previous";
import { useUser } from "../context/UserContext";

interface Member {
  email: string;
  role: "Officer" | "Reader";
}

interface CourtInfoData {
  court: {
    courtName: string;
    location: string;
    description: string;
  };
  officers: Member[];
  readers: Member[];
  documentsSigned: number;
}

export default function CourtInfo() {
  const { courtName } = useParams();
  const [data, setData] = useState<CourtInfoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { email, role, toggleTheme, logout } = useUser();
  useEffect(() => {
    if (!courtName) return;

    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:5000/court-info/${courtName}`);
        if (!res.ok) throw new Error("Court not found");
        const json = await res.json();
        setData(json);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [courtName]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>No data found</p>;

  const courtColumns = [
    { label: "Court Name", key: "courtName" },
    { label: "Location", key: "location" },
    { label: "Description", key: "description" },
    { label: "Documents Signed", key: "documentsSigned" },
  ];

  const membersData = [
    ...data.officers.map((o) => ({ email: o.email, role: "Officer" })),
    ...data.readers.map((r) => ({ email: r.email, role: "Reader" })),
  ];

  const memberColumns = [
    { label: "Email", key: "email" },
    { label: "Role", key: "role" },
  ];

  return (
    <>
      <Header showProfile role={role ?? "User"} email={email ?? "guest"} toggleTheme={toggleTheme} logout={logout} />
      <Box sx={{ display: "flex", pt: 0 }}>
        <AppSidebar />
        <Box sx={{ flex: 1, p: 3 }}>
          <Previous />
          <Box sx={{ mt: 2 }}>
            <CommonTable title="Court Details" columns={courtColumns} data={[{ ...data.court, documentsSigned: data.documentsSigned }]} />
            <CommonTable title="Members" columns={memberColumns} data={membersData} />
          </Box>
        </Box>
      </Box>
    </>
  );
}
