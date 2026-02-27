/**
 * @description this file contains job status service methods
 */

const { validateInput } = require("./validateRequest");
const { getJobStatusById } = require("./jobSatus");
const { prepareResponse } = require("./utils");

/**
 * @description Function to validate input, fetch job status and prepare response
 * @param {Object} event - Lambda event object
 * @returns {Object} formatted response object
 */
async function getJobStatus(event) {
  try {
    const queryParams = event.queryStringParameters || {};
    console.log("job status query params:", queryParams);
     /**
     * @description Function to validate input request parameters.
     * @param {Object} body: Input request payload
     * @returns {Object} errorMessages - Array of validation error messages, if any.
     */
   const { errorMessages } = await validateInput(body);
    /*Check for validation errors*/
    if (errorMessages?.length) {
      throw new BadRequest(errorMessages);
    }
    // fetch job details from DB
    const jobDetails = await getJobStatusById(queryParams.jobId);
    console.log("job details:", jobDetails);
    /**
     * @description Function to prepare response
     * @returns {Object}: success message
     */    return prepareResponse(jobDetails);
  } catch (err) {
    console.log("Error in getJobStatus service:", err);
    throw err;
  }
}

module.exports = {
  getJobStatus,
};