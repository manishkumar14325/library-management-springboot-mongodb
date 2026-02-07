import {
    addMember,
    getAllMember,
    getMemberById,
    updateMember,
    deleteMember
} from "../services/memberApi.js";

export function initMemberPage() {
    if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first 🔐");
    window.location.replace("index.html");
    return;
}


    const form = document.getElementById("memberForm");
    if (!form) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const loadBtn = document.getElementById("loadBtn");
    const tableBody = document.getElementById("memberTable");

    let membersCache = []; // store members once loaded
    let tableVisible = false;
    let editId = null; // update ke liye

    // ===== ADD / UPDATE MEMBER =====
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const member = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value
        };

        try {
            if (editId) {
                await updateMember(editId, member);
                alert("Member updated successfully");
                editId = null;
            } else {
                await addMember(member);
                alert("Member added successfully");
            }

            form.reset();
            membersCache = []; // reset cache to fetch fresh data
            if (tableVisible) loadMembers();
        } catch (err) {
            console.error(err);
            alert("Operation failed");
        }
    });

    // ===== LOAD / HIDE MEMBERS =====
    loadBtn.addEventListener("click", async () => {
        if (tableVisible) {
            tableBody.innerHTML = "";
            tableVisible = false;
            loadBtn.textContent = "Load Members";
        } else {
            if (membersCache.length === 0) {
                try {
                    membersCache = await getAllMember();
                } catch (err) {
                    console.error(err);
                    alert("Failed to load members");
                    return;
                }
            }
            renderTable(membersCache);
            tableVisible = true;
            loadBtn.textContent = "Hide Members";
        }
    });

    // ===== RENDER TABLE =====
    function renderTable(members) {
        tableBody.innerHTML = "";

        if (!members || members.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4">No members found</td></tr>`;
            return;
        }

        members.forEach(member => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${member.name}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>
                    <button data-id="${member.id || member._id}" class="editBtn">Edit</button>
                    <button data-id="${member.id || member._id}" class="deleteBtn">Delete</button>
                </td>
            `;

            tableBody.appendChild(row);
        });
    }

    // ===== EVENT DELEGATION FOR EDIT / DELETE =====
    tableBody.addEventListener("click", async (e) => {
        const target = e.target;
        const id = target.dataset.id;

        if (target.classList.contains("editBtn")) {
            try {
                const member = await getMemberById(id);
                nameInput.value = member.name;
                emailInput.value = member.email;
                phoneInput.value = member.phone;
                editId = id; // update mode
            } catch (err) {
                console.error(err);
                alert("Failed to fetch member details");
            }
        }

        if (target.classList.contains("deleteBtn")) {
            if (confirm("Are you sure you want to delete this member?")) {
                try {
                    await deleteMember(id);
                    membersCache = []; // reset cache
                    loadMembers();
                } catch (err) {
                    console.error(err);
                    alert("Failed to delete member");
                }
            }
        }
    });

    // ===== LOAD MEMBERS FUNCTION =====
    async function loadMembers() {
        try {
            const members = await getAllMember();
            membersCache = members;
            renderTable(members);
        } catch (err) {
            console.error(err);
            alert("Failed to load members");
        }
    }
}
