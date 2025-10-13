export default function DemoPage() {
	return (
		<main className='container py-10 min-h-screen'>
			<h1 className='text-3xl font-bold mb-4'>Signalist Demo</h1>
			<p className='text-gray-400 mb-6 max-w-2xl'>
				Explore a quick demo of the app without signing in. Use the navigation to
				view the Watchlist and sample components. Sign in for full features.
			</p>
			<ul className='list-disc pl-6 space-y-2 text-gray-300'>
				<li>Sample watchlist table</li>
				<li>Market widgets on the home page</li>
				<li>News summary emails (requires account)</li>
			</ul>
		</main>
	)
}
