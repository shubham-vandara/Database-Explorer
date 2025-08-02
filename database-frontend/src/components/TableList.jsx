import { useEffect, useState } from "react";
import api from "../api/api";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  CircularProgress,
} from "@mui/material";

function TableList({ dbName, onSelectTable }) {
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (dbName) {
      setLoading(true);
      api.get(`/databases/${dbName}/tables`).then((res) => {
        setTables(res.data);
        setLoading(false);
      });
    }
  }, [dbName]);

  const handleChange = (event) => {
    const table = event.target.value;
    setSelectedTable(table);
    onSelectTable(table); // pass selected table to parent
  };

  if (loading) return <CircularProgress size={24} />;

  return (
    <FormControl fullWidth>
      <InputLabel id="table-select-label">Select Table</InputLabel>
      <Select
        labelId="table-select-label"
        value={selectedTable}
        label="Select Table"
        onChange={handleChange}
        MenuProps={{
          PaperProps: {
            sx: {
              maxHeight: 48 * 5.5, // ~5 items
              overflowY: "auto",
              mt: 0.5, // optional top margin
            },
          },
        }}
      >
        {tables.map((table) => (
          <MenuItem key={table} value={table}>
            {table}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default TableList;
