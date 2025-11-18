import React, { useEffect, useState } from "react";
import CompanyTable from "./components/CompanyTable";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";
import companiesData from "./data/companies.json";

import { Container, Typography, Paper } from "@mui/material";

const App = () => {
  const [loading, setLoading] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  useEffect(() => {
    setTimeout(() => {
      setCompanies(companiesData);
      setFiltered(companiesData);
      setLoading(false);
    }, 600);
  }, []);

  useEffect(() => {
    let result = companies;

    if (search) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (industry) result = result.filter((c) => c.industry === industry);
    if (location) result = result.filter((c) => c.location === location);

    setFiltered(result);
    setCurrentPage(1);
  }, [search, industry, location]);

  const paginated = filtered.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Company Directory
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }} elevation={3}>
        <Filters
          search={search}
          setSearch={setSearch}
          industry={industry}
          setIndustry={setIndustry}
          location={location}
          setLocation={setLocation}
        />
      </Paper>

      <Paper elevation={4}>
        <CompanyTable companies={paginated} loading={loading} />
      </Paper>

      <Pagination
        total={filtered.length}
        perPage={perPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </Container>
  );
};

export default App;
