import type { PageServerLoad } from './$types';
import { getById } from '$lib/server/schema';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
    const id = parseInt(params.id, 10);
    const todo = await getById(id);
    console.log(todo);
    if (!todo) {
        throw error(404, 'Todo not found');
    }
    return { todo };
};