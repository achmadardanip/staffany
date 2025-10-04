import { Typography, Container, Paper, Box } from "@mui/material";

function Home() {
  return (
    <Container maxWidth="lg">
      <Paper sx={{ p: 4, mt: 4 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Welcome to StaffAny Shift Management
          </Typography>
          <Typography variant="body1" paragraph>
            Manage your workforce shifts efficiently with our scheduling application.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Navigate to "Shifts" from the sidebar to start managing shifts.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default Home;
