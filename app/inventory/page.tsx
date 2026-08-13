import type { Metadata } from 'next'
import { InventoryView } from '@/components/sections/inventory-view'

export const metadata: Metadata = {
  title: 'Inventory — Neighborhood',
  description:
    'Your relic shelf on Neighborhood. Wave 0 allowlist mint — connect first, exhibits when keyed houses open.',
}

export default function InventoryPage() {
  return <InventoryView />
}
