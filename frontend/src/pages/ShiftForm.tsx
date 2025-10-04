import React, { FunctionComponent, useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import { useHistory, useParams } from "react-router-dom";
import { getErrorMessage } from "../helper/error/index";
import {
  createShift,
  getShiftById,
  updateShiftById,
  ShiftData,
} from "../helper/api/shift";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { format, parse } from "date-fns";

interface RouteParams {
  id?: string;
}

const ShiftForm: FunctionComponent = () => {
  const history = useHistory();
  const { id } = useParams<RouteParams>();
  const isEdit = Boolean(id);

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    if (isEdit && id) {
      const getData = async () => {
        try {
          setLoading(true);
          const { results } = await getShiftById(id);
          setName(results.name);
          setDate(results.date);
          
          // Parse time strings to Date objects
          if (results.startTime) {
            const st = parse(results.startTime, "HH:mm:ss", new Date());
            setStartTime(st);
          }
          if (results.endTime) {
            const et = parse(results.endTime, "HH:mm:ss", new Date());
            setEndTime(et);
          }
        } catch (error) {
          setErrMsg(getErrorMessage(error));
        } finally {
          setLoading(false);
        }
      };
      getData();
    }
  }, [isEdit, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !date || !startTime || !endTime) {
      setErrMsg("All fields are required");
      return;
    }

    try {
      setLoading(true);
      setErrMsg("");

      const shiftData = {
        name,
        date,
        startTime: format(startTime, "HH:mm:ss"),
        endTime: format(endTime, "HH:mm:ss"),
      };

      if (isEdit && id) {
        await updateShiftById(id, shiftData);
      } else {
        await createShift(shiftData);
      }

      history.push("/shift");
    } catch (error: any) {
      const message = getErrorMessage(error);
      setErrMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <h2>{isEdit ? "Edit Shift" : "Add Shift"}</h2>
            {errMsg && <Alert severity="error" sx={{ mb: 2 }}>{errMsg}</Alert>}
            <form onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TimePicker
                    label="Start Time"
                    value={startTime}
                    onChange={(newValue) => setStartTime(newValue)}
                    ampm={false}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        required: true,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TimePicker
                    label="End Time"
                    value={endTime}
                    onChange={(newValue) => setEndTime(newValue)}
                    ampm={false}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        required: true,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading}
                    sx={{ mr: 1 }}
                  >
                    {loading ? "Saving..." : "Save"}
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => history.push("/shift")}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ShiftForm;
