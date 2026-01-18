const contactList = document.querySelector('#contacts');
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const searchInput = document.querySelector('#search');
const addBtn = document.querySelector('#add');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
let editId = null;


function render(list = contacts) {
    contactList.innerHTML = '';

    list.forEach(contact => {
        const li = document.createElement('li');

        const text = document.createElement('span');
        text.textContent = `${contact.name} — ${contact.phone}`;

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.onclick = () => startEdit(contact);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteContact(contact.id);

        li.append(text, editBtn, deleteBtn);
        contactList.appendChild(li);
    });
}


addBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !phone) return;

    if (editId) {
        const contact = contacts.find(c => c.id === editId);
        contact.name = name;
        contact.phone = phone;
        editId = null;
        addBtn.textContent = 'Add';
    } else {
        contacts.push({
            id: Date.now(),
            name,
            phone
        });
    }

    save();
    clearForm();
    render();
});


function startEdit(contact) {
    nameInput.value = contact.name;
    phoneInput.value = contact.phone;
    editId = contact.id;
    addBtn.textContent = 'Save';
}


function deleteContact(id) {
    contacts = contacts.filter(c => c.id !== id);
    save();
    render();
}


searchInput.addEventListener('input', e => {
    const value = e.target.value.toLowerCase();
    const filtered = contacts.filter(c =>
        c.name.toLowerCase().includes(value) ||
        c.phone.includes(value)
    );
    render(filtered);
});


function save() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

function clearForm() {
    nameInput.value = '';
    phoneInput.value = '';
}

render();
