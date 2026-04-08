import CommonTable from "../resuables/CommonTable";
import Dropdown from "./Dropdown";

interface ReaderTableProps {
  data: {
    id: number;
    requestName: string;
    creationDate: string;
    totalDocuments: number;
    totalSignedDocuments: number;
  }[];
}

export default function ReaderTable({ data }: ReaderTableProps) {
  const columns = [
    { label: "No", key: "id" },
    { label: "Request Name", key: "requestName" },
    { label: "Creation Date", key: "creationDate" },
    { label: "Total Documents", key: "totalDocuments" },
    { label: "Total Signed Documents", key: "totalSignedDocuments" },
    { label: "Action", key: "action" },
  ];

  const tableData = data.map((item) => ({
    ...item,
    action: (
        <Dropdown />
    )}));

  return (
  <>
  <CommonTable title="Request Review" columns={columns} data={tableData} />
  </> 
  )}
