import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import WorkIcon from "@mui/icons-material/Work";
import { useHistory, useLocation } from "react-router-dom";

export const MainListItems = () => {
  const history = useHistory();
  const location = useLocation();

  return (
    <div>
      <ListItemButton
        selected={location.pathname.includes("/shift")}
        onClick={() => history.push("/shift")}
      >
        <ListItemIcon>
          <WorkIcon />
        </ListItemIcon>
        <ListItemText primary="Shifts" />
      </ListItemButton>
    </div>
  );
};
