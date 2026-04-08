import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Button from "@mui/joy/Button";
import Box from "@mui/joy/Box";

export default function Previous() {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
      <Button
        variant="soft"
        color="primary"
        startDecorator={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{
          borderRadius: "20px",
          px: 2,
          py: 1,
          fontWeight: "bold",
          textTransform: "none",
        }}
      >
        Back
      </Button>
    </Box>
  );
}
