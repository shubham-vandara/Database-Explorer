import { useState } from "react";
import { Container, Typography, Box, Grid, TextField } from "@mui/material";
import DatabaseList from "../components/DatabaseList";
import TableList from "../components/TableList";
import TableColumns from "../components/TableColumns";
import TableData from "../components/TableData";

function HomePage() {
  const [selectedDb, setSelectedDb] = useState(null);
  const [selectedTable, setSelectedTable] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Typography variant="h4" sx={{ mb: 2, textAlign: "center" }}>
        Database Explorer
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid size={3}>
            <DatabaseList
              onSelectDb={(db) => {
                setSelectedDb(db);
                setSelectedTable(null);
              }}
            />
          </Grid>

          <Grid size={3}>
            {selectedDb && (
              <TableList
                dbName={selectedDb}
                onSelectTable={(table) => setSelectedTable(table)}
              />
            )}
          </Grid>

          <Grid size={6}>
            {selectedDb && selectedTable && (
              <TextField
                label="Search in Table"
                variant="outlined"
                size="small"
                fullWidth
                fullHeight
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            )}
          </Grid>
        </Grid>
      </Box>

      {selectedDb && selectedTable && (
        <>
          <Grid container>
            <Grid size={3}>
              <TableColumns dbName={selectedDb} tableName={selectedTable} />
            </Grid>
            <Grid size={9}>
              <TableData
                dbName={selectedDb}
                tableName={selectedTable}
                searchQuery={searchQuery}
              />
            </Grid>
          </Grid>
        </>
      )}
    </Container>
  );
}

export default HomePage;
