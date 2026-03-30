const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");
const tableContainer = document.getElementById("tableContainer");

const API_URL = "https://jsonplaceholder.typicode.com/todos/";

loadBtn.addEventListener("click", async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to fetch data from API.");
        const data = await response.json();
        renderTable(data);
    } catch (err) {
        console.error(err);
        tableContainer.innerHTML = "<p style='color:red;'>Error fetching data. See console for details.</p>";
    }
});

clearBtn.addEventListener("click", () => {
    tableContainer.innerHTML = "";
});

function renderTable(data) {
    tableContainer.innerHTML = "";

    const table = document.createElement("table");

    // Table Header
    const headers = ["User ID", "Task ID", "Title", "Status"];
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    headers.forEach(text => {
        const th = document.createElement("th");
        th.textContent = text;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Table Body
    const tbody = document.createElement("tbody");
    data.forEach(task => {
        const row = document.createElement("tr");

        const cells = [
            task.userId,
            task.id,
            task.title,
            task.completed ? "Completed" : "Not Completed"
        ];

        cells.forEach((value, i) => {
            const td = document.createElement("td");
            td.textContent = value;

            if (i === 3) { 
                td.className = task.completed ? "completed" : "not-completed"; 
                td.style.textAlign = "center";
            }

            row.appendChild(td);
        });

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    tableContainer.appendChild(table);
}