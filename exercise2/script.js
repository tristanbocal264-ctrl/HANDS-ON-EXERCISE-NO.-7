const inputs = {
    firstName: document.getElementById("firstName"),
    middleName: document.getElementById("middleName"),
    lastName: document.getElementById("lastName"),
    age: document.getElementById("age")
};

const buttons = {
    insertUpdate: document.getElementById("insertUpdateBtn"),
    clearFields: document.getElementById("clearFieldsBtn"),
    clearRecords: document.getElementById("clearRecordsBtn"),
    save: document.getElementById("saveBtn")
};

const sortCriteria = document.getElementById("sortCriteria");
const sortOrder = document.getElementById("sortOrder");
const recordsTable = document.getElementById("recordsTable");
const status = document.getElementById("status");

let records = JSON.parse(localStorage.getItem("records")) || [];

function renderTable() {
    recordsTable.innerHTML = "";

    if (!records.length) {
        status.style.display = "block";
        status.textContent = "No Records...";
        return;
    } else {
        status.style.display = "none";
    }

    const headerRow = document.createElement("tr");
    ["First Name", "Middle Name", "Last Name", "Age", "Actions"].forEach(text => {
        const th = document.createElement("th");
        th.textContent = text;
        headerRow.appendChild(th);
    });
    recordsTable.appendChild(headerRow);

    records.forEach((rec, i) => {
        const row = document.createElement("tr");
        Object.values(rec).forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);
        });

        const actionTd = document.createElement("td");
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => { deleteRecord(i); };

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => { editRecord(i); };

        actionTd.appendChild(deleteBtn);
        actionTd.appendChild(editBtn);
        row.appendChild(actionTd);

        recordsTable.appendChild(row);
    });
}

function saveToStorage() {
    localStorage.setItem("records", JSON.stringify(records));
}

function clearFields() {
    Object.values(inputs).forEach(input => input.value = "");
    buttons.insertUpdate.textContent = "Insert";
    buttons.insertUpdate.dataset.index = "";
}

buttons.insertUpdate.addEventListener("click", () => {
    for (const input of Object.values(inputs)) {
        if (!input.value.trim()) {
            alert("Please fill all fields!");
            return;
        }
    }

    const record = {
        firstName: inputs.firstName.value.trim(),
        middleName: inputs.middleName.value.trim(),
        lastName: inputs.lastName.value.trim(),
        age: parseInt(inputs.age.value)
    };

    const idx = buttons.insertUpdate.dataset.index;
    if (idx) {
        records[idx] = record;
    } else {
        records.push(record);
    }

    clearFields();
    renderTable();
    saveToStorage();
});

buttons.clearFields.addEventListener("click", clearFields);

buttons.clearRecords.addEventListener("click", () => {
    records = [];
    renderTable();
    saveToStorage();
});

buttons.save.addEventListener("click", saveToStorage);

sortCriteria.addEventListener("change", sortRecordsAndRender);
sortOrder.addEventListener("change", sortRecordsAndRender);

function sortRecordsAndRender() {
    const crit = sortCriteria.value;
    const order = sortOrder.value;

    if (crit && order) {
        records.sort((a, b) => {
            let valA = (a[crit] || "").toLowerCase();
            let valB = (b[crit] || "").toLowerCase();
            return order === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
        });
        renderTable();
        saveToStorage();
    }
}

function deleteRecord(index) {
    records.splice(index, 1);
    renderTable();
    saveToStorage();
}

function editRecord(index) {
    const rec = records[index];
    inputs.firstName.value = rec.firstName;
    inputs.middleName.value = rec.middleName;
    inputs.lastName.value = rec.lastName;
    inputs.age.value = rec.age;
    buttons.insertUpdate.textContent = "Update";
    buttons.insertUpdate.dataset.index = index;
}

renderTable();