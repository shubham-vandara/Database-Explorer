import { useEffect, useState } from "react";
import api from "../api/api";
import { Typography, List, ListItem, ListItemText } from "@mui/material";

function TableColumns({ dbName, tableName }) {
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    api.get(`/databases/${dbName}/tables/${tableName}/columns`).then((res) => {
      console.log(res.data);
      setColumns(res.data);
    });
  }, [dbName, tableName]);

  return (
    <div>
      <Typography variant="h6">
        Columns in "{tableName.toUpperCase()}":
      </Typography>
      <List>
        {columns.map((col, index) => (
          <ListItem sx={{ pt: 0 }} key={col.COLUMN_NAME}>
            <ListItemText
              primary={` ${index + 1}. ${col.COLUMN_NAME} (${col.DATA_TYPE})`}
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default TableColumns;
