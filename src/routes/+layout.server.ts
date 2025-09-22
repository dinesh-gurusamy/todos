import type { PageServerLoad , Actions} from "./$types";
import { add, getAll } from '$lib/server/schema';
import { get } from 'http';

export const load: PageServerLoad = async () => {
    const todos=await getAll();
    //console.log(todos);
    return {todos};
};

// export const actions: Actions = {
//     add: async ({ request }) => {
//     try{
//             const data = await request.formData();
//             const title = data.get('title') as string;
//             const description = data.get('description') as string;
//             await add(title, description);
//             return { success: true };
//         }
//     catch (err: any) {
//     console.error("DB error:", err);
//     return { success: false, error: err.message };
// }
// }
// };