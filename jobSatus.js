const { dbConnect, dbDisconnect } = require("prismaORM/index");
const { BadRequest } = require("utils/api_response_utils");
const { FileUploadLogService } = require("prismaORM/services/fileUploadLogService");
const { DB_CLOSE_CONNECTION_STMT } = require("constants/customConstants");

async function getJobStatusById(jobId) {
const rdb = await dbConnect();
 const fileUploadLogService = new FileUploadLogService(rdb);
  try {
    /**
     * @description Fetch file upload log details from DB using jobId.
     */
    const result = await fileUploadLogService.getJobStatusById(jobId);
    if (!result || result.length === 0) {
      throw new BadRequest("ValidationError: jobId doesn't exist.");
    }
    const jobDetails = result[0];
    /**
     * @description if Job execution is in error state, update the related
     * scenario step status as "Error" in scenario_step_status table.
     */
    if (jobDetails.executionStatus === "error") {
      await fileUploadLogService.updateScenarioStepStatusOnError(
        jobDetails.scenario_id,
        jobDetails.step_name
      );
    }
    return jobDetails;
  } catch (err) {
    console.log("Error in getJobStatusById:", err);
    throw err;
  } finally {
     /* Closing the connections */
    dbDisconnect();
    console.log(DB_CLOSE_CONNECTION_STMT);
}
}

module.exports = {
  getJobStatusById,
};