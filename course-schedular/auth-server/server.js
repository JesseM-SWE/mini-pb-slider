import dotenv from 'dotenv';
dotenv.config();

import jwt from 'jsonwebtoken';
import cors from 'cors';
import express from 'express';
import bcrypt from 'bcrypt';
import pool from './util/database.js';

const app = express();
app.use(cors({
    origin: process.env.CLIENT_ORIGIN,
}));

app.use(express.json());

app.post('/register', async (req, res) => {
    const { userName, password } = req.body
    if (!userName || !password)
        return res.status(400).json({ error: 'userName and password are required' })
    try {
        const hash = await bcrypt.hash(password, 10)
        await pool.query(
            'INSERT INTO users (username, password_hash) VALUES (?, ?)',
            [userName, hash]
        )
        res.status(201).json({ message: 'User created' })
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY')
            return res.status(409).json({ error: 'Username already taken' })
        res.status(500).json({ error: err.message })
    }
})

app.post('/login', async (req, res) => {
    const { userName, password } = req.body
    if (!userName || !password)
        return res.status(400).json({ error: 'userName and password are required' })
    try {
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE username = ?', [userName]
        )
        if (rows.length === 0)
            return res.status(401).json({ error: 'Unknown user' })
        const user  = rows[0]
        const match = await bcrypt.compare(password, user.password_hash)
        if (!match)
            return res.status(401).json({ error: 'Invalid password' })
        const accessToken = jwt.sign(
            { id: user.id, name: user.username },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '1h' }
        )
        res.json({ accessToken })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

const PORT_AUTH = process.env.PORT_AUTH || 3001;

app.listen(PORT_AUTH, () =>{
    console.log(`Auth server is running on port ${PORT_AUTH}`)
})