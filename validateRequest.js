/**
 * @description this file contains request validation methods
 */

const { BadRequest } = require("utils/api_response_utils");
const {
  getValidationSchema,
} = require("schemaValidator/supplyPlanning/scenario/deleteScenarioSchema");

/**
 * @description Function to validate request params using Joi schema
 * @param {Object} param - query params
 * @param {Array} errorMessages - array to collect validation errors
 */
async function validateParams(param, errorMessages) {
  const options = { abortEarly: false };
  const schema = getValidationSchema();
  const { error } = schema.validate(param, options);

  if (error) {
    error.details.forEach((detail) => {
      errorMessages.push(detail.message);
    });
  }
}

/**
 * @description Function to validate input
 * @param {Object} param - query params
 */
async function validateInput(param) {
  try {
    const errorMessages = [];
     /**
   * @description Function to validate input request
   */
    await validateParams(param, errorMessages);
    if (errorMessages.length > 0) {
      throw new BadRequest(errorMessages.join(","));
    }
  } catch (err) {
    console.log("Validation Error:", err);
    throw err;
  }
}

module.exports = {
  validateInput,
};