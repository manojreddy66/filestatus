const Joi = require("joi");

/**
 * @description Returns schema to validate job status request
 */
function getValidationSchema() {
  return Joi.object({
    jobId: Joi.string().trim().required().messages({
      "any.required":
        "ValidationError: jobId is required and must be a string.",
      "string.base":
        "ValidationError: jobId is required and must be a string.",
      "string.empty":
        "ValidationError: jobId is required and must be a string.",
    }),
  });
}

module.exports = { getValidationSchema };