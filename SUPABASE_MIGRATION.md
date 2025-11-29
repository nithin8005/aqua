# Supabase Migration - Removing localStorage

This document outlines the changes needed to remove all localStorage usage and store everything in Supabase.

## Required Supabase Tables

### 1. `dealer_sessions` (NEW - needs to be created)
```sql
CREATE TABLE dealer_sessions (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT UNIQUE NOT NULL,
  dealer_identifier TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX idx_dealer_sessions_identifier ON dealer_sessions(dealer_identifier);
CREATE INDEX idx_dealer_sessions_expires ON dealer_sessions(expires_at);
```

### 2. `dealer_carts` (NEW - needs to be created)
```sql
CREATE TABLE dealer_carts (
  id BIGSERIAL PRIMARY KEY,
  dealer_identifier TEXT NOT NULL,
  cart_data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(dealer_identifier)
);

CREATE INDEX idx_dealer_carts_identifier ON dealer_carts(dealer_identifier);
```

## Changes Made

1. ✅ Removed localStorage fallbacks from `getDealerRequests()`
2. ✅ Removed localStorage fallbacks from `createDealerRequest()`
3. ✅ Removed localStorage fallbacks from `updateDealerRequestStatus()`
4. ✅ Removed localStorage fallbacks from `clearResolvedRequests()`
5. ✅ Removed localStorage fallbacks from `getDealerAccounts()`
6. ✅ Updated `setCurrentDealer()` to use Supabase sessions table
7. ✅ Updated `getCurrentDealer()` to use Supabase sessions table
8. ⏳ Need to remove localStorage from:
   - Dealer cart operations
   - Dealer notifications
   - Admin accounts and sessions
   - Approved dealers cache
   - Last credentials storage

## Next Steps

1. Create the `dealer_sessions` and `dealer_carts` tables in Supabase
2. Update all cart operations to use Supabase
3. Update all notification operations to use Supabase only
4. Update admin session management to use Supabase
5. Remove all remaining localStorage references

