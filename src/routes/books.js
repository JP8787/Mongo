import express from 'express';
import Book from './models/books.js';

const router = express.Router();

// Registrar libro
router.post('/books', async (req, res, next) => {
    try {
        const { title, author, year, gender, stock } = req.body;

        // Validar los campos requeridos
        if (!title || !author || !year || !gender || stock == null) {
            return res.status(400).json({
                ok: false,
                message: 'Todos los campos son requeridos',
            });
        }

        // Crear la instancia en la db
        const book = await Book.create({
            title,
            author,
            year,
            gender,
            stock,
        });

        // Responder con el libro creado
        return res.status(201).json({
            ok: true,
            book: {
                id: book._id,
                title: book.title,
                author: book.author,
                year: book.year,
                gender: book.gender,
                stock: book.stock,
            },
        });
    } catch (err) {
        // Detección de duplicado (índice único)
        if (err && err.code === 11000) {
            return res.status(409).json({
                ok: false,
                message: 'El libro ya existe',
            });
        }

        return next(err);
    }
});

// Obtener todos los libros
router.get('/books', async (req, res, next) => {
    try {
        const books = await Book.find();
        return res.status(200).json({
            ok: true,
            books: books.map((book) => ({
                id: book._id,
                title: book.title,
                author: book.author,
                year: book.year,
                gender: book.gender,
                stock: book.stock,
            })),
        });
    } catch (err) {
        return next(err);
    }
});

export default router;
