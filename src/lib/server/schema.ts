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

export async function deleteTodo(id: number): Promise<void> {
    await db.query(`DELETE FROM todos WHERE id = ?`, [id]);
}

export async function completeTodo(id: number): Promise<void> {
    await db.query(`UPDATE todos SET is_completed = 1 WHERE id = ?`, [id]);
}

export async function undoCompleteTodo(id: number): Promise<void> {
    await db.query(`UPDATE todos SET is_completed = 0 WHERE id = ?`, [id]);
}

export async function updateTodo(id: number, title: string, description: string): Promise<void> {
    await db.query(`UPDATE todos SET title = ?, description = ? WHERE id = ?`, [title, description, id]);
}