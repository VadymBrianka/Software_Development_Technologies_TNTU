const API_URL = 'http://localhost:5000/api/courses';
const coursesList = document.getElementById('coursesList');
const courseForm = document.getElementById('courseForm');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

let currentCourses = []; // Зберігаємо поточний стан курсів локально

// READ: Отримання курсів
async function fetchCourses() {
    try {
        const response = await fetch(API_URL);
        currentCourses = await response.json();
        renderCourses(currentCourses);
    } catch (error) {
        console.error('Помилка при завантаженні курсів:', error);
    }
}

// Відображення на сторінці
function renderCourses(courses) {
    coursesList.innerHTML = '';
    courses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <p class="duration">⏱ Тривалість: ${course.duration}</p>
            <div class="card-actions">
                <button class="btn-edit" onclick="editCourse(${course.id})">Редагувати</button>
                <button class="btn-delete" onclick="deleteCourse(${course.id})">Видалити</button>
            </div>
        `;
        coursesList.appendChild(card);
    });
}

// CREATE або UPDATE: Обробка форми
courseForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const courseId = document.getElementById('courseId').value;
    const courseData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        duration: document.getElementById('duration').value
    };

    try {
        if (courseId) {
            // Якщо є ID — це UPDATE (PUT запит)
            await fetch(`${API_URL}/${courseId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            });
        } else {
            // Якщо ID немає — це CREATE (POST запит)
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            });
        }
        
        resetForm();
        fetchCourses();
    } catch (error) {
        console.error('Помилка:', error);
    }
});

// Підготовка форми до редагування
function editCourse(id) {
    const course = currentCourses.find(c => c.id === id);
    if (!course) return;

    document.getElementById('courseId').value = course.id;
    document.getElementById('title').value = course.title;
    document.getElementById('description').value = course.description;
    document.getElementById('duration').value = course.duration;

    formTitle.innerText = 'Редагувати курс';
    submitBtn.innerText = 'Зберегти зміни';
    cancelBtn.style.display = 'block';
}

// DELETE: Видалення курсу
async function deleteCourse(id) {
    if (!confirm('Ви впевнені, що хочете видалити цей курс?')) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        fetchCourses();
    } catch (error) {
        console.error('Помилка при видаленні:', error);
    }
}

// Скидання форми до початкового стану
function resetForm() {
    courseForm.reset();
    document.getElementById('courseId').value = '';
    formTitle.innerText = 'Додати новий курс';
    submitBtn.innerText = 'Додати курс';
    cancelBtn.style.display = 'none';
}

// Обробник кнопки скасування
cancelBtn.addEventListener('click', resetForm);

// Ініціалізація
fetchCourses();