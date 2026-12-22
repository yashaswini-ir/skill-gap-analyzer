
const API_BASE = "http://localhost:8080/api";

let skillChartInstance = null;
let readinessChartInstance = null;
let dashboardRefreshInProgress = false;

// Get logged-in student and selected career role
function getDashboardSelection() {
    let student = null;

    try {
        student = JSON.parse(localStorage.getItem("student") || "null");
    } catch (error) {
        console.error("Invalid saved student data:", error);
    }

    const roleId = Number(localStorage.getItem("jobRoleId"));

    return { student, roleId };
}

// Update student information
function updateDashboardIdentity(student) {
    document.getElementById("studentName").textContent =
        student?.name || "Student";

    document.getElementById("careerRole").textContent =
        localStorage.getItem("jobRole") || "Not Selected";
}

// Display HackerRank information honestly
function updateHackerRank() {
    document.getElementById("problemsSolved").textContent = "Unavailable";
    document.getElementById("hackosPoints").textContent = "Unavailable";
    document.getElementById("currentStreak").textContent = "Unavailable";

    document.getElementById("hackerRankMessage").textContent =
        "HackerRank statistics are not connected to this application. Visit your profile to view your progress.";
}

// Update DSA information using assessed skill data
function updateDSA(gaps) {
    const dsaLevelElement = document.getElementById("dsaLevel");
    const dsaStatusElement = document.getElementById("dsaStatus");

    const dsaSkill = gaps.find(skill =>
        (skill.skillName || "").toLowerCase().includes("data structures")
    );

    if (!dsaSkill) {
        dsaLevelElement.textContent = "Not Assessed";
        dsaStatusElement.textContent =
            "Complete your Data Structures skill assessment to see your level.";
        return;
    }

    const level = Number(dsaSkill.studentLevel);

    if (!Number.isFinite(level)) {
        dsaLevelElement.textContent = "Unavailable";
        dsaStatusElement.textContent = "DSA assessment data is unavailable.";
        return;
    }

    dsaLevelElement.textContent = `${level}/5`;

    dsaStatusElement.textContent =
        `Your assessed Data Structures level is ${level} out of 5.`;
}

// DSA redirection - opens LeetCode
function openSkillLearning(skillName) {
    const normalizedName = String(skillName || "")
        .trim()
        .toLowerCase();

    if (
        normalizedName.includes("data structures") ||
        normalizedName === "dsa"
    ) {
        window.open(
            "https://leetcode.com/",
            "_blank",
            "noopener,noreferrer"
        );
    }
}

// Safely get existing Chart.js instance
function getChart(canvasId) {
    const canvas = document.getElementById(canvasId);

    if (!canvas || typeof Chart === "undefined") {
        return { canvas: null, chart: null };
    }

    return {
        canvas,
        chart: Chart.getChart(canvas) || null
    };
}

// Render Skill Analysis graph
function renderSkillChart(gaps) {
    const message = document.getElementById("skillChartMessage");
    const { canvas, chart } = getChart("skillChart");

    if (!canvas) {
        message.textContent = "Skill chart is unavailable.";
        return;
    }

    if (!Array.isArray(gaps) || gaps.length === 0) {
        chart?.destroy();
        skillChartInstance = null;

        message.textContent =
            "No skill requirements are available for this role yet.";
        return;
    }

    const labels = gaps.map(skill => skill.skillName || "Unnamed skill");

    const currentLevels = gaps.map(skill => {
        const value = Number(skill.studentLevel);
        return Number.isFinite(value) ? value : 0;
    });

    const requiredLevels = gaps.map(skill => {
        const value = Number(skill.requiredLevel);
        return Number.isFinite(value) ? value : 0;
    });

    const data = {
        labels,
        datasets: [
            {
                label: "Current Level",
                data: currentLevels,
                backgroundColor: "#6366f1"
            },
            {
                label: "Required Level",
                data: requiredLevels,
                backgroundColor: "#cbd5e1"
            }
        ]
    };

    // Chart click functionality
    const chartClickHandler = function(event, elements, chartInstance) {
        if (!elements.length) return;

        const index = elements[0].index;
        const skillName = chartInstance.data.labels[index];

        openSkillLearning(skillName);
    };

    // Pointer cursor on clickable chart bars
    const chartHoverHandler = function(event, elements) {
        const target = event.native?.target;

        if (target) {
            target.style.cursor =
                elements.length > 0 ? "pointer" : "default";
        }
    };

    if (chart) {
        skillChartInstance = chart;

        skillChartInstance.data = data;

        // Apply click handlers to an existing chart too
        skillChartInstance.options.onClick = chartClickHandler;
        skillChartInstance.options.onHover = chartHoverHandler;

        skillChartInstance.update();

    } else {
        skillChartInstance = new Chart(canvas, {
            type: "bar",
            data,
            options: {
                responsive: true,
                maintainAspectRatio: false,

                // Clicking Data Structures opens LeetCode
                onClick: chartClickHandler,

                onHover: chartHoverHandler,

                scales: {
                    x: {
                        ticks: {
                            autoSkip: false,
                            maxRotation: 45,
                            minRotation: 0
                        }
                    },
                    y: {
                        beginAtZero: true,
                        min: 0,
                        max: 5,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    message.textContent =
        "Current and required skill levels are compared on a scale of 0 to 5. Click Data Structures to open LeetCode.";
}

// Render Career Readiness graph
function renderReadinessChart(value) {
    const message = document.getElementById("readinessMessage");
    const { canvas, chart } = getChart("readinessChart");

    if (!canvas) {
        message.textContent = "Readiness chart is unavailable.";
        return;
    }

    const percentage = Number(value);

    if (
        value === null ||
        value === undefined ||
        value === "" ||
        !Number.isFinite(percentage)
    ) {
        chart?.destroy();
        readinessChartInstance = null;

        message.textContent = "Readiness data is unavailable.";
        return;
    }

    const boundedPercentage = Math.max(0, Math.min(100, percentage));

    const data = {
        labels: ["Ready", "Remaining"],
        datasets: [{
            data: [
                boundedPercentage,
                100 - boundedPercentage
            ],
            backgroundColor: ["#6366f1", "#e2e8f0"],
            borderWidth: 0
        }]
    };

    if (chart) {
        readinessChartInstance = chart;
        readinessChartInstance.data = data;
        readinessChartInstance.update();
    } else {
        readinessChartInstance = new Chart(canvas, {
            type: "doughnut",
            data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "72%",
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            },
            plugins: [{
                id: "readinessCenterText",

                afterDraw(chart) {
                    const { ctx, chartArea } = chart;

                    if (!chartArea) return;

                    const score = Number(
                        chart.data.datasets[0].data[0]
                    );

                    const centerX =
                        (chartArea.left + chartArea.right) / 2;

                    const centerY =
                        (chartArea.top + chartArea.bottom) / 2;

                    ctx.save();
                    ctx.textAlign = "center";
                    ctx.textBaseline = "middle";
                    ctx.fillStyle = "#ffffff";
                    ctx.font = "bold 28px Segoe UI, Arial";

                    ctx.fillText(
                        `${score.toFixed(1)}%`,
                        centerX,
                        centerY
                    );

                    ctx.restore();
                }
            }]
        });
    }

    message.textContent =
        `Your readiness score is ${boundedPercentage.toFixed(1)}%.`;
}

// Fetch backend JSON
async function fetchJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
}

// Main dashboard loading function
async function loadDashboard() {
    if (dashboardRefreshInProgress) return;

    dashboardRefreshInProgress = true;

    try {
        const { student, roleId } = getDashboardSelection();

        updateDashboardIdentity(student);
        updateHackerRank();

        const skillMatch = document.getElementById("skillMatch");
        const skillsLearned = document.getElementById("skillsLearned");

        if (!student?.id || !Number.isFinite(roleId) || roleId <= 0) {
            skillMatch.textContent = "--";
            skillsLearned.textContent = "-- / --";

            document.getElementById("dsaLevel").textContent = "--";
            document.getElementById("dsaStatus").textContent =
                "Select a career role and complete your assessment.";

            renderSkillChart([]);
            renderReadinessChart(null);

            return;
        }

        const query =
            `studentId=${encodeURIComponent(student.id)}` +
            `&jobRoleId=${encodeURIComponent(roleId)}`;

        const [readinessResult, gapsResult] =
            await Promise.allSettled([
                fetchJson(`${API_BASE}/job-readiness?${query}`),
                fetchJson(`${API_BASE}/skill-gap?${query}`)
            ]);

        // Career readiness
        if (readinessResult.status === "fulfilled") {
            const readiness = readinessResult.value;

            const percentage =
                Number(readiness?.readinessPercentage);

            if (
                readiness?.readinessPercentage !== null &&
                readiness?.readinessPercentage !== undefined &&
                readiness?.readinessPercentage !== "" &&
                Number.isFinite(percentage)
            ) {
                skillMatch.textContent = `${percentage.toFixed(1)}%`;
                renderReadinessChart(percentage);
            } else {
                skillMatch.textContent = "Unavailable";
                renderReadinessChart(null);
            }
        } else {
            console.error(
                "Readiness API error:",
                readinessResult.reason
            );

            skillMatch.textContent = "Unavailable";
            renderReadinessChart(null);
        }

        // Skill gap
        if (
            gapsResult.status === "fulfilled" &&
            Array.isArray(gapsResult.value)
        ) {
            const gaps = gapsResult.value;

            const matchedSkills = gaps.filter(skill =>
                String(skill.status || "").toLowerCase() === "matched"
            ).length;

            skillsLearned.textContent =
                `${matchedSkills} / ${gaps.length}`;

            renderSkillChart(gaps);
            updateDSA(gaps);

        } else {
            console.error(
                "Skill gap API error:",
                gapsResult.status === "rejected"
                    ? gapsResult.reason
                    : "Invalid response"
            );

            skillsLearned.textContent = "Unavailable";

            renderSkillChart(null);

            document.getElementById("dsaLevel").textContent =
                "Unavailable";

            document.getElementById("dsaStatus").textContent =
                "Unable to load Data Structures assessment.";
        }

    } catch (error) {
        console.error("Dashboard loading error:", error);

        document.getElementById("skillChartMessage").textContent =
            "Unable to load dashboard information.";

        document.getElementById("readinessMessage").textContent =
            "Please check your backend connection.";

    } finally {
        dashboardRefreshInProgress = false;
    }
}

// Make functions available to dashboard HTML
window.loadDashboard = loadDashboard;
window.openSkillLearning = openSkillLearning;

window.addEventListener("focus", loadDashboard);
window.addEventListener("storage", loadDashboard);

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        loadDashboard();
    }
});

// Initial dashboard loading
loadDashboard();
