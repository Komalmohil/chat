import { useState } from "react";
import Input from "@mui/joy/Input";
import Textarea from "@mui/joy/Textarea";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import CommonDrawer from "../resuables/CommonDrawer";

interface CourtDrawerProps {
  open: boolean;
  onClose: () => void;
  onCourtAdded: () => void;
  showPopup: (msg: string) => void;
}

export default function CourtDrawer({
  open,
  onClose,
  onCourtAdded,
  showPopup,
}: CourtDrawerProps) {
  const [courtName, setCourtName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    if (!courtName || !location) {
      showPopup("Please fill court name and location");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/court-details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courtName, location, description }),
      });

      const data = await res.json();
      if (!res.ok) {
        showPopup(data.message || "Failed to create court");
        return;
      }

      onCourtAdded();
      showPopup(data.message || "Court added successfully!");
      onClose();

      setCourtName("");
      setLocation("");
      setDescription("");
    } catch (err) {
      console.error(err);
      showPopup("Server error. Please try again later.");
    }
  };

  return (
    <CommonDrawer
      open={open}
      onClose={onClose}
      title="Add New Court"
      onSubmit={handleSubmit}
      submitLabel="Submit"
    >
      <FormControl>
        <FormLabel>Court Name</FormLabel>
        <Input
          required
          placeholder="Enter court name"
          value={courtName}
          onChange={(e) => setCourtName(e.target.value)}
        />
      </FormControl>

      <FormControl>
        <FormLabel>Location</FormLabel>
        <Input
          required
          placeholder="Enter location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </FormControl>

      <FormControl>
        <FormLabel>Description</FormLabel>
        <Textarea
          placeholder="Enter description"
          minRows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </FormControl>
    </CommonDrawer>
  );
}
