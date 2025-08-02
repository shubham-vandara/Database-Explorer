import { useEffect, useState } from "react";
import api from "../api/api";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

function DatabaseList({ onSelectDb }) {
  const [databases, setDatabases] = useState([]);
  const [selectedDb, setSelectedDb] = useState("");

  useEffect(() => {
    api.get("/databases").then((res) => {
      setDatabases(res.data);
    });
  }, []);

  const handleChange = (event) => {
    const db = event.target.value;
    setSelectedDb(db);
    onSelectDb(db); // pass selected DB to parent
  };

  return (
    <FormControl fullWidth>
      <InputLabel>Select Database</InputLabel>
      <Select
        value={selectedDb}
        label="Select Database"
        onChange={handleChange}
        MenuProps={{
          PaperProps: {
            sx: {
              maxHeight: 44 * 5.5, // approx height for 5 items (each ~48px)
              mt: 0.5, // optional top margin
            },
          },
        }}
      >
        {databases.map((db) => (
          <MenuItem key={db} value={db} sx={{ mt: 1 }}>
            {db}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default DatabaseList;
