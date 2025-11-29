# Razorpay Quick Setup Guide

## ✅ Step 1: Get Your Razorpay Key ID

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Log in to your account
3. Navigate to **Settings** → **API Keys**
4. You'll see two keys:
   - **Test Key** (starts with `rzp_test_`) - Use this for testing
   - **Live Key** (starts with `rzp_live_`) - Use this for production
5. Copy your **Test Key ID** (for now, use test mode)

## ✅ Step 2: Update Your Code

Open `script.js` and find line 3222. Replace `'YOUR_RAZORPAY_KEY_ID'` with your actual Key ID:

```javascript
const RAZORPAY_KEY_ID = 'rzp_test_xxxxxxxxxxxxx'; // Replace with your actual Key ID
```

**Example:**
```javascript
const RAZORPAY_KEY_ID = 'rzp_test_ABC123XYZ456';
```

## ✅ Step 3: Update Database Schema

Run this SQL in your Supabase SQL Editor to add payment tracking columns:

```sql
ALTER TABLE orders
ADD COLUMN IF NOT EXISTS payment_id TEXT,
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'PENDING',
ADD COLUMN IF NOT EXISTS payment_order_id TEXT,
ADD COLUMN IF NOT EXISTS payment_signature TEXT;
```

## ✅ Step 4: Test the Integration

1. Open your website in a browser
2. Add products to cart
3. Go to cart and fill the order form
4. Click "Place Order & Pay"
5. Razorpay payment modal should open

### Test Cards (Test Mode Only):
- **Success**: `4111 1111 1111 1111`
- **Failure**: `4000 0000 0000 0002`
- **CVV**: Any 3 digits (e.g., `123`)
- **Expiry**: Any future date (e.g., `12/25`)
- **Name**: Any name

## 🎯 What Happens Next?

- ✅ Payment modal opens with order details
- ✅ After successful payment, order is saved with `PAID` status
- ✅ If payment fails/cancelled, you can still place order with `PENDING` status
- ✅ Payment details are stored in database

## 🔒 Going Live

When ready for production:
1. Switch to **Live Mode** in Razorpay Dashboard
2. Copy your **Live Key ID**
3. Update `RAZORPAY_KEY_ID` in `script.js`
4. Complete KYC verification in Razorpay (if required)

## ❓ Troubleshooting

**Payment modal not opening?**
- Check browser console (F12) for errors
- Verify `RAZORPAY_KEY_ID` is set correctly
- Make sure Razorpay script is loaded (check Network tab)

**Payment fails immediately?**
- Verify you're using the correct Key ID (test vs live)
- Check Razorpay dashboard for account status
- Ensure your account is activated

**Need help?**
- Check `RAZORPAY_SETUP.md` for detailed documentation
- Razorpay Support: https://razorpay.com/support/

