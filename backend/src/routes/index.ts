import { Server } from "@hapi/hapi";
import registerV1Routes from "./v1";

const createRoutes = (server: Server, basePath: string) => {
  registerV1Routes(server, `${basePath}/v1`);
};

export default createRoutes;
