
// CAREER ROADMAP DATABASE

const careerData = {

    developer: {
        title: "Software Developer",
        phases: [
            {
                name: "Programming Fundamentals",
                duration: "Month 1-2",
                tasks: [
                    "Learn Python or Java",
                    "Understand variables and data types",
                    "Learn loops and conditional statements",
                    "Practice functions and arrays",
                    "Solve beginner coding problems"
                ]
            },
            {
                name: "Data Structures & Algorithms",
                duration: "Month 3-4",
                tasks: [
                    "Learn Arrays and Strings",
                    "Understand Linked Lists and Stacks",
                    "Study Trees and Graphs",
                    "Learn Sorting and Searching",
                    "Practice coding problems on LeetCode"
                ]
            },
            {
                name: "Database & Backend",
                duration: "Month 5-6",
                tasks: [
                    "Learn SQL and MySQL",
                    "Understand DBMS concepts",
                    "Learn Git and GitHub",
                    "Learn REST APIs",
                    "Build a backend project"
                ]
            },
            {
                name: "Projects & Placements",
                duration: "Month 7-8",
                tasks: [
                    "Build a Student Management System",
                    "Create a full-stack application",
                    "Practice aptitude and reasoning",
                    "Prepare your resume",
                    "Practice technical interviews"
                ]
            }
        ]
    },

    aiml: {
        title: "AI / Machine Learning Engineer",
        phases: [
            {
                name: "Python & Mathematics",
                duration: "Month 1-2",
                tasks: [
                    "Learn Python programming",
                    "Understand NumPy and Pandas",
                    "Learn Linear Algebra basics",
                    "Study Probability and Statistics",
                    "Practice Python problems"
                ]
            },
            {
                name: "Machine Learning",
                duration: "Month 3-4",
                tasks: [
                    "Understand Supervised Learning",
                    "Learn Unsupervised Learning",
                    "Study Regression and Classification",
                    "Learn Scikit-learn",
                    "Build a prediction model"
                ]
            },
            {
                name: "Deep Learning & AI",
                duration: "Month 5-6",
                tasks: [
                    "Understand Neural Networks",
                    "Learn TensorFlow or PyTorch",
                    "Study Computer Vision",
                    "Explore Natural Language Processing",
                    "Understand Generative AI basics"
                ]
            },
            {
                name: "AI Projects & Career",
                duration: "Month 7-8",
                tasks: [
                    "Build an AI chatbot",
                    "Create an image classification project",
                    "Learn model deployment",
                    "Upload projects to GitHub",
                    "Prepare your AI resume"
                ]
            }
        ]
    },

    data: {
        title: "Data Analyst",
        phases: [
            {
                name: "Excel & Statistics",
                duration: "Month 1-2",
                tasks: [
                    "Learn Excel fundamentals",
                    "Practice Excel formulas",
                    "Learn Pivot Tables",
                    "Study basic statistics",
                    "Understand data cleaning"
                ]
            },
            {
                name: "SQL & Python",
                duration: "Month 3-4",
                tasks: [
                    "Learn SQL queries",
                    "Practice Joins and Subqueries",
                    "Learn Python basics",
                    "Explore Pandas and NumPy",
                    "Practice data manipulation"
                ]
            },
            {
                name: "Data Visualization",
                duration: "Month 5-6",
                tasks: [
                    "Learn Power BI",
                    "Understand data visualization",
                    "Create interactive dashboards",
                    "Learn basic DAX",
                    "Analyze real-world datasets"
                ]
            },
            {
                name: "Portfolio & Jobs",
                duration: "Month 7-8",
                tasks: [
                    "Build a sales dashboard",
                    "Create a data analytics project",
                    "Publish projects on GitHub",
                    "Prepare your resume",
                    "Practice interview questions"
                ]
            }
        ]
    },

    cyber: {
        title: "Cybersecurity Engineer",
        phases: [
            {
                name: "Computer Fundamentals",
                duration: "Month 1-2",
                tasks: [
                    "Learn computer networking",
                    "Understand TCP/IP",
                    "Learn Linux commands",
                    "Study operating systems",
                    "Understand basic security concepts"
                ]
            },
            {
                name: "Cybersecurity Basics",
                duration: "Month 3-4",
                tasks: [
                    "Understand encryption",
                    "Learn authentication methods",
                    "Study network security",
                    "Understand common web vulnerabilities",
                    "Explore ethical hacking concepts"
                ]
            },
            {
                name: "Practical Security",
                duration: "Month 5-6",
                tasks: [
                    "Practice Linux administration",
                    "Learn Wireshark basics",
                    "Explore Burp Suite in legal labs",
                    "Practice on TryHackMe",
                    "Study security monitoring"
                ]
            },
            {
                name: "Projects & Certification",
                duration: "Month 7-8",
                tasks: [
                    "Build a basic security monitoring project",
                    "Complete legal cybersecurity labs",
                    "Study incident response",
                    "Prepare a cybersecurity portfolio",
                    "Explore entry-level certifications"
                ]
            }
        ]
    },

    web: {
        title: "Web Developer",
        phases: [
            {
                name: "Frontend Fundamentals",
                duration: "Month 1-2",
                tasks: [
                    "Learn HTML",
                    "Learn CSS",
                    "Understand Flexbox and Grid",
                    "Learn JavaScript fundamentals",
                    "Build a personal portfolio page"
                ]
            },
            {
                name: "Advanced Frontend",
                duration: "Month 3-4",
                tasks: [
                    "Learn DOM manipulation",
                    "Understand JavaScript ES6",
                    "Learn asynchronous JavaScript",
                    "Explore React.js",
                    "Build interactive websites"
                ]
            },
            {
                name: "Backend Development",
                duration: "Month 5-6",
                tasks: [
                    "Learn Node.js",
                    "Understand Express.js",
                    "Learn MongoDB or MySQL",
                    "Understand REST APIs",
                    "Build a login system"
                ]
            },
            {
                name: "Deployment & Portfolio",
                duration: "Month 7-8",
                tasks: [
                    "Build a full-stack project",
                    "Learn Git and GitHub",
                    "Deploy your website",
                    "Create your developer portfolio",
                    "Prepare for interviews"
                ]
            }
        ]
    }
};


// LOAD SAVED PROGRESS

let completedTasks = JSON.parse(
    localStorage.getItem("careerProgress") || "{}"
);


// GENERATE ROADMAP

function generateRoadmap() {

    const name = document.getElementById("studentName").value.trim();
    const career = document.getElementById("career").value;
    const level = document.getElementById("level").value;
    const hours = document.getElementById("hours").value;

    if (!career) {
        alert("Please select your career first!");
        return;
    }

    const selected = careerData[career];

    document.getElementById("roadmapTitle").innerText =
        (name ? name + "'s " : "Your ") + selected.title + " Roadmap";

    document.getElementById("roadmapSubtitle").innerText =
        "Skill level: " + level.toUpperCase() +
        " | Daily learning: " + hours + " hours";

    const content = document.getElementById("roadmapContent");

    content.innerHTML = "";

    selected.phases.forEach((phase, index) => {

        const card = document.createElement("div");
        card.className = "phase-card";

        const header = document.createElement("div");
        header.className = "phase-header";

        const number = document.createElement("div");
        number.className = "phase-number";
        number.textContent = "0" + (index + 1);

        const heading = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = phase.name;

        const duration = document.createElement("p");
        duration.textContent = "◷ " + phase.duration;

        heading.append(title, duration);
        header.append(number, heading);
        card.append(header);

        phase.tasks.forEach((task, taskIndex) => {

            const taskId = career + "-" + index + "-" + taskIndex;

            const row = document.createElement("label");
            row.className = "task";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = !!completedTasks[taskId];

            const taskName = document.createElement("span");
            taskName.textContent = task;

            if (checkbox.checked) {
                row.classList.add("completed");
            }

            checkbox.addEventListener("change", () => {

                completedTasks[taskId] = checkbox.checked;

                localStorage.setItem(
                    "careerProgress",
                    JSON.stringify(completedTasks)
                );

                row.classList.toggle(
                    "completed",
                    checkbox.checked
                );

                updateProgress();
            });

            row.append(checkbox, taskName);
            card.append(row);

        });

        content.append(card);

    });

    // Save selected career
    localStorage.setItem("selectedCareer", career);
    localStorage.setItem("studentName", name);
    localStorage.setItem("selectedLevel", level);
    localStorage.setItem("selectedHours", hours);

    updateProgress();

    document.getElementById("roadmap").scrollIntoView({
        behavior: "smooth"
    });
}


// UPDATE PROGRESS

function updateProgress() {

    const career = localStorage.getItem("selectedCareer");

    if (!career || !careerData[career]) {
        return;
    }

    const phases = careerData[career].phases;

    let total = 0;
    let completed = 0;

    phases.forEach((phase, index) => {

        phase.tasks.forEach((task, taskIndex) => {

            total++;

            const id = career + "-" + index + "-" + taskIndex;

            if (completedTasks[id]) {
                completed++;
            }

        });

    });

    const percentage = Math.round(
        (completed / total) * 100
    );

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").innerText =
        percentage + "%";

    document.getElementById("progressNumber").innerText =
        percentage + "%";
}


// RESTORE PREVIOUS ROADMAP

window.addEventListener("DOMContentLoaded", () => {

    const savedCareer = localStorage.getItem("selectedCareer");

    if (savedCareer && careerData[savedCareer]) {

        document.getElementById("career").value = savedCareer;

        document.getElementById("studentName").value =
            localStorage.getItem("studentName") || "";

        document.getElementById("level").value =
            localStorage.getItem("selectedLevel") || "beginner";

        document.getElementById("hours").value =
            localStorage.getItem("selectedHours") || "2";

        generateRoadmap();
    }

});
