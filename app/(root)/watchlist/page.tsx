import WatchlistTable from '@/components/WatchlistTable'

export default function WatchlistPage() {
	return (
		<div className='min-h-screen'>
			<h1 className='text-2xl font-semibold mb-6'>Your Watchlist</h1>
			<WatchlistTable />
		</div>
	)
}
