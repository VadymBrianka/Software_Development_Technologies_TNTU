const express = require('express');
const cors = require('cors');
const fs = require('fs').promises; // Модуль для роботи з файловою системою (асинхронний)
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Шлях до нашого JSON-файлу бази даних
const dataFilePath = path.join(__dirname, 'courses.json');

// Допоміжна функція для читання даних з файлу
async function readData() {
    try {
        // Перевіряємо, чи існує файл. Якщо ні - створюємо з порожнім масивом
        try {
            await fs.access(dataFilePath);
        } catch (err) {
            await fs.writeFile(dataFilePath, '[]');
        }
        
        const data = await fs.readFile(dataFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Помилка читання файлу:', error);
        return [];
    }
}

// Допоміжна функція для запису даних у файл
async function writeData(data) {
    try {
        // Записуємо масив у файл у форматі JSON (з відступами для краси)
        await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
        console.error('Помилка запису файлу:', error);
    }
}

// READ: Отримати всі курси
app.get('/api/courses', async (req, res) => {
    const courses = await readData();
    res.status(200).json(courses);
});

// CREATE: Створити новий курс
app.post('/api/courses', async (req, res) => {
    const { title, description, duration } = req.body;
    
    if (!title || !description || !duration) {
        return res.status(400).json({ message: 'Усі поля є обов\'язковими!' });
    }

    const courses = await readData();

    const newCourse = {
        id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,
        title,
        description,
        duration
    };

    courses.push(newCourse);
    await writeData(courses); // Зберігаємо оновлений масив у файл

    res.status(201).json(newCourse);
});

// UPDATE: Оновити існуючий курс
app.put('/api/courses/:id', async (req, res) => {
    const courseId = parseInt(req.params.id);
    const { title, description, duration } = req.body;
    
    if (!title || !description || !duration) {
        return res.status(400).json({ message: 'Усі поля є обов\'язковими!' });
    }

    const courses = await readData();
    const courseIndex = courses.findIndex(c => c.id === courseId);
    
    if (courseIndex === -1) {
        return res.status(404).json({ message: 'Курс не знайдено!' });
    }

    // Оновлюємо дані
    courses[courseIndex] = { id: courseId, title, description, duration };
    await writeData(courses); // Зберігаємо у файл

    res.status(200).json(courses[courseIndex]);
});

// DELETE: Видалити курс
app.delete('/api/courses/:id', async (req, res) => {
    const courseId = parseInt(req.params.id);
    const courses = await readData();
    const courseIndex = courses.findIndex(c => c.id === courseId);
    
    if (courseIndex === -1) {
        return res.status(404).json({ message: 'Курс не знайдено!' });
    }

    // Видаляємо елемент з масиву
    courses.splice(courseIndex, 1);
    await writeData(courses); // Зберігаємо у файл

    res.status(200).json({ message: 'Курс успішно видалено' });
});

app.listen(PORT, () => {
    console.log(`Сервер працює на http://localhost:${PORT}`);
});