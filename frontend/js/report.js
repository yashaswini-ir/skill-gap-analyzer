
const API_BASE = "http://localhost:8080/api";

const student = JSON.parse(localStorage.getItem("student") || "null");
const role = localStorage.getItem("jobRole");
const jobRoleId = Number(localStorage.getItem("jobRoleId"));

const reportList = document.getElementById("reportList");
const skillChart = document.getElementById("skillChart");

function showMessage(container, message, type = "info") {
    container.innerHTML = "";

    const element = document.createElement("div");
    element.className = `report-message ${type}`;
    element.textContent = message;

    container.appendChild(element);
}

function getLevel(value, fallback = 0) {
    const number = Number(value);

    if (!Number.isFinite(number)) return fallback;

    return Math.max(0, Math.min(5, number));
}

function createElement(tag, className, text = "") {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function calculateStatus(current, required) {
    if (current === 0) return "Missing";
    if (current >= required) return "Matched";
    return "Needs Improvement";
}

function createSkillCard(skill) {
    const card = createElement("article", "skill-detail-card");

    const top = createElement("div", "skill-detail-top");

    const name = createElement("h3", "", skill.skillName);

    const badge = createElement(
        "span",
        `status-badge ${
            skill.status === "Matched"
                ? "status-matched"
                : skill.status === "Missing"
                ? "status-missing"
                : "status-improve"
        }`,
        skill.status
    );

    top.append(name, badge);

    const details = createElement("div", "skill-level-details");

    details.append(
        createElement("span", "", `Your level: ${skill.currentLevel}/5`),
        createElement("span", "", `Required: ${skill.requiredLevel}/5`)
    );

    const track = createElement("div", "detail-progress-track");
    const fill = createElement("div", "detail-progress-fill");

    fill.style.width = `${skill.percentage}%`;
    track.appendChild(fill);

    const label = createElement(
        "p",
        "skill-match-label",
        `${skill.percentage}% of required proficiency`
    );

    card.append(top, details, track, label);

    return card;
}

function createComparisonItem(skill) {
    const item = createElement("div", "comparison-item");

    const top = createElement("div", "comparison-top");

    top.append(
        createElement("h3", "", skill.skillName),
        createElement(
            "span",
            "comparison-value",
            `${skill.currentLevel}/5`
        )
    );

    const bars = createElement("div", "comparison-bars");

    const currentGroup = createElement("div", "comparison-group");
    const currentLabel = createElement("span", "bar-label", "Your level");

    const currentTrack = createElement("div", "comparison-track");
    const currentFill = createElement("div", "comparison-current");

    currentFill.style.width = `${skill.currentLevel * 20}%`;
    currentTrack.appendChild(currentFill);

    currentGroup.append(currentLabel, currentTrack);

    const requiredGroup = createElement("div", "comparison-group");
    const requiredLabel = createElement(
        "span",
        "bar-label",
        "Required level"
    );

    const requiredTrack = createElement(
        "div",
        "comparison-track required-track"
    );

    const requiredFill = createElement("div", "comparison-required");

    requiredFill.style.width = `${skill.requiredLevel * 20}%`;
    requiredTrack.appendChild(requiredFill);

    requiredGroup.append(requiredLabel, requiredTrack);

    bars.append(currentGroup, requiredGroup);
    item.append(top, bars);

    return item;
}

function updateReadiness(score) {
    document.getElementById("score").textContent = `${score}%`;
    document.getElementById("ringScore").textContent = `${score}%`;

    document.getElementById("progressBar").style.width = `${score}%`;

    document.getElementById("readinessRing").style.setProperty(
        "--readiness",
        `${score}%`
    );
}

async function loadReport() {
    try {
        if (!student?.id || !jobRoleId) {
            alert("Student information is missing. Please register again.");
            window.location.href = "index.html";
            return;
        }

        showMessage(reportList, "Loading your skill analysis...");
        showMessage(skillChart, "Preparing your skill comparison...");

        const [readinessResponse, gapResponse] = await Promise.all([
            fetch(
                `${API_BASE}/job-readiness?studentId=${student.id}&jobRoleId=${jobRoleId}`
            ),
            fetch(
                `${API_BASE}/skill-gap?studentId=${student.id}&jobRoleId=${jobRoleId}`
            )
        ]);

        if (!readinessResponse.ok || !gapResponse.ok) {
            throw new Error("Backend could not provide report data.");
        }

        const readiness = await readinessResponse.json();
        const gaps = await gapResponse.json();

        if (!Array.isArray(gaps)) {
            throw new Error("Invalid skill-gap response from backend.");
        }

        document.getElementById("reportRole").textContent =
            role || "Career Report";

        let matchedCount = 0;
        let improveCount = 0;
        let missingCount = 0;

        const reportData = gaps.map(skill => {
            const currentLevel = getLevel(skill.studentLevel);

            const requiredLevel = getLevel(skill.requiredLevel, 5) || 5;

            const percentage = Math.round(
                Math.min(currentLevel, requiredLevel) /
                requiredLevel * 100
            );

            const status = calculateStatus(
                currentLevel,
                requiredLevel
            );

            if (status === "Matched") {
                matchedCount++;
            } else if (status === "Missing") {
                missingCount++;
            } else {
                improveCount++;
            }

            return {
                skillId: skill.skillId,
                skill: skill.skillName || "Unnamed Skill",
                skillName: skill.skillName || "Unnamed Skill",
                currentLevel,
                requiredLevel,
                percentage,
                status
            };
        });

        // Use backend readiness score when available.
        // Otherwise calculate it from the skill data.
        let score;

        const backendScore = Number(readiness.readinessPercentage);

        if (
            Number.isFinite(backendScore) &&
            readiness.readinessPercentage !== null &&
            readiness.readinessPercentage !== ""
        ) {
            score = Math.round(Math.max(0, Math.min(100, backendScore)));
        } else {
            score = reportData.length
                ? Math.round(
                    reportData.reduce(
                        (sum, skill) => sum + skill.percentage,
                        0
                    ) / reportData.length
                )
                : 0;
        }

        updateReadiness(score);

        document.getElementById("strongCount").textContent =
            matchedCount;

        document.getElementById("improveCount").textContent =
            improveCount;

        document.getElementById("missingCount").textContent =
            missingCount;

        reportList.innerHTML = "";
        skillChart.innerHTML = "";

        if (reportData.length === 0) {
            showMessage(
                reportList,
                "No skills are configured for this career role."
            );

            showMessage(
                skillChart,
                "There is no skill comparison data available."
            );
        } else {
            reportData.forEach(skill => {
                reportList.appendChild(createSkillCard(skill));
                skillChart.appendChild(createComparisonItem(skill));
            });
        }

        localStorage.setItem(
            "skillReport",
            JSON.stringify(reportData)
        );

        localStorage.setItem("skillScore", String(score));

    } catch (error) {
        console.error("Report error:", error);

        updateReadiness(0);

        showMessage(
            reportList,
            "Unable to load your report. Please check that the backend is running and try again.",
            "error"
        );

        showMessage(
            skillChart,
            "Skill comparison is currently unavailable.",
            "error"
        );
    }
}

loadReport();
