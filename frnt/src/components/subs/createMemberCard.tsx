import {useState} from "react";
import Box from "@mui/joy/Box";
import Sheet from "@mui/joy/Sheet";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";
import Input from "@mui/joy/Input";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";

interface CreateMemberCardProps {
  open: boolean;
  onClose: () => void;
  onSave: (member: { role: "Officer" | "Reader"; email: string; password: string }) => void;
  showPopup: (message: string) => void;
}

export default function CreateMemberCard({ open, onClose, onSave,showPopup}: CreateMemberCardProps) {
  const [role, setRole] = useState<"Officer" | "Reader" | "">("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ role?: string; email?: string; password?: string }>({});

  if (!open) return null;

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!role) newErrors.role = "Role is required";
    if (!email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
  if (!validate()) return;
  onSave({ role: role as "Officer" | "Reader", email, password }); 
  showPopup(`${role} added successfully!`);
  setRole("");
  setEmail("");
  setPassword("");
  setErrors({});
   onClose();
   
};

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(2px)",
      }}
    >
      <Sheet
        sx={{
          width: 480,
          p: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          borderRadius: 9,
          border: "1px solid rgba(117, 193, 255, 1)",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          background: "rgba(255,255,255,0.95)",
        }}
      >
        <Typography sx={{ fontWeight: "bold", mb: 1 }}>Create Member</Typography>

        <FormControl error={Boolean(errors.role)}>
          <FormLabel>Role</FormLabel>
          <select
  value={role}
  onChange={(e) => setRole(e.target.value as "Officer" | "Reader" | "")}
  style={{
    width: "100%",
    padding: "8px",
    borderRadius: "5px",
    border: errors.role ? "1px solid red" : "1px solid #ccc",
    outline: "none",
  }}
>
  <option value="">Select role</option>
  <option value="Officer">Officer</option>
  <option value="Reader">Reader</option>
</select>

          {errors.role && (
            <Typography level="body-xs" color="danger">
              {errors.role}
            </Typography>
          )}
        </FormControl>

        <FormControl error={Boolean(errors.email)}>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ boxShadow: "none" }}
          />
          {errors.email && (
            <Typography level="body-xs" color="danger">
              {errors.email}
            </Typography>
          )}
        </FormControl>

        <FormControl error={Boolean(errors.password)}>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ boxShadow: "none" }}
          />
          {errors.password && (
            <Typography level="body-xs" color="danger">
              {errors.password}
            </Typography>
          )}
        </FormControl>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
          <Button variant="outlined" color="neutral" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </Box>
      </Sheet>
    </Box>
  );
}
