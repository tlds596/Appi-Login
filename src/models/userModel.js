const db = require('../config/database');

class UserModel {
    // Buscar usuario por email
    static async findByEmail(email) {
        try {
            const [rows] = await db.query(
                'SELECT * FROM users WHERE email = ?',
                [email]
            );
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Crear nuevo usuario
    static async create(userData) {
        try {
            const { email, password, name } = userData;
            const [result] = await db.query(
                'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
                [email, password, name]
            );
            
            return {
                id: result.insertId,
                email,
                name
            };
        } catch (error) {
            throw error;
        }
    }

    // Obtener usuario por ID
    static async findById(id) {
        try {
            const [rows] = await db.query(
                'SELECT id, email, name, created_at FROM users WHERE id = ?',
                [id]
            );
            return rows[0];
        } catch (error) {
            throw error;
        }
    }
}

module.exports = UserModel;
