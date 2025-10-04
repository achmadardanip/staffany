import { Server } from "@hapi/hapi";
import * as shiftController from "./shiftController.js";
import {
  createShiftDto,
  filterSchema,
  idDto,
  updateShiftDto,
} from "../../../shared/dtos/index.js";

export default function createShiftRoutes(server: Server, basePath: string) {
  // Get shifts with filter
  server.route({
    method: "GET",
    path: basePath,
    handler: shiftController.find,
    options: {
      description: "Get shifts with filter",
      notes: "Get all shifts if filter is not specified.",
      tags: ["api", "shift"],
      validate: {
        query: filterSchema,
      },
    },
  });

  // Get shift by id
  server.route({
    method: "GET",
    path: basePath + "/{id}",
    handler: shiftController.findById,
    options: {
      description: "Get shift by id",
      notes: "Get shift by id",
      tags: ["api", "shift"],
      validate: {
        params: idDto,
      },
    },
  });

  // Create shift
  server.route({
    method: "POST",
    path: basePath,
    handler: shiftController.create,
    options: {
      description: "Create shift",
      notes: "Create shift",
      tags: ["api", "shift"],
      validate: {
        payload: createShiftDto,
      },
    },
  });

  // Update shift
  server.route({
    method: "PUT",
    path: basePath + "/{id}",
    handler: shiftController.updateById,
    options: {
      description: "Update shift",
      notes: "Update shift",
      tags: ["api", "shift"],
      validate: {
        params: idDto,
        payload: updateShiftDto,
      },
    },
  });

  // Delete shift
  server.route({
    method: "DELETE",
    path: basePath + "/{id}",
    handler: shiftController.deleteById,
    options: {
      description: "Delete shift",
      notes: "Delete shift",
      tags: ["api", "shift"],
      validate: {
        params: idDto,
      },
    },
  });

  // Get week
  server.route({
    method: "GET",
    path: "/api/v1/weeks/{startDate}",
    handler: shiftController.getWeek,
    options: {
      description: "Get week",
      notes: "Get week by start date",
      tags: ["api", "week"],
    },
  });

  // Publish week
  server.route({
    method: "POST",
    path: "/api/v1/weeks/{startDate}/publish",
    handler: shiftController.publishWeek,
    options: {
      description: "Publish week",
      notes: "Publish week by start date",
      tags: ["api", "week"],
    },
  });

  // Check if week is published
  server.route({
    method: "GET",
    path: "/api/v1/weeks/{date}/published",
    handler: shiftController.checkWeekPublished,
    options: {
      description: "Check if week is published",
      notes: "Check if week is published",
      tags: ["api", "week"],
    },
  });
}
