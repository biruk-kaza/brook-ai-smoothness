// Web3Forms email service - Completely FREE, unlimited emails
import { supabase } from '../integrations/supabase/client';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

export async function sendContactEmail(data: {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}) {
  // Validate required fields
  if (!data.name || !data.email || !data.subject || !data.message) {
    return { success: false, error: 'Missing required fields' };
  }

  // Check configuration
  if (!WEB3FORMS_ACCESS_KEY) {
    return { success: false, error: 'Email service not configured. Please contact the administrator.' };
  }

  try {
    // Fetch the contact email from Supabase
    const { data: contactInfo, error: contactError } = await supabase
      .from('contact_info')
      .select('email')
      .maybeSingle();

    if (contactError || !contactInfo) {
      console.error('Failed to fetch contact email:', contactError);
      return { success: false, error: 'Failed to fetch contact email configuration' };
    }

    const recipientEmail = contactInfo.email;

    // Prepare form data for Web3Forms
    const formData = new FormData();
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('subject', `Contact Form: ${data.subject}`);
    formData.append('message', data.message);
    formData.append('from_name', 'Brook AI Contact Form');
    formData.append('to_email', recipientEmail);
    formData.append('replyto', data.email);

    // Send to Web3Forms API
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      return { success: true, data: result };
    } else {
      throw new Error(result.message || 'Failed to send email');
    }
  } catch (error) {
    console.error('Error sending email:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email. Please try again later.'
    };
  }
}
