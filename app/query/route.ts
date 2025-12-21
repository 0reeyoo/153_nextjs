import { sql } from '@vercel/postgres';

async function listInvoices() {
  try {
    // Pada @vercel/postgres, data hasil query berada di dalam property .rows
    const data = await sql`
      SELECT invoices.amount, customers.name
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE invoices.amount = 666;
    `;

    return data.rows; // Tambahkan .rows di sini
  } catch (error) {
    console.error('Database Error:', error);
    throw error;
  }
}

export async function GET() {
  try {
    const invoices = await listInvoices();
    return Response.json(invoices);
  } catch (error) {
    return Response.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}