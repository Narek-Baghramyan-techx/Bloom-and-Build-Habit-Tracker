let habits = [];
let currentEditingHabit = null;

const habitNameInput = document.getElementById('habitName');
const habitCategorySelect = document.getElementById('habitCategory');
const addBtn = document.getElementById('addBtn');
const habitGrid = document.getElementById('habitGrid');

const editModal = document.getElementById('editModal');
const editInput = document.getElementById('editInput');
const cancelEdit = document.getElementById('cancelEdit');
const confirmEdit = document.getElementById('confirmEdit');

addBtn.addEventListener('click', () => {
    const name = habitNameInput.value.trim();
    const category = habitCategorySelect.value;

    if (!name) return;

    habits.push({
        id: Date.now(),
        name,
        category,
        completed: false
    });

    habitNameInput.value = "";
    renderHabits();
});

cancelEdit.addEventListener('click', () => {
    editModal.style.display = 'none';
    currentEditingHabit = null;
});

confirmEdit.addEventListener('click', () => {
    const newName = editInput.value.trim();
    if (!newName) return;

    currentEditingHabit.name = newName;
    editModal.style.display = 'none';
    currentEditingHabit = null;
    renderHabits();
});

function renderHabits() {
    habitGrid.innerHTML = "";

    habits.forEach(habit => {
        const card = document.createElement('div');
        card.className = 'habit-card';
        if (habit.completed) card.classList.add('completed');

        card.innerHTML = `
        <span class="category">${habit.category}</span>
        <h3 class="habit-name">${habit.name}</h3>
        <button class="doneBtn">${habit.completed ? "✔ Done" : "Mark Done"}</button>
        <div class="actions">
            <span class="editBtn">Edit</span>
            <span class="deleteBtn">Delete</span>
        </div>
        `;

        // Mark Done
        card.querySelector('.doneBtn').addEventListener('click', () => {
        habit.completed = !habit.completed;
        renderHabits();
        });

        // Delete
        card.querySelector('.deleteBtn').addEventListener('click', () => {
        habits = habits.filter(h => h.id !== habit.id);
        renderHabits();
        });

        // Edit
        card.querySelector('.editBtn').addEventListener('click', () => {
        currentEditingHabit = habit;
        editInput.value = habit.name;
        editModal.style.display = 'flex';
        });

        habitGrid.appendChild(card);
    });
}
