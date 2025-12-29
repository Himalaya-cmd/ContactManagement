const API_URL = "http://localhost:8080/contacts";

window.onload = loadContacts;

function loadContacts() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            let table = document.getElementById("contactTable");
            table.innerHTML = "";

            data.forEach(c => {
                table.innerHTML += `
                    <tr>
                        <td>${c.id}</td>
                        <td>${c.name}</td>
                        <td>${c.phone}</td>
                        <td>
                            <button class="action-btn edit" onclick="editContact(${c.id})">Edit</button>
                            <button class="action-btn delete" onclick="deleteContact(${c.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        })
        .catch(err => console.error("Load error:", err));
}

function saveContact() {
    let id = document.getElementById("contactId").value;
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;

    if (!name || !phone) {
        alert("Name and Phone are required");
        return;
    }

    if (id) {
        // UPDATE
        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone })
        }).then(resetForm);
    } else {
        // ADD
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone })
        }).then(resetForm);
    }
}

function editContact(id) {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            let c = data.find(x => x.id === id);
            document.getElementById("contactId").value = c.id;
            document.getElementById("name").value = c.name;
            document.getElementById("phone").value = c.phone;
            document.getElementById("saveBtn").innerText = "Update Contact";
        });
}

function deleteContact(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(loadContacts);
}

function resetForm() {
    document.getElementById("contactId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("saveBtn").innerText = "Add Contact";
    loadContacts();
}
