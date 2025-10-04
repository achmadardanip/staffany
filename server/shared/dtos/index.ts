import * as Joi from "joi";

export const idDto = Joi.object({
  id: Joi.string().uuid().required(),
});

export const createShiftDto = Joi.object({
  name: Joi.string().required(),
  date: Joi.string().required(),
  startTime: Joi.string().required(),
  endTime: Joi.string().required(),
});

export const updateShiftDto = Joi.object({
  name: Joi.string().optional(),
  date: Joi.string().optional(),
  startTime: Joi.string().optional(),
  endTime: Joi.string().optional(),
}).min(1);

export const filterSchema = Joi.object({
  startDate: Joi.string().optional(),
  endDate: Joi.string().optional(),
});
