import React from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import Dashboard from "./layouts/Dashboard";
import Home from "./pages/Home";
import Shift from "./pages/Shift";
import ShiftForm from "./pages/ShiftForm";
import { ThemeProvider } from "@mui/material";
import { staffanyTheme } from "./commons/theme";
import ErrorBoundary from "./components/ErrorBoundary";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={staffanyTheme}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <BrowserRouter>
            <Switch>
              <Route exact path="/">
                <Dashboard>
                  <Home />
                </Dashboard>
              </Route>
              <Route exact path="/shift">
                <Dashboard>
                  <Shift />
                </Dashboard>
              </Route>
              <Route exact path="/shift/add">
                <Dashboard>
                  <ShiftForm />
                </Dashboard>
              </Route>
              <Route exact path="/shift/:id/edit">
                <Dashboard>
                  <ShiftForm />
                </Dashboard>
              </Route>
            </Switch>
          </BrowserRouter>
        </LocalizationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
