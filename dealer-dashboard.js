// Dealer Dashboard - Real Supabase Integration
// Use existing supabase instance from script.js if available
// Reference the supabase from script.js (don't redeclare)
// We'll get it from window or wait for it to be initialized
let dealerSupabase = null;

// Wait for main script.js to initialize Supabase
const waitForSupabase = async () => {
  // First check if script.js already initialized supabase (via window.supabaseClient)
  if (window.supabaseClient && typeof window.supabaseClient.from === 'function') {
    dealerSupabase = window.supabaseClient;
    return;
  }
  
  // Wait for script.js to initialize
  return new Promise((resolve) => {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      dealerSupabase = window.supabase.createClient(
        window.__SUPABASE_URL,
        window.__SUPABASE_ANON_KEY
      );
      // Store for other scripts
      window.supabaseClient = dealerSupabase;
      resolve();
    } else {
      // Wait for script.js to initialize
      const checkInterval = setInterval(() => {
        // Check for window.supabaseClient first
        if (window.supabaseClient && typeof window.supabaseClient.from === 'function') {
          clearInterval(checkInterval);
          dealerSupabase = window.supabaseClient;
          resolve();
          return;
        }
        
        if (window.supabase && typeof window.supabase.createClient === 'function') {
          clearInterval(checkInterval);
          dealerSupabase = window.supabase.createClient(
            window.__SUPABASE_URL,
            window.__SUPABASE_ANON_KEY
          );
          window.supabaseClient = dealerSupabase;
          resolve();
        }
      }, 100);
      
      setTimeout(() => {
        clearInterval(checkInterval);
        // If still not ready, try to create it ourselves
        if (window.supabase && typeof window.supabase.createClient === 'function' && !dealerSupabase) {
          dealerSupabase = window.supabase.createClient(
            window.__SUPABASE_URL,
            window.__SUPABASE_ANON_KEY
          );
          window.supabaseClient = dealerSupabase;
        }
        resolve();
      }, 5000);
    }
  });
};

// Get current dealer - use the function from script.js (don't redeclare)
// script.js already defines getCurrentDealer, so we just reference it
// If script.js hasn't loaded yet, we'll use a fallback
const getCurrentDealerForDashboard = () => {
  // Check if getCurrentDealer is available from script.js
  // Since script.js loads before this file, it should be available
  try {
    // Try to use the function from script.js (it's in global scope)
    if (typeof getCurrentDealer !== 'undefined' && typeof getCurrentDealer === 'function') {
      return getCurrentDealer();
    }
  } catch (e) {
    // Function not available yet
  }
  // Fallback if script.js hasn't loaded yet
  try {
    return localStorage.getItem('prakruthiCurrentDealer') || null;
  } catch {
    return null;
  }
};

// Get dealer phone from localStorage, orders, or account
const getDealerPhone = async () => {
  // First try localStorage
  const storedPhone = localStorage.getItem('dealerPhone');
  if (storedPhone) {
    console.log('Using stored phone from localStorage:', storedPhone);
    return storedPhone;
  }
  
  // Try to get from account
  const currentDealer = getCurrentDealerForDashboard();
  console.log('Getting dealer phone for:', currentDealer);
  
  if (!currentDealer) {
    console.warn('No current dealer found');
    return null;
  }
  
  // Wait for Supabase to be ready
  await waitForSupabase();
  
  const supabase = dealerSupabase || window.supabaseClient;
  if (!supabase || typeof supabase.from !== 'function') {
    console.warn('Supabase not available for getDealerPhone');
    return null;
  }
  
  if (!currentDealer) {
    console.warn('No current dealer for getDealerPhone');
    return null;
  }
  
  try {
    // Double-check Supabase is ready
    if (!supabase || typeof supabase.from !== 'function') {
      console.error('Supabase not properly initialized in getDealerPhone');
      return null;
    }
    
    const normalizedEmail = currentDealer.trim().toLowerCase();
    const isEmail = currentDealer.includes('@');
    
    // Build query directly without intermediate variable
    let queryBuilder;
    if (isEmail && normalizedEmail) {
      queryBuilder = supabase
        .from('dealers')
        .select('phone')
        .eq('email', normalizedEmail);
    } else {
      queryBuilder = supabase
        .from('dealers')
        .select('phone')
        .eq('phone', currentDealer);
    }
    
    // Validate query builder
    if (!queryBuilder || typeof queryBuilder.maybeSingle !== 'function') {
      console.error('Invalid query builder - missing maybeSingle method');
      console.error('Query builder type:', typeof queryBuilder);
      console.error('Supabase type:', typeof supabase);
      console.error('Supabase.from type:', typeof supabase.from);
      return null;
    }
    
    const { data, error } = await queryBuilder.maybeSingle();
    
    if (error && error.code !== 'PGRST116') {
      console.error('Error fetching dealer phone:', error);
    } else if (data && data.phone) {
      console.log('Found dealer phone:', data.phone);
      localStorage.setItem('dealerPhone', data.phone);
      return data.phone;
    } else {
      // If email lookup failed, try phone lookup (and vice versa)
      if (isEmail) {
        try {
          // Try finding by email again with a fresh query
          const { data: phoneData, error: phoneError } = await supabase
            .from('dealers')
            .select('phone')
            .eq('email', normalizedEmail)
            .maybeSingle();
          
          if (phoneError && phoneError.code !== 'PGRST116') {
            console.error('Error in retry query:', phoneError);
          } else if (phoneData && phoneData.phone) {
            console.log('Found dealer phone (retry):', phoneData.phone);
            localStorage.setItem('dealerPhone', phoneData.phone);
            return phoneData.phone;
          }
        } catch (retryError) {
          console.error('Error in retry query:', retryError);
        }
      }
    }
  } catch (error) {
    console.error('Error fetching dealer phone (catch block):', error);
    console.error('Error stack:', error.stack);
  }
  
  console.warn('Could not find dealer phone');
  return null;
};

// Fetch dealer orders from Supabase
const fetchDealerOrders = async () => {
  // Wait for Supabase first
  await waitForSupabase();
  
  const currentDealer = getCurrentDealerForDashboard();
  console.log('Current dealer identifier:', currentDealer);
  
  const dealerPhone = await getDealerPhone();
  console.log('Dealer phone from account:', dealerPhone);
  
  const supabase = dealerSupabase || window.supabaseClient;
  if (!supabase || typeof supabase.from !== 'function') {
    console.error('Supabase not available for fetching orders');
    return [];
  }
  
  if (!currentDealer) {
    console.warn('No current dealer found, cannot fetch orders');
    return [];
  }
  
  try {
    // Normalize phone for query
    const normalizePhone = (phone) => phone ? phone.replace(/\D/g, '') : '';
    
      // Build query - try multiple methods to find orders
      let query = supabase.from('orders');
      
      if (query && typeof query.select === 'function') {
        // Get account info to help with matching
        const account = await fetchDealerAccount();
        console.log('Dealer account:', account);
        
        // Collect all possible phone numbers to try
        const phoneNumbers = new Set();
        if (dealerPhone) {
          phoneNumbers.add(dealerPhone);
          phoneNumbers.add(normalizePhone(dealerPhone));
        }
        if (account && account.phone) {
          phoneNumbers.add(account.phone);
          phoneNumbers.add(normalizePhone(account.phone));
        }
        
        console.log('Trying to match orders with phone numbers:', Array.from(phoneNumbers));
        
        // Try query with phone numbers first
        if (phoneNumbers.size > 0) {
          const phoneArray = Array.from(phoneNumbers);
          console.log('Phone numbers to search:', phoneArray);
          
          // Try each phone number individually first (more reliable)
          for (const phone of phoneArray) {
            try {
              console.log(`Trying to fetch orders with phone: ${phone}`);
              
              // First try without order_items to see if basic query works
              const { data: basicData, error: basicError } = await supabase
                .from('orders')
                .select('*')
                .eq('dealer_phone', phone)
                .order('created_at', { ascending: false });
              
              if (basicError) {
                console.error(`Error fetching orders (basic query) with phone ${phone}:`, basicError);
                console.error('Error code:', basicError.code);
                console.error('Error message:', basicError.message);
                console.error('Error hint:', basicError.hint);
                
                // If RLS error, suggest checking policies
                if (basicError.code === '42501' || basicError.message?.includes('permission') || basicError.message?.includes('policy')) {
                  console.error('⚠️ RLS POLICY ISSUE: Row Level Security is blocking access to orders table.');
                  console.error('Please check RLS policies in Supabase dashboard for the "orders" table.');
                  console.error('The policy should allow dealers to SELECT their own orders.');
                }
                continue;
              }
              
              if (basicData && basicData.length > 0) {
                console.log(`Found ${basicData.length} orders (without items) with phone: ${phone}`);
                
                // Now try to get order_items separately
                const orderIds = basicData.map(o => o.id);
                const { data: itemsData, error: itemsError } = await supabase
                  .from('order_items')
                  .select('*')
                  .in('order_id', orderIds);
                
                if (!itemsError && itemsData) {
                  // Attach items to orders
                  basicData.forEach(order => {
                    order.order_items = itemsData.filter(item => item.order_id === order.id);
                  });
                }
                
                console.log('Sample order:', {
                  id: basicData[0].id,
                  dealer_phone: basicData[0].dealer_phone,
                  status: basicData[0].status,
                  total: basicData[0].total,
                  items_count: basicData[0].order_items?.length || 0
                });
                return basicData;
              }
              
              // If basic query worked but no data, try with relationship
              const { data, error } = await supabase
                .from('orders')
                .select('*, order_items (*)')
                .eq('dealer_phone', phone)
                .order('created_at', { ascending: false });
              
              if (error) {
                console.error(`Error fetching with phone ${phone}:`, error);
                continue;
              }
              
              if (data && data.length > 0) {
                console.log(`Found ${data.length} orders with phone: ${phone}`);
                console.log('Sample order:', {
                  id: data[0].id,
                  dealer_phone: data[0].dealer_phone,
                  status: data[0].status,
                  total: data[0].total
                });
                return data;
              }
            } catch (err) {
              console.error(`Error in phone query for ${phone}:`, err);
            }
          }
          
          // If individual queries didn't work, try OR query
          console.log('Trying OR query with all phone numbers...');
          const phoneConditions = phoneArray.map(phone => `dealer_phone.eq.${phone}`).join(',');
          console.log('OR Query conditions:', phoneConditions);
          
          const { data, error } = await supabase
            .from('orders')
            .select('*, order_items (*)')
            .or(phoneConditions)
            .order('created_at', { ascending: false });
          
          if (error) {
            console.error('Error fetching dealer orders with OR query:', error);
            // Fall through to fallback
          } else {
            console.log('Orders fetched with OR query:', data?.length || 0);
            if (data && data.length > 0) {
              console.log('Sample order:', {
                id: data[0].id,
                dealer_phone: data[0].dealer_phone,
                status: data[0].status,
                total: data[0].total
              });
              return data;
            }
          }
        }
        
        // Fallback: Get all orders and filter client-side
        console.log('Trying fallback: fetching all orders and filtering...');
        
        // First, try to get count of all orders (simpler query)
        const { count, error: countError } = await supabase
          .from('orders')
          .select('*', { count: 'exact', head: true });
        
        console.log('Total orders in database (count):', count);
        if (countError) {
          console.error('Error counting orders:', countError);
          console.error('This might indicate RLS is blocking access');
        }
        
        // Now try to fetch orders
        const { data: allOrders, error: allError } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100); // Limit to first 100 for performance
        
        if (allError) {
          console.error('Error in fallback query:', allError);
          console.error('Error code:', allError.code);
          console.error('Error message:', allError.message);
          
          if (allError.code === '42501' || allError.message?.includes('permission') || allError.message?.includes('policy')) {
            console.error('⚠️⚠️⚠️ RLS POLICY BLOCKING ACCESS ⚠️⚠️⚠️');
            console.error('Row Level Security is preventing access to orders table.');
            console.error('Go to Supabase Dashboard → orders table → Policies');
            console.error('Create a SELECT policy that allows dealers to view their orders.');
          }
          return [];
        }
        
        console.log('All orders fetched from database:', allOrders?.length || 0);
        if (allOrders && allOrders.length > 0) {
          console.log('Sample orders in database:', allOrders.slice(0, 5).map(o => ({
            id: o.id,
            dealer_phone: o.dealer_phone,
            dealer_name: o.dealer_name,
            status: o.status,
            total: o.total
          })));
          
          // Check if any orders match the dealer's phone
          const matchingPhones = allOrders.map(o => o.dealer_phone).filter(Boolean);
          const uniquePhones = [...new Set(matchingPhones)];
          console.log('Unique phone numbers in orders:', uniquePhones);
          console.log('Looking for phone:', Array.from(phoneNumbers));
        } else {
          console.warn('⚠️ No orders found in database at all!');
          console.warn('This could mean:');
          console.warn('1. No orders have been placed yet');
          console.warn('2. RLS is blocking all access to orders');
          console.warn('3. Orders are in a different table or format');
        }
        
        // Filter client-side by phone (normalized comparison)
        const filtered = (allOrders || []).filter(order => {
          if (!order.dealer_phone) {
            console.log(`Order ${order.id} has no dealer_phone`);
            return false;
          }
          
          const orderPhone = normalizePhone(String(order.dealer_phone));
          const orderPhoneStr = String(order.dealer_phone);
          
          // Check against all possible phone numbers
          for (const phone of phoneNumbers) {
            const phoneStr = String(phone);
            const normalized = normalizePhone(phoneStr);
            
            // Try multiple matching strategies
            if (orderPhone === normalized) {
              console.log(`✓ Match found! Order ${order.id} (phone: "${orderPhoneStr}") matches normalized phone "${normalized}"`);
              return true;
            }
            if (orderPhoneStr === phoneStr) {
              console.log(`✓ Match found! Order ${order.id} (phone: "${orderPhoneStr}") matches exact phone "${phoneStr}"`);
              return true;
            }
            if (orderPhoneStr.includes(normalized) || normalized.includes(orderPhone)) {
              console.log(`✓ Partial match! Order ${order.id} (phone: "${orderPhoneStr}") partially matches "${phoneStr}"`);
              return true;
            }
          }
          
          console.log(`✗ No match for order ${order.id} (phone: "${orderPhoneStr}")`);
          return false;
        });
        
        console.log('Filtered orders after client-side filtering:', filtered.length);
        if (filtered.length > 0) {
          console.log('Sample filtered order:', {
            id: filtered[0].id,
            dealer_phone: filtered[0].dealer_phone,
            status: filtered[0].status,
            total: filtered[0].total
          });
        } else {
          console.warn('No orders matched! Check if:');
          console.warn('1. Orders exist in database for this dealer');
          console.warn('2. Phone numbers match (account phone vs order phone)');
          console.warn('3. Account phone:', account?.phone);
          console.warn('4. Dealer phone from getDealerPhone:', dealerPhone);
        }
        return filtered;
      }
      return [];
  } catch (error) {
    console.error('Error fetching dealer orders:', error);
    return [];
  }
};

// Fetch dealer account info
const fetchDealerAccount = async () => {
  const currentDealer = getCurrentDealerForDashboard();
  const supabase = dealerSupabase || window.supabaseClient;
  if (!currentDealer || !supabase || typeof supabase.from !== 'function') {
    return null;
  }
  
  try {
    const normalizedEmail = currentDealer.trim().toLowerCase();
    const isEmail = currentDealer.includes('@');
    
    // First, try to get from dealers table
    let query = supabase.from('dealers');
    if (query && typeof query.select === 'function') {
      let dealerQuery = query.select('*');
      
      if (isEmail) {
        dealerQuery = dealerQuery.eq('email', normalizedEmail);
      } else {
        dealerQuery = dealerQuery.eq('phone', currentDealer);
      }
      
      const { data: dealerData, error: dealerError } = await dealerQuery.maybeSingle();
      
      if (dealerError && dealerError.code !== 'PGRST116') {
        console.error('Error fetching dealer account:', dealerError);
      }
      
      if (dealerData) {
        console.log('Dealer data from database (full object):', dealerData);
        console.log('Dealer data from database (summary):', {
          id: dealerData.id,
          full_name: dealerData.full_name,
          fullName: dealerData.fullName,
          email: dealerData.email,
          phone: dealerData.phone,
          approved: dealerData.approved,
          created_at: dealerData.created_at,
          createdAt: dealerData.createdAt,
          approved_type: typeof dealerData.approved
        });
        
        // If fields are missing, try to get from dealer_requests as fallback
        if (!dealerData.full_name || !dealerData.email || !dealerData.phone) {
          console.log('Some fields missing, checking dealer_requests table...');
          try {
            const { data: requestData } = await supabase
              .from('dealer_requests')
              .select('full_name, email, phone, created_at')
              .or(`email.eq.${normalizedEmail},phone.eq.${currentDealer}`)
              .order('created_at', { ascending: false })
              .limit(1)
              .maybeSingle();
            
            if (requestData) {
              console.log('Found additional data in dealer_requests:', requestData);
              // Fill in missing fields
              if (!dealerData.full_name && requestData.full_name) {
                dealerData.full_name = requestData.full_name;
              }
              if (!dealerData.email && requestData.email) {
                dealerData.email = requestData.email;
              }
              if (!dealerData.phone && requestData.phone) {
                dealerData.phone = requestData.phone;
              }
              if (!dealerData.created_at && requestData.created_at) {
                dealerData.created_at = requestData.created_at;
              }
            }
          } catch (reqError) {
            console.log('Could not fetch from dealer_requests:', reqError);
          }
        }
        
        // Also check dealer_requests table to see if there's an approved request
        // This helps if the dealers table approved field isn't updated
        try {
          // Get all requests for this dealer (not just approved ones)
          const { data: allRequests } = await supabase
            .from('dealer_requests')
            .select('status, email, phone')
            .or(`email.eq.${normalizedEmail},phone.eq.${currentDealer}`)
            .order('created_at', { ascending: false });
          
          console.log('Dealer requests found:', allRequests);
          
          // Check if any request is approved (case-insensitive)
          const hasApprovedRequest = allRequests?.some(req => {
            const status = String(req.status || '').toLowerCase();
            return status === 'approved';
          });
          
          if (hasApprovedRequest) {
            dealerData.approved = true;
            console.log('✓ Found approved dealer request, setting account as approved');
          } else {
            console.log('No approved requests found in dealer_requests table');
          }
        } catch (reqError) {
          console.error('Error checking dealer_requests:', reqError);
        }
        
        // Also check if dealer can access dashboard (they're logged in, so likely approved)
        // If they can see the dashboard, they're probably approved
        const isApproved = dealerData.approved === true || 
                          dealerData.approved === 'true' || 
                          dealerData.approved === 1 ||
                          dealerData.approved === '1' ||
                          (typeof dealerData.approved === 'boolean' && dealerData.approved);
        
        console.log('Final approval status:', isApproved);
        
        // Convert to expected format
        return {
          id: dealerData.id?.toString() || dealerData.id,
          full_name: dealerData.full_name || dealerData.fullName,
          email: dealerData.email,
          phone: dealerData.phone,
          approved: isApproved,
          created_at: dealerData.created_at || dealerData.createdAt
        };
      }
    }
    
    // If not found in dealers table, try to check dealer_requests
    try {
      const { data: requestData } = await supabase
        .from('dealer_requests')
        .select('*')
        .or(`email.eq.${normalizedEmail},phone.eq.${currentDealer}`)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      
      if (requestData) {
        // Check status (case-insensitive)
        const status = String(requestData.status || '').toLowerCase();
        const isApproved = status === 'approved';
        
        console.log('Request data found:', {
          status: requestData.status,
          normalized_status: status,
          is_approved: isApproved
        });
        
        // Convert request to account format
        return {
          id: requestData.id?.toString() || 'temp',
          full_name: requestData.full_name || requestData.fullName,
          email: requestData.email,
          phone: requestData.phone,
          approved: isApproved,
          created_at: requestData.created_at || requestData.createdAt
        };
      }
    } catch (reqError) {
      console.log('Could not check dealer_requests:', reqError);
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching dealer account:', error);
    return null;
  }
};

// Calculate statistics
const calculateStatistics = (orders) => {
  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'PENDING').length,
    approvedOrders: orders.filter(o => o.status === 'APPROVED').length,
    deliveredOrders: orders.filter(o => o.status === 'DELIVERED').length,
    rejectedOrders: orders.filter(o => o.status === 'REJECTED').length,
    totalSpent: 0
  };
  
  // Only count revenue from delivered orders
  orders.forEach(order => {
    const orderStatus = String(order.status || '').toUpperCase();
    if (orderStatus === 'DELIVERED') {
      const orderTotal = parseFloat(order.total || 0);
      stats.totalSpent += orderTotal;
      console.log(`Adding to revenue: Order #${order.id} (${orderStatus}) - ₹${orderTotal.toFixed(2)}`);
    } else {
      console.log(`Skipping revenue: Order #${order.id} (${orderStatus}) - not delivered`);
    }
  });
  
  console.log('Total revenue calculated (delivered orders only):', stats.totalSpent);
  
  return stats;
};

// Render statistics
const renderStatistics = (stats) => {
  const totalOrdersEl = document.getElementById('totalOrders');
  const pendingOrdersEl = document.getElementById('pendingOrders');
  const approvedOrdersEl = document.getElementById('approvedOrders');
  const deliveredOrdersEl = document.getElementById('deliveredOrders');
  
  if (totalOrdersEl) totalOrdersEl.textContent = stats.totalOrders;
  if (pendingOrdersEl) pendingOrdersEl.textContent = stats.pendingOrders;
  if (approvedOrdersEl) approvedOrdersEl.textContent = stats.approvedOrders;
  if (deliveredOrdersEl) deliveredOrdersEl.textContent = stats.deliveredOrders;
  
  // If all stats are 0, add a subtle hint
  if (stats.totalOrders === 0) {
    // The message is already shown in recent orders section
    console.log('All statistics are zero - showing empty state message');
  }
};

// Render account information
const renderAccountInfo = (account) => {
  const accountInfoEl = document.getElementById('accountInfo');
  if (!accountInfoEl) {
    console.warn('Account info element not found');
    return;
  }
  
  if (!account) {
    console.warn('No account data provided to renderAccountInfo');
    // Show at least login ID if available
    const currentDealer = getCurrentDealerForDashboard();
    if (currentDealer) {
      accountInfoEl.innerHTML = `
        <div class="account-info-grid">
          <div class="info-item">
            <label>Name</label>
            <span>N/A</span>
          </div>
          <div class="info-item">
            <label>Email</label>
            <span>N/A</span>
          </div>
          <div class="info-item">
            <label>Phone</label>
            <span>N/A</span>
          </div>
          <div class="info-item">
            <label>Account Status</label>
            <span class="status-badge pending">Loading...</span>
          </div>
          <div class="info-item">
            <label>Member Since</label>
            <span>N/A</span>
          </div>
          <div class="info-item">
            <label>Login ID</label>
            <span style="font-size: 0.9rem; color: #cbd5e1;">${currentDealer}</span>
          </div>
        </div>
        <p style="margin-top: 1rem; padding: 0.75rem; background: #fef3c7; border-radius: 6px; color: #92400e; font-size: 0.875rem;">
          ⚠️ Account information not found. Please check browser console (F12) for details.
        </p>
      `;
    } else {
      accountInfoEl.innerHTML = '<p>Account information not available. Please login.</p>';
    }
    return;
  }
  
  console.log('Rendering account info:', account);
  console.log('Account object keys:', Object.keys(account));
  console.log('Account values:', {
    full_name: account.full_name,
    fullName: account.fullName,
    email: account.email,
    phone: account.phone,
    created_at: account.created_at,
    approved: account.approved
  });
  
  const currentDealer = getCurrentDealerForDashboard();
  
  // Extract all possible field names - check multiple variations
  // Use login ID as fallback for email/phone if account data is missing
  const isEmailLogin = currentDealer && currentDealer.includes('@');
  const fullName = account.full_name || account.fullName || account.name || account.dealer_name || 'N/A';
  const email = account.email || (isEmailLogin ? currentDealer : 'N/A');
  const phone = account.phone || account.phone_number || (!isEmailLogin && currentDealer ? currentDealer : 'N/A');
  
  // If still N/A, try to get from localStorage or other sources
  let finalEmail = email;
  let finalPhone = phone;
  
  if (email === 'N/A' && isEmailLogin) {
    finalEmail = currentDealer;
  }
  if (phone === 'N/A' && !isEmailLogin && currentDealer) {
    finalPhone = currentDealer;
  }
  const approved = account.approved === true || account.approved === 'true' || account.approved === 1 || account.approved === '1';
  const createdAt = account.created_at || account.createdAt || account.created;
  const memberSince = createdAt ? new Date(createdAt).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }) : 'N/A';
  const loginId = currentDealer || account.email || account.phone || 'N/A';
  
  console.log('Extracted values:', {
    fullName,
    email,
    phone,
    approved,
    memberSince,
    loginId
  });
  
  accountInfoEl.innerHTML = `
    <div class="account-info-grid">
      <div class="info-item">
        <label>Name</label>
        <span>${fullName}</span>
      </div>
      <div class="info-item">
        <label>Email</label>
        <span>${finalEmail}</span>
      </div>
      <div class="info-item">
        <label>Phone</label>
        <span>${finalPhone}</span>
      </div>
      <div class="info-item">
        <label>Account Status</label>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <span class="status-badge ${approved ? 'approved' : 'pending'}" id="accountStatusBadge">
            ${approved ? 'Approved' : 'Pending Approval'}
          </span>
          ${!approved ? '<button onclick="checkApprovalStatus()" style="padding: 0.4rem 0.8rem; font-size: 0.75rem; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500; width: fit-content;">Refresh Status</button>' : ''}
        </div>
      </div>
      <div class="info-item">
        <label>Member Since</label>
        <span>${memberSince}</span>
      </div>
      <div class="info-item">
        <label>Login ID</label>
        <span style="font-size: 0.9rem; color: #cbd5e1;">${loginId}</span>
      </div>
    </div>
  `;
  
  console.log('Account info rendered successfully');
};

// Render recent orders
const renderRecentOrders = (orders) => {
  const recentOrdersEl = document.getElementById('recentOrders');
  if (!recentOrdersEl) return;
  
  if (orders.length === 0) {
    recentOrdersEl.innerHTML = '<p style="color: #64748b; text-align: center; padding: 2rem;">No orders yet. <a href="dealer-products.html" style="color: #3b82f6;">Browse products</a> to place your first order.</p>';
    return;
  }
  
  const recentOrders = orders.slice(0, 5); // Show last 5 orders
  
  recentOrdersEl.innerHTML = `
    <div class="orders-table">
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${recentOrders.map(order => {
            const status = (order.status || 'PENDING').toLowerCase();
            const items = order.order_items || [];
            const itemCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);
            const date = order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A';
            
            return `
              <tr>
                <td>#${order.id}</td>
                <td>${date}</td>
                <td>${itemCount} items</td>
                <td>₹${parseFloat(order.total || 0).toFixed(2)}</td>
                <td><span class="status-badge ${status}">${status}</span></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
      ${orders.length > 5 ? `<p style="margin-top: 1.5rem; text-align: center;"><a href="dealer-orders.html" style="color: #60a5fa; font-weight: 500;">View all ${orders.length} orders →</a></p>` : ''}
    </div>
  `;
};

// Render order statistics
const renderOrderStats = (orders) => {
  const orderStatsEl = document.getElementById('orderStats');
  if (!orderStatsEl) return;
  
  const stats = calculateStatistics(orders);
  
  const statusBreakdown = {
    pending: stats.pendingOrders,
    approved: stats.approvedOrders,
    delivered: stats.deliveredOrders,
    rejected: stats.rejectedOrders
  };

  orderStatsEl.innerHTML = `
    <div class="stats-breakdown" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
      <div class="stat-item" style="background: #f8fafc; padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(15, 23, 42, 0.1);">
        <span class="stat-label" style="display: block; font-size: 0.75rem; color: #64748b; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Pending Orders</span>
        <span class="stat-value" style="display: block; font-size: 2rem; font-weight: 700; color: #f59e0b;">${statusBreakdown.pending}</span>
      </div>
      <div class="stat-item" style="background: #f8fafc; padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(15, 23, 42, 0.1);">
        <span class="stat-label" style="display: block; font-size: 0.75rem; color: #64748b; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Approved Orders</span>
        <span class="stat-value approved" style="display: block; font-size: 2rem; font-weight: 700; color: #10b981;">${statusBreakdown.approved}</span>
      </div>
      <div class="stat-item" style="background: #f8fafc; padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(15, 23, 42, 0.1);">
        <span class="stat-label" style="display: block; font-size: 0.75rem; color: #64748b; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Delivered Orders</span>
        <span class="stat-value" style="display: block; font-size: 2rem; font-weight: 700; color: #06b6d4;">${statusBreakdown.delivered}</span>
      </div>
      <div class="stat-item" style="background: #f8fafc; padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(15, 23, 42, 0.1);">
        <span class="stat-label" style="display: block; font-size: 0.75rem; color: #64748b; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Rejected Orders</span>
        <span class="stat-value rejected" style="display: block; font-size: 2rem; font-weight: 700; color: #ef4444;">${statusBreakdown.rejected}</span>
      </div>
    </div>
    <div class="stats-summary" style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid rgba(15, 23, 42, 0.1);">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
        <div>
          <p style="margin: 0; font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem; font-weight: 500;">Total Orders</p>
          <p style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #0f172a;">${stats.totalOrders}</p>
        </div>
        <div>
          <p style="margin: 0; font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem; font-weight: 500;">Total Spent</p>
          <p style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #0f172a;">₹${stats.totalSpent.toFixed(2)}</p>
        </div>
        <div>
          <p style="margin: 0; font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem; font-weight: 500;">Average Order Value</p>
          <p style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #0f172a;">₹${stats.totalOrders > 0 ? (stats.totalSpent / stats.totalOrders).toFixed(2) : '0.00'}</p>
        </div>
      </div>
    </div>
  `;
};

// Load all dashboard data
const loadDashboardData = async () => {
  // Check if dealer is logged in
  const currentDealer = getCurrentDealerForDashboard();
  if (!currentDealer) {
    // Don't redirect immediately - let script.js handle auth flow
    // Just show a message and let user login
    const accountInfoEl = document.getElementById('accountInfo');
    if (accountInfoEl) {
      accountInfoEl.innerHTML = '<p>Please <a href="dealer.html">login</a> to view your dashboard.</p>';
    }
    return;
  }
  
  // Wait for Supabase to be ready
  await waitForSupabase();
  
  const supabase = dealerSupabase || window.supabaseClient;
  if (!supabase || typeof supabase.from !== 'function') {
    console.error('Supabase not available for dealer dashboard');
    const totalOrdersEl = document.getElementById('totalOrders');
    const pendingOrdersEl = document.getElementById('pendingOrders');
    const approvedOrdersEl = document.getElementById('approvedOrders');
    
    if (totalOrdersEl) totalOrdersEl.textContent = 'N/A';
    if (pendingOrdersEl) pendingOrdersEl.textContent = 'N/A';
    if (approvedOrdersEl) approvedOrdersEl.textContent = 'N/A';
    
    const accountInfoEl = document.getElementById('accountInfo');
    if (accountInfoEl) {
      accountInfoEl.innerHTML = '<p>Unable to load account information. Please check your connection.</p>';
    }
    
    if (typeof showToast === 'function') {
      showToast('Unable to connect to database. Please check your connection.', 'error');
    }
    return;
  }
  
  try {
    console.log('=== Starting dashboard data load ===');
    console.log('Current dealer:', currentDealer);
    console.log('Supabase available:', !!supabase);
    
    // Fetch data in parallel
    console.log('Fetching orders and account data...');
    const [orders, account] = await Promise.all([
      fetchDealerOrders(),
      fetchDealerAccount()
    ]);
    
    console.log('=== Dashboard Data Fetched ===');
    console.log('Orders found:', orders.length);
    console.log('Account found:', account ? 'Yes' : 'No');
    if (account) {
      console.log('Account details (raw):', account);
      console.log('Account details (formatted):', {
        name: account.full_name || account.fullName,
        email: account.email,
        phone: account.phone,
        approved: account.approved,
        created_at: account.created_at
      });
    } else {
      console.warn('⚠️ No account data returned from fetchDealerAccount');
      console.warn('This could mean:');
      console.warn('1. Account not found in dealers table');
      console.warn('2. Account not found in dealer_requests table');
      console.warn('3. RLS policies blocking access');
      console.warn('4. Phone/email mismatch');
    }
    if (orders.length > 0) {
      console.log('Sample orders:', orders.slice(0, 3).map(o => ({
        id: o.id,
        dealer_phone: o.dealer_phone,
        status: o.status,
        total: o.total
      })));
    }
    
    // Calculate and render statistics
    const stats = calculateStatistics(orders);
    console.log('Calculated Statistics:', stats);
    
    // If no orders found, show helpful message with diagnostics
    if (orders.length === 0) {
      console.warn('⚠️ No orders found for this dealer');
      console.warn('This could mean:');
      console.warn('1. No orders have been placed yet');
      console.warn('2. Phone number mismatch between account and orders');
      console.warn('3. RLS policies are blocking access');
      console.warn('4. Orders exist but for a different dealer');
      
      // Get diagnostic info
      const dealerPhone = await getDealerPhone();
      const accountPhone = account?.phone;
      
      // Show a helpful message in the dashboard
      const recentOrdersEl = document.getElementById('recentOrders');
      if (recentOrdersEl) {
        let diagnosticInfo = '';
        if (dealerPhone || accountPhone) {
          diagnosticInfo = `
            <div style="margin-top: 1.5rem; padding: 1rem; background: #f1f5f9; border-radius: 8px; border-left: 4px solid #3b82f6;">
              <p style="margin: 0; font-size: 0.85rem; color: #475569; font-weight: 600; margin-bottom: 0.5rem;">Account Phone:</p>
              <p style="margin: 0; font-size: 0.9rem; color: #0f172a; font-family: monospace;">${accountPhone || dealerPhone || 'Not found'}</p>
              <p style="margin: 0.75rem 0 0; font-size: 0.75rem; color: #64748b;">
                Make sure orders are placed with this phone number. Check browser console (F12) for more details.
              </p>
            </div>
          `;
        }
        
        recentOrdersEl.innerHTML = `
          <div style="text-align: center; padding: 3rem 2rem; background: #f8fafc; border-radius: 12px; border: 2px dashed #cbd5e1;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">📦</div>
            <h3 style="color: #0f172a; margin-bottom: 0.5rem; font-size: 1.25rem;">No Orders Found</h3>
            <p style="color: #64748b; margin-bottom: 1.5rem; max-width: 500px; margin-left: auto; margin-right: auto;">
              ${orders.length === 0 ? 'You haven\'t placed any orders yet, or orders may not be matching your account.' : 'No orders match your account.'}
            </p>
            ${diagnosticInfo}
            <div style="margin-top: 1.5rem;">
              <a href="dealer-products.html" style="display: inline-block; padding: 0.75rem 1.5rem; background: linear-gradient(135deg, #0ea5e9, #06b6d4); color: white; border-radius: 8px; text-decoration: none; font-weight: 600; box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3); margin-right: 0.75rem;">
                Browse Products →
              </a>
              <button onclick="location.reload()" style="display: inline-block; padding: 0.75rem 1.5rem; background: #ffffff; color: #0f172a; border: 1px solid #cbd5e1; border-radius: 8px; text-decoration: none; font-weight: 600; cursor: pointer;">
                Refresh Dashboard
              </button>
            </div>
            <p style="margin-top: 1.5rem; font-size: 0.75rem; color: #94a3b8;">
              💡 Tip: Open browser console (F12) to see detailed diagnostic information
            </p>
          </div>
        `;
      }
    }
    
    renderStatistics(stats);
    
    // Render account info
    console.log('Rendering account information...');
    renderAccountInfo(account);
    
    // Render recent orders (only if we haven't already set custom message)
    if (orders.length > 0) {
      renderRecentOrders(orders);
    }
    
    // Render order statistics
    renderOrderStats(orders);
    
    console.log('=== Dashboard rendered successfully ===');
    
  } catch (error) {
    console.error('=== Error loading dashboard data ===');
    console.error('Error details:', error);
    console.error('Error stack:', error.stack);
    
    // Show error in UI
    const accountInfoEl = document.getElementById('accountInfo');
    if (accountInfoEl) {
      accountInfoEl.innerHTML = `
        <div style="padding: 1rem; background: #fee2e2; border-radius: 8px; color: #991b1b;">
          <p><strong>Error loading dashboard:</strong> ${error.message || 'Unknown error'}</p>
          <p style="font-size: 0.9rem; margin-top: 0.5rem;">Please check the browser console for details.</p>
          <button onclick="location.reload()" style="margin-top: 0.5rem; padding: 0.5rem 1rem; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer;">Reload Page</button>
        </div>
      `;
    }
    
    if (typeof showToast === 'function') {
      showToast('Error loading dashboard data. Please refresh the page.', 'error');
    } else {
      alert('Error loading dashboard data. Please refresh the page.');
    }
  }
};

// Initialize dashboard when page loads
console.log('Dealer dashboard script loaded');
console.log('Document ready state:', document.readyState);

const initializeDashboard = async () => {
  console.log('Initializing dealer dashboard...');
  
  try {
    await waitForSupabase();
    console.log('Supabase ready, loading dashboard data...');
    await loadDashboardData();
  } catch (error) {
    console.error('Error initializing dashboard:', error);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeDashboard);
} else {
  // Document already loaded, initialize immediately
  initializeDashboard();
}

// Function to manually check and refresh approval status
window.checkApprovalStatus = async () => {
  console.log('=== Manually checking approval status ===');
  const currentDealer = getCurrentDealerForDashboard();
  const supabase = dealerSupabase || window.supabaseClient;
  
  if (!currentDealer || !supabase) {
    console.error('Cannot check status: missing dealer or supabase');
    return;
  }
  
  try {
    const account = await fetchDealerAccount();
    console.log('Account fetched:', account);
    
    if (account) {
      // Update the status badge
      const badge = document.getElementById('accountStatusBadge');
      if (badge) {
        if (account.approved) {
          badge.textContent = 'Approved';
          badge.className = 'status-badge approved';
        } else {
          badge.textContent = 'Pending Approval';
          badge.className = 'status-badge pending';
        }
      }
      
      // Also reload full dashboard data
      await loadDashboardData();
    } else {
      console.warn('No account found');
    }
  } catch (error) {
    console.error('Error checking approval status:', error);
  }
};

// Refresh data every 30 seconds
setInterval(() => {
  const supabase = dealerSupabase || window.supabaseClient;
  if (supabase && getCurrentDealerForDashboard()) {
    loadDashboardData();
  }
}, 30000);

