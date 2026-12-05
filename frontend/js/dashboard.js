
const API_BASE = "http://localhost:8080/api";

// Get saved student and selected role
const student = JSON.parse(localStorage.getItem("student") || "null");
const jobRoleId = localStorage.getItem("jobRoleId");

// Display student name
document.getElementById("studentName").textContent =
    student?.name || "Student";

// Display selected career
document.getElementById("careerRole").textContent =
    localStorage.getItem("jobRole") || "Not Selected";

// Fetch real backend data
async function loadDashboard() {
    if (!student?.id || !jobRoleId) {
        console.log("Student ID or Job Role ID is missing.");
        return;
    }

    try {
        // Get readiness percentage
        const readinessResponse = await fetch(
            `${API_BASE}/job-readiness?studentId=${student.id}&jobRoleId=${jobRoleId}`
        );

        if (!readinessResponse.ok) {
            throw new Error("Could not fetch readiness data");
        }

        const readiness = await readinessResponse.json();

        document.getElementById("skillMatch").textContent =
            readiness.readinessPercentage + "%";

        // Get skill gap details
        const gapResponse = await fetch(
            `${API_BASE}/skill-gap?studentId=${student.id}&jobRoleId=${jobRoleId}`
        );

        if (!gapResponse.ok) {
            throw new Error("Could not fetch skill gap data");
        }

        const gaps = await gapResponse.json();

        const matchedSkills = gaps.filter(
            skill => skill.status === "Matched"
        ).length;

        document.getElementById("skillsLearned").textContent =
            `${matchedSkills} / ${gaps.length}`;

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}

loadDashboard();
