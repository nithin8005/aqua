# Razorpay Payment Integration Setup Guide

## Overview
Razorpay payment gateway has been integrated into the dealer order placement flow. When a dealer clicks "Place Order", they will be redirected to Razorpay to complete payment before the order is saved.

## Setup Instructions

### Step 1: Get Your Razorpay Key ID
1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Log in to your account
3. Navigate to **Settings** → **API Keys**
4. Copy your **Key ID** (starts with `rzp_test_` for test mode or `rzp_live_` for live mode)

### Step 2: Configure Razorpay Key in Code
1. Open `script.js` file
2. Find the line: `const RAZORPAY_KEY_ID = 'YOUR_RAZORPAY_KEY_ID';`
3. Replace `'YOUR_RAZORPAY_KEY_ID'` with your actual Razorpay Key ID
4. Example: `const RAZORPAY_KEY_ID = 'rzp_test_xxxxxxxxxxxxx';`

### Step 3: Update Database Schema (Optional but Recommended)
Add these columns to your `orders` table in Supabase to track payment information:

```sql
ALTER TABLE orders
ADD COLUMN IF NOT EXISTS payment_id TEXT,
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'PENDING',
ADD COLUMN IF NOT EXISTS payment_order_id TEXT,
ADD COLUMN IF NOT EXISTS payment_signature TEXT;
```

**Payment Status Values:**
- `PENDING` - Payment not initiated or failed
- `PAID` - Payment successful

### Step 4: Test the Integration

#### Test Mode (Recommended for Development)
1. Use test Key ID from Razorpay dashboard
2. Use Razorpay test cards:
   - **Success**: `4111 1111 1111 1111`
   - **Failure**: `4000 0000 0000 0002`
   - **CVV**: Any 3 digits
   - **Expiry**: Any future date

#### Live Mode (Production)
1. Switch to live Key ID
2. Ensure your Razorpay account is activated for live payments
3. Complete KYC verification if required

## How It Works

1. **Dealer fills order form** with name, phone, and address
2. **Clicks "Place Order & Pay"** button
3. **Razorpay payment modal opens** with order details
4. **Dealer completes payment** using their preferred method
5. **On successful payment:**
   - Order is saved to database with payment details
   - Payment status is set to `PAID`
   - Notification is sent to dealer and admin
   - Cart is cleared
6. **On payment failure/cancellation:**
   - User is asked if they want to place order with pending payment
   - If yes, order is saved with `PENDING` payment status

## Payment Flow

```
User clicks "Place Order & Pay"
    ↓
Razorpay modal opens
    ↓
User completes payment
    ↓
Payment success/failure callback
    ↓
Order saved with payment details
    ↓
Cart cleared & notifications sent
```

## Features

- ✅ Secure payment processing via Razorpay
- ✅ Payment details stored in database
- ✅ Graceful handling of payment failures
- ✅ User can still place order with pending payment if needed
- ✅ Payment status shown in notifications
- ✅ Pre-filled user information in payment form

## Important Notes

1. **Backend Order Creation (Production)**: 
   - For production, you should create orders on your backend server
   - Generate Razorpay order_id on backend for better security
   - Verify payment signature on backend before saving order

2. **Webhook Setup (Recommended)**:
   - Set up Razorpay webhooks to handle payment status updates
   - This ensures payment status is always accurate even if user closes browser

3. **Security**:
   - Never expose your Razorpay Secret Key in frontend code
   - Always verify payment signatures on backend
   - Use HTTPS in production

## Troubleshooting

### Payment modal not opening
- Check if Razorpay script is loaded (check browser console)
- Verify RAZORPAY_KEY_ID is set correctly
- Check internet connection

### Payment fails immediately
- Verify your Razorpay account is active
- Check if you're using correct Key ID (test vs live)
- Review Razorpay dashboard for error logs

### Order saved but payment not recorded
- Check database schema has payment columns
- Verify payment callback is executing
- Check browser console for errors

## Support

For Razorpay-specific issues, refer to:
- [Razorpay Documentation](https://razorpay.com/docs/)
- [Razorpay Support](https://razorpay.com/support/)

For application-specific issues, check the browser console for error messages.

