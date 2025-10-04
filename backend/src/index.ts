import { server as HapiServer, Request, ResponseToolkit } from "@hapi/hapi";
import * as dotenv from "dotenv";
import * as Qs from "qs";
import * as Inert from "@hapi/inert";
import * as Vision from "@hapi/vision";
import * as HapiSwagger from "hapi-swagger";
import * as Cors from "hapi-cors";

import { serverConfig } from "./config";
import createRoutes from "./routes";
import { dbConnection } from "./database/index";
import swaggerOptions from "./config/swagger";

dotenv.config();

const init = async () => {
  const server = HapiServer({
    port: serverConfig.PORT,
    host: serverConfig.HOST,
    query: {
      parser: (query) => Qs.parse(query as any),
    },
    routes: {
      cors: {
        origin: ["*"],
        credentials: true,
      },
    },
  });

  await server.register([
    Inert,
    Vision,
    {
      plugin: HapiSwagger,
      options: swaggerOptions,
    },
  ]);

  // Initialize database connection
  await dbConnection.getConnection();

  // Register API routes
  createRoutes(server, serverConfig.BASE_REST_API_PATH);

  // Root route
  server.route({
    method: "GET",
    path: "/",
    handler: (request: Request, h: ResponseToolkit) => {
      return "StaffAny API Server";
    },
  });

  // 404 handler
  server.route({
    method: "*",
    path: "/{any*}",
    handler: function (request, h) {
      return h.response({ message: "404 Error! Page Not Found!" }).code(404);
    },
  });

  await server.start();
  console.log("Server running on %s", server.info.uri);
  console.log(`API Documentation: ${server.info.uri}/documentation`);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();
