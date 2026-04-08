import Table from "@mui/joy/Table";
import Typography from "@mui/joy/Typography";

interface Column {
  label: string;
  key: string;
}

interface CommonTableProps {
  columns: Column[];
  data: any[];
  title?: string;
}

export default function CommonTable({ columns, data, title }: CommonTableProps) {
  return (
    <div style={{ marginBottom: 20 }}>
      {title && <Typography sx={{ mb: 1 }}>{title}</Typography>}
      <Table variant="outlined" sx={{ minWidth: 400, borderRadius: 2 }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.key}>{row[col.key]}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: "center" }}>
                <Typography level="body-md">No data available</Typography>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
}
