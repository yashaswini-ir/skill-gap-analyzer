

package com.skillgap.skillgapanalyzer.dto;

public class JobReadinessResponse {

    private Long studentId;
    private Long jobRoleId;
    private Double readinessPercentage;

    public JobReadinessResponse() {
    }

    public JobReadinessResponse(Long studentId, Long jobRoleId,
                                Double readinessPercentage) {
        this.studentId = studentId;
        this.jobRoleId = jobRoleId;
        this.readinessPercentage = readinessPercentage;
    }

    public Long getStudentId() {
        return studentId;
    }

    public Long getJobRoleId() {
        return jobRoleId;
    }

    public Double getReadinessPercentage() {
        return readinessPercentage;
    }
}
