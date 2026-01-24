# Cloudflare Turnstile CAPTCHA Setup Guide

## Overview
The form has been integrated with Cloudflare Turnstile CAPTCHA to verify that submissions are from real users and prevent spam/bots.

## Setup Steps

### 1. Create a Cloudflare Account
- Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
- Sign up or log in to your account

### 2. Create a Turnstile Site
- Navigate to **Turnstile** in the left sidebar
- Click **Create Site**
- Fill in the form:
  - **Site name**: Your domain (e.g., webmavic.com)
  - **Domain**: Add your domain(s) where the CAPTCHA will be used
  - **Mode**: Select "Managed" (recommended) for best protection
  - Click **Create**

### 3. Get Your Keys
After creating the site, you'll see:
- **Site Key**: Public key (safe to expose in client-side code)
- **Secret Key**: Keep this secret (use only on server-side)

### 4. Configure Environment Variables
Copy the `.env.local.example` file to `.env.local` and update with your keys:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local`:
```
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_actual_site_key
TURNSTILE_SECRET_KEY=your_actual_secret_key
```

The `NEXT_PUBLIC_` prefix makes the site key available to the client.

### 5. Restart Your Development Server
```bash
npm run dev
```

## How It Works

### Frontend (Client-Side)
- The Turnstile widget appears on the contact form just before the submit button
- Users complete the CAPTCHA challenge
- A token is generated and stored in `captchaToken` state
- The form cannot be submitted without passing CAPTCHA verification

### Backend Verification (Optional)
To add server-side verification for extra security:

1. Create an API route (`src/app/api/verify-captcha/route.js`):

```javascript
export async function POST(req) {
  const { token } = await req.json();
  
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: token,
    }),
  });
  
  const data = await response.json();
  
  return Response.json({
    success: data.success,
    score: data.score, // 0.0 to 1.0
    errorCodes: data["error-codes"],
  });
}
```

2. Update form submission to verify server-side if needed

## Customization

### Change Theme
In [src/components/form/Form.jsx](src/components/form/Form.jsx), modify the Turnstile component:

```jsx
<Turnstile
  ref={turnstileRef}
  sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
  onVerify={(token) => setCaptchaToken(token)}
  theme="light"  // Change to "dark" for dark mode
/>
```

### Appearance Options
- `theme`: "light" or "dark"
- `size`: "normal" or "compact"
- `tabindex`: Tab order

## Troubleshooting

### "Invalid site key" error
- Verify the site key in `.env.local` matches your Cloudflare account
- Make sure you're using the **Site Key**, not the Secret Key

### CAPTCHA not appearing
- Clear browser cache and restart dev server
- Check that `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set
- Ensure the domain matches your Cloudflare site configuration

### Token verification fails
- Check that your Secret Key is correct
- Verify the token hasn't expired (tokens are short-lived)
- Ensure the domain is whitelisted in Cloudflare settings

## References
- [Cloudflare Turnstile Docs](https://developers.cloudflare.com/turnstile/)
- [React Turnstile Package](https://www.npmjs.com/package/react-turnstile)
- [Turnstile API Reference](https://developers.cloudflare.com/turnstile/get-started/)
