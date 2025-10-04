import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import EventIcon from "@mui/icons-material/Event";
import { useHistory, useLocation } from "react-router-dom";

export const mainListItems = () => {
  const history = useHistory();
  const location = useLocation();

  return (
    <div>
      <ListItemButton
        selected={location.pathname === "/"}
        onClick={() => history.push("/")}
      >
        <ListItemIcon>
          <DashboardIcon />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
      </ListItemButton>
      <ListItemButton
        selected={location.pathname.includes("/shift")}
        onClick={() => history.push("/shift")}
      >
        <ListItemIcon>
          <EventIcon />
        </ListItemIcon>
        <ListItemText primary="Shifts" />
      </ListItemButton>
    </div>
  );
};
