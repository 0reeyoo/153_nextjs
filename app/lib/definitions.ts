// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// These types would normally be generated automatically by an ORM like Prisma.

// --- USER ---
export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

// --- CUSTOMER ---
export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

// --- INVOICE ---
export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  status: 'pending' | 'paid'; // string union type
};

// --- REVENUE ---
export type Revenue = {
  month: string;
  revenue: number;
};

// --- LATEST INVOICE ---
export type LatestInvoice = {
  id: string;
  name: string;
  image_url: string;
  email: string;
  amount: string;
};

// Amount is stored as number in DB, but formatted later
export type LatestInvoiceRaw = Omit<LatestInvoice, 'amount'> & {
  amount: number;
};

// --- INVOICES TABLE ENSURED WITH CUSTOMER INFO ---
export type InvoicesTable = {
  id: string;
  customer_id: string;
  name: string;
  email: string;
  image_url: string;
  date: string;
  amount: number;
  status: 'pending' | 'paid';
};

// --- CUSTOMERS TABLE WITH TOTAL STATS ---
export type CustomersTableType = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  total_invoices: number;
  total_pending: number;
  total_paid: number;
};

// After currency formatting
export type FormattedCustomersTable = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  total_invoices: number;
  total_pending: string;
  total_paid: string;
};

// Dropdown list customer fields
export type CustomerField = {
  id: string;
  name: string;
};

// Invoice create/update form
export type InvoiceForm = {
  id: string;
  customer_id: string;
  amount: number;
  status: 'pending' | 'paid';
};
