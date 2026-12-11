import { json } from '@sveltejs/kit';
import { verifyLogin } from '$lib/server/verifyLogin';
import type { RequestHandler } from './$types';

/** JSON form of the result-page password check; the page itself now posts a plain form (+page.server.ts). */
export const POST: RequestHandler = async ({ params, request }) => {
	const { password } = await request.json();
	const r = await verifyLogin(params.id, password);
	return json(r.ok ? { ok: true } : { ok: false, error: r.error }, { status: r.ok ? 200 : (r.status ?? 401) });
};
