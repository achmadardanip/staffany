import { server as HapiServer, Request, ResponseToolkit } from "@hapi/hapi";
import * as dotenv from "dotenv";
import * as Qs from "qs";
// @ts-ignore
import * as Inert from "@hapi/inert";
// @ts-ignore
import * as Vision from "@hapi/vision";
import * as HapiSwagger from "hapi-swagger";
// @ts-ignore
import * as Cors from "hapi-cors";

import { serverConfig } from "./config";
import createRoutes from "./routes";
import { dbConnection } from "./database";
import swaggerOptions from "./config/swagger";

dotenv.config();

const init = async () => {
  const server = HapiServer({
    port: serverConfig.PORT,
    host: "0.0.0.0",
    query: {
      parser: (query: any) => Qs.parse(query),
    },
  });

  await server.register([
    Inert,
    Vision,
    {
      plugin: HapiSwagger,
      options: swaggerOptions,
    },
    {
      plugin: Cors,
      options: {
        origins: ["*"],
        methods: ["POST, GET, OPTIONS, PATCH, PUT, DELETE"],
      },
    },
  ]);

  // Initialize database connection
  await dbConnection.getConnection();

  // Register routes
  createRoutes(server, serverConfig.BASE_REST_API_PATH);

  // Health check endpoint
  server.route({
    method: "GET",
    path: "/",
    handler: (request: Request, h: ResponseToolkit) => {
      return { status: "ok", message: "StaffAny Shift Management API" };
    },
  });

  // 404 handler
  server.route({
    method: "*",
    path: "/{any*}",
    handler: function (request, h) {
      return h.response({ statusCode: 404, message: "Page Not Found" }).code(404);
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
