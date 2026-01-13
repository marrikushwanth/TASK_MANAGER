const API_URL = "http://127.0.0.1:5000";

function addTask() {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!title || !description) {
        alert("Please enter title and description");
        return;
    }

    fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, description })
    })
    .then(() => {
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        loadTasks();
    })
    .catch(err => console.error(err));
}

function loadTasks() {
    const pending = document.getElementById("pendingTasks");
    const completed = document.getElementById("completedTasks");

    pending.innerHTML = "";
    completed.innerHTML = "";

    // Fetch pending tasks
    fetch(`${API_URL}/tasks?status=pending`)
        .then(res => res.json())
        .then(tasks => {
            tasks.forEach(task => {
                const li = document.createElement("li");
                li.innerHTML = `<strong>${task.title}</strong><br><small>${task.description}</small>`;

                const btn = document.createElement("button");
                btn.innerText = "Complete";
                btn.className = "complete-btn";
                btn.onclick = () => completeTask(task.id);

                li.appendChild(btn);
                pending.appendChild(li);
            });
        });

    // Fetch completed tasks
    fetch(`${API_URL}/tasks?status=completed`)
        .then(res => res.json())
        .then(tasks => {
            tasks.forEach(task => {
                const li = document.createElement("li");
                li.innerHTML = `<strong>${task.title}</strong><br><small>${task.description}</small>`;
                completed.appendChild(li);
            });
        });
}


function completeTask(id) {
    fetch(`${API_URL}/tasks/${id}/complete`, {
        method: "PUT"
    })
    .then(() => loadTasks());
}

loadTasks();
