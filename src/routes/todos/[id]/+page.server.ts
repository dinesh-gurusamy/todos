import type { PageServerLoad, Actions } from './$types';
import { error } from '@sveltejs/kit';
import { deleteTodo, completeTodo, getById, updateTodo,  undoCompleteTodo } from '$lib/server/schema';

export const load: PageServerLoad = async ({ params }) => {
    const id = parseInt(params.id, 10);
    const todo = await getById(id);
    if (!todo) {
        throw error(404, 'Todo not found');
    }
    return { todo };
};

export const actions: Actions = {
    deleteTodo: async ({ request }) => {
        const data = await request.formData();
        const id = data.get('id') as string;
        try{
        await deleteTodo(parseInt(id, 10));
        console.log('Deleting todo with id:', id);
        // Here you would typically call a function to delete the todo from the database
        return { success: true };
        }
        catch (err: any) {
            console.error("DB error:", err);
            return { success: false, error: err.message };
        }
    },

    completeTodo: async ({ request }) => {
        const data = await request.formData();
        const id = data.get('id') as string;
        try{
        await completeTodo(parseInt(id, 10));
        console.log('completing todo with id:', id);
        // Here you would typically call a function to delete the todo from the database
        return { success: true };
        }
        catch (err: any) {
            console.error("DB error:", err);
            return { success: false, error: err.message };
        }
    },

    undoCompleteTodo: async({request}) => {
        const data = await request.formData();
        const id = data.get('id') as string;
        try{
        await undoCompleteTodo(parseInt(id, 10));
        console.log('undo completing todo with id:', id);
        return { success: true };
        }
        catch (err: any) {
            console.error("DB error:", err);
            return { success: false, error: err.message };
        }
    },

    updateTodo: async ({ request }) => {
        const data = await request.formData();
        const id = data.get('id') as string;
        const title = data.get('title') as string;
        const description = data.get('description') as string;
        try{
        await updateTodo(parseInt(id, 10), title, description);
        console.log('Updating todo with id:', id, title, description);
        return { success: true };
        }   
        catch (err: any) {
            console.error("DB error:", err);
            return { success: false, error: err.message };
        }
    }
    // You can add more actions like updateTodo here
};