import { server as HapiServer } from "@hapi/hapi";
import * as Inert from "@hapi/inert";
import * as Vision from "@hapi/vision";
import * as HapiSwagger from "hapi-swagger";
import * as Qs from "qs";
import { dbConnection } from "./database/index.js";
import createRoutes from "./routes/index.js";
import { serverConfig } from "./config/index.js";
import swaggerOptions from "./config/swagger.js";
import { setupVite, serveStatic, log } from "./vite.js";

const init = async () => {
  const port = parseInt(process.env.PORT || '5000', 10);
  
  const server = HapiServer({
    port,
    host: "0.0.0.0",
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

  // Register Hapi plugins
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

  // Register API routes (prefixed with /api/v1)
  createRoutes(server, "/api/v1");

  // In development, set up Vite middleware
  // In production, serve static files
  if (process.env.NODE_ENV === "development") {
    // For development, we'll handle Vite through h2o2 proxy or direct integration
    // For now, let's make sure API routes work
    log("Development mode - API routes registered");
  } else {
    // In production, serve static files
    server.route({
      method: "GET",
      path: "/{param*}",
      handler: {
        directory: {
          path: "dist/public",
          redirectToSlash: true,
          index: true,
        },
      },
    });
  }

  // Root API route
  server.route({
    method: "GET",
    path: "/",
    handler: (request, h) => {
      return h.response({ message: "StaffAny API Server", status: "ok" }).code(200);
    },
  });

  await server.start();
  log(`Server running on port ${port}`);
  log(`API Documentation: http://localhost:${port}/documentation`);
};

process.on("unhandledRejection", (err) => {
  console.error(err);
  process.exit(1);
});

init();
