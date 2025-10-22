const prepareProducts = products => {
	return products.map(p => ({
		...p,
		// products.json uses the `image` property (filename). Build an absolute URL
		// relative to the `src` directory so it works with Vite's asset handling.
		image: new URL(`../assets/${p.image}`, import.meta.url).href,
	}));
};

export { prepareProducts };
