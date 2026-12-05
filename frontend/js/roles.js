
const API_BASE = "http://localhost:8080/api";

const roleGrid = document.getElementById("roleGrid");
const roleMessage = document.getElementById("roleMessage");
const roleCount = document.getElementById("roleCount");
const roleSearch = document.getElementById("roleSearch");

let availableRoles = [];

const roleDetails = {
    "Software Developer": {
        icon: "⌘",
        description: "Design, develop and maintain software applications and solutions.",
        category: "SOFTWARE DEVELOPMENT"
    },
    "Java Developer": {
        icon: "☕",
        description: "Build applications and backend systems using Java and object-oriented programming.",
        category: "BACKEND DEVELOPMENT"
    },
    "Web Developer": {
        icon: "◇",
        description: "Create and maintain websites and web applications using frontend and backend technologies.",
        category: "WEB TECHNOLOGY"
    },
    "Python Developer": {
        icon: "⌁",
        description: "Develop applications, automate tasks and build solutions using Python.",
        category: "SOFTWARE DEVELOPMENT"
    },
    "Data Analyst": {
        icon: "▥",
        description: "Work with data to identify patterns, generate insights and support decisions.",
        category: "DATA AND ANALYTICS"
    },
    "AI/ML Engineer": {
        icon: "✧",
        description: "Build intelligent systems using machine learning and artificial intelligence techniques.",
        category: "ARTIFICIAL INTELLIGENCE"
    }
};

function createRoleCard(role) {
    const details = roleDetails[role.roleName] || {
        icon: "◇",
        description: "Explore the skills and knowledge required for this career path.",
        category: "CAREER PATH"
    };

    const card = document.createElement("article");
    card.className = "career-role-card";

    const top = document.createElement("div");
    top.className = "career-role-top";

    const icon = document.createElement("div");
    icon.className = "career-role-icon";
    icon.textContent = details.icon;

    const category = document.createElement("span");
    category.className = "career-role-category";
    category.textContent = details.category;

    top.append(icon, category);

    const title = document.createElement("h3");
    title.textContent = role.roleName;

    const description = document.createElement("p");
    description.className = "career-role-description";
    description.textContent = details.description;

    const divider = document.createElement("div");
    divider.className = "career-role-divider";

    const footer = document.createElement("div");
    footer.className = "career-role-footer";

    const footerText = document.createElement("span");
    footerText.textContent = "Explore this career";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "select-role-button";
    button.textContent = "Select Role →";

    button.addEventListener("click", () => {
        selectRole(role.roleName);
    });

    footer.append(footerText, button);
    card.append(top, title, description, divider, footer);

    return card;
}

function renderRoles(searchText = "") {
    roleGrid.innerHTML = "";

    const filteredRoles = availableRoles.filter(role =>
        role.roleName.toLowerCase().includes(searchText.toLowerCase())
    );

    roleCount.textContent =
        `${filteredRoles.length} career role${filteredRoles.length === 1 ? "" : "s"} available`;

    if (filteredRoles.length === 0) {
        roleMessage.textContent = "No career roles match your search.";
        roleMessage.style.display = "block";
        return;
    }

    roleMessage.style.display = "none";

    filteredRoles.forEach(role => {
        roleGrid.appendChild(createRoleCard(role));
    });
}

async function loadRoles() {
    try {
        roleMessage.textContent = "Loading career roles...";
        roleMessage.style.display = "block";

        const response = await fetch(`${API_BASE}/job-roles`);

        if (!response.ok) {
            throw new Error("Unable to fetch job roles.");
        }

        const jobRoles = await response.json();

        if (!Array.isArray(jobRoles)) {
            throw new Error("Invalid career roles response.");
        }

        availableRoles = jobRoles;

        if (availableRoles.length === 0) {
            roleMessage.textContent = "No career roles are available yet.";
            roleCount.textContent = "0 career roles available";
            return;
        }

        renderRoles();

    } catch (error) {
        console.error("Career roles error:", error);
        roleMessage.textContent =
            "Unable to load career roles. Make sure your backend is running.";
        roleCount.textContent = "";
    }
}

async function selectRole(roleName) {
    try {
        const selectedRole = availableRoles.find(
            role => role.roleName === roleName
        );

        if (!selectedRole) {
            alert("This career role is not available.");
            return;
        }

        localStorage.setItem("jobRole", selectedRole.roleName);
        localStorage.setItem("jobRoleId", selectedRole.id);

        window.location.href = "assessment.html";

    } catch (error) {
        console.error("Role selection error:", error);
        alert("Unable to select this career role.");
    }
}

roleSearch.addEventListener("input", () => {
    renderRoles(roleSearch.value.trim());
});

loadRoles();
