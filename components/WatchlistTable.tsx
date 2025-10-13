import * as React from 'react'

import { WATCHLIST_TABLE_HEADER } from '@/lib/constants'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function WatchlistTable () {
	const rows = [
		{
			company: 'Apple Inc.',
			symbol: 'AAPL',
			price: '$186.12',
			change: '+0.82%'
			,
			marketCap: '$2.86T',
			pe: '29.4',
			alert: '—',
			action: '—',
		},
		{
			company: 'Microsoft Corp',
			symbol: 'MSFT',
			price: '$415.32',
			change: '+0.55%'
			,
			marketCap: '$3.20T',
			pe: '35.1',
			alert: '—',
			action: '—',
		},
		{
			company: 'NVIDIA Corp',
			symbol: 'NVDA',
			price: '$1,124.23',
			change: '+1.12%'
			,
			marketCap: '$2.76T',
			pe: '72.8',
			alert: '—',
			action: '—',
		},
	]

	return (
		<div className='w-full overflow-x-auto'>
			<Table>
				<TableHeader>
					<TableRow>
						{WATCHLIST_TABLE_HEADER.map((col) => (
							<TableHead key={col} className='text-left'>{col}</TableHead>
						))}
					</TableRow>
				</TableHeader>
				<TableBody>
					{rows.map((r) => (
						<TableRow key={r.symbol}>
							<TableCell className='text-left'>{r.company}</TableCell>
							<TableCell className='text-left'>{r.symbol}</TableCell>
							<TableCell className='text-left'>{r.price}</TableCell>
							<TableCell className='text-left'>{r.change}</TableCell>
							<TableCell className='text-left'>{r.marketCap}</TableCell>
							<TableCell className='text-left'>{r.pe}</TableCell>
							<TableCell className='text-left'>{r.alert}</TableCell>
							<TableCell className='text-left'>{r.action}</TableCell>
						</TableRow>
					))}
				</TableBody>
				<TableCaption className='text-left'>Sample data for layout preview</TableCaption>
			</Table>
		</div>
	)
}
