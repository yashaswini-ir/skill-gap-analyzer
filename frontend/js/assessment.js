
const API_BASE = "http://localhost:8080/api";

const student = JSON.parse(localStorage.getItem("student") || "null");
const jobRoleId = Number(localStorage.getItem("jobRoleId"));

const roleTitle = document.getElementById("roleTitle");
const skillList = document.getElementById("skillList");
const assessmentForm = document.getElementById("assessmentForm");

const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("assessmentProgress");
const submitButton = document.getElementById("submitAssessment");

let assessmentSkills = [];
let pendingSkills = [];
let completedSkills = [];

const assessmentStatus = document.getElementById("assessmentStatus");
const completedSkillList = document.getElementById("completedSkillList");
const completedSkillsSection = document.getElementById("completedSkillsSection");

const levelOptions = [
    {
        value: 0,
        name: "Not Learned",
        description: "I haven't learned this skill yet."
    },
    {
        value: 1,
        name: "Beginner",
        description: "I'm just starting to learn this skill."
    },
    {
        value: 2,
        name: "Basic",
        description: "I understand the basic concepts."
    },
    {
        value: 3,
        name: "Intermediate",
        description: "I can apply this skill in small projects."
    },
    {
        value: 4,
        name: "Proficient",
        description: "I can work independently using this skill."
    },
    {
        value: 5,
        name: "Job-ready",
        description: "I can confidently apply this skill in practical tasks."
    }
];

async function loadAssessment() {
    try {
        if (!student?.id || !jobRoleId) {
            alert("Student or career role information is missing.");
            window.location.href = "index.html";
            return;
        }

        const [roleResponse, skillResponse, requirementResponse, studentSkillResponse] =
            await Promise.all([
                fetch(`${API_BASE}/job-roles`),
                fetch(`${API_BASE}/skills`),
                fetch(`${API_BASE}/job-role-skills`),
                fetch(`${API_BASE}/student-skills`)
            ]);

        if (
            !roleResponse.ok ||
            !skillResponse.ok ||
            !requirementResponse.ok ||
            !studentSkillResponse.ok
        ) {
            throw new Error("Unable to load assessment data.");
        }

        const roles = await roleResponse.json();
        const skills = await skillResponse.json();
        const requirements = await requirementResponse.json();
        const savedStudentSkills = await studentSkillResponse.json();

        if (!Array.isArray(savedStudentSkills)) {
            throw new Error("Invalid saved assessment response.");
        }

        const selectedRole = roles.find(role => Number(role.id) === jobRoleId);

        if (!selectedRole) {
            throw new Error("Selected career role was not found.");
        }

        roleTitle.textContent = selectedRole.roleName;

        assessmentSkills = requirements
            .filter(item => Number(item.jobRoleId) === jobRoleId)
            .map(item => {
                const skill = skills.find(s => Number(s.id) === Number(item.skillId));

                return skill ? {
                    id: skill.id,
                    name: skill.skillName,
                    requiredLevel: item.requiredLevel
                } : null;
            })
            .filter(Boolean);

        const savedBySkillId = new Map();
        savedStudentSkills
            .filter(item => Number(item.studentId) === Number(student.id))
            .sort((a, b) => Number(a.id || 0) - Number(b.id || 0))
            .forEach(item => savedBySkillId.set(Number(item.skillId), item));

        completedSkills = assessmentSkills
            .filter(skill => savedBySkillId.has(Number(skill.id)))
            .map(skill => ({
                ...skill,
                proficiencyLevel: Number(savedBySkillId.get(Number(skill.id)).proficiencyLevel)
            }));
        pendingSkills = assessmentSkills.filter(
            skill => !savedBySkillId.has(Number(skill.id))
        );
        renderCompletedSkills();

        skillList.innerHTML = "";

        if (assessmentSkills.length === 0) {
            assessmentForm.hidden = true;
            assessmentStatus.hidden = false;
            assessmentStatus.textContent =
                "No assessment skills are available for this career role.";
            updateProgress();
            return;
        }

        if (pendingSkills.length === 0) {
            assessmentForm.hidden = true;
            assessmentStatus.hidden = false;
            assessmentStatus.textContent = "All skills completed!";
            updateProgress();
            return;
        }

        assessmentForm.hidden = false;
        assessmentStatus.hidden = true;

        pendingSkills.forEach((skill, index) => {

            const card = document.createElement("article");
            card.className = "assessment-skill-card";

            const cardTop = document.createElement("div");
            cardTop.className = "assessment-card-top";

            const number = document.createElement("span");
            number.className = "assessment-skill-number";
            number.textContent = String(index + 1).padStart(2, "0");

            const requiredBadge = document.createElement("span");
            requiredBadge.className = "required-level-badge";
            requiredBadge.textContent =
                `Target ${skill.requiredLevel}/5`;

            cardTop.append(number, requiredBadge);

            const title = document.createElement("h3");
            title.textContent = skill.name;

            const description = document.createElement("p");
            description.className = "assessment-skill-description";
            description.textContent =
                "How comfortable are you with this skill?";

            const optionsContainer = document.createElement("div");
            optionsContainer.className = "skill-level-options";

            optionsContainer.setAttribute(
                "role",
                "radiogroup"
            );

            optionsContainer.setAttribute(
                "aria-label",
                `Select your level for ${skill.name}`
            );

            const selectedHint = document.createElement("div");
            selectedHint.className = "selected-level-hint";
            selectedHint.textContent = "No level selected";

            levelOptions.forEach(level => {

                const label = document.createElement("label");
                label.className = "level-card";

                const radio = document.createElement("input");
                radio.type = "radio";
                radio.name = `skill-${skill.id}`;
                radio.value = level.value;
                radio.required = true;

                const number = document.createElement("span");
                number.className = "level-number";
                number.textContent =
                    String(level.value).padStart(2, "0");

                const content = document.createElement("span");
                content.className = "level-content";

                const levelName = document.createElement("strong");
                levelName.textContent = level.name;

                const levelDescription = document.createElement("small");
                levelDescription.textContent = level.description;

                content.append(levelName, levelDescription);

                const check = document.createElement("span");
                check.className = "level-check";
                check.textContent = "✓";

                label.append(
                    radio,
                    number,
                    content,
                    check
                );

                radio.addEventListener("change", () => {

                    selectedHint.textContent =
                        `Selected: ${level.name}`;

                    updateProgress();

                });

                optionsContainer.appendChild(label);
            });

            card.append(
                cardTop,
                title,
                description,
                optionsContainer,
                selectedHint
            );

            skillList.appendChild(card);
        });

        updateProgress();

    } catch (error) {
        console.error("Assessment loading error:", error);

        skillList.textContent =
            "Unable to load assessment. Please check whether the backend is running.";
    }
}


function renderCompletedSkills() {
    completedSkillList.innerHTML = "";
    completedSkillsSection.hidden = completedSkills.length === 0;

    completedSkills.forEach(skill => {
        const card = document.createElement("article");
        card.className = "assessment-skill-card";
        card.style.padding = "16px 20px";

        const title = document.createElement("strong");
        title.textContent = skill.name;
        title.style.color = "#f0f1ff";

        const score = document.createElement("span");
        score.className = "required-level-badge";
        score.textContent = `Assessed level: ${skill.proficiencyLevel}/5`;

        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.alignItems = "center";
        row.style.gap = "12px";
        row.append(title, score);
        card.appendChild(row);
        completedSkillList.appendChild(card);
    });
}

function updateProgress() {

    const selectedCount = pendingSkills.filter(skill => {

        return document.querySelector(
            `input[name="skill-${skill.id}"]:checked`
        );

    }).length;

    const total = assessmentSkills.length;

    const completedCount = completedSkills.length + selectedCount;
    const percentage = total > 0
        ? Math.round((completedCount / total) * 100)
        : 0;

    progressText.textContent = `${completedCount} of ${total} skills completed`;

    progressPercent.textContent = `${percentage}%`;

    progressBar.style.width = `${percentage}%`;

    submitButton.disabled = selectedCount !== pendingSkills.length;

    submitButton.classList.toggle(
        "assessment-submit-disabled",
        selectedCount !== pendingSkills.length
    );
}


assessmentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (pendingSkills.length === 0) {
        alert("No skills are available to submit.");
        return;
    }

    const incomplete = pendingSkills.find(skill => {

        return !document.querySelector(
            `input[name="skill-${skill.id}"]:checked`
        );

    });

    if (incomplete) {
        alert(`Please select your level for ${incomplete.name}.`);
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Saving your assessment...";

    try {

        for (const skill of pendingSkills) {

            const selectedLevel = document.querySelector(
                `input[name="skill-${skill.id}"]:checked`
            );

            if (!selectedLevel) {
                throw new Error(
                    `Please select your level for ${skill.name}.`
                );
            }

            const proficiencyLevel = Number(selectedLevel.value);

            const response = await fetch(
                `${API_BASE}/student-skills`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        studentId: student.id,
                        skillId: skill.id,
                        proficiencyLevel: proficiencyLevel
                    })
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Could not save ${skill.name}.`
                );
            }
        }

        await loadAssessment();

    } catch (error) {

        console.error("Assessment submission error:", error);

        alert(
            error.message ||
            "Could not submit assessment. Please try again."
        );

        submitButton.disabled = false;
        await loadAssessment();
        submitButton.textContent = "Submit Assessment →";
    }

});


loadAssessment();
