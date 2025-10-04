import React, { FunctionComponent } from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const Home: FunctionComponent = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome to StaffAny
      </Typography>
      <Typography variant="body1">
        Workforce Management Application - Shift Scheduling
      </Typography>
    </Box>
  );
};

export default Home;
