import vercel from '@sveltejs/adapter-vercel';
import netlify from '@sveltejs/adapter-netlify';

// The same repo deploys to Vercel and to Netlify (a second, independent copy).
// Netlify sets NETLIFY=true during its builds.
const adapter = process.env.NETLIFY ? netlify : vercel;
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	// Older Android phone browsers are common among parents: build for them too.
	build: { target: ['es2018', 'chrome70', 'firefox68', 'safari12'] },
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
			// Absolute asset paths: the error page is rendered for any unknown URL,
			// including ones two folders deep (/reports/x/), where relative paths
			// pointed at /reports/_app/... and left a blank, never-loading page.
			paths: { relative: false }
		})
	]
});
