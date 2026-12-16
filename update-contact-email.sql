-- Update Contact Email Address
-- This script updates the email address in the contact_info table

UPDATE contact_info 
SET email = 'birukkida825@gmail.com'
WHERE id = 1;

-- Verify the update
SELECT email FROM contact_info WHERE id = 1;
