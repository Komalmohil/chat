import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import Typography from "@mui/joy/Typography";
import {useEffect} from "react";
interface StatCardProps {
  label: string;
  count: number;
  color?: string;
  border?: string;
}
export default function StatCard({ label, count, color = "rgba(0,0,0,0.05)", border = "rgba(0,0,0,0.1)" }: StatCardProps) {
   useEffect(() => {
      console.log("fetching")
      async function fetchCount() {
          console.log(count,color);
      }
      fetchCount();
    },[]);
  return (
    <Card
      variant="outlined"
      sx={{
        backgroundColor: color,
        border: `2px solid ${border}`,
        borderRadius: "20px",
        boxShadow: "sm",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": { transform: "translateY(-4px)", boxShadow: "lg" },
      }}
    >
      <CardContent sx={{ textAlign: "center", py: 1 }}>
        <Typography level="h2" sx={{ fontWeight: "bold" }}>{count}</Typography>
        <Typography level="title-md">{label}</Typography>
      </CardContent>
    </Card>
  );
}
