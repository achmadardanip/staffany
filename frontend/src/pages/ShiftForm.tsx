import { useState, useEffect } from "react";
import { useHistory, useParams } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import {  TimePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { createShift, updateShiftById, getShiftById } from "../helper/api/shift";
import { getErrorMessage } from "../helper/error";

function ShiftForm() {
  const history = useHistory();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    startTime: new Date(),
    endTime: new Date(),
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fetchLoading, setFetchLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit && id) {
      fetchShift();
    }
  }, [id, isEdit]);

  const fetchShift = async () => {
    try {
      setFetchLoading(true);
      const response = await getShiftById(id!);
      const shift = response.results;
      setFormData({
        name: shift.name,
        date: shift.date,
        startTime: new Date(`2000-01-01T${shift.startTime}`),
        endTime: new Date(`2000-01-01T${shift.endTime}`),
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");

      const payload = {
        name: formData.name,
        date: formData.date,
        startTime: formData.startTime.toTimeString().slice(0, 5),
        endTime: formData.endTime.toTimeString().slice(0, 5),
      };

      if (isEdit && id) {
        await updateShiftById(id, payload);
      } else {
        await createShift(payload);
      }
      history.push("/shift");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          {isEdit ? "Edit Shift" : "Add New Shift"}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Shift Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            margin="normal"
          />

          <TextField
            fullWidth
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />

          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ mt: 2 }}>
              <TimePicker
                label="Start Time"
                value={formData.startTime}
                onChange={(newValue) =>
                  setFormData({ ...formData, startTime: newValue || new Date() })
                }
                ampm={false}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    margin: "normal",
                    required: true,
                  },
                }}
              />
            </Box>

            <Box sx={{ mt: 2 }}>
              <TimePicker
                label="End Time"
                value={formData.endTime}
                onChange={(newValue) =>
                  setFormData({ ...formData, endTime: newValue || new Date() })
                }
                ampm={false}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    margin: "normal",
                    required: true,
                  },
                }}
              />
            </Box>
          </LocalizationProvider>

          <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              fullWidth
            >
              {loading ? <CircularProgress size={24} /> : isEdit ? "Update" : "Create"}
            </Button>
            <Button
              variant="outlined"
              onClick={() => history.push("/shift")}
              fullWidth
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default ShiftForm;
