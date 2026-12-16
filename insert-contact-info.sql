-- Insert Contact Information
-- This ensures the contact_info table has data for the email service to fetch

-- First, delete any existing data (to avoid duplicates)
DELETE FROM contact_info;

-- Insert the contact information
INSERT INTO contact_info (
    email,
    phone,
    location_en,
    location_am,
    address_en,
    address_am,
    hours_en,
    hours_am
) VALUES (
    'birukkida825@gmail.com',
    '+251 9 49977197',
    'Addis Ababa, Ethiopia',
    'አዲስ አበባ፣ ኢትዮጵያ',
    'Bole Road, Friendship Business Center, 5th Floor',
    'ቦሌ መንገድ፣ ፍሬንድሺፕ ቢዝነስ ሴንተር፣ 5ኛ ፎቅ',
    'Monday - Friday: 9:00 AM - 6:00 PM',
    'ሰኞ - አርብ: 9:00 ጠዋት - 6:00 ከሰዓት'
);

-- Verify the data was inserted
SELECT * FROM contact_info;
