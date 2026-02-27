const { BaseService } = require("./BaseService");

class FileUploadLogService extends BaseService {
  constructor(db) {
    super(db);
  }

  /**
   * @description Function to fetch file upload log details by job id
   * @param {String} jobId - unique job id
   * @returns {Array} matching job rows
   */
  async getJobStatusById(jobId) {
    try {
      return await this.prisma.$queryRaw`
        SELECT
          job_id,
          scenario_id,
          step_name,
          execution_status,
          error_messages,
          file_path,
          create_date_timestamp,
          last_updated
        FROM supply_planning.file_upload_log
        WHERE job_id = ${jobId};
      `;
    } catch (err) {
      console.log("Error in getJobStatusById:", err);
      throw err;
    }
  }

  /**
   * @description Function to update scenario step status when job is in error state
   * @param {String} scenarioId - scenario id
   * @param {String} stepName - step name
   * @returns {Number} affected row count
   */
  async updateScenarioStepStatusOnError(scenarioId, stepName) {
    try {
      return await this.prisma.$executeRaw`
        UPDATE supply_planning.scenario_step_status
        SET
          step_status = ${"Error"},
          last_updated = CURRENT_TIMESTAMP
        WHERE scenario_id = ${scenarioId}
          AND sub_step_name = ${stepName};
      `;
    } catch (err) {
      console.log("Error in updateScenarioStepStatusOnError:", err);
      throw err;
    }
  }
}

module.exports = { FileUploadLogService };