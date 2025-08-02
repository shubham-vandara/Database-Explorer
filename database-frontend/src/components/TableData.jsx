import { useEffect, useState } from "react";
import api from "../api/api";
import { Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

function TableData({ dbName, tableName, searchQuery }) {
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    api.get(`/databases/${dbName}/tables/${tableName}/data`).then((res) => {
      const data = res.data;
      setRows(data.map((row, index) => ({ id: index, ...row })));

      if (data.length > 0) {
        const cols = Object.keys(data[0]).map((key) => ({
          field: key,
          headerName: key.toUpperCase(),
          flex: 1,
        }));
        setColumns(cols);
      }
    });
  }, [dbName, tableName]);

  const filteredRows = rows.filter((row) =>
    Object.values(row).some(
      (value) =>
        value &&
        value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div style={{ height: "70vh" }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Data in "{tableName.toUpperCase()}" table:
      </Typography>
      <DataGrid rows={filteredRows} columns={columns} />
    </div>
  );
}

export default TableData;
