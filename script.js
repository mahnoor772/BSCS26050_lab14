
// BLACKBOARD LMS - JAVASCRIPT

// 1. COURSE INFORMATION

const courses = [
    {
        id: 1,
        title: "HTML Fundamentals",
        description: "Learn how to create website structures using HTML.",
        lessons: [
            "Introduction to HTML",
            "Headings and Paragraphs",
            "Links and Images",
            "Lists and Tables",
            "HTML Forms"
        ]
    },
    {
        id: 2,
        title: "CSS Web Design",
        description: "Learn how to style websites using CSS.",
        lessons: [
            "Introduction to CSS",
            "Colors and Fonts",
            "CSS Selectors",
            "Flexbox and Grid",
            "Responsive Design"
        ]
    },
    {
        id: 3,
        title: "JavaScript Essentials",
        description: "Learn programming and website interaction.",
        lessons: [
            "Introduction to JavaScript",
            "Variables",
            "Functions",
            "Events",
            "DOM Manipulation"
        ]
    },
    {
        id: 4,
        title: "UI/UX Design",
        description: "Learn modern user interface and user experience design.",
        lessons: [
            "Introduction to UI/UX",
            "Design Principles",
            "Wireframes",
            "Color Theory",
            "Prototyping"
        ]
    }
];


// 2. ASSIGNMENT INFORMATION

const defaultAssignments = [
    {
        id: 1,
        title: "Create an HTML Profile Page",
        course: "HTML Fundamentals",
        due: "22 December 2026",
        status: "Pending"
    },
    {
        id: 2,
        title: "Design a Website Using CSS",
        course: "CSS Web Design",
        due: "25 December 2026",
        status: "Pending"
    },
    {
        id: 3,
        title: "Create a JavaScript Button",
        course: "JavaScript Essentials",
        due: "28 December 2026",
        status: "Submitted"
    }
];


// 3. GET HTML ELEMENTS

const authScreen = document.getElementById("authScreen");
const app = document.getElementById("app");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authMessage = document.getElementById("authMessage");


// 4. SWITCH BETWEEN LOGIN AND REGISTER

document.getElementById("showRegister").addEventListener("click", function(event) {
    event.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    document.getElementById("authTitle").textContent =
        "Create Your Account";

    authMessage.textContent = "";
});

document.getElementById("showLogin").addEventListener("click", function(event) {
    event.preventDefault();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    document.getElementById("authTitle").textContent =
        "Welcome Back";

    authMessage.textContent = "";
});


// 5. STUDENT REGISTRATION

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        authMessage.textContent = "This email is already registered.";
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    authMessage.style.color = "green";
    authMessage.textContent = "Registration successful! Please login.";

    registerForm.reset();

    setTimeout(function() {

        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");

        document.getElementById("authTitle").textContent =
            "Welcome Back";

        authMessage.textContent = "";

    }, 1000);

});


// 6. STUDENT LOGIN

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(function(item) {
        return item.email === email && item.password === password;
    });

    if (user) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        openDashboard(user);

    } else {

        authMessage.style.color = "red";
        authMessage.textContent =
            "Invalid email or password. Please register first.";

    }

});


// 7. OPEN STUDENT DASHBOARD

function openDashboard(user) {

    authScreen.classList.add("hidden");
    app.classList.remove("hidden");

    document.getElementById("studentName").textContent =
        user.name;

    document.getElementById("profileName").textContent =
        user.name;

    document.getElementById("profileEmail").textContent =
        user.email;

    updateDashboard();

    showPage("dashboard");

}


// 8. NAVIGATION BETWEEN SECTIONS

const navButtons = document.querySelectorAll(".nav-btn");

navButtons.forEach(function(button) {

    if (button.dataset.page) {

        button.addEventListener("click", function() {

            showPage(button.dataset.page);

        });

    }

});


function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {

        page.classList.add("hidden");

    });

    const selectedPage = document.getElementById(pageName + "Page");

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }

    navButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.page === pageName) {
            button.classList.add("active");
        }

    });

    if (pageName === "courses") {
        displayCourses(courses);
    }

    if (pageName === "assignments") {
        displayAssignments();
    }

}


// 9. DISPLAY COURSES

function displayCourses(courseArray) {

    const courseList = document.getElementById("courseList");

    courseList.innerHTML = "";

    if (courseArray.length === 0) {

        courseList.innerHTML = "<p>No courses found.</p>";

        return;

    }

    courseArray.forEach(function(course) {

        const card = document.createElement("div");

        card.className = "course-card";

        card.innerHTML = `
            <h3>${course.title}</h3>

            <p>${course.description}</p>

            <button class="small-btn">
                View Course
            </button>
        `;

        card.querySelector("button").addEventListener("click", function() {
            showCourseDetails(course.id);
        });

        courseList.appendChild(card);

    });

}


// 10. COURSE SEARCH

document.getElementById("courseSearch").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredCourses = courses.filter(function(course) {

        return course.title.toLowerCase().includes(searchValue);

    });

    displayCourses(filteredCourses);

});


// 11. VIEW COURSE DETAILS

function showCourseDetails(courseId) {

    const course = courses.find(function(item) {

        return item.id === courseId;

    });

    const details = document.getElementById("courseDetails");

    const lessonHTML = course.lessons.map(function(lesson, index) {

        return `
            <div class="lesson">
                Lesson ${index + 1}: ${lesson}
            </div>
        `;

    }).join("");

    details.innerHTML = `
        <div class="detail-card">

            <h1>${course.title}</h1>

            <p>${course.description}</p>

            <h3>Course Lessons</h3>

            ${lessonHTML}

        </div>
    `;

    showPage("courseDetail");

}


// 12. RETURN TO COURSE LIST

document.querySelector("[data-back='courses']").addEventListener("click", function() {

    showPage("courses");

});


// 13. GET ASSIGNMENTS FROM BROWSER STORAGE

function getAssignments() {

    const saved = localStorage.getItem("assignments");

    return saved ? JSON.parse(saved) : defaultAssignments;

}


// 14. DISPLAY ASSIGNMENTS

function displayAssignments() {

    const assignmentList = document.getElementById("assignmentList");

    const assignments = getAssignments();

    assignmentList.innerHTML = "";

    assignments.forEach(function(assignment) {

        const item = document.createElement("div");

        item.className = "assignment-item";

        item.innerHTML = `
            <div>
                <h3>${assignment.title}</h3>

                <p>${assignment.course}</p>

                <p>Due: ${assignment.due}</p>
            </div>

            <span class="status ${assignment.status === "Submitted" ? "submitted" : ""}">
                ${assignment.status}
            </span>

            ${
                assignment.status === "Pending"
                ? `<button class="submit-btn">Submit</button>`
                : ""
            }
        `;

        const submitButton = item.querySelector(".submit-btn");

        if (submitButton) {

            submitButton.addEventListener("click", function() {

                submitAssignment(assignment.id);

            });

        }

        assignmentList.appendChild(item);

    });

}


// 15. SUBMIT AN ASSIGNMENT

function submitAssignment(assignmentId) {

    const assignments = getAssignments();

    const updatedAssignments = assignments.map(function(assignment) {

        if (assignment.id === assignmentId) {

            assignment.status = "Submitted";

        }

        return assignment;

    });

    localStorage.setItem(
        "assignments",
        JSON.stringify(updatedAssignments)
    );

    displayAssignments();

    updateDashboard();

    alert("Assignment submitted successfully!");

}


// 16. UPDATE DASHBOARD STATISTICS

function updateDashboard() {

    const assignments = getAssignments();

    const total = assignments.length;

    const submitted = assignments.filter(function(assignment) {

        return assignment.status === "Submitted";

    }).length;

    document.getElementById("totalAssignments").textContent = total;

    document.getElementById("submittedAssignments").textContent = submitted;

}


// 17. LOGOUT

document.getElementById("logoutButton").addEventListener("click", function() {

    localStorage.removeItem("currentUser");

    app.classList.add("hidden");

    authScreen.classList.remove("hidden");

    loginForm.reset();

    registerForm.reset();

    loginForm.classList.remove("hidden");

    registerForm.classList.add("hidden");

    document.getElementById("authTitle").textContent =
        "Welcome Back";

    authMessage.textContent = "";

});


// 18. SAVE DEFAULT ASSIGNMENTS

if (!localStorage.getItem("assignments")) {

    localStorage.setItem(
        "assignments",
        JSON.stringify(defaultAssignments)
    );

}


// 19. KEEP THE STUDENT LOGGED IN AFTER REFRESH

const savedUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (savedUser) {

    openDashboard(savedUser);

}
