# Google Authentication Setup Guide

Follow these exact steps to connect your website to Google's login system.

### Step 1: Your Supabase Callback URL
Based on your project settings, your **Callback URL** is:
`https://feaufxnfbezsppmxjrvf.supabase.co/auth/v1/callback`

> [!TIP]
> You can also find this in your Supabase Dashboard under **Authentication** > **Providers** > **Google**. If you don't see it, it's usually because the Google provider has not been expanded or enabled yet.

---

### Step 2: Create a Google Cloud Project
1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  In the top bar, click the project dropdown and click **New Project**.
3.  Give it a name (e.g., "Brook AI Login") and click **Create**.
4.  Wait for it to finish, then make sure it is selected in the top bar.

---

### Step 3: Configure the OAuth Consent Screen
1.  Search for **"OAuth consent screen"** in the top search bar and click it.
2.  Select **User Type: External** and click **Create**.
3.  Fill in the **App Information**:
    *   **App name**: Brook AI
    *   **User support email**: Your email
    *   **Developer contact info**: Your email
4.  **Authorized domains**: 
    *   **Leave this empty**. Google does not allow adding `supabase.co` here because you don't own that domain.
    *   You only need to add a domain here if you have your own custom domain (like `yourcompany.com`).

5.  Click **Save and Continue** through the next sections (**Scopes** and **Test Users**) without changing anything.
6.  Click **Back to Dashboard** at the end.

---

### Step 4: Create your Client ID & Secret
1.  Go to **Credentials** in the left sidebar.
2.  Click **+ Create Credentials** > **OAuth client ID**.
3.  **Application type**: Select **Web application**.
4.  **Authorized JavaScript origins**:
    *   Click **+ Add URI** and add: `http://localhost:8080`
    *   Add your live website URL (e.g., `https://your-site.vercel.app`).
5.  **Authorized redirect URIs**:
    *   Click **+ Add URI** and **PASTE the Callback URL** you copied in **Step 1**.
6.  Click **Create**.
7.  A window will pop up with your **Client ID** and **Client Secret**. **Copy both.**

---

### Step 5: Finalize Supabase Configuration
1.  Go back to the [Supabase Dashboard](https://supabase.com/dashboard) where you were in Step 1.
2.  **Enable Google**: Toggle the switch to **On**.
3.  **Client ID**: Paste the ID you copied.
4.  **Client Secret**: Paste the Secret you copied.
5.  Click **Save**.

---

### Step 6: Set Redirect URLs (Local & Production)
1.  In Supabase, go to **Authentication** > **URL Configuration**.
2.  **Site URL**: Set this to your **live website domain** (e.g., `https://your-site.com`). This is the default for production.
3.  **Redirect URLs**: Click **Add URL** and add your local testing URL: 
    *   `http://localhost:8080/**`
    *   (Also add `https://your-site.com/**` just to be safe).

> [!TIP]
> By adding `http://localhost:8080/**` to the **Redirect URLs** list, Supabase will allow you to test Google login on your computer, even though the main **Site URL** is pointed to your live website.

### Step 7: Make it work for everyone (Publishing)
1.  Go back to the **OAuth consent screen** in Google Cloud Console.
2.  Under **Publishing status**, click **PUBLISH APP** and **Confirm**.
3.  **Note**: Ensure `supabase.co` is added to **Authorized domains** (as Fixed in Step 3) before you publish, or Google will block users.
