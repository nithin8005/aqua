// Admin Dashboard - Real Supabase Integration
// Use existing supabase instance from script.js if available
// Reference the supabase from script.js (don't redeclare)
// We'll get it from window or wait for it to be initialized
// REVENUE CALCULATION: Only counts DELIVERED orders (updated)
let adminSupabase = null;

// Wait for main script.js to initialize Supabase
const waitForSupabase = async () => {
  console.log('Admin Dashboard: Waiting for Supabase...');
  
  // First check if script.js already initialized supabase (via window.supabaseClient)
  if (window.supabaseClient && typeof window.supabaseClient.from === 'function') {
    console.log('Admin Dashboard: Using existing window.supabaseClient');
    adminSupabase = window.supabaseClient;
    return;
  }
  
  // Wait for script.js to initialize or create our own
  return new Promise((resolve) => {
    // Check immediately
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      console.log('Admin Dashboard: Creating Supabase client');
      adminSupabase = window.supabase.createClient(
        window.__SUPABASE_URL,
        window.__SUPABASE_ANON_KEY
      );
      // Store for other scripts
      window.supabaseClient = adminSupabase;
      console.log('Admin Dashboard: Supabase client created', adminSupabase);
      resolve();
      return;
    }
    
    // Wait for script.js to initialize
    let attempts = 0;
    const maxAttempts = 50; // 5 seconds max
    const checkInterval = setInterval(() => {
      attempts++;
      
      // Check for window.supabaseClient first
      if (window.supabaseClient && typeof window.supabaseClient.from === 'function') {
        console.log('Admin Dashboard: Found window.supabaseClient');
        clearInterval(checkInterval);
        adminSupabase = window.supabaseClient;
        resolve();
        return;
      }
      
      // Check if we can create it now
      if (window.supabase && typeof window.supabase.createClient === 'function') {
        console.log('Admin Dashboard: Creating Supabase client (delayed)');
        clearInterval(checkInterval);
        adminSupabase = window.supabase.createClient(
          window.__SUPABASE_URL,
          window.__SUPABASE_ANON_KEY
        );
        window.supabaseClient = adminSupabase;
        resolve();
        return;
      }
      
      // Timeout after max attempts
      if (attempts >= maxAttempts) {
        console.warn('Admin Dashboard: Supabase initialization timeout');
        clearInterval(checkInterval);
        // Try one last time
        if (window.supabase && typeof window.supabase.createClient === 'function' && !adminSupabase) {
          adminSupabase = window.supabase.createClient(
            window.__SUPABASE_URL,
            window.__SUPABASE_ANON_KEY
          );
          window.supabaseClient = adminSupabase;
        }
        resolve();
      }
    }, 100);
  });
};

// Get current admin - use the function from script.js (don't redeclare)
// We'll access it via window or use a different name to avoid conflict
const getCurrentAdminForDashboard = () => {
  // Try to use function from script.js first (it should be available globally)
  if (typeof window.getCurrentAdmin === 'function') {
    return window.getCurrentAdmin();
  }
  // Fallback if script.js hasn't loaded yet
  try {
    const stored = localStorage.getItem('prakruthiCurrentAdmin');
    if (!stored) return null;
    const sessionData = JSON.parse(stored);
    if (sessionData.expiresAt && Date.now() > sessionData.expiresAt) {
      return null;
    }
    return sessionData.email || null;
  } catch {
    return null;
  }
};

// Fetch all dealers from Supabase
const fetchAllDealers = async () => {
  const supabase = adminSupabase || window.supabaseClient;
  console.log('Fetching dealers, supabase available:', !!supabase);
  
  if (!supabase || typeof supabase.from !== 'function') {
    console.warn('Supabase not ready for fetching dealers', { 
      hasAdminSupabase: !!adminSupabase, 
      hasWindowClient: !!window.supabaseClient,
      supabaseType: typeof supabase
    });
    return [];
  }
  
  try {
    const query = supabase.from('dealers');
    if (query && typeof query.select === 'function') {
      console.log('Executing dealers query...');
      const { data, error } = await query
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching dealers:', error);
        return [];
      }
      
      console.log('Dealers fetched:', data?.length || 0);
      // Log first dealer to see structure
      if (data && data.length > 0) {
        console.log('Sample dealer data:', {
          id: data[0].id,
          full_name: data[0].full_name,
          email: data[0].email,
          phone: data[0].phone,
          approved: data[0].approved,
          approvedType: typeof data[0].approved,
          allKeys: Object.keys(data[0])
        });
      }
      return data || [];
    }
    console.warn('Query builder not available for dealers');
    return [];
  } catch (error) {
    console.error('Error fetching dealers:', error);
    return [];
  }
};

// Fetch dealer requests
const fetchDealerRequests = async () => {
  const supabase = adminSupabase || window.supabaseClient;
  console.log('Fetching dealer requests, supabase available:', !!supabase);
  
  if (!supabase || typeof supabase.from !== 'function') {
    console.warn('Supabase not ready for fetching dealer requests');
    return [];
  }
  
  try {
    const query = supabase.from('dealer_requests');
    if (query && typeof query.select === 'function') {
      console.log('Executing dealer_requests query...');
      const { data, error } = await query
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching dealer requests:', error);
        return [];
      }
      
      console.log('Dealer requests fetched:', data?.length || 0);
      return data || [];
    }
    console.warn('Query builder not available for dealer_requests');
    return [];
  } catch (error) {
    console.error('Error fetching dealer requests:', error);
    return [];
  }
};

// Fetch all orders
const fetchAllOrders = async () => {
  const supabase = adminSupabase || window.supabaseClient;
  console.log('Fetching orders, supabase available:', !!supabase);
  
  if (!supabase || typeof supabase.from !== 'function') {
    console.warn('Supabase not ready for fetching orders');
    return [];
  }
  
  try {
    const query = supabase.from('orders');
    if (query && typeof query.select === 'function') {
      console.log('Executing orders query...');
      const { data, error } = await query
        .select(`
          *,
          order_items (*)
        `)
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching orders:', error);
        return [];
      }
      
      console.log('Orders fetched:', data?.length || 0);
      return data || [];
    }
    console.warn('Query builder not available for orders');
    return [];
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
};

// Calculate admin statistics
const calculateAdminStatistics = (dealers, requests, orders) => {
  // Helper function to check if dealer is approved (handles boolean, string, null, undefined)
  const isApproved = (dealer) => {
    if (dealer.approved === true || dealer.approved === 'true' || dealer.approved === 1 || dealer.approved === '1') {
      return true;
    }
    return false;
  };
  
  const stats = {
    totalDealers: dealers.length,
    approvedDealers: dealers.filter(d => isApproved(d)).length,
    pendingDealers: dealers.filter(d => !isApproved(d)).length,
    pendingRequests: requests.filter(r => r.status === 'pending').length,
    approvedRequests: requests.filter(r => r.status === 'approved').length,
    rejectedRequests: requests.filter(r => r.status === 'rejected').length,
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'PENDING').length,
    approvedOrders: orders.filter(o => o.status === 'APPROVED').length,
    deliveredOrders: orders.filter(o => o.status === 'DELIVERED').length,
    rejectedOrders: orders.filter(o => o.status === 'REJECTED').length,
    totalRevenue: 0
  };
  
  // Calculate revenue only from delivered orders
  console.log('=== CALCULATING REVENUE (DELIVERED ORDERS ONLY) ===');
  console.log('Total orders received:', orders.length);
  
  let deliveredCount = 0;
  let deliveredRevenue = 0;
  
  orders.forEach(order => {
    const orderStatus = String(order.status || '').trim().toUpperCase();
    const orderTotal = parseFloat(order.total || 0);
    
    console.log(`Order #${order.id}: status="${orderStatus}", total=₹${orderTotal.toFixed(2)}`);
    
    if (orderStatus === 'DELIVERED') {
      stats.totalRevenue += orderTotal;
      deliveredCount++;
      deliveredRevenue += orderTotal;
      console.log(`✓ ADDED to revenue: Order #${order.id} - ₹${orderTotal.toFixed(2)}`);
    } else {
      console.log(`✗ SKIPPED (not delivered): Order #${order.id} - Status: "${orderStatus}"`);
    }
  });
  
  console.log('=== REVENUE SUMMARY ===');
  console.log(`Delivered orders: ${deliveredCount}`);
  console.log(`Total revenue (delivered only): ₹${deliveredRevenue.toFixed(2)}`);
  console.log(`Stats.totalRevenue: ₹${stats.totalRevenue.toFixed(2)}`);
  
  return stats;
};

// Render statistics
const renderStatistics = (stats) => {
  const totalDealersEl = document.getElementById('totalDealers');
  const pendingRequestsEl = document.getElementById('pendingRequests');
  const totalOrdersEl = document.getElementById('totalOrders');
  const totalRevenueEl = document.getElementById('totalRevenue');
  
  if (totalDealersEl) totalDealersEl.textContent = stats.totalDealers;
  if (pendingRequestsEl) pendingRequestsEl.textContent = stats.pendingRequests;
  if (totalOrdersEl) totalOrdersEl.textContent = stats.totalOrders;
  if (totalRevenueEl) {
    console.log('Rendering revenue to UI:', stats.totalRevenue);
    totalRevenueEl.textContent = `₹${stats.totalRevenue.toFixed(2)}`;
    console.log('Revenue displayed:', totalRevenueEl.textContent);
  }
};

// Render recent orders
const renderRecentOrders = (orders) => {
  const recentOrdersEl = document.getElementById('recentOrders');
  if (!recentOrdersEl) return;
  
  const recentOrders = orders.slice(0, 10); // Show last 10 orders
  
  if (recentOrders.length === 0) {
    recentOrdersEl.innerHTML = '<p>No orders yet</p>';
    return;
  }
  
  recentOrdersEl.innerHTML = `
    <div class="orders-table">
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background: #f1f5f9; border-bottom: 2px solid #e2e8f0;">
            <th style="padding: 0.75rem; text-align: left;">Order ID</th>
            <th style="padding: 0.75rem; text-align: left;">Dealer</th>
            <th style="padding: 0.75rem; text-align: left;">Date</th>
            <th style="padding: 0.75rem; text-align: right;">Total</th>
            <th style="padding: 0.75rem; text-align: center;">Payment</th>
            <th style="padding: 0.75rem; text-align: center;">Status</th>
          </tr>
        </thead>
        <tbody>
          ${recentOrders.map(order => {
            const status = (order.status || 'PENDING').toLowerCase();
            const paymentStatus = (order.payment_status || 'PENDING').toUpperCase();
            const date = order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A';
            
            // Payment status badge
            let paymentBadge = '';
            if (paymentStatus === 'PAID' && status !== 'delivered') {
              paymentBadge = `<span style="display: inline-flex; align-items: center; gap: 0.25rem; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 0.375rem 0.75rem; border-radius: 6px; font-size: 0.8rem; font-weight: 600; box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);">Paid</span>`;
            } else if (status === 'delivered') {
              paymentBadge = `<span style="display: inline-flex; align-items: center; gap: 0.25rem; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; padding: 0.375rem 0.75rem; border-radius: 6px; font-size: 0.8rem; font-weight: 600; box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);">🎉 Completed</span>`;
            } else if (paymentStatus === 'PENDING') {
              paymentBadge = `<span style="display: inline-flex; align-items: center; gap: 0.25rem; background: #fef3c7; color: #92400e; padding: 0.375rem 0.75rem; border-radius: 6px; font-size: 0.8rem; font-weight: 600; border: 1px solid #fbbf24;">⏳ Pending</span>`;
            } else {
              paymentBadge = `<span style="display: inline-flex; align-items: center; gap: 0.25rem; background: #f1f5f9; color: #64748b; padding: 0.375rem 0.75rem; border-radius: 6px; font-size: 0.8rem; font-weight: 500;">-</span>`;
            }
            
            return `
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 0.75rem;"><strong>#${order.id}</strong></td>
                <td style="padding: 0.75rem;">${order.dealer_name || 'N/A'}</td>
                <td style="padding: 0.75rem;">${date}</td>
                <td style="padding: 0.75rem; text-align: right;"><strong>₹${parseFloat(order.total || 0).toFixed(2)}</strong></td>
                <td style="padding: 0.75rem; text-align: center;">${paymentBadge}</td>
                <td style="padding: 0.75rem; text-align: center;"><span class="status-badge ${status}">${status}</span></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
      ${orders.length > 10 ? `<p style="margin-top: 1rem; text-align: center;"><a href="admin-orders.html" class="btn btn-secondary">View All ${orders.length} Orders →</a></p>` : ''}
    </div>
  `;
};

// Render recent activity
const renderRecentActivity = (requests, orders) => {
  const recentActivityEl = document.getElementById('recentActivity');
  if (!recentActivityEl) return;
  
  // Combine requests and orders, sort by date
  const activities = [
    ...requests.slice(0, 5).map(req => ({
      type: 'request',
      id: req.id,
      title: `Dealer Request: ${req.full_name || req.email || req.phone}`,
      status: req.status,
      date: req.created_at || req.updated_at,
      action: req.updated_by || 'System'
    })),
    ...orders.slice(0, 5).map(order => ({
      type: 'order',
      id: order.id,
      title: `Order #${order.id} from ${order.dealer_name}`,
      status: order.status,
      date: order.created_at,
      action: 'Dealer'
    }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);
  
  if (activities.length === 0) {
    recentActivityEl.innerHTML = '<p>No recent activity</p>';
    return;
  }
  
  recentActivityEl.innerHTML = `
    <div class="activity-list">
      ${activities.map(activity => {
        const date = new Date(activity.date).toLocaleString();
        return `
          <div class="activity-item">
            <div class="activity-icon">${activity.type === 'request' ? '📋' : '📦'}</div>
            <div class="activity-content">
              <p><strong>${activity.title}</strong></p>
              <small>${date} • ${activity.action}</small>
            </div>
            <div class="activity-status">
              <span class="status-badge ${activity.status.toLowerCase()}">${activity.status}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
};

// Render dealer statistics
const renderDealerStats = (dealers, requests) => {
  const dealerStatsEl = document.getElementById('dealerStats');
  if (!dealerStatsEl) return;
  
  // Helper function to check if dealer is approved (handles boolean, string, null, undefined)
  const isApproved = (dealer) => {
    if (dealer.approved === true || dealer.approved === 'true' || dealer.approved === 1 || dealer.approved === '1') {
      return true;
    }
    return false;
  };
  
  // Helper function to check if dealer has a pending request
  const hasPendingRequest = (dealer) => {
    // Match dealer by phone or email
    const dealerPhone = (dealer.phone || '').trim();
    const dealerEmail = (dealer.email || '').trim().toLowerCase();
    
    return requests.some(r => {
      const requestPhone = (r.phone || '').trim();
      const requestEmail = (r.email || '').trim().toLowerCase();
      return r.status === 'pending' && (
        requestPhone === dealerPhone || 
        requestEmail === dealerEmail ||
        (r.identifier && (r.identifier === dealerPhone || r.identifier === dealerEmail))
      );
    });
  };

  // Log dealer data for debugging
  console.log('Dealers data for stats:', dealers.map(d => ({
    id: d.id,
    name: d.full_name || d.fullName,
    approved: d.approved,
    approvedType: typeof d.approved,
    hasPending: hasPendingRequest(d)
  })));

  // Pending approval = dealers that are not approved AND have a pending request
  const pendingDealers = dealers.filter(d => !isApproved(d) && hasPendingRequest(d));

  const stats = {
    total: dealers.length,
    approved: dealers.filter(d => isApproved(d)).length,
    pending: pendingDealers.length,
    pendingRequests: requests.filter(r => r.status === 'pending').length
  };
  
  console.log('Dealer statistics:', stats);
  
  dealerStatsEl.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <h3>${stats.total}</h3>
        <p>Total Dealers</p>
      </div>
      <div class="stat-card">
        <h3>${stats.approved}</h3>
        <p>Approved Dealers</p>
      </div>
      <div class="stat-card">
        <h3>${stats.pending}</h3>
        <p>Pending Approval</p>
      </div>
      <div class="stat-card">
        <h3>${stats.pendingRequests}</h3>
        <p>Pending Requests</p>
      </div>
    </div>
    <div class="stats-actions">
      <a href="admin.html#requests" class="btn btn-secondary">Review Requests</a>
      <a href="admin.html" class="btn btn-outline">Manage Dealers</a>
    </div>
  `;
};

// Render order statistics
const renderOrderStats = (orders) => {
  const orderStatsEl = document.getElementById('orderStats');
  if (!orderStatsEl) return;
  
  // Calculate statistics with case-insensitive status matching
  const stats = {
    total: orders.length,
    pending: orders.filter(o => String(o.status || '').toUpperCase() === 'PENDING').length,
    approved: orders.filter(o => String(o.status || '').toUpperCase() === 'APPROVED').length,
    delivered: orders.filter(o => String(o.status || '').toUpperCase() === 'DELIVERED').length,
    rejected: orders.filter(o => String(o.status || '').toUpperCase() === 'REJECTED').length,
    totalRevenue: orders
      .filter(o => {
        const status = String(o.status || '').toUpperCase();
        return status === 'DELIVERED';
      })
      .reduce((sum, o) => {
        const orderTotal = parseFloat(o.total || 0);
        console.log(`renderOrderStats: Adding to revenue: Order #${o.id} (${String(o.status || '').toUpperCase()}) - ₹${orderTotal.toFixed(2)}`);
        return sum + orderTotal;
      }, 0)
  };
  
  console.log('renderOrderStats: Total revenue (delivered only):', stats.totalRevenue);

  orderStatsEl.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <h3>${stats.total}</h3>
        <p>Total Orders</p>
      </div>
      <div class="stat-card">
        <h3>${stats.pending}</h3>
        <p>Pending</p>
      </div>
      <div class="stat-card">
        <h3>${stats.approved}</h3>
        <p>Approved</p>
      </div>
      <div class="stat-card">
        <h3>${stats.delivered}</h3>
        <p>Delivered</p>
      </div>
      <div class="stat-card">
        <h3>₹${stats.totalRevenue.toFixed(2)}</h3>
        <p>Revenue</p>
      </div>
    </div>
    <div class="stats-actions">
      <a href="admin-orders.html" class="btn btn-secondary">View All Orders</a>
      <a href="admin-preview.html" class="btn btn-outline">Manage Products</a>
    </div>
  `;
};

// Load all dashboard data
const loadDashboardData = async () => {
  console.log('Admin Dashboard: loadDashboardData called');
  
  // Check if admin is logged in
  const currentAdmin = getCurrentAdminForDashboard();
  if (!currentAdmin) {
    console.log('Admin Dashboard: No admin logged in, redirecting...');
    // Redirect to login
    window.location.href = 'admin.html';
    return;
  }
  
  console.log('Admin Dashboard: Admin logged in, waiting for Supabase...');
  
  // Wait for Supabase to be ready
  await waitForSupabase();
  
  const supabase = adminSupabase || window.supabaseClient;
  console.log('Admin Dashboard: Supabase check', {
    hasAdminSupabase: !!adminSupabase,
    hasWindowClient: !!window.supabaseClient,
    hasSupabase: !!supabase,
    supabaseType: typeof supabase,
    hasFrom: supabase && typeof supabase.from === 'function'
  });
  
  if (!supabase || typeof supabase.from !== 'function') {
    console.error('Supabase not available for admin dashboard');
    const totalDealersEl = document.getElementById('totalDealers');
    const pendingRequestsEl = document.getElementById('pendingRequests');
    const totalOrdersEl = document.getElementById('totalOrders');
    const totalRevenueEl = document.getElementById('totalRevenue');
    
    if (totalDealersEl) totalDealersEl.textContent = 'N/A';
    if (pendingRequestsEl) pendingRequestsEl.textContent = 'N/A';
    if (totalOrdersEl) totalOrdersEl.textContent = 'N/A';
    if (totalRevenueEl) totalRevenueEl.textContent = 'N/A';
    
    if (typeof showToast === 'function') {
      showToast('Unable to connect to database. Please check your connection.', 'error');
    } else {
      alert('Unable to connect to database. Please check your connection.');
    }
    return;
  }
  
  // Test Supabase connection
  try {
    console.log('Admin Dashboard: Testing Supabase connection...');
    const testQuery = supabase.from('dealers').select('count', { count: 'exact', head: true });
    if (testQuery) {
      const { count, error: testError } = await testQuery;
      console.log('Admin Dashboard: Connection test result', { count, testError });
    }
  } catch (testErr) {
    console.warn('Admin Dashboard: Connection test failed', testErr);
  }
  
  try {
    console.log('Admin Dashboard: Fetching data...');
    // Fetch data in parallel
    const [dealers, requests, orders] = await Promise.all([
      fetchAllDealers(),
      fetchDealerRequests(),
      fetchAllOrders()
    ]);
    
    console.log('Admin Dashboard Data:', { 
      dealers: dealers.length, 
      requests: requests.length, 
      orders: orders.length,
      dealersData: dealers.slice(0, 3), // First 3 for debugging
      requestsData: requests.slice(0, 3),
      ordersData: orders.slice(0, 3)
    });
    
    // Calculate and render statistics
    const stats = calculateAdminStatistics(dealers, requests, orders);
    console.log('Calculated Admin Statistics:', stats);
    renderStatistics(stats);
    
    // Render recent orders
    renderRecentOrders(orders);
    
    // Render recent activity
    renderRecentActivity(requests, orders);
    
    // Render dealer statistics
    renderDealerStats(dealers, requests);
    
    // Render order statistics
    renderOrderStats(orders);
    
    console.log('Admin Dashboard: Data loaded successfully');
    
  } catch (error) {
    console.error('Error loading dashboard data:', error);
    console.error('Error stack:', error.stack);
    if (typeof showToast === 'function') {
      showToast('Error loading dashboard data. Please refresh the page.', 'error');
    } else {
      alert('Error loading dashboard data. Please refresh the page.');
    }
  }
};

// Initialize dashboard when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', async () => {
    await waitForSupabase();
    loadDashboardData();
  });
} else {
  waitForSupabase().then(() => {
    loadDashboardData();
  });
}

// Refresh data every 30 seconds
setInterval(() => {
  const supabase = adminSupabase || window.supabaseClient;
  if (supabase && getCurrentAdmin()) {
    loadDashboardData();
  }
}, 30000);

