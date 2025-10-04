import { Server } from "@hapi/hapi";
import * as shiftController from "./shiftController";
import {
  createShiftSchema,
  updateShiftSchema,
  shiftFilterSchema,
} from "../../../shared/dtos";

const register = (server: Server, basePath: string) => {
  // Shift routes
  server.route({
    method: "GET",
    path: `${basePath}/shifts`,
    handler: shiftController.find,
    options: {
      description: "Get all shifts",
      tags: ["api", "shifts"],
      validate: {
        query: shiftFilterSchema,
      },
    },
  });

  server.route({
    method: "GET",
    path: `${basePath}/shifts/{id}`,
    handler: shiftController.findById,
    options: {
      description: "Get shift by ID",
      tags: ["api", "shifts"],
    },
  });

  server.route({
    method: "POST",
    path: `${basePath}/shifts`,
    handler: shiftController.create,
    options: {
      description: "Create a new shift",
      tags: ["api", "shifts"],
      validate: {
        payload: createShiftSchema,
      },
    },
  });

  server.route({
    method: "PUT",
    path: `${basePath}/shifts/{id}`,
    handler: shiftController.updateById,
    options: {
      description: "Update shift by ID",
      tags: ["api", "shifts"],
      validate: {
        payload: updateShiftSchema,
      },
    },
  });

  server.route({
    method: "DELETE",
    path: `${basePath}/shifts/{id}`,
    handler: shiftController.deleteById,
    options: {
      description: "Delete shift by ID",
      tags: ["api", "shifts"],
    },
  });

  // Week routes
  server.route({
    method: "GET",
    path: `${basePath}/weeks/{startDate}`,
    handler: shiftController.getWeek,
    options: {
      description: "Get week by start date",
      tags: ["api", "weeks"],
    },
  });

  server.route({
    method: "POST",
    path: `${basePath}/weeks/{startDate}/publish`,
    handler: shiftController.publishWeek,
    options: {
      description: "Publish a week",
      tags: ["api", "weeks"],
    },
  });

  server.route({
    method: "GET",
    path: `${basePath}/weeks/{date}/published`,
    handler: shiftController.checkPublished,
    options: {
      description: "Check if week containing date is published",
      tags: ["api", "weeks"],
    },
  });
};

export default register;
