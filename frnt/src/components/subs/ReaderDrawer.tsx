import * as React from "react";
import { useState } from "react";
import { Button, FormControl, FormLabel, Textarea, Typography, Link } from "@mui/joy";
import CommonDrawer from "../resuables/CommonDrawer";
import Popup from "../resuables/Popup";

interface ReaderDrawerProps {
  open: boolean;
  onClose: () => void;
  onAddRequest: (data: { requestName: string; totalDocuments: number; totalSignedDocuments: number }) => void;
}

export default function ReaderDrawer({ open, onClose, onAddRequest }: ReaderDrawerProps) {
  const [requestName, setRequestName] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [popup, setPopup] = useState({ open: false, message: "" });

  const showPopup = (message: string) => setPopup({ open: true, message });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async () => {
    if (!requestName || !description || files.length === 0) {
      showPopup("Please fill all fields and upload at least one document.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("requestName", requestName);
      formData.append("description", description);
      files.forEach((file, index) => formData.append(`file_${index}`, file));

      const res = await fetch("http://localhost:3000/request", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        showPopup(errorData.message || "Failed to submit request");
        return;
      }

      showPopup("Request submitted successfully!");
      
      onAddRequest({
        requestName,
        totalDocuments: files.length,
        totalSignedDocuments: 0, 
      });

      setRequestName("");
      setDescription("");
      setFiles([]);
      onClose();
    } catch (err) {
      console.error(err);
      showPopup("Something went wrong while submitting the request.");
    }
  };

  return (
    <>
      <CommonDrawer title="Document Request" open={open} onClose={onClose}>
        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Request Name</FormLabel>
          <Textarea
            placeholder="Enter request name"
            minRows={1}
            value={requestName}
            onChange={(e) => setRequestName(e.target.value)}
          />
        </FormControl>

        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Description</FormLabel>
          <Textarea
            placeholder="Enter description"
            minRows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FormControl>

        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Upload Documents</FormLabel>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            style={{ marginTop: "8px" }}
          />
          <Typography level="body-sm" sx={{ mt: 1 }}>
            Note: The template must include placeholders: {'{Case Id}, {Address}, {FaSignature},{Delegation Message}, and {QR Ccde}.'}
            Placeholder {'{Court} and {Reference Number}'} are optional. 
            If required placeholder is missing, the template will be considered invalid.
          </Typography>

          <Typography level="body-sm" sx={{ mt: 1 }}>
            Need a sample?{" "}
            <Link level="body-sm" href="/sample.pdf" download>
              Download here
            </Link>
          </Typography>
        </FormControl>

        <Button onClick={handleSubmit}>Submit Request</Button>
      </CommonDrawer>

      <Popup
        open={popup.open}
        message={popup.message}
        onClose={() => setPopup({ open: false, message: "" })}
      />
    </>
  );
}
