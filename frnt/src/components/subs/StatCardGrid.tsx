import { useEffect, useState } from "react";
import Grid from "@mui/joy/Grid";
import Box from "@mui/joy/Box";
import CircularProgress from "@mui/joy/CircularProgress";
import StatCard from "./StatCard";

export default function StatCardGrid({ role, refreshKey }: { role: string; refreshKey?: number }) {
  const [count, setCount] = useState({ courts: 0, officers: 0, readers: 0 ,docs:0});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("fetching")
    async function fetchCount() {
      try {
        const res = await fetch("http://localhost:3000/count");
        const data = await res.json();
        if (data.success) setCount({ courts: data.courts, officers: data.officers, readers: data.readers,docs:data.docs });
        console.log(data);
      } catch (err) {
        console.error("Error fetching counts:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCount();
  },[refreshKey]);

  if(loading){
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress color="primary" size="sm" />
      </Box>
    );
  }
  if (role !== "Admin") return null;

  const cards = [
    { label: "Courts", count: count.courts, color: "rgba(144,202,249,0.2)", border: "rgba(126, 192, 247, 0.5)" },
    { label: "Officers", count: count.officers, color: "rgba(183,237,185,0.2)", border: "rgba(166, 246, 169, 0.5)" },
    { label: "Readers", count: count.readers, color: "rgba(255, 200, 253,0.2)", border: "rgba(229, 142, 255, 0.5)" },
     { label: "Document Signed", count: count.docs, color: "rgba(240, 233, 153, 0.2)", border: "rgba(222, 248, 115, 0.5)" },
  ];

  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={4}>
      {cards.map((item, idx) => (
        <Grid key={idx} xs={12} sm={3}>
          <StatCard {...item} />
        </Grid>
      ))}
    </Grid>
    </Box>
  );
}

