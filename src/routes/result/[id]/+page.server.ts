import { fail, redirect } from '@sveltejs/kit';
import { verifyLogin } from '$lib/server/verifyLogin';
import type { Actions } from './$types';

/**
 * Plain HTML form post: works on any phone browser, with or without the
 * page's JavaScript. On the right password the server sends the browser
 * straight to the static report file.
 */
export const actions: Actions = {
	default: async ({ params, request }) => {
		const data = await request.formData();
		const r = await verifyLogin(params.id, String(data.get('password') ?? ''));
		if (!r.ok) return fail(r.status ?? 401, { error: r.error ?? 'Incorrect student ID or password.' });
		redirect(303, `/reports/${params.id}.html`);
	}
};
