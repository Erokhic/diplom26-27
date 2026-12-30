import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/services', async (req, res) => {
    try {
        const [rows] = await db.query(`
            select s.id, s.name, s.description,
                   s.price_min, s.price_max,
                   c.name as category
            from services s
            join service_categories c on s.category_id = c.id
            where s.is_published = 1
            order by c.sort_order, s.id
        `);
        res.json(rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});


app.get('/api/doctors', async (req, res) => {
    try {
        const [rows] = await db.query(`
            select id, last_name, first_name, middle_name,
                   position, specialization, education,
                   qualification, accreditation_details,
                   accreditation_valid_until, reception_hours,
                   photo_url
            from doctors
            where is_published = 1
            order by last_name
        `);
        res.json(rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.get('/api/contacts', async (req, res) => {
    try {
        const [rows] = await db.query(`
            select clinic_name, legal_name, address, phone,
                   email, opening_hours, directions,
                   ogrn, additional_info
            from clinic_contacts
            where id = 1
        `);
        if (!rows.length) {
            return res.status(404).json({ message: 'Данные клиники не найдены' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.get('/api/services/:id', async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'Некорректный ID' });
    }

    try {
        const [rows] = await db.execute(`
            select s.id, s.name, s.description,
                   s.price_min, s.price_max,
                   c.name as category
            from services s
            join service_categories c on s.category_id = c.id
            where s.id = ? and s.is_published = 1
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Услуга не найдена' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.listen(Number(process.env.PORT), () => {
    console.log(`Сервер запущен на порту ${process.env.PORT}`);
});