const swaggerOptions = {
  info: {
    title: "StaffAny Shift Management API",
    version: "1.0.0",
    description: "API documentation for StaffAny shift scheduling application",
  },
  schemes: ["http"],
  host: "localhost:3001",
  basePath: "/",
  grouping: "tags",
  tags: [
    {
      name: "shifts",
      description: "Shift management endpoints",
    },
    {
      name: "weeks",
      description: "Week publishing endpoints",
    },
  ],
};

export default swaggerOptions;
