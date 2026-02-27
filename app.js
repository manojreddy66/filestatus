/**
 * @name job-status
 * @description Returns uploaded file job status by jobId
 * @createdOn Feb 27th, 2026
 * @author Priyadarshini Gangone
 * @modifiedBy
 * @modifiedOn
 * @modificationSummary
 */

const {
  sendResponse,
  BadRequest,
  HTTP_RESPONSE_CODES,
} = require("utils/api_response_utils");
const { getJobStatus } = require("./jobStatusService");
const { API_ERROR_MESSAGE } = require("constants/customConstants");

/**
 * @description Lambda handler for job status API.
 * @param {Object} event: API event with query params:
 * {
 *   "jobId": "uniqueJobId"
 * }
 * @returns {Object}: response sample is detailed below.
 * Success response with status code 200:
 * {
 *   "jobId": "uniqueJobId",
 *   "status": "In Progress/Completed/Error",
 *   "errorMessages": []
 * }
 * In-valid input error with status 400:
 * {
 *   "errorMessage": [<"ValidationError: validation error message">]
 * }
 * Internal server error with status code 500:
 * {
 *   "errorMessage": "Internal Server Error"
 * }
 */
exports.handler = async (event) => {
  try {
    /**
     * @description Function to validate input and fetch job status.
     * @param {Object} event: Input parameters
     * @returns {Object} response - job status response
     */
    const response = await getJobStatus(event);
    console.log("response:", response);

    return sendResponse(HTTP_RESPONSE_CODES.SUCCESS, response);
  } catch (err) {
    console.log("Handler Error:", err);
    let errorMessage = API_ERROR_MESSAGE.INTERNAL_SERVER_ERROR;
    let statusCode = HTTP_RESPONSE_CODES.INTERNAL_SERVER_ERROR;
    if (err instanceof BadRequest) {
      statusCode = HTTP_RESPONSE_CODES.BAD_REQUEST;
      errorMessage = err.message
        .split(/,(?=ValidationError:)/)
        .map((e) => e.trim());
      console.log("Validation error messages:", errorMessage);
    }
    return sendResponse(statusCode, { errorMessage: errorMessage });
  }
};
