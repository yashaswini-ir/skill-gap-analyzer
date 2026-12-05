
const registerForm = document.getElementById("registerForm");
const registerButton = document.getElementById("registerButton");
const registerMessage = document.getElementById("registerMessage");

registerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        college: document.getElementById("college").value.trim(),
        department: document.getElementById("branch").value,
        yearOfStudy: Number(document.getElementById("year").value)
    };

    if (
        !student.name ||
        !student.email ||
        !student.college ||
        !student.department ||
        !student.yearOfStudy
    ) {
        registerMessage.textContent = "Please complete all fields.";
        registerMessage.className = "register-message-status error";
        return;
    }

    registerButton.disabled = true;
    registerButton.innerHTML = "<span>Creating your account...</span>";

    registerMessage.textContent = "";

    try {

        const response = await fetch("http://localhost:8080/api/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            throw new Error("Registration failed. Please try again.");
        }

        const savedStudent = await response.json();

        localStorage.setItem("student", JSON.stringify(savedStudent));

        registerMessage.textContent = "Registration successful! Redirecting...";
        registerMessage.className = "register-message-status success";

        registerButton.innerHTML = "<span>Success ✓</span>";

        setTimeout(() => {
            window.location.href = "roles.html";
        }, 1000);

    } catch (error) {

        console.error("Registration error:", error);

        registerMessage.textContent =
            "Registration failed. Check whether the backend is running.";

        registerMessage.className = "register-message-status error";

        registerButton.disabled = false;
        registerButton.innerHTML =
            '<span>Start My Journey</span><span class="button-arrow">→</span>';
    }

});
