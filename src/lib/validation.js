import Joi from "joi";

// Centralised Joi schemas so that request validation lives in one place and
// can be unit-tested independently of the route handlers / database.

export const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// Validate a payload against a schema and return the first error message
// (or null when the payload is valid). Keeps route handlers terse.
export function validatePayload(schema, payload) {
  const { error } = schema.validate(payload);
  return error ? error.details[0].message : null;
}
