import { Server } from "@hapi/hapi";
import createShiftRoutes from "./shifts/index.js";

export default function createV1Routes(server: Server, basePath: string) {
  createShiftRoutes(server, basePath + "/shifts");
}
