import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  CircularProgress,
  Box
} from "@mui/material";

const CompanyTable = ({ companies, loading }) => {
  if (loading)
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <CircularProgress />
      </Box>
    );

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Name</strong></TableCell>
            <TableCell><strong>Industry</strong></TableCell>
            <TableCell><strong>Location</strong></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {companies.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.name}</TableCell>
              <TableCell>{c.industry}</TableCell>
              <TableCell>{c.location}</TableCell>
            </TableRow>
          ))}

          {companies.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} align="center">
                No companies found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CompanyTable;
