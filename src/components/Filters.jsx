import { TextField, MenuItem, Grid, Box } from "@mui/material";

const Filters = ({ search, setSearch, industry, setIndustry, location, setLocation }) => {
  const industries = ["Technology", "Agriculture", "Healthcare"];
  const locations = ["USA", "Canada", "UK"];

  return (
    <Grid container spacing={3} alignItems="center">
      
      {/* Search Field */}
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Search by name"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Grid>

      {/* Industry Field */}
      <Grid item xs={12} md={4}>
        <Box sx={{ minWidth: 200 }}>  {/* ← FIX WIDTH HERE */}
          <TextField
            fullWidth
            select
            label="Industry"
            variant="outlined"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {industries.map((i) => (
              <MenuItem key={i} value={i}>
                {i}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Grid>

      {/* Location Field */}
      <Grid item xs={12} md={4}>
        <Box sx={{ minWidth: 200 }}>  {/* ← FIX WIDTH HERE */}
          <TextField
            fullWidth
            select
            label="Location"
            variant="outlined"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {locations.map((l) => (
              <MenuItem key={l} value={l}>
                {l}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Grid>

    </Grid>
  );
};

export default Filters;
