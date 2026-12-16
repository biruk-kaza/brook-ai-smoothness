# Email Address Update Guide

## Summary
Updated contact email from `birukkida@gmail.com` to `birukkida825@gmail.com`

## Changes Made

### 1. Static Config File ✅ (Already Done)
**File**: `src/config/content.ts`
- Updated fallback email to `birukkida825@gmail.com`
- This displays on the contact page when database is unavailable

### 2. Supabase Database (You Need to Do This)
**File**: `update-contact-email.sql`
- Run this SQL in your Supabase dashboard to update the database

## How to Update Database

1. **Open Supabase Dashboard**
   - Go to https://supabase.com/dashboard
   - Select project: `feaufxnfbezsppmxjrvf`

2. **Navigate to SQL Editor**
   - Click "SQL Editor" in left sidebar

3. **Run the SQL**
   - Click "New Query"
   - Copy the contents of `update-contact-email.sql`:
     ```sql
     UPDATE contact_info 
     SET email = 'birukkida825@gmail.com'
     WHERE id = 1;
     ```
   - Paste into editor
   - Click "Run"

4. **Verify**
   - You should see "Success" message
   - The SQL query includes a verification SELECT statement

## What This Affects

✅ **Contact Page Display** - Shows `birukkida825@gmail.com`  
✅ **Contact Form Emails** - Sends to `birukkida825@gmail.com`  
✅ **Footer Display** - Shows updated email  
✅ **All Pages** - Anywhere contactInfo is used

## Testing

After running the SQL:
1. Visit http://localhost:8080/contact
2. Verify email shown is `birukkida825@gmail.com`
3. Send a test message (while signed in)
4. Verify email arrives at `birukkida825@gmail.com`

---

**Note**: The email has been updated in the code (static fallback). You just need to run the SQL to update the database!
