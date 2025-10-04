import { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DataTable from "react-data-table-component";
import { getShifts, deleteShiftById } from "../helper/api/shift";
import { getErrorMessage } from "../helper/error";
import ConfirmDialog from "../components/ConfirmDialog";

function Shift() {
  const history = useHistory();
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    id: "",
  });
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchShifts = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getShifts();
      setShifts(response.results || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShifts();
  }, []);

  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      await deleteShiftById(deleteDialog.id);
      setDeleteDialog({ open: false, id: "" });
      fetchShifts();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
    },
    {
      name: "Date",
      selector: (row: any) => row.date,
      sortable: true,
    },
    {
      name: "Start Time",
      selector: (row: any) => row.startTime,
      sortable: true,
    },
    {
      name: "End Time",
      selector: (row: any) => row.endTime,
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row: any) => (
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            size="small"
            variant="outlined"
            onClick={() => history.push(`/shift/${row.id}/edit`)}
          >
            Edit
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={() => setDeleteDialog({ open: true, id: row.id })}
          >
            Delete
          </Button>
        </Box>
      ),
    },
  ];

  return (
    <Container maxWidth="lg">
      <Paper sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h5">Shift Management</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => history.push("/shift/add")}
          >
            Add Shift
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <DataTable columns={columns} data={shifts} pagination />
        )}
      </Paper>

      <ConfirmDialog
        open={deleteDialog.open}
        title="Delete Shift"
        description="Are you sure you want to delete this shift?"
        onClose={() => setDeleteDialog({ open: false, id: "" })}
        onYes={handleDelete}
        loading={deleteLoading}
      />
    </Container>
  );
}

export default Shift;
