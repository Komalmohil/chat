import { useEffect, useState } from "react";
import Dropdown from "./Dropdown";
import CreateMemberCard from "./createMemberCard";
import CommonTable from "../resuables/CommonTable";

interface Court {
  courtName: string;
  officerCount?: number;
  readerCount?: number;
}

interface AdminTableProps {
  role: string;
  courts: Court[];
  onUpdateCourts: (updated: Court[]) => void;
  showPopup: (message: string) => void;
  onMemberAdded?: () => void;
}

export default function AdminTable({ role, courts, onUpdateCourts, showPopup, onMemberAdded }: AdminTableProps) {
  const [createMemberOpen, setCreateMemberOpen] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [localCourts, setLocalCourts] = useState<Court[]>(courts);
  const [openDropdownCourt, setOpenDropdownCourt] = useState<string | null>(null);
  const [dropdownAnchorEl, setDropdownAnchorEl] = useState<HTMLElement | null>(null);

  const handleDropdownOpen = (courtName: string, el: HTMLElement) => {
    setOpenDropdownCourt(courtName);
    setDropdownAnchorEl(el);
  };

  const handleDropdownClose = () => {
    setOpenDropdownCourt(null);
    setDropdownAnchorEl(null);
  };

  useEffect(() => {
    setLocalCourts(courts);
  }, [courts]);

  const handleCreateMember = (court: Court) => {
    setSelectedCourt(court);
    setCreateMemberOpen(true);
  };

  const handleRemoveCourt = async (courtName: string) => {
    try {
      const response = await fetch(`http://localhost:3000/court-details/${courtName}`, { method: "DELETE" });
      if (!response.ok) {
        const errorData = await response.json();
        showPopup(errorData.message || "Failed to delete court");
        return;
      }

      const updatedCourts = localCourts.filter(c => c.courtName !== courtName);
      setLocalCourts(updatedCourts);
      onUpdateCourts(updatedCourts);
      showPopup(`${courtName} removed successfully!`);
    } catch (err) {
      console.error(err);
      showPopup(`Failed to remove ${courtName}`);
    }
  };

  const handleSaveMember = async (member: { role: "Officer" | "Reader"; email: string; password: string }) => {
    if (!selectedCourt) return;

    try {
      const response = await fetch(`http://localhost:3000/court/${selectedCourt.courtName}/add-member`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(member),
      });

      if (!response.ok) {
        const errorData = await response.json();
        showPopup(errorData.message || "Failed");
        return;
      }

      const updatedCourts = [...localCourts];
      const courtIndex = updatedCourts.findIndex(c => c.courtName === selectedCourt.courtName);

      if (member.role === "Officer") updatedCourts[courtIndex].officerCount = (updatedCourts[courtIndex].officerCount || 0) + 1;
      else updatedCourts[courtIndex].readerCount = (updatedCourts[courtIndex].readerCount || 0) + 1;

      setLocalCourts(updatedCourts);
      onUpdateCourts(updatedCourts);
      setCreateMemberOpen(false);
      showPopup(`${member.role} added successfully!`);
      if (onMemberAdded) onMemberAdded();
    } catch (err) {
      console.error(err);
      showPopup("Failed to add member");
    }
  };
  const columns = [
    { label: "No.", key: "no" },
    { label: "Court Name", key: "courtName" },
    { label: "Officers", key: "officerCount" },
    { label: "Readers", key: "readerCount" },
    { label: "Documents Signed", key: "documentsSigned" },
    { label: "Actions", key: "actions" },
  ];
  const data = localCourts.map((court, i) => ({
    no: i + 1,
    courtName: court.courtName,
    officerCount: court.officerCount || 0,
    readerCount: court.readerCount || 0,
    documentsSigned: 0,
    actions: (
      <Dropdown
        court={court}
        onCreateMember={handleCreateMember}
        onRemove={handleRemoveCourt}
        openDropdownCourt={openDropdownCourt}
        dropdownAnchorEl={dropdownAnchorEl}
        handleDropdownOpen={handleDropdownOpen}
        handleDropdownClose={handleDropdownClose}
      />
    ),
  }));

  return (
    <>
      <CommonTable title={`${role} Courts`} columns={columns} data={data} />

      {selectedCourt && (
        <CreateMemberCard
          open={createMemberOpen}
          onClose={() => setCreateMemberOpen(false)}
          onSave={handleSaveMember}
          showPopup={showPopup}
        />
      )}
    </>
  );
}
