// TypeScript shapes for the `clients` and `properties` tables
// (see supabase/migrations/20261128000000_clients_and_properties.sql).
// If you change a table, change its type here too.
//
// How database values arrive in TypeScript:
//   uuid        -> string
//   timestamptz -> string, e.g. "2026-12-04T17:30:00+00:00"
//   a column that can be empty (no "not null") -> `string | null`

/** One row of the `clients` table. */
export type Client = {
  id: string;
  created_at: string;
  name: string;
  phone: string | null;
  email: string | null;
  notes: string | null;
  active: boolean;
};

/** One row of the `properties` table: an address that belongs to a client. */
export type Property = {
  id: string;
  created_at: string;
  client_id: string; // the Client this property belongs to
  address: string;
  notes: string | null; // gate code, dog, "don't mow near the flower bed", etc.
};

/** A client together with all their properties (for the client detail screen). */
export type ClientWithProperties = Client & {
  properties: Property[];
};

/** Just what the Clients list needs: name, phone, and addresses. */
export type ClientListItem = Pick<Client, "id" | "name" | "phone"> & {
  properties: Pick<Property, "address">[];
};

// The database fills in id and created_at itself, so leave them out when
// creating a row. Fields with "?" are optional (`active` defaults to true).

/** What you send to create a new client. */
export type NewClient = {
  name: string;
  phone?: string | null;
  email?: string | null;
  notes?: string | null;
  active?: boolean;
};

/** What you send to add a property to a client. */
export type NewProperty = {
  client_id: string;
  address: string;
  notes?: string | null;
};
