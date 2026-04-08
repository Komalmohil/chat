import Drawer from "@mui/joy/Drawer";
import Sheet from "@mui/joy/Sheet";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import type { ReactNode } from "react";

interface CommonDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  onSubmit?: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  width?: number;
}

export default function CommonDrawer({
  open, onClose, title, children, onSubmit,
  submitLabel = "Submit",
  cancelLabel = "Cancel",
  width = 480,
}: CommonDrawerProps) {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Sheet sx={{ width, p: 3, display: "flex", flexDirection: "column", gap: 3, height: "100%",}}>
        <Typography level="h4" fontWeight="lg">
          {title}
        </Typography>

        <Box sx={{ flexGrow: 1, overflowY: "auto" }}>{children}</Box>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: "auto" }}>
          <Button variant="outlined" color="neutral" onClick={onClose}>
            {cancelLabel}
          </Button>
          {onSubmit && <Button onClick={onSubmit}>{submitLabel}</Button>}
        </Box>
      </Sheet>
    </Drawer>
  );
}
