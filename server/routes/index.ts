import { Server } from "@hapi/hapi";
import createV1Routes from "./v1/index.js";

export default function createRoutes(server: Server, basePath: string) {
  createV1Routes(server, basePath);
}
