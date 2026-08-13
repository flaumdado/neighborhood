import { pgTable, text, timestamp, uniqueIndex, index } from 'drizzle-orm/pg-core'

/** Wave 0 waitlist — one wallet per network (testnet | mainnet). */
export const wave0Waitlist = pgTable(
  'wave0_waitlist',
  {
    id: text('id').primaryKey(),
    network: text('network').notNull(),
    address: text('address').notNull(),
    joinedAt: timestamp('joined_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex('wave0_waitlist_network_address_uidx').on(t.network, t.address),
    index('wave0_waitlist_network_idx').on(t.network),
  ],
)

export type Wave0WaitlistRow = typeof wave0Waitlist.$inferSelect
