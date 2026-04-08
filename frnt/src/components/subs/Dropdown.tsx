import * as React from "react";
import IconButton from "@mui/joy/IconButton";
import Menu from "@mui/joy/Menu";
import MenuItem from "@mui/joy/MenuItem";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
interface Court {
    courtName: string;
    officerCount?: number;
    readerCount?: number;
}

interface DropdownProps {
    court: Court;
    onCreateMember: (court: Court) => void;
    onRemove: (courtName: string) => void;
    openDropdownCourt: string | null;
    dropdownAnchorEl: HTMLElement | null;
    handleDropdownOpen: (courtName: string, el: HTMLElement) => void;
    handleDropdownClose: () => void;
}

export default function Dropdown({court,onCreateMember, onRemove, openDropdownCourt, dropdownAnchorEl, handleDropdownOpen, handleDropdownClose}: DropdownProps) {


const navigate = useNavigate();

const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
        handleDropdownOpen(court.courtName, event.currentTarget);
    };

const handleAction = (action: string) => {
        if (action === "Create Member") onCreateMember(court);
        if (action === "Remove") onRemove(court.courtName);
        if (action === "Show Info") navigate(`/court-info/${court.courtName}`);
        handleDropdownClose();
    };

    return (
        <>
            <IconButton size="sm" onClick={handleOpen}>
                <HiOutlineDotsHorizontal />
            </IconButton>
            <Menu
                open={openDropdownCourt === court.courtName}
                anchorEl={dropdownAnchorEl}
                onClose={handleDropdownClose}
            >
                <MenuItem onClick={() => handleAction("Create Member")}>Create Member</MenuItem>
                <MenuItem onClick={() => handleAction("Show Info")}>Show Info</MenuItem>
                <MenuItem onClick={() => handleAction("Remove")}>Remove</MenuItem>
            </Menu>
        </>
    );
}

