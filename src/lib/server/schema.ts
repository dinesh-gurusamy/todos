import { db } from './db';

export async function add(title: string, description: string) {
    await db.query(`INSERT INTO todos (title, description) VALUES (?,?)`,[title, description]);
}

export async function getAll(): Promise<Todos[]> {
    const [rows] = await db.query(`SELECT * FROM todos`);
    return (rows as Todos[]);
}

export async function getById(id: number): Promise<Todos | null> {
    const [rows] = await db.query(`SELECT * FROM todos WHERE id = ?`, [id]);
    const todos = rows as Todos[];
    return todos.length > 0 ? todos[0] : null;
}