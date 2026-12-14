// =========================================
// Page logic
// =========================================

// ----- Load items from backend -----
// Expects GET /api/items to return: [{ "title": "...", "description": "..." }, ...]
async function loadItems() {
    const list = document.getElementById('items-list');

    try {
        const items = await apiGet('/items');

        if (items.length === 0) {
            list.innerHTML = '<li class="items__empty">No items yet.</li>';
            return;
        }

        list.innerHTML = '';
        items.forEach(function (item) {
            const li = document.createElement('li');
            li.className = 'items__card';

            const title = document.createElement('h3');
            title.textContent = item.title;

            const text = document.createElement('p');
            text.textContent = item.description;

            li.append(title, text);
            list.appendChild(li);
        });
    } catch (error) {
        console.error(error);
        list.innerHTML = '<li class="items__empty">Backend is not connected yet.</li>';
    }
}

// ----- Send contact form to backend -----
// Sends POST /api/messages with: { "name": "...", "email": "...", "message": "..." }
function setupContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const data = Object.fromEntries(new FormData(form));
        status.textContent = 'Sending...';

        try {
            await apiPost('/messages', data);
            status.textContent = 'Message sent!';
            form.reset();
        } catch (error) {
            console.error(error);
            status.textContent = 'Could not send. Is the backend running?';
        }
    });
}

// ----- Start -----
document.addEventListener('DOMContentLoaded', function () {
    loadItems();
    setupContactForm();
});
