import { Server } from "@hapi/hapi";
import registerShiftRoutes from "./shifts";

const register = (server: Server, basePath: string) => {
  registerShiftRoutes(server, basePath);
};

export default register;
