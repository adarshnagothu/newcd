import { Pagination as MuiPagination, Box } from "@mui/material";

const Pagination = ({ total, perPage, currentPage, setCurrentPage }) => {
  const pages = Math.ceil(total / perPage);

  return (
    <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
      <MuiPagination
        count={pages}
        page={currentPage}
        color="primary"
        onChange={(e, value) => setCurrentPage(value)}
      />
    </Box>
  );
};

export default Pagination;
