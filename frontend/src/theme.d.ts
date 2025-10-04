import { Theme, ThemeOptions } from "@mui/material/styles";
import { colors } from "./commons/colors";

declare module "@mui/material/styles" {
  interface Theme {
    customColors: typeof colors;
  }
  interface ThemeOptions {
    customColors?: typeof colors;
  }
}
