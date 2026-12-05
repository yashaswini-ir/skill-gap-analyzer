
const API_BASE = "http://localhost:8080/api";

const student = JSON.parse(localStorage.getItem("student") || "null");
const role = localStorage.getItem("jobRole");
const jobRoleId = Number(localStorage.getItem("jobRoleId"));

const roadmapList = document.getElementById("roadmapList");

const storageKey = `completedSkills_${student?.id}_${jobRoleId}`;

// Skill-specific learning plans and resources
const learningPlans = {
    "Java": {
        topics: ["Java syntax and variables", "Conditions and loops", "Methods and arrays", "Classes and objects", "Exception handling"],
        task: "Build a student marks calculator using Java.",
        resources: [
            ["Oracle Java Tutorials", "https://docs.oracle.com/javase/tutorial/"],
            ["W3Schools Java", "https://www.w3schools.com/java/"],
            ["GeeksforGeeks Java", "https://www.geeksforgeeks.org/java/"]
        ]
    },
    "OOP": {
        topics: ["Classes and objects", "Encapsulation", "Inheritance", "Polymorphism", "Abstraction"],
        task: "Create a library management program using object-oriented programming.",
        resources: [
            ["GeeksforGeeks OOP", "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/"],
            ["Java Tutorials", "https://docs.oracle.com/javase/tutorial/java/concepts/"]
        ]
    },
    "SQL": {
        topics: ["Database fundamentals", "SELECT and WHERE", "INSERT, UPDATE and DELETE", "JOIN operations", "GROUP BY and aggregate functions"],
        task: "Create a student database and write queries to retrieve useful information.",
        resources: [
            ["W3Schools SQL", "https://www.w3schools.com/sql/"],
            ["SQLBolt", "https://sqlbolt.com/"],
            ["GeeksforGeeks SQL", "https://www.geeksforgeeks.org/sql-tutorial/"]
        ]
    },
    "JDBC": {
        topics: ["JDBC architecture", "Database connections", "PreparedStatement", "CRUD operations", "Exception handling"],
        task: "Connect a Java application to MySQL and perform CRUD operations.",
        resources: [
            ["Oracle JDBC Guide", "https://docs.oracle.com/javase/tutorial/jdbc/"],
            ["GeeksforGeeks JDBC", "https://www.geeksforgeeks.org/java-jdbc/"]
        ]
    },
    "Data Structures": {
        topics: ["Arrays and strings", "Linked lists", "Stacks and queues", "Trees", "Searching and sorting"],
        task: "Implement basic data structure operations and test them.",
        resources: [
            ["GeeksforGeeks DSA", "https://www.geeksforgeeks.org/data-structures/"],
            ["VisuAlgo", "https://visualgo.net/en"],
            ["HackerRank", "https://www.hackerrank.com/domains/data-structures"]
        ]
    },
    "Python": {
        topics: ["Python syntax", "Conditions and loops", "Functions", "Lists and dictionaries", "File handling and OOP"],
        task: "Build a small expense tracker using Python.",
        resources: [
            ["Python Official Tutorial", "https://docs.python.org/3/tutorial/"],
            ["W3Schools Python", "https://www.w3schools.com/python/"],
            ["freeCodeCamp", "https://www.freecodecamp.org/learn/"]
        ]
    },
    "C++": {
        topics: ["C++ syntax", "Conditions and loops", "Functions", "Arrays and strings", "Pointers and OOP"],
        task: "Build a student record program using C++.",
        resources: [
            ["LearnCpp", "https://www.learncpp.com/"],
            ["W3Schools C++", "https://www.w3schools.com/cpp/"],
            ["GeeksforGeeks C++", "https://www.geeksforgeeks.org/c-plus-plus/"]
        ]
    },
    "HTML": {
        topics: ["HTML structure", "Text and links", "Forms", "Tables", "Semantic elements"],
        task: "Create a structured personal portfolio webpage.",
        resources: [
            ["MDN HTML", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
            ["W3Schools HTML", "https://www.w3schools.com/html/"],
            ["freeCodeCamp", "https://www.freecodecamp.org/learn/"]
        ]
    },
    "CSS": {
        topics: ["Selectors", "Box model", "Flexbox", "Grid", "Responsive design"],
        task: "Design a responsive portfolio webpage.",
        resources: [
            ["MDN CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
            ["Flexbox Froggy", "https://flexboxfroggy.com/"],
            ["W3Schools CSS", "https://www.w3schools.com/css/"]
        ]
    },
    "JavaScript": {
        topics: ["Variables and data types", "Functions", "Arrays and objects", "DOM manipulation", "Events and fetch"],
        task: "Build an interactive task tracker.",
        resources: [
            ["MDN JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
            ["JavaScript.info", "https://javascript.info/"],
            ["freeCodeCamp", "https://www.freecodecamp.org/learn/"]
        ]
    },
    "React": {
        topics: ["Components", "JSX", "Props", "State and events", "Hooks"],
        task: "Build a small React dashboard.",
        resources: [
            ["React Official Learn", "https://react.dev/learn"],
            ["W3Schools React", "https://www.w3schools.com/react/"]
        ]
    },
    "APIs": {
        topics: ["HTTP basics", "REST principles", "GET and POST", "JSON handling", "API error handling"],
        task: "Build an application that consumes a REST API.",
        resources: [
            ["MDN HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP"],
            ["Postman Learning Center", "https://learning.postman.com/"]
        ]
    },
    "Django": {
        topics: ["Django setup", "URLs and views", "Templates", "Models", "Forms and database operations"],
        task: "Build a basic Django student management application.",
        resources: [
            ["Django Official Tutorial", "https://docs.djangoproject.com/en/stable/intro/tutorial01/"],
            ["W3Schools Django", "https://www.w3schools.com/django/"]
        ]
    },
    "Excel": {
        topics: ["Worksheets and formatting", "Formulas", "Sorting and filtering", "Charts", "Pivot tables"],
        task: "Analyze a student performance dataset.",
        resources: [
            ["Microsoft Excel Help", "https://support.microsoft.com/excel"],
            ["GCFGlobal Excel", "https://edu.gcfglobal.org/en/excel/"]
        ]
    },
    "Statistics": {
        topics: ["Mean, median and mode", "Variance and standard deviation", "Probability", "Distributions", "Correlation"],
        task: "Analyze a dataset and explain its statistical patterns.",
        resources: [
            ["Khan Academy Statistics", "https://www.khanacademy.org/math/statistics-probability"],
            ["StatQuest", "https://statquest.org/"]
        ]
    },
    "Power BI": {
        topics: ["Importing data", "Data cleaning", "Data modelling", "Visualizations", "Dashboard creation"],
        task: "Create a dashboard from a sample sales dataset.",
        resources: [
            ["Microsoft Learn Power BI", "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/"],
            ["Power BI Documentation", "https://learn.microsoft.com/en-us/power-bi/"]
        ]
    },
    "Mathematics": {
        topics: ["Algebra fundamentals", "Functions", "Linear algebra basics", "Probability", "Calculus fundamentals"],
        task: "Solve practical mathematical problems used in machine learning.",
        resources: [
            ["Khan Academy", "https://www.khanacademy.org/math"],
            ["3Blue1Brown", "https://www.3blue1brown.com/"]
        ]
    },
    "Machine Learning": {
        topics: ["Machine learning basics", "Data preprocessing", "Supervised learning", "Model evaluation", "Unsupervised learning"],
        task: "Build and evaluate a simple prediction model.",
        resources: [
            ["Google Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course"],
            ["Scikit-learn Tutorials", "https://scikit-learn.org/stable/tutorial/index.html"],
            ["Kaggle Learn", "https://www.kaggle.com/learn"]
        ]
    }
};

let roadmapSkills = [];
let completedSkills = [];
let savingSkills = new Set();

function getPlan(skillName) {
    return learningPlans[skillName] || {
        topics: [
            `${skillName} fundamentals`,
            `Important ${skillName} concepts`,
            `${skillName} practical exercises`,
            `${skillName} project work`
        ],
        task: `Build a practical project using ${skillName}.`,
        resources: [
            ["GeeksforGeeks", "https://www.geeksforgeeks.org/"],
            ["freeCodeCamp", "https://www.freecodecamp.org/"]
        ]
    };
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function createRoadmapCard(item, index) {
    const current = Number(item.studentLevel) || 0;
    const required = Number(item.requiredLevel) || 5;
    const gap = Math.max(0, required - current);
    const plan = getPlan(item.skillName);

    const card = createElement("article", "roadmap-item");

    const top = createElement("div", "roadmap-card-top");

    const number = createElement("span", "roadmap-step", `STEP ${index + 1}`);
    const badge = createElement(
        "span",
        "roadmap-gap-badge",
        item.status === "Missing" ? "Not started" : `${gap} levels to improve`
    );

    top.append(number, badge);

    const heading = createElement("h3", "roadmap-skill-title", item.skillName);

    const level = createElement(
        "p",
        "roadmap-level",
        `Current level: ${current}/5  →  Target level: ${required}/5`
    );

    const description = createElement(
        "p",
        "roadmap-description",
        current === 0
            ? `Start with the fundamentals of ${item.skillName}.`
            : `Build on your existing knowledge and strengthen your ${item.skillName} skills.`
    );

    const topicsHeading = createElement("h4", "roadmap-subheading", "Learning objectives");

    const topicList = createElement("ol", "roadmap-topics");

    plan.topics.forEach(topic => {
        topicList.appendChild(createElement("li", "", topic));
    });

    const projectHeading = createElement("h4", "roadmap-subheading", "Practical project");

    const project = createElement("p", "roadmap-project", plan.task);

    const resourceHeading = createElement("h4", "roadmap-subheading", "Recommended learning platforms");

    const resources = createElement("div", "roadmap-resources");

    plan.resources.forEach(([name, url]) => {
        const link = createElement("a", "roadmap-resource-link", name);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        resources.appendChild(link);
    });

    const completionArea = createElement("div", "roadmap-completion");

    const checkbox = createElement("input", "roadmap-check");
    checkbox.type = "checkbox";
    checkbox.checked = completedSkills.includes(item.skillName);
    checkbox.disabled = savingSkills.has(item.skillName) || current >= required;

    const label = createElement(
        "label",
        "roadmap-completion-label",
        current >= required
            ? "Required proficiency already achieved"
            : "I have completed this learning plan"
    );

    const completionButton = createElement(
        "button",
        "roadmap-complete-button",
        "Confirm completion"
    );

    completionButton.type = "button";
    completionButton.disabled = current >= required || savingSkills.has(item.skillName);

    checkbox.addEventListener("change", () => {
        completionButton.disabled = !checkbox.checked || savingSkills.has(item.skillName);
    });

    completionButton.addEventListener("click", () => {
        if (checkbox.checked) {
            completeSkill(item, completionButton);
        }
    });

    completionArea.append(checkbox, label, completionButton);

    card.append(
        top,
        heading,
        level,
        description,
        topicsHeading,
        topicList,
        projectHeading,
        project,
        resourceHeading,
        resources,
        completionArea
    );

    return card;
}

async function completeSkill(item, button) {
    const current = Number(item.studentLevel) || 0;
    const required = Number(item.requiredLevel) || 5;

    if (current >= required) {
        alert("You have already reached the required level for this skill.");
        return;
    }

    const confirmed = confirm(
        `Have you completed the learning objectives and practical project for ${item.skillName}?\n\nYour recorded proficiency will be updated from ${current}/5 to ${required}/5.`
    );

    if (!confirmed) {
        button.disabled = false;
        return;
    }

    try {
        savingSkills.add(item.skillName);
        button.disabled = true;
        button.textContent = "Saving...";

        const skillsResponse = await fetch(`${API_BASE}/skills`);

        if (!skillsResponse.ok) {
            throw new Error("Unable to retrieve skill information.");
        }

        const skills = await skillsResponse.json();

        const skill = skills.find(
            s => s.skillName === item.skillName
        );

        if (!skill) {
            throw new Error(`Skill ${item.skillName} was not found.`);
        }

        const saveResponse = await fetch(`${API_BASE}/student-skills`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                studentId: student.id,
                skillId: skill.id,
                proficiencyLevel: required
            })
        });

        if (!saveResponse.ok) {
            throw new Error("Unable to save your updated skill level.");
        }

        completedSkills.push(item.skillName);
        localStorage.setItem(storageKey, JSON.stringify(completedSkills));

        alert(`${item.skillName} proficiency has been updated successfully!`);

        await loadRoadmap();

    } catch (error) {
        console.error("Skill update error:", error);
        alert(error.message || "Unable to update your skill.");
        button.disabled = false;
        button.textContent = "Try again";
    } finally {
        savingSkills.delete(item.skillName);
    }
}

function updateProgress() {
    const total = roadmapSkills.length;
    const completed = roadmapSkills.filter(
        item => Number(item.studentLevel) >= Number(item.requiredLevel)
    ).length;

    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 100;

    document.getElementById("totalSkills").textContent = total;
    document.getElementById("completedCount").textContent = completed;
    document.getElementById("completionText").textContent = `${percentage}% Completed`;

    document.getElementById("roadmapProgress").style.width = `${percentage}%`;

    document.getElementById("progressDescription").textContent =
        total === 0
            ? "All assessed skills meet the selected career requirements."
            : `${completed} out of ${total} assessed skills meet the required proficiency.`;
}

async function loadRoadmap() {
    try {
        if (!student?.id || !jobRoleId) {
            alert("Student information is missing. Please register again.");
            window.location.href = "index.html";
            return;
        }

        const response = await fetch(
            `${API_BASE}/skill-gap?studentId=${student.id}&jobRoleId=${jobRoleId}`
        );

        if (!response.ok) {
            throw new Error("Unable to load skill gap data.");
        }

        const report = await response.json();

        document.getElementById("roadmapRole").textContent =
            `${role || "Your Career"} · Personalized Learning Path`;

        roadmapSkills = report.filter(
            item => Number(item.studentLevel || 0) < Number(item.requiredLevel || 5)
        );

        roadmapSkills.sort((a, b) => {
            const gapA = Number(a.requiredLevel || 5) - Number(a.studentLevel || 0);
            const gapB = Number(b.requiredLevel || 5) - Number(b.studentLevel || 0);
            return gapB - gapA;
        });

        roadmapList.innerHTML = "";

        if (roadmapSkills.length === 0) {
            roadmapList.appendChild(
                createElement(
                    "div",
                    "roadmap-success",
                    "Excellent! All assessed skills meet the required proficiency for your selected career."
                )
            );
        } else {
            roadmapSkills.forEach((item, index) => {
                roadmapList.appendChild(createRoadmapCard(item, index));
            });
        }

        updateProgress();

    } catch (error) {
        console.error("Roadmap error:", error);
        roadmapList.textContent =
            "Unable to load your roadmap. Check whether the backend is running.";
    }
}

loadRoadmap();
