# Running the Supabase SQL Migration

To set up your database with all required tables and fix the admin dashboard operations, you need to run the SQL migration in your Supabase dashboard. Follow these steps:

## Steps to Apply the Migration

1. **Open Supabase Dashboard**
   - Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
   - Select your project: `feaufxnfbezsppmxjrvf`

2. **Navigate to SQL Editor**
   - Click on the **SQL Editor** icon in the left sidebar
   - Or go to: Database → SQL Editor

3. **Run the Migration**
   - Click **"New Query"**
   - Copy the contents of `supabase-complete-setup.sql` (this creates all tables + RLS policies)
   - Paste into the SQL editor
   - Click **"Run"** or press `Ctrl+Enter`

4. **Verify Success**
   - You should see a success message
   - The migration will configure Row Level Security policies

5. **Test the Admin Dashboard**
   - Go to `http://localhost:8080/admin`
   - Log in with password: `brook2024admin`
   - Try saving changes in any tab (Testimonials, Pricing, etc.)
   - All saves should now work without errors!

## What This Migration Does

The SQL script:
- ✅ Enables Row Level Security on all admin tables
- ✅ Creates policies that allow public read/write access
- ✅ Drops any existing conflicting policies first
- ✅ Covers all 8 tables used by the admin dashboard

## Troubleshooting

**If you get permission errors when running the SQL:**
- Make sure you're logged in as the project owner
- Try running sections of the script separately

**If saves still fail after running:**
- Check the browser console for specific errors
- Verify the SQL executed successfully (no red error messages)
- Try hard-refreshing the admin page (`Ctrl+Shift+R`)

## Security Note

This configuration allows anyone with database access to modify these tables. The admin dashboard is protected by the password `brook2024admin`. For production use, consider implementing proper Supabase authentication with admin roles.
