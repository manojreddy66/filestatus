/**
 * @description this file contains job status common utils
 */

/**
 * @description Function to prepare response
 * @param {Object} jobDetails - file upload log row
 * @returns {Object} formatted job status response
 */
function prepareResponse(jobDetails) {
  let status = "In Progress";

  if (jobDetails.execution_status === "success") {
    status = "Completed";
  } else if (jobDetails.execution_status === "error") {
    status = "Error";
  }

  return {
    jobId: jobDetails.job_id,
    status,
    errorMessages: jobDetails.error_messages || [],
  };
}

module.exports = {
  prepareResponse,
};