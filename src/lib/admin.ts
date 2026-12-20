/**
 * Who sees the admin UI.
 *
 * This only decides what the interface shows. Real protection is the database:
 * writes are allowed only for users with the 'admin' role (see
 * supabase-editable-content.sql). Add more addresses with the
 * VITE_ADMIN_EMAILS environment variable (comma separated).
 */
const FROM_ENV = (import.meta.env.VITE_ADMIN_EMAILS as string | undefined)
  ?.split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const ADMIN_EMAILS: string[] = FROM_ENV?.length
  ? FROM_ENV
  : ['birukkida825@gmail.com', 'kidanebiruk33@gmail.com'];

export const isAllowlistedAdmin = (email?: string | null) =>
  !!email && ADMIN_EMAILS.includes(email.toLowerCase());
