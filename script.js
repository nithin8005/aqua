const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const yearSpan = document.getElementById("year");
const dealerForm = document.getElementById("dealerForm");
const submitBtn = document.getElementById("submitBtn");
const countdownEls = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};
const dealerTriggers = document.querySelectorAll("[data-auth-trigger='dealer']");
const authModal = document.getElementById("authModal");
const authClose = document.getElementById("authClose");
const authBackdrop = document.querySelector(".auth-modal__backdrop");
const authTabs = document.querySelectorAll("[data-auth-tab]");
const authForms = document.querySelectorAll(".auth-form");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const authStatus = document.getElementById("authStatus");
const authContinue = document.getElementById("authContinue");
const authResyncButtons = document.querySelectorAll("[data-auth-resync]");
const dealerAccessKey = "prakruthiDealerAccess";
const dealerRequestsKey = "prakruthiDealerRequests";
const dealerAccountsKey = "prakruthiDealerAccounts";
const lastDealerCredentialsKey = "prakruthiDealerLastCredentials";
const approvedDealersKey = "prakruthiApprovedDealers";
const currentDealerKey = "prakruthiCurrentDealer";
let dealerRedirectTarget = "dealer.html";

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpening = !navLinks.classList.contains("open");
    
    // Remove any inline styles that might interfere
    navLinks.style.visibility = "";
    navLinks.style.opacity = "";
    
    navLinks.classList.toggle("open");
    navToggle.classList.toggle("active");
    
    // Allow body scrolling even when menu is open
    // Removed body scroll lock to allow main screen scrolling
  });

  // Close menu when clicking on a link and update active state
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      
      // For external links (like index.html), allow normal navigation
      if (href && (href.startsWith("http") || href.endsWith(".html") || href.includes("/"))) {
        // Close menu immediately for external navigation
        navLinks.classList.remove("open");
        navToggle.classList.remove("active");
        // Allow default navigation to proceed
        return true;
      }
      
      // For hash links, close menu and let default behavior happen
      navLinks.classList.remove("open");
      navToggle.classList.remove("active");
      
      // Update active state for admin page
      if (document.body.classList.contains("admin-page")) {
        // Remove active from all links
        navLinks.querySelectorAll("a").forEach(a => a.classList.remove("active"));
        // Add active to clicked link
        link.classList.add("active");
      }
    });
  });
  
  // Update active menu item based on hash for admin page
  if (document.body.classList.contains("admin-page") && navLinks) {
    const updateActiveMenuItem = () => {
      const hash = window.location.hash;
      const allLinks = navLinks.querySelectorAll("a");
      
      // Remove active from all links
      allLinks.forEach(link => link.classList.remove("active"));
      
      // Find and activate the matching link
      if (hash) {
        const matchingLink = Array.from(allLinks).find(link => {
          const href = link.getAttribute("href");
          return href && (href === `admin.html${hash}` || href.endsWith(hash));
        });
        if (matchingLink) {
          matchingLink.classList.add("active");
          return;
        }
      }
      
      // Default to Admin link if no hash or hash doesn't match
      const adminLink = Array.from(allLinks).find(link => 
        link.getAttribute("href") === "admin.html"
      );
      if (adminLink) adminLink.classList.add("active");
    };
    
    // Update on page load
    updateActiveMenuItem();
    
    // Update on hash change
    window.addEventListener("hashchange", updateActiveMenuItem);
  }

// Navbar scroll behavior disabled - navbar scrolls with page
// Hide navbar on scroll down, show on scroll up (DISABLED)
let lastScrollTop = 0;
const navbar = document.querySelector(".navbar");
let scrollThreshold = 10; // Minimum scroll distance to trigger hide/show

// Disabled: Navbar now scrolls normally with the page
if (false && navbar) {
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Only apply on dealer page
    if (document.body.classList.contains("dealer-page")) {
      if (scrollTop <= 0) {
        // At the top - always show navbar
        navbar.classList.remove("navbar-hidden");
      } else if (scrollTop > lastScrollTop && scrollTop > scrollThreshold) {
        // Scrolling down - hide navbar
        navbar.classList.add("navbar-hidden");
      } else if (scrollTop < lastScrollTop) {
        // Scrolling up - show navbar
        navbar.classList.remove("navbar-hidden");
      }
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }, { passive: true });
}

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("active");
    }
  });

  // Close menu on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("active");
    }
  });
}

if (countdownEls.days && countdownEls.hours && countdownEls.minutes && countdownEls.seconds) {
  const now = new Date();
  const target = new Date(`${now.getFullYear()}-12-31T10:00:00+05:30`);
  const eventDate = now > target ? new Date(`${now.getFullYear() + 1}-12-31T10:00:00+05:30`) : target;

  const updateCountdown = () => {
    const diff = eventDate.getTime() - Date.now();
    if (diff <= 0) {
      countdownEls.days.textContent = "00";
      countdownEls.hours.textContent = "00";
      countdownEls.minutes.textContent = "00";
      countdownEls.seconds.textContent = "00";
      return;
    }
    const seconds = Math.floor(diff / 1000);
    const days = Math.floor(seconds / (3600 * 24));
    const hours = Math.floor((seconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    countdownEls.days.textContent = String(days).padStart(2, "0");
    countdownEls.hours.textContent = String(hours).padStart(2, "0");
    countdownEls.minutes.textContent = String(minutes).padStart(2, "0");
    countdownEls.seconds.textContent = String(secs).padStart(2, "0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

if (dealerForm && submitBtn) {
  dealerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    // Disable button to prevent double submission
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Processing...";
    
    try {
      const formData = new FormData(dealerForm);
      const name = formData.get("name") || "";
      const business = formData.get("business") || "";
      const phone = formData.get("phone") || "";
      const email = formData.get("email") || "";
      const location = formData.get("location") || "";
      const categoriesInterest = formData.get("categoriesInterest") || "";
      const message = formData.get("message") || "";

      // Validate required fields
      if (!name.trim() || !business.trim() || !phone.trim() || !location.trim()) {
        if (typeof showToast === 'function') {
          showToast("Please fill in all required fields (Name, Business, Mobile, City & State)", "warning");
        } else {
          alert("Please fill in all required fields (Name, Business, Mobile, City & State)");
        }
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        return;
      }

      // Validate phone number format (should have at least 10 digits)
      const phoneDigits = phone.replace(/\D/g, "");
      if (phoneDigits.length < 10) {
        if (typeof showToast === 'function') {
          showToast("Please enter a valid mobile number (at least 10 digits)", "warning");
        } else {
          alert("Please enter a valid mobile number (at least 10 digits)");
        }
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        return;
      }

      // Format the message for WhatsApp
      const lines = [
        "🛒 *Dealer Enquiry - Prakruthi Aqua Products*",
        "",
        "📋 *Personal Details:*",
        `👤 Name: ${name}`,
        `🏢 Business/Shop: ${business}`,
        `📱 Mobile: ${phone}`,
        email ? `📧 Email: ${email}` : "",
        `📍 Location: ${location}`,
        "",
        "📦 *Product Interest:*",
        `Categories: ${categoriesInterest}`,
        "",
        message ? `📝 *About Store:*\n${message}` : "",
        "",
        "Thank you for your interest! Our team will contact you soon.",
      ].filter(Boolean);

      const whatsappMessage = lines.join("\n");
      const text = encodeURIComponent(whatsappMessage);
      const whatsappNumber = "919036993371";
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`;

      // Save to database first
      try {
        const normalizedPhone = phone.replace(/\D/g, "");
        const normalizedEmail = email ? email.trim().toLowerCase() : null;
        const identifier = normalizedEmail || normalizedPhone;
        
        const payload = {
          type: 'signup',
          fullName: name.trim(),
          email: normalizedEmail || null,
          phone: normalizedPhone,
          identifier: identifier,
          message: `Business: ${business}\nLocation: ${location}\nCategories: ${categoriesInterest}${message ? `\nAbout Store: ${message}` : ''}`,
          status: 'pending'
        };

        await createDealerRequest(payload);
        console.log("Dealer request saved to database");
      } catch (error) {
        console.error("Error saving dealer request:", error);
        // Continue anyway - still open WhatsApp even if save fails
      }

      // Show success message
      if (typeof showToast === 'function') {
        showToast("Opening WhatsApp... Your enquiry has been saved!", "success", 3000);
      }

      // Open WhatsApp after a short delay
      setTimeout(() => {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        
        // Reset button after opening WhatsApp
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          // Optionally reset the form after successful submission
          // dealerForm.reset();
        }, 1000);
      }, 500);

    } catch (error) {
      console.error("Error processing form:", error);
      if (typeof showToast === 'function') {
        showToast("An error occurred. Please try again.", "error");
      } else {
        alert("An error occurred. Please try again.");
      }
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
  
  // Also handle click event for backward compatibility
  submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dealerForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
}

// ============================================
// SUPABASE CONFIGURATION (Declare early)
// ============================================
const SUPABASE_URL = window.__SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = window.__SUPABASE_ANON_KEY || 'your-anon-key';
let supabase = null;

// ============================================
// DEALER REQUESTS (Supabase)
// ============================================
const getDealerRequests = async () => {
  if (!supabase) {
    console.error('Supabase not initialized');
    return [];
  }
  
  try {
    const { data, error } = await supabase
      .from('dealer_requests')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching dealer requests:', error);
      return [];
    }
    
      // Convert to format expected by frontend
      return (data || []).map(req => ({
        id: req.id.toString(),
        type: req.type,
        fullName: req.full_name,
        email: req.email,
        phone: req.phone,
        identifier: req.identifier,
        message: req.message,
        status: req.status,
        note: req.note,
        updatedBy: req.updated_by || null, // Track which admin updated this
        createdAt: req.created_at,
        updatedAt: req.updated_at
      }));
  } catch (error) {
    console.error('Error fetching dealer requests:', error);
    return [];
  }
};

const createDealerRequest = async (payload) => {
  if (!supabase) {
    console.error('Supabase not initialized');
    throw new Error('Database not available');
  }
  
  try {
    const { data, error } = await supabase
      .from('dealer_requests')
      .insert([
        {
          type: payload.type || 'signup',
          full_name: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          identifier: payload.identifier,
          message: payload.message,
          status: 'pending'
        }
      ])
      .select()
      .single();
    
    if (error) {
      console.error('Error creating dealer request:', error);
      throw error;
    }
    
    return {
      id: data.id.toString(),
      type: data.type,
      fullName: data.full_name,
      email: data.email,
      phone: data.phone,
      identifier: data.identifier,
      message: data.message,
      status: data.status,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  } catch (error) {
    console.error('Error creating dealer request:', error);
    throw error;
  }
};

const updateDealerRequestStatus = async (id, status, note) => {
  // Get current admin to track who made the change
  const currentAdmin = getCurrentAdmin();
  const adminEmail = currentAdmin || 'unknown';
  
  if (!supabase) {
    // Fallback to localStorage
    const requests = await getDealerRequests();
  const targetIndex = requests.findIndex((request) => request.id === id);
  if (targetIndex === -1) return null;
  requests[targetIndex].status = status;
  requests[targetIndex].updatedAt = new Date().toISOString();
  requests[targetIndex].updatedBy = adminEmail; // Track which admin made the change
  if (note) {
    requests[targetIndex].note = note;
  }
    localStorage.setItem(dealerRequestsKey, JSON.stringify(requests));
  return requests[targetIndex];
  }
  
  try {
    // Build update data - only include fields that exist in the schema
    // Note: updated_by column may not exist in all database schemas, so we don't include it
    const updateData = { 
      status,
      updated_at: new Date().toISOString() // Explicitly set updated_at
    };
    
    if (note) {
      updateData.note = note;
    }
    
    console.log('Updating dealer request:', { id, status, updateData });
    
    const { data, error } = await supabase
      .from('dealer_requests')
      .update(updateData)
      .eq('id', parseInt(id))
      .select()
      .single();
    
    if (error) {
      console.error('Error updating dealer request:', error);
      throw error;
    }
    
    if (!data) {
      console.error('No data returned from update');
      return null;
    }
    
    console.log('Successfully updated dealer request:', data);
    
    return {
      id: data.id.toString(),
      type: data.type,
      fullName: data.full_name,
      email: data.email,
      phone: data.phone,
      identifier: data.identifier,
      message: data.message,
      status: data.status,
      note: data.note,
      updatedBy: data.updated_by || adminEmail,
      createdAt: data.created_at,
      updatedAt: data.updated_at || new Date().toISOString()
    };
  } catch (error) {
    console.error('Error updating dealer request:', error);
    throw error; // Re-throw so caller can handle it
  }
};

const clearResolvedRequests = async () => {
  if (!supabase) {
    // Fallback to localStorage
    const requests = (await getDealerRequests()).filter((request) => request.status === "pending");
    localStorage.setItem(dealerRequestsKey, JSON.stringify(requests));
  return requests;
  }
  
  try {
    const { error } = await supabase
      .from('dealer_requests')
      .delete()
      .neq('status', 'pending');
    
    if (error) {
      console.error('Error clearing resolved requests:', error);
    }
    
    return await getDealerRequests();
  } catch (error) {
    console.error('Error clearing resolved requests:', error);
    return [];
  }
};

const normalizeEmail = (value = "") => value.trim().toLowerCase();
const normalizePhone = (value = "") => value.replace(/\D/g, "");

const buildContactMatch = (payload = {}) => {
  return {
    email: normalizeEmail(payload.email || payload.identifier || ""),
    phone: normalizePhone(payload.phone || payload.identifier || ""),
  };
};

// ============================================
// DEALER ACCOUNTS (Supabase)
// ============================================
const getDealerAccounts = async () => {
  if (!supabase) {
    console.error('Supabase not initialized');
    return [];
  }
  
  try {
    const query = supabase.from('dealers');
    if (query && typeof query.select === 'function') {
      const { data, error } = await query.select('*');
      
      if (error) {
        console.error('Error fetching dealers:', error);
        return [];
      }
      
      return data || [];
    }
    return [];
  } catch (error) {
    console.error('Error fetching dealers:', error);
    return [];
  }
};

const registerDealerAccount = async ({ fullName, email, phone, password }) => {
  const normalizedEmail = normalizeEmail(email);
  const normalizedPhone = normalizePhone(phone);
  
  // Check if account exists - try both email and phone
  if (normalizedEmail) {
    const existingByEmail = await findDealerAccount(normalizedEmail);
    if (existingByEmail) {
      return { success: false, message: "Account with this email already exists. Try logging in." };
    }
  }
  if (normalizedPhone) {
    const existingByPhone = await findDealerAccount(normalizedPhone);
    if (existingByPhone) {
      return { success: false, message: "Account with this phone number already exists. Try logging in." };
    }
  }
  
  // If Supabase is available and properly initialized, use it
  if (supabase && typeof supabase.from === 'function') {
    try {
      const query = supabase.from('dealers');
      if (query && typeof query.insert === 'function') {
        const { data, error } = await query
          .insert([
            {
              full_name: fullName.trim(),
              email: normalizedEmail || null,
              phone: normalizedPhone,
              password: password, // ⚠️ SECURITY: Hash this before production! See DEPLOYMENT_GUIDE.md
              approved: false
            }
          ])
          .select()
          .single();
        
        if (error) {
          console.error('Error creating dealer:', error);
          // Check if it's a duplicate
          if (error.code === '23505') { // Unique violation
            return { success: false, message: "Account already exists. Try logging in." };
          }
          // Fall through to localStorage fallback
        } else if (data) {
          // Convert to format expected by frontend
          const account = {
            id: data.id.toString(),
            fullName: data.full_name,
            email: data.email,
            phone: data.phone,
            password: data.password,
            approved: data.approved,
            createdAt: data.created_at
          };
          
          // Also save to localStorage for fallback
          const accounts = await getDealerAccounts();
          accounts.push(account);
          localStorage.setItem(dealerAccountsKey, JSON.stringify(accounts));
          
          return { success: true, account };
        }
      }
    } catch (error) {
      console.error('Error creating dealer:', error);
      // Fall through to localStorage fallback
    }
  }
  
  // Fallback to localStorage
  const accounts = await getDealerAccounts();
  const account = {
    id: `dealer-${Date.now()}`,
    fullName: fullName.trim(),
    email: normalizedEmail,
    phone: normalizedPhone,
    password,
    approved: false,
    createdAt: new Date().toISOString(),
  };
  accounts.push(account);
  localStorage.setItem(dealerAccountsKey, JSON.stringify(accounts));
  return { success: true, account };
};

const findDealerAccount = async (identifier) => {
  if (!identifier) return null;
  
  const originalIdentifier = identifier.trim();
  const normalizedIdentifier = normalizeEmail(identifier);
  const normalizedPhone = normalizePhone(identifier);
  const isEmail = originalIdentifier.includes('@');
  
  // If Supabase is available and properly initialized, use it
  if (supabase && typeof supabase.from === 'function') {
    try {
      let query = supabase.from('dealers');
      
      // Validate that query is a proper query builder before using it
      if (query && typeof query.eq === 'function') {
        // Try email first if it looks like an email
        if (isEmail && normalizedIdentifier) {
          query = query.eq('email', normalizedIdentifier);
        } else if (normalizedPhone) {
          // Try phone - check both normalized and original
          query = query.or(`phone.eq.${normalizedPhone},phone.eq.${originalIdentifier}`);
        } else {
          // Fall through to localStorage
        }
        
        if (query && (isEmail || normalizedPhone)) {
          const { data, error } = await query.select().maybeSingle();
          
          if (error && error.code !== 'PGRST116') { // PGRST116 = not found
            // Only log actual errors, not "not found" cases
            console.error('Error finding dealer:', error);
            // Fall through to localStorage
          } else if (data) {
            // Convert to format expected by frontend
            return {
              id: data.id.toString(),
              fullName: data.full_name,
              email: data.email,
              phone: data.phone,
              password: data.password,
              approved: data.approved,
              createdAt: data.created_at
            };
          }
        }
        
        // If email lookup failed, try phone lookup (and vice versa)
        if (isEmail && normalizedPhone) {
          query = supabase.from('dealers').or(`phone.eq.${normalizedPhone},phone.eq.${originalIdentifier}`);
          const { data, error } = await query.select().maybeSingle();
          if (!error && data) {
            return {
              id: data.id.toString(),
              fullName: data.full_name,
              email: data.email,
              phone: data.phone,
              password: data.password,
              approved: data.approved,
              createdAt: data.created_at
            };
          }
        } else if (!isEmail && normalizedIdentifier && normalizedIdentifier.includes('@')) {
          query = supabase.from('dealers').eq('email', normalizedIdentifier);
          const { data, error } = await query.select().maybeSingle();
          if (!error && data) {
            return {
              id: data.id.toString(),
              fullName: data.full_name,
              email: data.email,
              phone: data.phone,
              password: data.password,
              approved: data.approved,
              createdAt: data.created_at
            };
          }
        }
      }
      // If query builder not available, silently fall through to localStorage
    } catch (error) {
      // Only log unexpected errors
      console.error('Unexpected error finding dealer:', error);
      // Fall through to localStorage fallback
    }
  }
  
  // Fallback to localStorage - normalize all comparisons
  const accounts = await getDealerAccounts();
  return accounts.find(
    (account) => {
      const accountEmail = normalizeEmail(account.email || '');
      const accountPhone = normalizePhone(account.phone || '');
      return (
        (accountEmail && accountEmail === normalizedIdentifier) ||
        (accountPhone && accountPhone === normalizedPhone) ||
        (account.phone && account.phone === originalIdentifier) ||
        (account.email && normalizeEmail(account.email) === normalizedIdentifier)
      );
    }
  ) || null;
};

// Update dealer approval status in Supabase
const updateDealerApproval = async (identifier, approved) => {
  if (!supabase || !identifier) {
    console.warn('Cannot update dealer approval: supabase or identifier missing');
    return;
  }
  
  try {
    const normalizedEmail = normalizeEmail(identifier);
    const normalizedPhone = normalizePhone(identifier);
    
    console.log('Updating dealer approval:', { identifier, normalizedEmail, normalizedPhone, approved });
    
    let query = supabase.from('dealers');
    
    if (normalizedEmail && normalizedEmail.includes('@')) {
      query = query.eq('email', normalizedEmail);
    } else if (normalizedPhone) {
      query = query.eq('phone', normalizedPhone);
    } else {
      query = query.eq('phone', identifier);
    }
    
    const { data, error } = await query.update({ approved: approved }).select();
    
    if (error) {
      console.error('Error updating dealer approval:', error);
      throw error;
    }
    
    if (data && data.length > 0) {
      console.log('Successfully updated dealer approval:', data);
    } else {
      console.warn('No dealer found to update with identifier:', identifier);
    }
  } catch (error) {
    console.error('Error updating dealer approval:', error);
  }
};

const findRequestForAccount = async (account) => {
  if (!account) return null;
  const { email, phone } = account;
  const requests = await getDealerRequests();
  return requests.find((request) => {
    const match = buildContactMatch(request);
    return (email && match.email && match.email === email) || (phone && match.phone && match.phone === phone);
  });
};

const syncDealerStatusFromRequest = (request) => {
  if (!request?.status) return;
  // Status stored in Supabase - no localStorage
  // Store approval per dealer identifier
  if (request.status === "approved") {
    const identifier = request.email || request.phone || request.identifier;
    if (identifier) {
      markDealerAsApproved(identifier);
    }
  }
};

// Store approved dealers by identifier
const getApprovedDealers = () => {
  try {
    return JSON.parse(localStorage.getItem(approvedDealersKey) || "[]");
  } catch {
    return [];
  }
};

const markDealerAsApproved = (identifier) => {
  const approved = getApprovedDealers();
  const normalized = normalizeEmail(identifier) || normalizePhone(identifier);
  if (normalized && !approved.includes(normalized)) {
    approved.push(normalized);
    localStorage.setItem(approvedDealersKey, JSON.stringify(approved));
  }
};

const isDealerApproved = async (identifier) => {
  if (!identifier) return false;
  
  // First check database directly (Supabase)
  if (supabase && typeof supabase.from === 'function') {
    try {
      const account = await findDealerAccount(identifier);
      if (account && account.approved) {
        // Also update localStorage cache
        const normalized = normalizeEmail(identifier) || normalizePhone(identifier);
        if (normalized) {
          const approved = getApprovedDealers();
          if (!approved.includes(normalized)) {
            approved.push(normalized);
            localStorage.setItem(approvedDealersKey, JSON.stringify(approved));
          }
        }
        return true;
      }
    } catch (error) {
      console.error('Error checking dealer approval in database:', error);
      // Fall through to localStorage check
    }
  }
  
  // Fallback to localStorage cache
  const approved = getApprovedDealers();
  const normalized = normalizeEmail(identifier) || normalizePhone(identifier);
  return approved.includes(normalized);
};

// Store current logged-in dealer in Supabase sessions table
// Use memory for synchronous access, Supabase for persistence
const setCurrentDealer = async (identifier) => {
  if (!identifier) {
    window.__currentDealerSession = null;
    return;
  }
  
  // Store in memory for synchronous access
  window.__currentDealerSession = identifier;
  
  // Also store in Supabase if available
  if (supabase) {
    try {
      const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      await supabase
        .from('dealer_sessions')
        .upsert({
          session_id: sessionId,
          dealer_identifier: identifier,
          created_at: new Date().toISOString(),
          expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days
        }, {
          onConflict: 'dealer_identifier'
        });
    } catch (error) {
      console.error('Error storing dealer session in Supabase:', error);
      // Continue anyway - session is in memory
    }
  }
};

// Synchronous getter (for backward compatibility)
// Loads from Supabase on first call if not in memory
const getCurrentDealer = () => {
  // Return from memory if available
  if (window.__currentDealerSession) {
    return window.__currentDealerSession;
  }
  
  // Try to load from Supabase (async, but we return synchronously)
  // This will be loaded on next page load via init function
  return null;
};

// Initialize dealer session from Supabase on page load
const initDealerSession = async () => {
  if (!supabase) return;
  
  try {
    const { data } = await supabase
      .from('dealer_sessions')
      .select('dealer_identifier, expires_at')
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    
    if (data && data.dealer_identifier) {
      window.__currentDealerSession = data.dealer_identifier;
    }
  } catch (error) {
    console.error('Error loading dealer session:', error);
  }
};

// Helper functions to get dealer-specific storage keys
const getDealerCartKey = (dealerIdentifier) => {
  if (!dealerIdentifier) return null;
  return `dealerCart_${dealerIdentifier}`;
};

const getDealerNotificationsKey = (dealerIdentifier) => {
  if (!dealerIdentifier) return null;
  return `dealerNotifications_${dealerIdentifier}`;
};

const getDealerPhoneKey = (dealerIdentifier) => {
  if (!dealerIdentifier) return null;
  return `dealerPhone_${dealerIdentifier}`;
};

// Get current dealer's storage keys
const getCurrentDealerCartKey = () => {
  const dealer = getCurrentDealer();
  return dealer ? getDealerCartKey(dealer) : null;
};

const getCurrentDealerNotificationsKey = () => {
  const dealer = getCurrentDealer();
  return dealer ? getDealerNotificationsKey(dealer) : null;
};

const getCurrentDealerPhoneKey = () => {
  const dealer = getCurrentDealer();
  return dealer ? getDealerPhoneKey(dealer) : null;
};

const toggleModal = (open) => {
  const modal = document.getElementById("authModal");
  if (!modal) {
    console.error("Cannot toggle modal: authModal element not found");
    return;
  }
  if (open) {
    modal.classList.add("open");
    document.body.classList.add("modal-open");
    console.log("Modal opened");
  } else {
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    console.log("Modal closed");
  }
};

const setAuthTab = (tabName) => {
  authTabs.forEach((tab) => {
    const isActive = tab.dataset.authTab === tabName;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  authForms.forEach((form) => {
    form.classList.toggle("active", form.id === `${tabName}Form`);
  });
};

const getDealerStatus = async () => {
  // First check if current logged-in dealer is approved (check database)
  const currentDealer = getCurrentDealer();
  if (currentDealer) {
    const approved = await isDealerApproved(currentDealer);
    if (approved) {
      return "approved";
    }
  }
  // No localStorage - check Supabase only
  return null;
};

const getStatusMessage = (status) => {
  switch (status) {
    case "pending":
      return "Request received. Waiting for admin approval.";
    case "approved":
      return "Access granted. You can enter the dealer portal.";
    case "rejected":
      return "Request declined. Please contact admin for assistance.";
    default:
      return "";
  }
};

const refreshAuthUI = async (customMessage) => {
  const status = await getDealerStatus();
  const requests = await getDealerRequests();
  const pendingRequest = requests.find((request) => request.status === "pending");
  const lastDecision = requests.find((request) => request.status !== "pending");
  
  // If status is approved and dealer is logged in, redirect to dealer page
  // But don't redirect if we're on dealer-related pages (dashboard, cart, products, notifications, orders, admin, or index page)
  const isDashboardPage = window.location.pathname.includes('dealer-dashboard.html') || 
                          window.location.pathname.endsWith('dealer-dashboard.html');
  const isCartPage = window.location.pathname.includes('dealer-cart.html') || 
                     window.location.pathname.endsWith('dealer-cart.html');
  const isProductsPage = window.location.pathname.includes('dealer-products.html') || 
                         window.location.pathname.endsWith('dealer-products.html');
  const isNotificationsPage = window.location.pathname.includes('dealer-notifications.html') || 
                              window.location.pathname.endsWith('dealer-notifications.html');
  const isOrdersPage = window.location.pathname.includes('dealer-orders.html') || 
                       window.location.pathname.endsWith('dealer-orders.html');
  const isDealerPage = window.location.pathname.includes('dealer.html') || 
                       window.location.pathname.endsWith('dealer.html');
  const isAdminPage = window.location.pathname.includes('admin.html') || 
                      window.location.pathname.endsWith('admin.html') ||
                      document.body.classList.contains('admin-page');
  const isIndexPage = window.location.pathname.includes('index.html') || 
                     window.location.pathname.endsWith('index.html') ||
                     window.location.pathname === '/' ||
                     window.location.pathname.endsWith('/');
  const isAboutPage = window.location.pathname.includes('about.html') ||
                     window.location.pathname.endsWith('about.html');
  
  if (status === "approved" && !isDashboardPage && !isAdminPage && !isIndexPage && !isAboutPage) {
    const currentDealer = getCurrentDealer();
    if (currentDealer) {
      // Dealer is approved and logged in - redirect to dealer page
      // But don't redirect if already on dealer-related pages (dealer.html, dealer-cart.html, dealer-products.html, dealer-notifications.html, dealer-orders.html, dealer-dashboard.html)
      const currentPath = window.location.pathname || window.location.href;
      if (!isDealerPage && !isCartPage && !isProductsPage && !isNotificationsPage && !isOrdersPage && !isDashboardPage && !isAdminPage && !isIndexPage && !isAboutPage) {
        if (authStatus) {
          authStatus.textContent = "Access approved. Redirecting to dealer portal...";
        }
        setTimeout(() => {
          window.location.href = dealerRedirectTarget;
        }, 1000);
        return;
      }
    }
  }
  
  if (authStatus) {
    let detail = "";
    if (pendingRequest && status === "pending") {
      detail = `Submitted ${new Date(pendingRequest.createdAt).toLocaleString()}.`;
    } else if (lastDecision && status !== "pending") {
      detail = `${status === "approved" ? "Approved" : "Rejected"} on ${new Date(
        lastDecision.updatedAt || lastDecision.createdAt
      ).toLocaleString()}.`;
    }
    const baseMessage = customMessage ?? getStatusMessage(status);
    authStatus.textContent = [baseMessage, detail].filter(Boolean).join(" ");
  }
  if (authContinue) {
    authContinue.hidden = status !== "approved";
  }
};

// No longer storing credentials in localStorage - security best practice
const saveLastDealerCredentials = (identifier, password) => {
  // Credentials not stored - removed localStorage
};

const loadLastDealerCredentials = () => {
  // Credentials not stored - removed localStorage
  return null;
};

const hydrateLoginForm = () => {
  if (!loginForm) return;
  const identifierInput = loginForm.querySelector('[name="identifier"]');
  const passwordInput = loginForm.querySelector('[name="password"]');
  if (!identifierInput) return;
  const stored = loadLastDealerCredentials();
  if (!stored) return;
  identifierInput.value = stored.identifier;
  if (stored.password && passwordInput) {
    passwordInput.value = stored.password;
  }
};

const handlePendingSubmission = async (message, payload) => {
  const currentStatus = await getDealerStatus();
  if (currentStatus === "approved") {
    refreshAuthUI("Access already approved. Enter the dealer portal.");
    if (authContinue) {
      authContinue.hidden = false;
    }
    return;
  }
  // Status stored in Supabase - no localStorage
  if (payload) {
    await createDealerRequest(payload);
  }
  refreshAuthUI(message);
};

// Setup dealer trigger click handlers
const setupDealerTriggers = () => {
  const triggers = document.querySelectorAll("[data-auth-trigger='dealer']");
  const modal = document.getElementById("authModal");
  
  if (triggers.length === 0) {
    console.warn("No dealer triggers found");
    return;
  }
  
  if (!modal) {
    console.error("Auth modal not found! Make sure authModal element exists in HTML.");
  }
  
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", async (event) => {
      event.preventDefault();
      console.log("Dealer link clicked");
      const href = trigger.getAttribute("href") || "dealer.html";
      
      // Only auto-redirect if there's a logged-in dealer who is approved
      const currentDealer = getCurrentDealer();
      if (currentDealer) {
        const isApproved = await isDealerApproved(currentDealer);
        if (isApproved) {
          // Dealer is logged in and approved, go directly to dealer page
          console.log("Dealer approved, redirecting to", href);
          window.location.href = href;
          return;
        }
      }
      
      // Show login modal for new users or unapproved dealers
      const authModalEl = document.getElementById("authModal");
      if (!authModalEl) {
        console.error("Auth modal not found! Redirecting to dealer page.");
        window.location.href = href;
        return;
      }
      
      console.log("Showing login modal");
      dealerRedirectTarget = href;
      setAuthTab("login");
      toggleModal(true);
      refreshAuthUI(); // Don't await - let it update in background
    });
  });
  
  console.log(`Setup ${triggers.length} dealer trigger(s)`);
};

// Setup modal close handlers
const setupModalHandlers = () => {
  const closeBtn = document.getElementById("authClose");
  const backdrop = document.querySelector(".auth-modal__backdrop");
  
  if (closeBtn) {
    closeBtn.addEventListener("click", () => toggleModal(false));
  }
  
  if (backdrop) {
    backdrop.addEventListener("click", () => toggleModal(false));
  }
};

// Run setup when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setupDealerTriggers();
    setupModalHandlers();
  });
} else {
  // DOM is already ready
  setupDealerTriggers();
  setupModalHandlers();
}

// Legacy handlers (for backward compatibility)
if (authClose) {
  authClose.addEventListener("click", () => toggleModal(false));
}

if (authBackdrop) {
  authBackdrop.addEventListener("click", () => toggleModal(false));
}

if (authModal) {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && authModal.classList.contains("open")) {
      toggleModal(false);
    }
  });
}

if (authTabs.length) {
  authTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setAuthTab(tab.dataset.authTab);
    });
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const formData = new FormData(loginForm);
      const identifier = (formData.get("identifier") || "").trim();
      const password = formData.get("password") || "";
      
      if (!identifier || !password) {
        refreshAuthUI("Please enter both email/phone and password.");
        return;
      }
      
      const account = await findDealerAccount(identifier);
      if (!account) {
        refreshAuthUI("Account not found. Please sign up first.");
        return;
      }
      if (account.password !== password) {
        refreshAuthUI("Incorrect password. Please try again.");
        return;
      }
    saveLastDealerCredentials(identifier, password);
    // Store current dealer identifier
    setCurrentDealer(identifier);
    // Update buttons and check auth immediately
    updateDealerAuthButtons();
    checkDealerAuth();
    
    // Check if this dealer is already approved (check database)
    const isApproved = await isDealerApproved(identifier);
    if (isApproved) {
      refreshAuthUI("Access approved. Redirecting to dealer portal.");
      toggleModal(false);
      updateDealerAuthButtons();
      window.dispatchEvent(new CustomEvent('dealer:logged-in'));
      // Always redirect to dealer page after approval
      setTimeout(() => {
        window.location.href = dealerRedirectTarget;
      }, 500);
      return;
    }
    
    const relatedRequest = await findRequestForAccount(account);
    if (relatedRequest) {
      syncDealerStatusFromRequest(relatedRequest);
      if (relatedRequest.status === "approved") {
        markDealerAsApproved(identifier);
        await updateDealerApproval(identifier, true);
        refreshAuthUI("Access approved. Redirecting to dealer portal.");
        toggleModal(false);
        updateDealerAuthButtons();
        checkDealerAuth();
        window.dispatchEvent(new CustomEvent('dealer:logged-in'));
        // Always redirect to dealer page after approval
        setTimeout(() => {
          window.location.href = dealerRedirectTarget;
        }, 500);
        return;
      }
      if (relatedRequest.status === "pending") {
        refreshAuthUI("Request already pending. Waiting for admin approval.");
        return;
      }
      if (relatedRequest.status === "rejected") {
        refreshAuthUI("Previous request rejected. Submitting a new request.");
      }
    } else {
      const status = await getDealerStatus();
      if (status === "approved") {
        markDealerAsApproved(identifier);
        await updateDealerApproval(identifier, true);
        refreshAuthUI("Access already approved. Redirecting to dealer portal.");
        toggleModal(false);
        updateDealerAuthButtons();
        checkDealerAuth();
        window.dispatchEvent(new CustomEvent('dealer:logged-in'));
        // Always redirect to dealer page after approval
        setTimeout(() => {
          window.location.href = dealerRedirectTarget;
        }, 500);
        return;
      }
    }
    
    // Check if dealer is approved in database
    if (account.approved) {
      markDealerAsApproved(identifier);
      refreshAuthUI("Access approved. Redirecting to dealer portal.");
      toggleModal(false);
      updateDealerAuthButtons();
      window.dispatchEvent(new CustomEvent('dealer:logged-in'));
      // Always redirect to dealer page after approval
      setTimeout(() => {
        window.location.href = dealerRedirectTarget;
      }, 500);
      return;
    }
    // For unapproved dealers, show message and keep them on the dealer page
    handlePendingSubmission("Login successful. Waiting for admin approval.", {
      type: "login",
      identifier: account.email || account.phone,
      email: account.email,
      phone: account.phone,
      message: `Login request from ${account.fullName || "Dealer prospect"}`,
    });
    // Don't close modal immediately - let them see the status message
    // The modal will stay open showing the approval status
    loginForm.reset();
    } catch (error) {
      console.error('Login error:', error);
      refreshAuthUI("An error occurred during login. Please try again.");
    }
  });
}

if (signupForm) {
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const formData = new FormData(signupForm);
      const fullName = (formData.get("fullName") || "").trim();
      const email = (formData.get("email") || "").trim();
      const phone = (formData.get("phone") || "").trim();
      const password = formData.get("newPassword") || "";
      
      if (!fullName || (!email && !phone) || !password) {
        refreshAuthUI("Please fill in all required fields.");
        return;
      }
      
      const result = await registerDealerAccount({ fullName, email, phone, password });
      if (!result.success) {
        refreshAuthUI(result.message);
        return;
      }
      
      const identifier = email || phone;
      if (!identifier) {
        refreshAuthUI("Please provide either an email or phone number.");
        return;
      }
      
      saveLastDealerCredentials(identifier, password);
      // Store current dealer identifier
      setCurrentDealer(identifier);
      updateDealerAuthButtons();
      
      // Check if dealer is already approved (might have been approved before signup)
      const isApprovedCheck = await isDealerApproved(identifier);
      if (isApprovedCheck || result.account?.approved) {
        markDealerAsApproved(identifier);
        refreshAuthUI("Access approved. Redirecting to dealer portal.");
        toggleModal(false);
        window.dispatchEvent(new CustomEvent('dealer:logged-in'));
        // Always redirect to dealer page after approval
        setTimeout(() => {
          window.location.href = dealerRedirectTarget;
        }, 500);
        return;
      }
      
      handlePendingSubmission("Sign-up finished. Please login.", {
        type: "signup",
        fullName,
        email,
        phone,
        identifier: identifier,
        message: "New sign-up",
      });
      signupForm.reset();
      setAuthTab("login");
      hydrateLoginForm();
    } catch (error) {
      console.error('Signup error:', error);
      refreshAuthUI("An error occurred during signup. Please try again.");
    }
  });
}

if (authContinue) {
  authContinue.addEventListener("click", async () => {
    const status = await getDealerStatus();
    if (status === "approved") {
      window.location.href = dealerRedirectTarget;
      toggleModal(false);
    } else {
      refreshAuthUI("Access not approved yet.");
    }
  });
}

if (authResyncButtons.length) {
  authResyncButtons.forEach((button) => {
    button.addEventListener("click", () => {
      refreshAuthUI("Refreshing status...");
    });
  });
}

// Auto-check approval status on page load if dealer has saved credentials
const checkSavedDealerApproval = async () => {
  const saved = loadLastDealerCredentials();
  if (saved?.identifier) {
    setCurrentDealer(saved.identifier);
    // If dealer is approved, update status
    const isApproved = await isDealerApproved(saved.identifier);
    if (isApproved) {
      // Status stored in Supabase - no localStorage
    }
    // Update buttons after setting current dealer - defer until function is defined
    if (typeof updateDealerAuthButtons === 'function') {
      updateDealerAuthButtons();
    } else {
      // Function not defined yet, call it after a delay
      setTimeout(() => {
        if (typeof updateDealerAuthButtons === 'function') {
          updateDealerAuthButtons();
        }
      }, 100);
    }
  }
};

// Don't call this immediately - wait for functions to be defined
// checkSavedDealerApproval(); // Will be called after functions are defined
refreshAuthUI(); // Async - will update in background

const startStatusPolling = () => {
  const poll = async () => {
    const status = await getDealerStatus();
    refreshAuthUI();
    if (status !== "approved") {
      setTimeout(poll, 4000);
    }
  };
  poll();
};

startStatusPolling();

// ============================================
// DEALER PAGE LOGIN/LOGOUT BUTTONS
// ============================================
// Update dealer profile in hamburger menu
const updateDealerProfile = async () => {
  const profileSection = document.getElementById("dealerProfileSection");
  if (!profileSection) return;
  
  const currentDealer = getCurrentDealer();
  const isLoggedIn = currentDealer !== null && currentDealer.trim() !== "";
  
  if (!isLoggedIn) {
    profileSection.style.display = "none";
    return;
  }
  
  // Show profile section
  profileSection.style.display = "block";
  
  // Fetch dealer account info
  const account = await findDealerAccount(currentDealer);
  
  if (account) {
    const nameEl = document.getElementById("dealerProfileName");
    const emailEl = document.getElementById("dealerProfileEmail");
    const phoneEl = document.getElementById("dealerProfilePhone");
    const initialsEl = document.getElementById("dealerProfileInitials");
    
    if (nameEl) {
      nameEl.textContent = account.fullName || "Dealer";
    }
    
    if (emailEl) {
      emailEl.textContent = account.email || "No email";
      emailEl.style.display = account.email ? "block" : "none";
    }
    
    if (phoneEl) {
      phoneEl.textContent = account.phone || "No phone";
    }
    
    if (initialsEl) {
      // Get initials from name
      const name = account.fullName || "U";
      const initials = name
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      initialsEl.textContent = initials || "U";
    }
  } else {
    // Fallback if account not found
    const nameEl = document.getElementById("dealerProfileName");
    const emailEl = document.getElementById("dealerProfileEmail");
    const phoneEl = document.getElementById("dealerProfilePhone");
    
    if (nameEl) nameEl.textContent = "Dealer";
    if (emailEl) {
      emailEl.textContent = currentDealer.includes("@") ? currentDealer : "No email";
      emailEl.style.display = currentDealer.includes("@") ? "block" : "none";
    }
    if (phoneEl) phoneEl.textContent = currentDealer.includes("@") ? "No phone" : currentDealer;
  }
};

const updateDealerAuthButtons = () => {
  const loginBtn = document.getElementById("dealerLoginBtn");
  const logoutBtn = document.getElementById("dealerLogoutBtn");
  const navLogoutItem = document.getElementById("navLogoutItem");
  
  if (!loginBtn || !logoutBtn) {
    // Buttons might not exist on all pages, that's okay
    return;
  }
  
  const currentDealer = getCurrentDealer();
  const isLoggedIn = currentDealer !== null && currentDealer.trim() !== "";
  
  // Debug log
  console.log("Dealer auth check:", { currentDealer, isLoggedIn, hasLoginBtn: !!loginBtn, hasLogoutBtn: !!logoutBtn });
  
  // Show logout button if logged in, login button if not
  // Approval status doesn't affect button visibility - just content access
  if (isLoggedIn) {
    // Show logout button in dropdown, hide login
    loginBtn.style.display = "none";
    if (navLogoutItem) {
      navLogoutItem.style.display = "block";
    }
    console.log("✓ Showing logout button in dropdown");
  } else {
    // Show login button, hide logout in dropdown
    loginBtn.style.display = "inline-flex"; // Use inline-flex to match button styling
    if (navLogoutItem) {
      navLogoutItem.style.display = "none";
    }
    console.log("✓ Showing login button");
  }
  
  // Update profile in hamburger menu
  updateDealerProfile();
};

// Now that updateDealerAuthButtons is defined, call checkSavedDealerApproval
checkSavedDealerApproval();

// Logout Modal Functions (defined globally for reuse)
// Note: These elements might not exist on all pages, so we check for them before use
let logoutModal = null;
let logoutCancelBtn = null;
let logoutConfirmBtn = null;
let logoutModalBackdrop = null;

// Initialize logout modal elements when DOM is ready
const initLogoutModalElements = () => {
  logoutModal = document.getElementById("logoutModal");
  logoutCancelBtn = document.getElementById("logoutCancelBtn");
  logoutConfirmBtn = document.getElementById("logoutConfirmBtn");
  logoutModalBackdrop = document.querySelector(".logout-modal__backdrop");
};

const showLogoutModal = () => {
  if (logoutModal) {
    logoutModal.classList.add("open");
    logoutModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }
};

const hideLogoutModal = () => {
  if (logoutModal) {
    logoutModal.classList.remove("open");
    logoutModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }
};

// Setup login/logout button handlers
const setupDealerAuthButtons = () => {
  const loginBtn = document.getElementById("dealerLoginBtn");
  const logoutBtn = document.getElementById("dealerLogoutBtn");
  
  if (loginBtn) {
    loginBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const modal = document.getElementById("authModal");
      if (modal) {
        setAuthTab("login");
        toggleModal(true);
        refreshAuthUI();
      } else {
        // Fallback: redirect to index.html for login
        window.location.href = "index.html";
      }
    });
  }
  
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (event) => {
      event.preventDefault();
      showLogoutModal();
    });
  }
  
  const performLogout = () => {
    // Only clear SESSION data, NOT persistent data (cart, orders, notifications)
    // Persistent data is stored per dealer identifier and should remain after logout
    
    // Clear session identifiers
    localStorage.removeItem(currentDealerKey);
    localStorage.removeItem(dealerAccessKey);
    
    // Optionally clear saved credentials for security (dealer will need to re-enter)
    // Comment out the line below if you want to keep credentials for convenience
    localStorage.removeItem(lastDealerCredentialsKey);
    
    // DO NOT clear dealer-specific data:
    // - dealerCart_{identifier} - Cart should persist
    // - dealerNotifications_{identifier} - Notifications should persist
    // - dealerPhone_{identifier} - Phone should persist
    // - Orders are stored in Supabase/database and persist automatically
    
    // Clear old shared keys (for backward compatibility cleanup)
    localStorage.removeItem("dealerCart");
    localStorage.removeItem("dealerPhone");
    
    // Clear approved dealers cache (optional - you might want to keep this)
    // localStorage.removeItem(approvedDealersKey);
    
    hideLogoutModal();
    showToast("Logged out successfully", "success", 2000);
    
    // Redirect to index.html (home page) after a short delay
    setTimeout(() => {
      window.location.replace("index.html");
    }, 1500);
  };
  
  // Setup logout modal handlers (only once)
  if (logoutCancelBtn && !logoutCancelBtn.dataset.listenerAdded) {
    logoutCancelBtn.dataset.listenerAdded = "true";
    logoutCancelBtn.addEventListener("click", () => {
      hideLogoutModal();
    });
  }
  
  if (logoutConfirmBtn && !logoutConfirmBtn.dataset.listenerAdded) {
    logoutConfirmBtn.dataset.listenerAdded = "true";
    logoutConfirmBtn.addEventListener("click", () => {
      performLogout();
    });
  }
  
  if (logoutModalBackdrop && !logoutModalBackdrop.dataset.listenerAdded) {
    logoutModalBackdrop.dataset.listenerAdded = "true";
    logoutModalBackdrop.addEventListener("click", () => {
      hideLogoutModal();
    });
  }
  
  // Close modal on Escape key (only add listener once)
  if (logoutModal && !logoutModal.dataset.escapeListenerAdded) {
    logoutModal.dataset.escapeListenerAdded = "true";
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && logoutModal.classList.contains("open")) {
        hideLogoutModal();
      }
    });
  }
  
  // Update button visibility
  updateDealerAuthButtons();
};

// Verify dealer exists in Supabase and log out if deleted
const verifyDealerExists = async () => {
  const currentDealer = getCurrentDealer();
  if (!currentDealer) return; // No dealer logged in
  
  // Only check Supabase if it's available
  if (supabase && typeof supabase.from === 'function') {
    try {
      const account = await findDealerAccount(currentDealer);
      if (!account) {
        // Dealer doesn't exist in Supabase - log them out
        console.warn('Dealer account not found in database. Logging out...');
        window.__currentDealerSession = null;
        if (supabase && currentDealer) {
          supabase.from('dealer_sessions').delete().eq('dealer_identifier', currentDealer).then(() => {}).catch(() => {});
        }
        updateDealerAuthButtons();
        if (typeof showToast === 'function') {
          showToast("Your account has been removed. Please contact admin.", "warning", 5000);
        }
        // Redirect to home page if on dealer pages
        const isDealerPage = window.location.pathname.includes('dealer') || 
                             window.location.pathname.includes('admin');
        if (isDealerPage && !window.location.pathname.includes('index.html')) {
          setTimeout(() => {
            window.location.replace("index.html");
          }, 2000);
        }
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error verifying dealer existence:', error);
      // On error, don't log out (might be network issue)
      return true;
    }
  }
  return true; // If Supabase not available, assume dealer exists
};

// Check dealer authentication and protect the page
const checkDealerAuth = async () => {
  // First verify dealer still exists in Supabase
  const dealerExists = await verifyDealerExists();
  if (!dealerExists) {
    return false; // Dealer was logged out
  }
  
  const currentDealer = getCurrentDealer();
  const isLoggedIn = currentDealer !== null && currentDealer.trim() !== "";
  
  // Don't interfere with dashboard page - let it handle its own auth
  const isDashboardPage = window.location.pathname.includes('dealer-dashboard.html') || 
                          window.location.pathname.endsWith('dealer-dashboard.html');
  if (isDashboardPage) {
    // On dashboard page, just return the login status without modifying page
    return isLoggedIn;
  }
  
  // Get main content sections
  const mainContent = document.querySelector("main");
  const productsSection = document.getElementById("products");
  const cartSection = document.getElementById("cart");
  const ordersSection = document.getElementById("my-orders");
  const notificationsSection = document.getElementById("notifications");
  
  if (!isLoggedIn) {
    // Not logged in - show login modal and hide protected content
    const authModal = document.getElementById("authModal");
    if (authModal) {
      toggleModal(true);
      setAuthTab("login");
    }
    
    // Hide main content sections (but keep the hero/landing visible)
    if (productsSection) productsSection.style.display = "none";
    if (cartSection) cartSection.style.display = "none";
    if (ordersSection) ordersSection.style.display = "none";
    if (notificationsSection) notificationsSection.style.display = "none";
    
    return false;
  } else {
    // Logged in - show all content
    if (productsSection) {
      productsSection.style.display = "";
      // Trigger products load if not already loaded
      const productsContainer = document.getElementById("productsContainer");
      if (productsContainer && productCache.length === 0) {
        // Products not loaded yet, trigger load
        setTimeout(async () => {
          try {
            await ensureProductsLoaded();
            if (typeof renderProducts === 'function') {
              renderProducts();
            }
          } catch (error) {
            console.error("Error loading products after login:", error);
          }
        }, 100);
      }
    }
    if (cartSection) cartSection.style.display = "";
    if (ordersSection) ordersSection.style.display = "";
    if (notificationsSection) notificationsSection.style.display = "";
    
    // Close login modal if open
    const authModal = document.getElementById("authModal");
    if (authModal && authModal.classList.contains("open")) {
      toggleModal(false);
    }
    
    return true;
  }
};

// Initialize on page load
const initDealerPage = async () => {
  initLogoutModalElements();
  setupDealerAuthButtons();
  
  // Verify dealer exists first, then check authentication
  await verifyDealerExists();
  const isAuthenticated = await checkDealerAuth();
  
  // Update buttons immediately and after a short delay to ensure DOM is ready
  updateDealerAuthButtons();
  updateDealerProfile(); // Also update profile
  setTimeout(() => {
    updateDealerAuthButtons();
    updateDealerProfile();
  }, 100);
  setTimeout(() => {
    updateDealerAuthButtons();
    updateDealerProfile();
  }, 500);
  
  // Verify dealer exists on page load
  verifyDealerExists().then(() => {
    checkDealerAuth();
    updateDealerAuthButtons();
  });
  
  // Update buttons when login status changes
  window.addEventListener('storage', () => {
    verifyDealerExists().then(() => {
      const wasAuthenticated = checkDealerAuth();
      updateDealerAuthButtons();
      if (wasAuthenticated) {
        // Content visibility is already handled by checkDealerAuth
      }
    });
  });
  
  // Also update after successful login
  window.addEventListener('dealer:logged-in', () => {
    verifyDealerExists().then(() => {
      checkDealerAuth();
      updateDealerAuthButtons();
      updateDealerProfile(); // Update profile in hamburger menu
    });
    // Trigger a page refresh or reload data after a short delay to ensure data is loaded
    // The cart and other data will be loaded automatically when the page renders
    setTimeout(() => {
      // If we're on the dealer page (but not dashboard), the cart will reload automatically via getDealerCart()
      // which uses getCurrentDealer() that was just set
      const isDashboardPage = window.location.pathname.includes('dealer-dashboard.html') || 
                              window.location.pathname.endsWith('dealer-dashboard.html');
      if (document.body.classList.contains("dealer-page") && !isDashboardPage) {
        // Force a reload of the page data by dispatching a custom event
        window.dispatchEvent(new CustomEvent('dealer:data-reload'));
      }
      // Update profile again after a delay to ensure account data is loaded
      updateDealerProfile();
    }, 100);
  });
  
  // Update buttons periodically to catch any state changes
  setInterval(() => {
    checkDealerAuth();
    updateDealerAuthButtons();
  }, 2000);
  
  // Check if we're on dealer-related pages - don't run redirect logic there
  const isDashboardPage = window.location.pathname.includes('dealer-dashboard.html') || 
                          window.location.pathname.endsWith('dealer-dashboard.html');
  const isCartPage = window.location.pathname.includes('dealer-cart.html') || 
                     window.location.pathname.endsWith('dealer-cart.html');
  const isProductsPage = window.location.pathname.includes('dealer-products.html') || 
                         window.location.pathname.endsWith('dealer-products.html');
  const isNotificationsPage = window.location.pathname.includes('dealer-notifications.html') || 
                              window.location.pathname.endsWith('dealer-notifications.html');
  const isOrdersPage = window.location.pathname.includes('dealer-orders.html') || 
                       window.location.pathname.endsWith('dealer-orders.html');
  const isDealerPage = window.location.pathname.includes('dealer.html') || 
                       window.location.pathname.endsWith('dealer.html') ||
                       document.body.classList.contains('dealer-page');
  
  if (isDashboardPage || isCartPage || isProductsPage || isNotificationsPage || isOrdersPage || isDealerPage) {
    // On dealer-related pages - don't redirect, just return
    return;
  }
  
  // Check if current dealer is approved (async check)
  (async () => {
    const currentDealer = getCurrentDealer();
    const isApproved = currentDealer ? await isDealerApproved(currentDealer) : false;
    const status = await getDealerStatus();
  
    // Don't redirect unapproved dealers - let them stay on dealer page and see the approval message
    // They can browse but won't have full access until approved
    // Also don't redirect if we're on admin page or index page
    const isAdminPage = window.location.pathname.includes('admin.html') || 
                        window.location.pathname.endsWith('admin.html') ||
                        document.body.classList.contains('admin-page');
    const isIndexPage = window.location.pathname.includes('index.html') || 
                        window.location.pathname.endsWith('index.html') ||
                        window.location.pathname === '/' ||
                        window.location.pathname.endsWith('/');
    
    if (currentDealer && !isApproved && status !== "approved" && !isAdminPage && !isIndexPage) {
      // Show a message but don't redirect - let them stay on dealer-related pages
      if (!isDealerPage && !isCartPage && !isProductsPage && !isNotificationsPage && !isOrdersPage && !isDashboardPage) {
        // Only redirect if they're NOT on any dealer-related page and NOT on admin page or index page
        showToast("Dealer portal access requires admin approval. Redirecting to dealer page.", "warning", 2000);
        setTimeout(() => {
          window.location.href = "dealer.html";
        }, 2000);
      } else {
        // On dealer-related page - just show a message, don't redirect
        showToast("Your account is pending admin approval. You can browse products but orders require approval.", "info", 5000);
      }
    }
  })();
};

// Run setup when DOM is ready - check for dealer buttons on ANY page
const dealerLoginBtn = document.getElementById("dealerLoginBtn");
const dealerLogoutBtn = document.getElementById("dealerLogoutBtn");

if (dealerLoginBtn || dealerLogoutBtn) {
  // Dealer buttons exist on this page, initialize them
  if (document.body.classList.contains("dealer-page")) {
    // Full dealer page initialization
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initDealerPage);
    } else {
      initDealerPage();
    }
  } else {
    // Just setup buttons on other pages (like index.html if it has them)
    const initButtons = () => {
      setupDealerAuthButtons();
      updateDealerAuthButtons();
      // Also update after a delay to ensure DOM is ready
      setTimeout(updateDealerAuthButtons, 100);
      setTimeout(updateDealerAuthButtons, 500);
    };
    
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initButtons);
    } else {
      initButtons();
    }
  }
} else {
  // No dealer buttons on this page, that's okay
  console.log("No dealer login/logout buttons found on this page");
}

// ============================================
// ADMIN AUTHENTICATION
// ============================================
const adminAccountsKey = "prakruthiAdminAccounts";
const currentAdminKey = "prakruthiCurrentAdmin";
const lastAdminCredentialsKey = "prakruthiAdminLastCredentials";

// Admin Account Management
const getAdminAccounts = async () => {
  // Fallback to localStorage for backward compatibility
  try {
    const local = JSON.parse(localStorage.getItem(adminAccountsKey) || "[]");
    if (local.length > 0 && !supabase) {
      return local;
    }
  } catch {
    // Ignore
  }
  
  if (!supabase) {
    return [];
  }
  
  try {
    const { data, error } = await supabase
      .from('admins')
      .select('*');
    
    if (error) {
      console.error('Error fetching admins:', error);
      return [];
    }
    
    return data || [];
  } catch (error) {
    console.error('Error fetching admins:', error);
    return [];
  }
};

// Admin Registration Security
const ADMIN_REGISTRATION_KEY = "PRAKRUTHI_ADMIN_2024"; // ⚠️ CHANGE THIS IN PRODUCTION!
const ADMIN_WHITELIST_KEY = "prakruthiAdminWhitelist";

// Check if email is whitelisted
const isAdminEmailWhitelisted = async (email) => {
  const normalizedEmail = normalizeEmail(email);
  
  // If Supabase is available, check whitelist table
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('admin_whitelist')
        .select('email')
        .eq('email', normalizedEmail)
        .eq('active', true)
        .maybeSingle();
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error checking admin whitelist:', error);
        return false;
      }
      
      return data !== null;
    } catch (error) {
      console.error('Error checking admin whitelist:', error);
    }
  }
  
  // Fallback to localStorage whitelist
  try {
    const whitelist = JSON.parse(localStorage.getItem(ADMIN_WHITELIST_KEY) || "[]");
    return whitelist.includes(normalizedEmail);
  } catch {
    return false;
  }
};

// Verify registration key
const verifyAdminRegistrationKey = (key) => {
  // In production, you might want to store this in environment variable or database
  return key === ADMIN_REGISTRATION_KEY;
};

const registerAdminAccount = async ({ fullName, email, password, registrationKey }) => {
  const normalizedEmail = normalizeEmail(email);
  
  // SECURITY CHECK 1: Verify registration key
  if (!registrationKey || !verifyAdminRegistrationKey(registrationKey)) {
    return { success: false, message: "Invalid registration key. Contact system administrator." };
  }
  
  // SECURITY CHECK 2: Check if email is whitelisted (optional but recommended)
  const isWhitelisted = await isAdminEmailWhitelisted(normalizedEmail);
  if (!isWhitelisted) {
    return { success: false, message: "Email not authorized. Contact system administrator to be added to whitelist." };
  }
  
  // Check if account exists
  const existing = await findAdminAccount(normalizedEmail);
  if (existing) {
    return { success: false, message: "Admin account already exists. Try logging in." };
  }
  
  // If Supabase is available, use it
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('admins')
        .insert([
          {
            full_name: fullName.trim(),
            email: normalizedEmail,
            password: password, // ⚠️ SECURITY: Hash this before production! See DEPLOYMENT_GUIDE.md
            active: true
          }
        ])
        .select()
        .single();
      
      if (error) {
        console.error('Error creating admin:', error);
        // Check if it's a duplicate
        if (error.code === '23505') { // Unique violation
          return { success: false, message: "Admin account already exists. Try logging in." };
        }
        return { success: false, message: "Failed to create admin account. Please try again." };
      }
      
      // Convert to format expected by frontend
      const account = {
        id: data.id.toString(),
        fullName: data.full_name,
        email: data.email,
        password: data.password,
        active: data.active,
        createdAt: data.created_at
      };
      
      return { success: true, account };
    } catch (error) {
      console.error('Error creating admin:', error);
      return { success: false, message: "Failed to create admin account. Please try again." };
    }
  }
  
  // Fallback to localStorage
  const accounts = await getAdminAccounts();
  const account = {
    id: `admin-${Date.now()}`,
    fullName: fullName.trim(),
    email: normalizedEmail,
    password,
    active: true,
    createdAt: new Date().toISOString(),
  };
  accounts.push(account);
  localStorage.setItem(adminAccountsKey, JSON.stringify(accounts));
  return { success: true, account };
};

const findAdminAccount = async (email) => {
  if (!email) return null;
  
  const normalizedEmail = normalizeEmail(email);
  console.log('Finding admin account for:', normalizedEmail);
  
  // If Supabase is available, use it
  if (supabase) {
    try {
      // First try with active check
      let { data, error } = await supabase
        .from('admins')
        .select('*')
        .eq('email', normalizedEmail)
        .eq('active', true)
        .maybeSingle();
      
      // If not found with active=true, try without active check (in case field doesn't exist or is null)
      if (!data && error && error.code === 'PGRST116') {
        console.log('Not found with active=true, trying without active check...');
        const { data: dataWithoutActive, error: errorWithoutActive } = await supabase
          .from('admins')
          .select('*')
          .eq('email', normalizedEmail)
          .maybeSingle();
        
        if (dataWithoutActive) {
          data = dataWithoutActive;
          error = errorWithoutActive;
          console.log('Found admin without active check:', data);
        }
      }
      
      if (error && error.code !== 'PGRST116') { // PGRST116 = not found
        console.error('Error finding admin:', error);
        if (error.code === '42501' || error.message?.includes('policy') || error.message?.includes('permission')) {
          console.error('⚠️ RLS POLICY ISSUE: Row Level Security is blocking access to admins table.');
          console.error('Please check RLS policies in Supabase dashboard for the "admins" table.');
        }
        return null;
      }
      
      if (data) {
        console.log('Admin account found:', {
          id: data.id,
          email: data.email,
          active: data.active,
          hasPassword: !!data.password
        });
        // Convert to format expected by frontend
        return {
          id: data.id.toString(),
          fullName: data.full_name,
          email: data.email,
          password: data.password,
          active: data.active !== false, // Default to true if null/undefined
          createdAt: data.created_at
        };
      }
      
      console.log('No admin account found in database');
      return null;
    } catch (error) {
      console.error('Error finding admin:', error);
      return null;
    }
  }
  
  // Fallback to localStorage
  console.log('Supabase not available, checking localStorage...');
  const accounts = await getAdminAccounts();
  const found = accounts.find(
    (account) => account.email === normalizedEmail && account.active !== false
  ) || null;
  
  if (found) {
    console.log('Found admin in localStorage');
  } else {
    console.log('No admin found in localStorage');
  }
  
  return found;
};

// Store current logged-in admin
// Admin session management - using localStorage for persistence across refreshes
// Session expires after 24 hours for security
const setCurrentAdmin = (email) => {
  if (email) {
    const sessionData = {
      email: email,
      timestamp: Date.now(),
      expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours expiration
    };
    // Use localStorage so session persists across page refreshes
    localStorage.setItem(currentAdminKey, JSON.stringify(sessionData));
  }
};

const getCurrentAdmin = () => {
  try {
    const stored = localStorage.getItem(currentAdminKey);
    if (!stored) return null;
    
    const sessionData = JSON.parse(stored);
    
    // Check if session has expired
    if (sessionData.expiresAt && Date.now() > sessionData.expiresAt) {
      clearCurrentAdmin();
      return null;
    }
    
    return sessionData.email || null;
  } catch {
    return null;
  }
};

// Export to window for use by other scripts (like admin-dashboard.js)
window.getCurrentAdmin = getCurrentAdmin;

const clearCurrentAdmin = () => {
  localStorage.removeItem(currentAdminKey);
  // Keep lastAdminCredentialsKey in localStorage so email persists
  // Only clear it if explicitly logging out
};

const saveLastAdminCredentials = (email) => {
  // SECURITY: Only store email, NEVER store password
  // Password should only be used for authentication, never stored
  if (!email) return;
  const payload = JSON.stringify({ email }); // Removed password for security
  // Use localStorage so email persists across refreshes for convenience
  localStorage.setItem(lastAdminCredentialsKey, payload);
};

const loadLastAdminCredentials = () => {
  try {
    const stored = localStorage.getItem(lastAdminCredentialsKey);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    if (!parsed?.email) return null;
    // Only return email, password should be entered fresh each time for security
    return { email: parsed.email };
  } catch {
    return null;
  }
};

// Auto-fill admin login form with saved email
const hydrateAdminLoginForm = () => {
  const adminLoginForm = document.getElementById("adminLoginForm");
  if (!adminLoginForm) return;
  
  const emailInput = adminLoginForm.querySelector('[name="identifier"]');
  if (!emailInput) return;
  
  const stored = loadLastAdminCredentials();
  if (stored && stored.email) {
    emailInput.value = stored.email;
  }
};

// Admin Auth Modal Functions
const toggleAdminAuthModal = (open) => {
  const modal = document.getElementById("adminAuthModal");
  if (!modal) {
    console.error("Cannot toggle admin auth modal: adminAuthModal element not found");
    return;
  }
  if (open) {
    modal.classList.add("open");
    document.body.classList.add("modal-open");
  } else {
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
  }
};

const setAdminAuthTab = (tabName) => {
  const adminAuthTabs = document.querySelectorAll("[data-admin-auth-tab]");
  const adminAuthForms = document.querySelectorAll("#adminAuthModal .auth-form");
  
  adminAuthTabs.forEach((tab) => {
    const isActive = tab.dataset.adminAuthTab === tabName;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  adminAuthForms.forEach((form) => {
    form.classList.toggle("active", form.id === `${tabName}Form` || (tabName === "login" && form.id === "adminLoginForm") || (tabName === "signup" && form.id === "adminSignupForm"));
  });
};

const refreshAdminAuthUI = (message) => {
  const adminAuthStatus = document.getElementById("adminAuthStatus");
  if (adminAuthStatus && message) {
    adminAuthStatus.textContent = message;
  }
};

// Admin Logout Modal Functions
let adminLogoutModal = null;
let adminLogoutCancelBtn = null;
let adminLogoutConfirmBtn = null;
let adminLogoutModalBackdrop = null;

const initAdminLogoutModalElements = () => {
  adminLogoutModal = document.getElementById("adminLogoutModal");
  adminLogoutCancelBtn = document.getElementById("adminLogoutCancelBtn");
  adminLogoutConfirmBtn = document.getElementById("adminLogoutConfirmBtn");
  adminLogoutModalBackdrop = document.querySelector("#adminLogoutModal .logout-modal__backdrop");
};

const showAdminLogoutModal = () => {
  if (adminLogoutModal) {
    adminLogoutModal.classList.add("open");
    adminLogoutModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }
};

const hideAdminLogoutModal = () => {
  if (adminLogoutModal) {
    adminLogoutModal.classList.remove("open");
    adminLogoutModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }
};

// Update Admin Auth Buttons
const updateAdminAuthButtons = () => {
  const loginBtn = document.getElementById("adminLoginBtn");
  const logoutBtn = document.getElementById("adminLogoutBtn");
  const navLogoutItem = document.getElementById("navLogoutItem");
  
  if (!loginBtn) {
    return;
  }
  
  const currentAdmin = getCurrentAdmin();
  const isLoggedIn = currentAdmin !== null;
  
  console.log("Admin auth check:", { currentAdmin, isLoggedIn, hasLoginBtn: !!loginBtn, hasLogoutBtn: !!logoutBtn });
  
  // Always show one button, hide the other
  if (isLoggedIn) {
    // Show logout button in dropdown, hide login button
    if (loginBtn) loginBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "block";
    if (navLogoutItem) navLogoutItem.style.display = "block";
    console.log("✓ Showing admin logout button in dropdown");
  } else {
    // Show login button, hide logout button in dropdown
    if (loginBtn) loginBtn.style.display = "inline-flex";
    if (logoutBtn) logoutBtn.style.display = "none";
    if (navLogoutItem) navLogoutItem.style.display = "none";
    console.log("✓ Showing admin login button");
  }
};

// Setup Admin Auth Buttons
const setupAdminAuthButtons = () => {
  const loginBtn = document.getElementById("adminLoginBtn");
  const logoutBtn = document.getElementById("adminLogoutBtn");
  
  if (loginBtn) {
    loginBtn.addEventListener("click", (event) => {
      event.preventDefault();
      toggleAdminAuthModal(true);
      setAdminAuthTab("login");
      refreshAdminAuthUI("");
    });
  }
  
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (event) => {
      event.preventDefault();
      showAdminLogoutModal();
    });
  }
  
  const performAdminLogout = () => {
    // Clear session but keep email for convenience
    localStorage.removeItem(currentAdminKey);
    // Optionally clear saved email on logout (uncomment if you want to clear it)
    // localStorage.removeItem(lastAdminCredentialsKey);
    
    hideAdminLogoutModal();
    showToast("Logged out successfully", "success", 2000);
    
    // Redirect to index.html after logout
    setTimeout(() => {
      window.location.replace("index.html");
    }, 1500);
  };
  
  initAdminLogoutModalElements();
  
  if (adminLogoutCancelBtn && !adminLogoutCancelBtn.dataset.listenerAdded) {
    adminLogoutCancelBtn.dataset.listenerAdded = "true";
    adminLogoutCancelBtn.addEventListener("click", () => {
      hideAdminLogoutModal();
    });
  }
  
  if (adminLogoutConfirmBtn && !adminLogoutConfirmBtn.dataset.listenerAdded) {
    adminLogoutConfirmBtn.dataset.listenerAdded = "true";
    adminLogoutConfirmBtn.addEventListener("click", () => {
      performAdminLogout();
    });
  }
  
  if (adminLogoutModalBackdrop && !adminLogoutModalBackdrop.dataset.listenerAdded) {
    adminLogoutModalBackdrop.dataset.listenerAdded = "true";
    adminLogoutModalBackdrop.addEventListener("click", () => {
      hideAdminLogoutModal();
    });
  }
  
  // Close modal on Escape key
  if (adminLogoutModal && !adminLogoutModal.dataset.escapeListenerAdded) {
    adminLogoutModal.dataset.escapeListenerAdded = "true";
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && adminLogoutModal.classList.contains("open")) {
        hideAdminLogoutModal();
      }
    });
  }
  
  // Update button visibility
  updateAdminAuthButtons();
};

// Admin Page Protection - Check authentication
const checkAdminAuth = async () => {
  const currentAdmin = getCurrentAdmin();
  
  if (!currentAdmin) {
    // Not logged in - show login modal and auto-fill email
    hydrateAdminLoginForm();
    toggleAdminAuthModal(true);
    setAdminAuthTab("login");
    return false;
  }
  
  // Verify admin still exists (but don't fail if Supabase is not available)
  try {
    const admin = await findAdminAccount(currentAdmin);
    if (!admin && supabase) {
      // Only clear if Supabase is available and admin not found
      clearCurrentAdmin();
      hydrateAdminLoginForm();
      toggleAdminAuthModal(true);
      setAdminAuthTab("login");
      refreshAdminAuthUI("Session expired. Please login again.");
      return false;
    }
  } catch (error) {
    // If there's an error checking, still allow access (fallback mode)
    console.warn("Error verifying admin account:", error);
  }
  
  return true;
};

// Initialize Admin Page
const initAdminPage = () => {
  initAdminLogoutModalElements();
  setupAdminAuthButtons();
  updateAdminAuthButtons();
  
  // Auto-fill login form with saved email
  hydrateAdminLoginForm();
  
  // Check authentication
  checkAdminAuth().then((isAuthenticated) => {
    if (!isAuthenticated) {
      // Hide main content if not authenticated
      const main = document.querySelector("main");
      if (main) {
        main.style.display = "none";
      }
    } else {
      // Show main content if authenticated
      const main = document.querySelector("main");
      if (main) {
        main.style.display = "block";
      }
    }
  });
  
  // Setup admin auth modal handlers
  const adminAuthModal = document.getElementById("adminAuthModal");
  const adminAuthClose = document.getElementById("adminAuthClose");
  const adminAuthBackdrop = document.querySelector("#adminAuthModal .auth-modal__backdrop");
  const adminAuthTabs = document.querySelectorAll("[data-admin-auth-tab]");
  const adminLoginForm = document.getElementById("adminLoginForm");
  const adminSignupForm = document.getElementById("adminSignupForm");
  
  if (adminAuthClose) {
    adminAuthClose.addEventListener("click", () => {
      toggleAdminAuthModal(false);
    });
  }
  
  if (adminAuthBackdrop) {
    adminAuthBackdrop.addEventListener("click", () => {
      toggleAdminAuthModal(false);
    });
  }
  
  if (adminAuthTabs.length) {
    adminAuthTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setAdminAuthTab(tab.dataset.adminAuthTab);
      });
    });
  }
  
  // Admin Login Form
  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(adminLoginForm);
      const email = (formData.get("identifier") || "").trim();
      const password = formData.get("password") || "";
      
      console.log('=== Admin Login Attempt ===');
      console.log('Email entered:', email);
      console.log('Password entered:', password ? '***' : '(empty)');
      
      const account = await findAdminAccount(email);
      console.log('Account found:', account ? 'Yes' : 'No');
      
      if (!account) {
        console.error('Admin account not found for email:', email);
        console.log('Checking if RLS is blocking access...');
        
        // Try to check if account exists but RLS is blocking
        if (supabase) {
          try {
            const { data, error } = await supabase
              .from('admins')
              .select('email, active')
              .eq('email', normalizeEmail(email))
              .maybeSingle();
            
            if (error) {
              console.error('Supabase error:', error);
              if (error.code === '42501' || error.message?.includes('policy')) {
                refreshAdminAuthUI("Access denied. RLS policy may be blocking. Check Supabase policies for 'admins' table.");
                return;
              }
            }
            
            if (data && !data.active) {
              refreshAdminAuthUI("Account exists but is inactive. Contact administrator.");
              return;
            }
          } catch (err) {
            console.error('Error checking admin:', err);
          }
        }
        
        refreshAdminAuthUI("Admin account not found. Please sign up first or check your email.");
        return;
      }
      
      console.log('Account details:', {
        email: account.email,
        active: account.active,
        passwordMatch: account.password === password
      });
      
      if (account.password !== password) {
        console.error('Password mismatch');
        refreshAdminAuthUI("Incorrect password. Please try again.");
        return;
      }
      
      // SECURITY: Only save email, never save password
      saveLastAdminCredentials(email); // Password removed for security
      setCurrentAdmin(email);
      
      toggleAdminAuthModal(false);
      showToast("Logged in successfully", "success", 2000);
      
      // Show main content
      const main = document.querySelector("main");
      if (main) {
        main.style.display = "block";
      }
      
      updateAdminAuthButtons();
      // Don't reset form - keep email filled for next time
      const passwordInput = adminLoginForm.querySelector('[name="password"]');
      if (passwordInput) {
        passwordInput.value = ""; // Only clear password
      }
      
      // Initialize dashboard after successful login
      window.dispatchEvent(new CustomEvent('admin:logged-in'));
      initAdminDashboard();
    });
  }
  
  // Admin Signup Form
  if (adminSignupForm) {
    adminSignupForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(adminSignupForm);
      const fullName = (formData.get("fullName") || "").trim();
      const email = (formData.get("email") || "").trim();
      const password = formData.get("newPassword") || "";
      const registrationKey = formData.get("registrationKey") || "";
      
      const result = await registerAdminAccount({ fullName, email, password, registrationKey });
      if (!result.success) {
        refreshAdminAuthUI(result.message);
        return;
      }
      
      // SECURITY: Only save email, never save password
      saveLastAdminCredentials(email); // Password removed for security
      setCurrentAdmin(email);
      
      toggleAdminAuthModal(false);
      showToast("Account created successfully. You are now logged in.", "success", 2000);
      
      // Show main content
      const main = document.querySelector("main");
      if (main) {
        main.style.display = "block";
      }
      
      updateAdminAuthButtons();
      adminSignupForm.reset();
      setAdminAuthTab("login");
      
      // Initialize dashboard after successful signup
      window.dispatchEvent(new CustomEvent('admin:logged-in'));
      initAdminDashboard();
    });
  }
  
  // Close modal on Escape key
  if (adminAuthModal) {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && adminAuthModal.classList.contains("open")) {
        toggleAdminAuthModal(false);
      }
    });
  }
};

// Run admin page initialization - check for admin buttons on ANY page
const adminLoginBtnCheck = document.getElementById("adminLoginBtn");
const adminLogoutBtnCheck = document.getElementById("adminLogoutBtn");

if (adminLoginBtnCheck || adminLogoutBtnCheck) {
  // Admin buttons exist on this page, initialize them
  if (document.body.classList.contains("admin-page")) {
    // Full admin page initialization
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAdminPage);
    } else {
      initAdminPage();
    }
  } else {
    // Just setup buttons on other pages
    const initButtons = () => {
      setupAdminAuthButtons();
      updateAdminAuthButtons();
      // Also update after a delay to ensure DOM is ready
      setTimeout(updateAdminAuthButtons, 100);
      setTimeout(updateAdminAuthButtons, 500);
    };
    
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initButtons);
    } else {
      initButtons();
    }
  }
} else {
  // No admin buttons on this page, that's okay
  console.log("No admin login/logout buttons found on this page");
}

// Admin dashboard logic (only runs when authenticated)
const adminList = document.getElementById("requestList");
const adminEmpty = document.getElementById("requestEmpty");
const adminStatus = document.getElementById("adminStatus");
const counterPending = document.getElementById("requestCounterPending");
const counterApproved = document.getElementById("requestCounterApproved");
const counterRejected = document.getElementById("requestCounterRejected");
const clearRequestsBtn = document.getElementById("clearRequests");
const adminLiveBanner = document.getElementById("adminLiveBanner");
const adminLiveToggle = document.getElementById("adminLiveToggle");

const renderAdminRequests = async () => {
  if (!adminList) return;
  const requests = await getDealerRequests();
  const pending = requests.filter((request) => request.status === "pending");
  const approved = requests.filter((request) => request.status === "approved");
  const rejected = requests.filter((request) => request.status === "rejected");

  if (counterPending) counterPending.textContent = pending.length;
  if (counterApproved) counterApproved.textContent = approved.length;
  if (counterRejected) counterRejected.textContent = rejected.length;

  if (adminEmpty) {
    adminEmpty.style.display = requests.length ? "none" : "flex";
  }
  if (adminList) {
    adminList.style.display = requests.length ? "grid" : "none";
  }

  adminList.innerHTML = requests
    .map((request) => {
      const date = new Date(request.createdAt).toLocaleString();
      const isPending = request.status === "pending";
      const actions = isPending
        ? `
            <div class="admin-request-actions">
              <button class="btn btn-secondary" data-action="approve">Approve</button>
              <button class="btn btn-danger" data-action="reject">Reject</button>
            </div>
          `
        : `<p class="admin-request-note">Request ${request.status} on ${new Date(
            request.updatedAt || request.createdAt
          ).toLocaleString()}${request.updatedBy ? ` by ${request.updatedBy}` : ''}</p>`;
      return `
        <article class="admin-request-card" data-request-id="${request.id}">
          <div class="admin-request-meta">
            <span class="badge-status ${request.status}">${request.status}</span>
            <span>${request.type || "signup"}</span>
            <span>${date}</span>
            ${request.phone ? `<span>${request.phone}</span>` : ""}
            ${request.email ? `<span>${request.email}</span>` : ""}
          </div>
          <h3>${request.fullName || request.business || request.identifier || "Dealer prospect"}</h3>
          <p>${request.message || "No additional notes"}</p>
          ${actions}
        </article>
      `;
    })
    .join("");
};

if (adminList) {
  adminList.addEventListener("click", async (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const requestCard = actionButton.closest("[data-request-id]");
    if (!requestCard) return;
    const id = requestCard.dataset.requestId;
    const action = actionButton.dataset.action;
    
    // Disable button during processing
    actionButton.disabled = true;
    const originalText = actionButton.textContent;
    actionButton.textContent = action === "approve" ? "Approving..." : "Rejecting...";
    
    try {
      if (action === "approve") {
        const request = await updateDealerRequestStatus(id, "approved");
        
        if (!request) {
          throw new Error("Failed to update request status");
        }
        
        // Mark this dealer as approved permanently
        const identifier = request?.email || request?.phone || request?.identifier;
        if (identifier) {
          console.log('Approving dealer:', identifier);
          markDealerAsApproved(identifier);
          try {
            await updateDealerApproval(identifier, true);
            console.log('Dealer approval updated in database');
          } catch (error) {
            console.error('Error updating dealer approval in database:', error);
            // Continue even if this fails - the request is still approved
          }
        } else {
          console.warn('No identifier found in request:', request);
        }
        
        const currentAdminEmail = getCurrentAdmin();
        if (adminStatus) {
          adminStatus.textContent = `Request approved by ${currentAdminEmail || 'admin'}. Dealer portal unlocked for user.`;
          adminStatus.style.color = "#16a34a";
        }
        
        // Show success message
        if (typeof showToast === 'function') {
          showToast(`Request approved successfully!`, "success");
        }
        
        // Refresh the requests list
        await renderAdminRequests();
      } else if (action === "reject") {
        const request = await updateDealerRequestStatus(id, "rejected");
        
        if (!request) {
          throw new Error("Failed to update request status");
        }
        
        const currentAdminEmail = getCurrentAdmin();
        if (adminStatus) {
          adminStatus.textContent = `Request rejected by ${currentAdminEmail || 'admin'}. Access blocked.`;
          adminStatus.style.color = "#ef4444";
        }
        
        // Show success message
        if (typeof showToast === 'function') {
          showToast(`Request rejected.`, "info");
        }
        
        // Refresh the requests list
        await renderAdminRequests();
      }
    } catch (error) {
      console.error("Error processing request:", error);
      if (adminStatus) {
        adminStatus.textContent = `Error: ${error.message || 'Failed to update request'}`;
        adminStatus.style.color = "#ef4444";
      }
      if (typeof showToast === 'function') {
        showToast(`Error: ${error.message || 'Failed to update request'}`, "error");
      }
    } finally {
      // Re-enable button
      actionButton.disabled = false;
      actionButton.textContent = originalText;
    }
  });
}

if (clearRequestsBtn) {
  clearRequestsBtn.addEventListener("click", async () => {
    await clearResolvedRequests();
    if (adminStatus) adminStatus.textContent = "Cleared processed requests.";
    await renderAdminRequests();
  });
}

// Initialize admin dashboard when authenticated
const initAdminDashboard = async () => {
  const currentAdmin = getCurrentAdmin();
  if (!currentAdmin) {
    console.log('Admin not logged in, skipping dashboard initialization');
    return; // Don't initialize dashboard if not authenticated
  }

  console.log('Initializing admin dashboard for:', currentAdmin);

  // Wait for Supabase to be ready
  if (!supabase && window.supabaseClient) {
    supabase = window.supabaseClient;
  }
  
  if (!supabase) {
    console.warn('Supabase not initialized, waiting...');
    // Wait a bit for Supabase to initialize
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (window.supabaseClient) {
      supabase = window.supabaseClient;
    }
  }

  // Render admin requests
  if (adminList) {
    console.log('Rendering admin requests...');
    await renderAdminRequests();
  } else {
    console.warn('adminList element not found');
  }
};

// Handle hash navigation for admin page (scroll to section on load)
const handleAdminHashNavigation = () => {
  if (window.location.hash) {
    const hash = window.location.hash.substring(1); // Remove #
    const targetElement = document.getElementById(hash);
    if (targetElement) {
      // Wait a bit for page to fully render
      setTimeout(() => {
        // Account for fixed header
        const headerOffset = 100;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }, 300);
    }
  }
};

// Call initAdminDashboard when admin page loads and after successful login
if (document.body.classList.contains("admin-page")) {
  // Initial load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      checkAdminAuth().then((isAuthenticated) => {
        if (isAuthenticated) {
          initAdminDashboard();
        }
        // Handle hash navigation after page loads
        handleAdminHashNavigation();
      });
    });
  } else {
    checkAdminAuth().then((isAuthenticated) => {
      if (isAuthenticated) {
        initAdminDashboard();
      }
      // Handle hash navigation after page loads
      handleAdminHashNavigation();
    });
  }
  
  // Handle hash changes (when clicking links with hash)
  window.addEventListener('hashchange', handleAdminHashNavigation);
  
  // Re-initialize dashboard after login
  window.addEventListener('admin:logged-in', () => {
    initAdminDashboard();
  });
}

hydrateLoginForm();

// Inline Message Display System
const showToast = (message, type = "success", duration = 5000) => {
  // Create message container if it doesn't exist
  let messageContainer = document.getElementById("messageContainer");
  if (!messageContainer) {
    messageContainer = document.createElement("div");
    messageContainer.id = "messageContainer";
    messageContainer.className = "message-container";
    // Insert after navbar or at the top of main content
    const navbar = document.querySelector(".navbar");
    const main = document.querySelector("main");
    if (navbar && navbar.nextSibling) {
      navbar.parentNode.insertBefore(messageContainer, navbar.nextSibling);
    } else if (main) {
      main.insertBefore(messageContainer, main.firstChild);
    } else {
      document.body.insertBefore(messageContainer, document.body.firstChild);
    }
  }

  // Remove any existing messages first (optional - you can keep multiple if preferred)
  // messageContainer.innerHTML = "";

  // Create message element
  const messageEl = document.createElement("div");
  messageEl.className = `inline-message message-${type}`;
  
  // Add icon based on type
  let icon = "";
  if (type === "success") {
    icon = "✓";
  } else if (type === "error") {
    icon = "✗";
  } else if (type === "warning") {
    icon = "⚠";
  } else {
    icon = "ℹ";
  }

  messageEl.innerHTML = `
    <span class="message-icon">${icon}</span>
    <span class="message-text">${message}</span>
    <button class="message-close" aria-label="Close">&times;</button>
  `;

  // Add to container
  messageContainer.appendChild(messageEl);

  // Trigger animation
  setTimeout(() => {
    messageEl.classList.add("show");
  }, 10);

  // Close button functionality
  const closeBtn = messageEl.querySelector(".message-close");
  const closeMessage = () => {
    messageEl.classList.remove("show");
    setTimeout(() => {
      messageEl.remove();
      // Remove container if empty
      if (messageContainer.children.length === 0) {
        messageContainer.remove();
      }
    }, 300);
  };

  closeBtn.addEventListener("click", closeMessage);

  // Auto remove after duration
  setTimeout(() => {
    if (messageEl.parentNode) {
      closeMessage();
    }
  }, duration);
};

// Supabase is already declared above

// ============================================
// PRODUCT MANAGEMENT (Supabase) - Early Declarations
// ============================================
// Declare these early so they can be used in subscription functions
let productCache = [];
let productSubscription = null;
let orderSubscription = null;

const emitProductsUpdated = () => {
  window.dispatchEvent(new CustomEvent("products:updated", { detail: productCache }));
};

const fetchProductsFromSupabase = async () => {
  if (!supabase) {
    const errorMsg = "Supabase not initialized. Please check your credentials in the HTML files.";
    console.error(errorMsg);
    if (typeof showToast === 'function') {
      showToast(errorMsg, "error");
    }
    throw new Error(errorMsg);
  }
  try {
    console.log("Fetching products from Supabase...");
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('active', true)
      .order('id', { ascending: true });
    
    if (error) {
      console.error("Supabase error:", error);
      const errorMsg = `Error loading products: ${error.message}. Check if products table exists and has data.`;
      if (typeof showToast === 'function') {
        showToast(errorMsg, "error");
      }
      throw new Error(error.message);
    }
    
    console.log(`Loaded ${data?.length || 0} products from Supabase`);
    // Normalize snake_case to camelCase for frontend consistency
    productCache = (data || []).map(product => ({
      ...product,
      minOrder: product.min_order || product.minOrder,
      fullName: product.full_name || product.fullName
    }));
    emitProductsUpdated();
    return productCache;
  } catch (error) {
    console.error("Unable to load products", error);
    const errorMsg = error.message || "Unable to load products from server. Check browser console (F12) for details.";
    if (typeof showToast === 'function') {
      showToast(errorMsg, "error");
    }
    throw error;
  }
};

// Declare subscription functions (before initSupabase uses them)
const subscribeToProducts = () => {
  if (!supabase || productSubscription) return;
  
  productSubscription = supabase
    .channel('products-changes')
    .on('postgres_changes', 
      { event: '*', schema: 'public', table: 'products' },
      async (payload) => {
        console.log('Product changed:', payload);
        productCache = await fetchProductsFromSupabase();
        emitProductsUpdated();
      }
    )
    .subscribe();
};

const subscribeToOrders = () => {
  if (!supabase || orderSubscription) return;
  
  orderSubscription = supabase
    .channel('orders-changes')
    .on('postgres_changes', 
      { event: '*', schema: 'public', table: 'orders' },
      async (payload) => {
        console.log('Order changed:', payload);
        window.dispatchEvent(new CustomEvent('orders:updated', { detail: payload }));
      }
    )
    .subscribe();
};

// Initialize Supabase Client (will be set when library loads)
const initSupabase = () => {
  if (window.supabase && !supabase) {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    // Store globally so other scripts can use it
    window.supabaseClient = supabase;
    subscribeToProducts();
    subscribeToOrders();
    window.dispatchEvent(new CustomEvent('supabase:ready'));
  }
};

// Load Supabase library (loads on all pages - needed for dealer accounts)
(function() {
  // Check if Supabase library already loaded
  if (window.supabase) {
    initSupabase();
  } else {
    // Load Supabase library
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.onload = function() {
      console.log('Supabase library loaded');
      initSupabase();
    };
    script.onerror = function() {
      console.error('Failed to load Supabase library');
      showToast('Failed to load Supabase. Please check your internet connection.', 'error');
    };
    document.head.appendChild(script);
  }
})();

// ============================================
// PRODUCT MANAGEMENT (Supabase)
// ============================================
const ordersKey = "prakruthiOrders";
const notificationsKey = "prakruthiNotifications";

// productCache, productSubscription, emitProductsUpdated, and fetchProductsFromSupabase
// are already declared above before initSupabase
let productsLoadingPromise = null;

const ensureProductsLoaded = async () => {
  if (productCache.length) {
    return Promise.resolve(productCache);
  }
  if (!productsLoadingPromise) {
    productsLoadingPromise = fetchProductsFromSupabase().catch((error) => {
      productsLoadingPromise = null;
      throw error;
    });
  }
  return productsLoadingPromise;
};

const getProducts = () => productCache;

const updateProduct = async (id, updates) => {
  if (!supabase) {
    throw new Error("Supabase not initialized");
  }
  
  // Convert camelCase field names to snake_case for database
  // Map common field names explicitly
  const fieldMapping = {
    'minOrder': 'min_order',
    'fullName': 'full_name'
  };
  
  const dbUpdates = {};
  for (const [key, value] of Object.entries(updates)) {
    // Use explicit mapping if available, otherwise convert camelCase to snake_case
    const dbKey = fieldMapping[key] || key.replace(/([A-Z])/g, '_$1').toLowerCase();
    dbUpdates[dbKey] = value;
  }
  
  console.log('Updating product:', { id, dbUpdates });
  
  const { data, error } = await supabase
    .from('products')
    .update(dbUpdates)
    .eq('id', id)
    .select()
    .single();
  
  if (error) {
    console.error('Supabase update error:', error);
    throw new Error(error.message);
  }
  
  // Convert snake_case back to camelCase for frontend
  const frontendData = {
    ...data,
    minOrder: data.min_order || data.minOrder,
    fullName: data.full_name || data.fullName
  };
  
  const index = productCache.findIndex((product) => String(product.id) === String(frontendData.id));
  if (index >= 0) {
    productCache[index] = frontendData;
  } else {
    productCache.push(frontendData);
  }
  emitProductsUpdated();
  return frontendData;
};

// Add new product to Supabase
const addProduct = async (productData) => {
  if (!supabase) {
    throw new Error("Supabase not initialized");
  }
  
  // Convert camelCase field names to snake_case for database
  const fieldMapping = {
    'minOrder': 'min_order',
    'fullName': 'full_name'
  };
  
  const dbProduct = {
    name: productData.name,
    category: productData.category,
    price: parseFloat(productData.price),
    discount: parseInt(productData.discount || 0),
    min_order: parseInt(productData.minOrder || productData.min_order || 50),
    stock: parseInt(productData.stock || 1000),
    description: productData.description || null,
    image_url: productData.image_url || null,
    active: true
  };
  
  console.log('Adding new product:', dbProduct);
  
  const { data, error } = await supabase
    .from('products')
    .insert([dbProduct])
    .select()
    .single();
  
  if (error) {
    console.error('Supabase insert error:', error);
    throw new Error(error.message);
  }
  
  // Convert snake_case back to camelCase for frontend
  const frontendData = {
    ...data,
    minOrder: data.min_order || data.minOrder,
    fullName: data.full_name || data.fullName
  };
  
  // Add to cache
  productCache.push(frontendData);
  emitProductsUpdated();
  
  console.log('Product added successfully:', frontendData);
  return frontendData;
};

// subscribeToProducts is already declared above before initSupabase

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

// Try to load products when Supabase is ready
if (window.supabase) {
  initSupabase();
} else {
  window.addEventListener('supabase:ready', initSupabase);
}

// ============================================
// ORDER MANAGEMENT (Supabase)
// ============================================
// orderSubscription is already declared above before initSupabase

const fetchOrdersFromSupabase = async (filters = {}) => {
  if (!supabase) {
    throw new Error("Supabase not initialized");
  }
  
  let query = supabase.from('orders').select(`
    *,
    order_items (*)
  `).order('created_at', { ascending: false });
  
  if (filters.status) {
    query = query.eq('status', filters.status.toUpperCase());
  }
  if (filters.dealerPhone) {
    // Try to match phone number (handle both normalized and original formats)
    const normalizedPhone = normalizePhone(filters.dealerPhone);
    // Use OR to match both normalized and original phone formats
    query = query.or(`dealer_phone.eq.${normalizedPhone},dealer_phone.eq.${filters.dealerPhone}`);
  }
  
  const { data, error } = await query;
  
  if (error) {
    console.error("Error fetching orders:", error);
    throw new Error(error.message);
  }
  return data || [];
};

const getOrders = async (params = {}) => {
  try {
    return await fetchOrdersFromSupabase(params);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return [];
  }
};

// Razorpay Configuration
// Razorpay Key ID configured
const RAZORPAY_KEY_ID = 'rzp_live_sBDlAlMMPE6Y42'; // Live Key ID from Razorpay Dashboard

// Initialize Razorpay Payment
const initiateRazorpayPayment = (orderDetails) => {
  return new Promise((resolve, reject) => {
    // Check if Razorpay is loaded
    if (typeof Razorpay === 'undefined') {
      reject(new Error('Razorpay SDK not loaded. Please check your internet connection.'));
      return;
    }

    // Validate Razorpay Key ID
    if (!RAZORPAY_KEY_ID || RAZORPAY_KEY_ID === 'YOUR_RAZORPAY_KEY_ID') {
      reject(new Error('Razorpay Key ID not configured. Please set RAZORPAY_KEY_ID in script.js'));
      return;
    }

    const amount = Math.round(parseFloat(orderDetails.total) * 100); // Convert to paise
    
    // Validate amount
    if (isNaN(amount) || amount <= 0) {
      reject(new Error('Invalid order amount. Please check your cart total.'));
      return;
    }

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: amount,
      currency: 'INR',
      name: 'Prakruthi Aqua Products',
      description: `Order Payment - ${orderDetails.dealerName}`,
      // Note: order_id is not included - Razorpay will auto-generate it
      handler: function (response) {
        // Payment successful
        console.log('Payment successful:', response);
        resolve({
          success: true,
          paymentId: response.razorpay_payment_id,
          orderId: response.razorpay_order_id,
          signature: response.razorpay_signature
        });
      },
      prefill: {
        name: orderDetails.dealerName || '',
        contact: orderDetails.dealerPhone ? orderDetails.dealerPhone.replace(/\D/g, '').slice(-10) : '',
        email: orderDetails.dealerEmail || ''
      },
      notes: {
        dealer_name: orderDetails.dealerName,
        dealer_phone: orderDetails.dealerPhone,
        dealer_address: orderDetails.dealerAddress
      },
      theme: {
        color: '#0ea5e9'
      },
      modal: {
        ondismiss: function() {
          // User closed the payment modal
          reject(new Error('Payment cancelled by user'));
        }
      }
    };

    const razorpay = new Razorpay(options);
    razorpay.on('payment.failed', function (response) {
      console.error('Payment failed:', response.error);
      reject(new Error(response.error.description || 'Payment failed'));
    });

    razorpay.open();
  });
};

const saveOrder = async (order, paymentDetails = null) => {
  if (!supabase) {
    throw new Error("Supabase not initialized");
  }
  
  // Prepare order data with payment information
  const orderDataToInsert = {
    dealer_name: order.dealerName,
    dealer_phone: order.dealerPhone,
    dealer_address: order.dealerAddress,
    total: parseFloat(order.total),
    status: 'PENDING'
  };

  // Add payment details if available
  if (paymentDetails && paymentDetails.success) {
    orderDataToInsert.payment_id = paymentDetails.paymentId;
    orderDataToInsert.payment_status = 'PAID';
    orderDataToInsert.payment_order_id = paymentDetails.orderId;
    orderDataToInsert.payment_signature = paymentDetails.signature;
  } else {
    orderDataToInsert.payment_status = 'PENDING';
  }
  
  // Insert order
  const { data: orderData, error: orderError } = await supabase
    .from('orders')
    .insert(orderDataToInsert)
    .select()
    .single();
  
  if (orderError) {
    throw new Error(orderError.message);
  }
  
  // Insert order items
  const orderItems = order.items.map(item => ({
    order_id: orderData.id,
    product_id: item.productId,
    product_name: item.productName,
    quantity: item.quantity,
    price: item.price,
    subtotal: item.subtotal
  }));
  
  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);
  
  if (itemsError) {
    throw new Error(itemsError.message);
  }
  
  // Create notification for dealer (with dealer phone)
  const dealerPhone = order.dealerPhone || orderData.dealer_phone;
  if (dealerPhone) {
    const paymentStatus = paymentDetails && paymentDetails.success ? 'Payment received' : 'Payment pending';
    await createDealerNotification({
      type: "order_placed",
      message: `✅ Your order #${orderData.id} has been placed successfully! Total: ₹${order.total}. ${paymentStatus}. Waiting for admin approval.`,
      orderId: orderData.id,
      dealerPhone: dealerPhone
    });
  }
  
  // Create notification for admin
  const paymentStatus = paymentDetails && paymentDetails.success ? 'Payment received' : 'Payment pending';
  await createNotification({
    type: "new_order",
    message: `📦 New order #${orderData.id} placed by dealer: ${order.dealerName} (${order.dealerPhone}). Total: ₹${order.total}. ${paymentStatus}.`,
    orderId: orderData.id
  });
  
  return orderData;
};

const updateOrderStatus = async (orderId, status) => {
  if (!supabase) {
    throw new Error("Supabase not initialized");
  }
  
  const statusUpper = status.toUpperCase();
  const { data, error } = await supabase
    .from('orders')
    .update({ 
      status: statusUpper,
      updated_at: new Date().toISOString()
    })
    .eq('id', orderId)
    .select()
    .single();
  
  if (error) {
    throw new Error(error.message);
  }
  
  // Get dealer phone from order data
  const dealerPhone = data.dealer_phone;
  
  // Create notification for dealer based on status
  if (statusUpper === "APPROVED") {
    createDealerNotification({
      type: "order_approved",
      message: `Your order #${orderId} has been approved! Your order will be delivered in 3 to 4 days.`,
      orderId: orderId,
      dealerPhone: dealerPhone
    });
  } else if (statusUpper === "REJECTED") {
    createDealerNotification({
      type: "order_rejected",
      message: `Your order #${orderId} has been rejected. Please contact admin for details.`,
      orderId: orderId,
      dealerPhone: dealerPhone
    });
  } else if (statusUpper === "DELIVERED") {
    createDealerNotification({
      type: "order_delivered",
      message: `🎉 Your order #${orderId} has been delivered! Thank you for your business.`,
      orderId: orderId,
      dealerPhone: dealerPhone
    });
  }
  
  return data;
};

// subscribeToOrders is already declared above before initSupabase

// ============================================
// NOTIFICATIONS (Supabase)
// ============================================
const getNotifications = async () => {
  if (!supabase) {
    // Fallback to localStorage
  try {
    return JSON.parse(localStorage.getItem(notificationsKey) || "[]");
  } catch {
    return [];
  }
  }
  
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .is('dealer_phone', null) // Admin notifications (no dealer_phone)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
    
    return (data || []).map(notif => ({
      id: notif.id.toString(),
      type: notif.type,
      message: notif.message,
      dealerPhone: notif.dealer_phone,
      orderId: notif.order_id,
      read: notif.read,
      createdAt: notif.created_at
    }));
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return [];
  }
};

const createNotification = async (notification) => {
  if (!supabase) {
    // Fallback to localStorage
    const notifications = await getNotifications();
  const newNotification = {
    id: `notif-${Date.now()}`,
    read: false,
    createdAt: new Date().toISOString(),
    ...notification
  };
  notifications.unshift(newNotification);
    localStorage.setItem(notificationsKey, JSON.stringify(notifications));
  return newNotification;
  }
  
  try {
    const { data, error } = await supabase
      .from('notifications')
      .insert([
        {
          type: notification.type,
          message: notification.message,
          dealer_phone: notification.dealerPhone || null,
          order_id: notification.orderId || null,
          read: false
        }
      ])
      .select()
      .single();
    
    if (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
    
    return {
      id: data.id.toString(),
      type: data.type,
      message: data.message,
      dealerPhone: data.dealer_phone,
      orderId: data.order_id,
      read: data.read,
      createdAt: data.created_at
    };
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
};

const markNotificationAsRead = async (id) => {
  if (!supabase) {
    // Fallback to localStorage
    const notifications = await getNotifications();
  const index = notifications.findIndex(n => n.id === id);
  if (index !== -1) {
    notifications[index].read = true;
      localStorage.setItem(notificationsKey, JSON.stringify(notifications));
    }
    return;
  }
  
  try {
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', parseInt(id));
    
    if (error) {
      console.error('Error marking notification as read:', error);
    }
  } catch (error) {
    console.error('Error marking notification as read:', error);
  }
};

const markAllNotificationsAsRead = async () => {
  if (!supabase) {
    // Fallback to localStorage
    const notifications = await getNotifications();
  notifications.forEach(n => n.read = true);
    localStorage.setItem(notificationsKey, JSON.stringify(notifications));
    return;
  }
  
  try {
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .is('dealer_phone', null);
    
    if (error) {
      console.error('Error marking all notifications as read:', error);
    }
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
  }
};

const deleteNotification = async (id) => {
  if (!supabase) {
    // Fallback to localStorage
    const notifications = await getNotifications();
    const filtered = notifications.filter(n => n.id !== id);
    localStorage.setItem(notificationsKey, JSON.stringify(filtered));
    return;
  }
  
  try {
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', parseInt(id));
    
    if (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error deleting notification:', error);
    throw error;
  }
};

const deleteAllNotifications = async () => {
  if (!supabase) {
    // Fallback to localStorage
    localStorage.setItem(notificationsKey, JSON.stringify([]));
    return;
  }
  
  try {
    const { error } = await supabase
      .from('notifications')
      .delete()
      .is('dealer_phone', null); // Only delete admin notifications
    
    if (error) {
      console.error('Error deleting all notifications:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error deleting all notifications:', error);
    throw error;
  }
};

// ============================================
// DEALER NOTIFICATIONS (Supabase)
// ============================================
const dealerNotificationsKey = "prakruthiDealerNotifications";

const getDealerNotifications = async (dealerPhone) => {
  // Get current dealer identifier
  const currentDealer = getCurrentDealer();
  const dealerIdentifier = dealerPhone || currentDealer;
  
  if (!supabase || !dealerIdentifier) {
    // Fallback to localStorage - use dealer-specific key
    try {
      const key = getDealerNotificationsKey(dealerIdentifier) || dealerNotificationsKey;
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  }
  
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('dealer_phone', dealerIdentifier)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching dealer notifications:', error);
      return [];
    }
    
    return (data || []).map(notif => ({
      id: notif.id.toString(),
      type: notif.type,
      message: notif.message,
      dealerPhone: notif.dealer_phone,
      orderId: notif.order_id,
      read: notif.read,
      createdAt: notif.created_at
    }));
  } catch (error) {
    console.error('Error fetching dealer notifications:', error);
    return [];
  }
};

const createDealerNotification = async (notification) => {
  const currentDealer = getCurrentDealer();
  const dealerIdentifier = notification.dealerPhone || currentDealer;
  
  if (!supabase) {
    // Fallback to localStorage - use dealer-specific key
    const notifications = await getDealerNotifications(dealerIdentifier);
  const newNotification = {
    id: `dealer-notif-${Date.now()}`,
    read: false,
    createdAt: new Date().toISOString(),
    ...notification
  };
  notifications.unshift(newNotification);
    const key = getDealerNotificationsKey(dealerIdentifier) || dealerNotificationsKey;
    localStorage.setItem(key, JSON.stringify(notifications));
  return newNotification;
  }
  
  try {
    const { data, error } = await supabase
      .from('notifications')
      .insert([
        {
          type: notification.type,
          message: notification.message,
          dealer_phone: notification.dealerPhone || null,
          order_id: notification.orderId || null,
          read: false
        }
      ])
      .select()
      .single();
    
    if (error) {
      console.error('Error creating dealer notification:', error);
      throw error;
    }
    
    return {
      id: data.id.toString(),
      type: data.type,
      message: data.message,
      dealerPhone: data.dealer_phone,
      orderId: data.order_id,
      read: data.read,
      createdAt: data.created_at
    };
  } catch (error) {
    console.error('Error creating dealer notification:', error);
    throw error;
  }
};

const saveDealerNotifications = (notifications) => {
  const currentDealer = getCurrentDealer();
  if (!currentDealer) return;
  
  const key = getDealerNotificationsKey(currentDealer) || dealerNotificationsKey;
  localStorage.setItem(key, JSON.stringify(notifications));
};

const markDealerNotificationAsRead = async (id) => {
  const currentDealer = getCurrentDealer();
  const notifications = await getDealerNotifications(currentDealer);
  if (!Array.isArray(notifications)) return;
  const index = notifications.findIndex(n => n.id === id);
  if (index !== -1) {
    notifications[index].read = true;
    saveDealerNotifications(notifications);
  }
};

const markAllDealerNotificationsAsRead = async () => {
  const currentDealer = getCurrentDealer();
  const notifications = await getDealerNotifications(currentDealer);
  if (!Array.isArray(notifications)) return;
  notifications.forEach(n => n.read = true);
  saveDealerNotifications(notifications);
};

// Dealer Page - Products Display
if (document.body.classList.contains("dealer-page")) {
  const productsContainer = document.getElementById("productsContainer");
  const cartContainer = document.getElementById("cartContainer");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const orderForm = document.getElementById("orderForm");
  const dealerNotificationsContainer = document.getElementById("dealerNotificationsContainer");
  const dealerNotificationCount = document.getElementById("dealerNotificationCount");
  const dealerOrdersContainer = document.getElementById("dealerOrdersContainer");
  
  // Get dealer-specific cart
  const getDealerCart = () => {
    const currentDealer = getCurrentDealer();
    const cartKey = getCurrentDealerCartKey() || "dealerCart";
    return JSON.parse(localStorage.getItem(cartKey) || "{}");
  };
  
  const saveDealerCart = (cart) => {
    const currentDealer = getCurrentDealer();
    const cartKey = getCurrentDealerCartKey() || "dealerCart";
    localStorage.setItem(cartKey, JSON.stringify(cart));
  };
  
  // Initialize cart for current dealer
  let cart = getDealerCart();
  
  // Reload cart when dealer logs in or changes
  const reloadDealerData = () => {
    const newCart = getDealerCart();
    cart = newCart;
    updateCart();
    renderProducts();
    // Also reload notifications and orders
    if (dealerNotificationsContainer) {
      renderDealerNotifications();
    }
    if (dealerOrdersContainer) {
      renderDealerOrders();
    }
  };
  
  // Listen for login events
  window.addEventListener('dealer:logged-in', () => {
    reloadDealerData();
  });
  
  // Reload cart when dealer changes (storage event)
  window.addEventListener('storage', () => {
    const newCart = getDealerCart();
    if (JSON.stringify(newCart) !== JSON.stringify(cart)) {
      reloadDealerData();
    }
  });

  const renderProducts = () => {
    if (!productsContainer) {
      console.warn("Products container not found");
      return;
    }
    const products = getProducts();
    
    console.log("Rendering products:", products.length, "products found");

    if (!products.length) {
      productsContainer.innerHTML = `
        <div class="text-center" style="padding: 2rem;">
          <p style="margin-bottom: 1rem;">No products found. Please check back later.</p>
          <p style="font-size: 0.9rem; color: #94a3b8;">If you're an admin, make sure products are added to the database.</p>
        </div>`;
      return;
    }
    
    productsContainer.innerHTML = products.map(product => {
      const price = toNumber(product.price);
      const discount = toNumber(product.discount);
      const discountedPrice = price * (1 - discount / 100);
      const productKey = product.id;
      return `
        <div class="product-card" data-product-id="${productKey}">
          <div class="product-header">
            <h3>${product.name}</h3>
            <span class="product-category">${product.category}</span>
          </div>
          <div class="product-price">
            <span class="price-original">₹${price.toFixed(2)}</span>
            <span class="price-discounted">₹${discountedPrice.toFixed(2)}</span>
            <span class="discount-badge">${discount}% off</span>
          </div>
          <p class="product-min-order">Minimum Order: 50 units</p>
          <div class="product-quantity">
            <label>Quantity:</label>
            <input type="number" 
                   class="quantity-input" 
                   data-product-id="${productKey}"
                   min="50" 
                   value="${cart[productKey] || 50}"
                   step="1"
                   inputmode="numeric">
          </div>
          <button class="btn btn-add-to-cart" data-product-id="${productKey}">
            ${cart[productKey] ? "Update Cart" : "Add to Cart"}
          </button>
        </div>
      `;
    }).join("");

    productsContainer.querySelectorAll(".btn-add-to-cart").forEach(btn => {
      btn.addEventListener("click", () => {
        const productId = btn.dataset.productId;
        const quantityInput = productsContainer.querySelector(`.quantity-input[data-product-id="${productId}"]`);
        const quantity = parseInt(quantityInput.value, 10) || 0;
        const product = products.find(p => String(p.id) === String(productId));
        if (!product) {
          showToast("Product not found", "error");
          return;
        }
        
        const dealerMinOrder = 50; // Fixed minimum order for dealers
        if (quantity < dealerMinOrder) {
          showToast(`Minimum order quantity is ${dealerMinOrder} units for ${product.name}`, "warning");
          quantityInput.value = dealerMinOrder;
          return;
        }
        
        cart[productId] = quantity;
        saveDealerCart(cart);
        updateCart();
        btn.textContent = "Update Cart";
        showToast(`${product.name} added to cart!`, "success");
      });
    });
  };

  const updateCart = () => {
    if (!cartItems || !cartTotal) return;
    const products = getProducts();
    const cartItemsList = Object.entries(cart).map(([productId, quantity]) => {
      const product = products.find(p => String(p.id) === String(productId));
      if (!product) return null;
      const basePrice = toNumber(product.price);
      const discountedPrice = basePrice * (1 - toNumber(product.discount) / 100);
      const subtotal = discountedPrice * quantity;
      return { product, quantity, subtotal };
    }).filter(Boolean);

    if (cartItemsList.length === 0) {
      cartItems.innerHTML = "<p>Your cart is empty</p>";
      cartTotal.textContent = "₹0.00";
      return;
    }

    cartItems.innerHTML = cartItemsList.map(item => {
      const discountedPrice = toNumber(item.product.price) * (1 - toNumber(item.product.discount) / 100);
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.product.name}</h4>
            <p>₹${discountedPrice.toFixed(2)} × ${item.quantity} = ₹${item.subtotal.toFixed(2)}</p>
          </div>
          <button class="btn-remove" data-product-id="${item.product.id}">Remove</button>
        </div>
      `;
    }).join("");

    const total = cartItemsList.reduce((sum, item) => sum + item.subtotal, 0);
    cartTotal.textContent = `₹${total.toFixed(2)}`;

    // Add remove buttons
    cartItems.querySelectorAll(".btn-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        delete cart[btn.dataset.productId];
        saveDealerCart(cart);
        updateCart();
        renderProducts();
      });
    });
  };

  // Auto-fill order form with dealer account info
  const autoFillOrderForm = async () => {
    if (!orderForm) return;
    
    const currentDealer = getCurrentDealer();
    if (!currentDealer) return;
    
    try {
      const account = await findDealerAccount(currentDealer);
      if (account) {
        const nameInput = orderForm.querySelector('#dealerName');
        const phoneInput = orderForm.querySelector('#dealerPhone');
        
        if (nameInput && account.fullName && !nameInput.value) {
          nameInput.value = account.fullName;
        }
        if (phoneInput && account.phone && !phoneInput.value) {
          phoneInput.value = account.phone;
        }
      }
    } catch (error) {
      console.error('Error auto-filling order form:', error);
    }
  };
  
  // Auto-fill form when cart section is visible
  if (orderForm) {
    // Auto-fill when form becomes visible
    const observer = new MutationObserver(() => {
      const cartSection = document.getElementById('cart');
      if (cartSection && cartSection.offsetParent !== null) {
        autoFillOrderForm();
      }
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
    
    // Also try immediately
    setTimeout(autoFillOrderForm, 1000);
  }

  if (orderForm) {
    orderForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await ensureProductsLoaded();
      const products = getProducts();
      const cartItemsList = Object.entries(cart).map(([productId, quantity]) => {
        const product = products.find(p => String(p.id) === String(productId));
        if (!product) return null;
        const discountedPrice = toNumber(product.price) * (1 - toNumber(product.discount) / 100);
        return {
          productId: product.id,
          productName: product.name,
          quantity,
          price: discountedPrice,
          subtotal: discountedPrice * quantity
        };
      }).filter(Boolean);

      if (cartItemsList.length === 0) {
        showToast("Your cart is empty!", "warning");
        return;
      }

      const total = cartItemsList.reduce((sum, item) => sum + item.subtotal, 0);
      const formData = new FormData(orderForm);
      let dealerName = formData.get("dealerName") || "Unknown";
      let dealerPhone = formData.get("dealerPhone") || "";
      const dealerAddress = formData.get("dealerAddress") || "";
      
      // If phone is empty, try to get from account
      if (!dealerPhone) {
        const currentDealer = getCurrentDealer();
        if (currentDealer) {
          const account = await findDealerAccount(currentDealer);
          if (account && account.phone) {
            dealerPhone = account.phone;
            const phoneInput = orderForm.querySelector('#dealerPhone');
            if (phoneInput) phoneInput.value = dealerPhone;
          }
        }
      }
      
      // Normalize phone number before saving
      if (dealerPhone) {
        dealerPhone = normalizePhone(dealerPhone);
      }

      const order = {
        dealerName,
        dealerPhone,
        dealerAddress,
        items: cartItemsList,
        total: total.toFixed(2),
        subtotal: total.toFixed(2)
      };

      try {
        // Disable submit button
        const submitBtn = orderForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Processing Payment...";

        // Get dealer email if available
        let dealerEmail = '';
        const currentDealer = getCurrentDealer();
        if (currentDealer) {
          try {
            const account = await findDealerAccount(currentDealer);
            if (account && account.email) {
              dealerEmail = account.email;
            }
          } catch (err) {
            console.warn('Could not fetch dealer email:', err);
          }
        }

        // Initiate Razorpay payment
        let paymentDetails = null;
        try {
          submitBtn.textContent = "Opening Payment Gateway...";
          paymentDetails = await initiateRazorpayPayment({
            ...order,
            dealerEmail
          });
          submitBtn.textContent = "Placing Order...";
        } catch (paymentError) {
          console.error("Payment error:", paymentError);
          
          // Show error message on screen using toast
          let errorMessage = '';
          if (paymentError.message.includes('cancelled')) {
            errorMessage = 'Payment was cancelled. Please try again to complete your order.';
          } else if (paymentError.message.includes('not configured')) {
            errorMessage = 'Payment gateway is not configured. Please contact support.';
          } else {
            errorMessage = `Payment failed: ${paymentError.message}. Please try again.`;
          }
          
          showToast(errorMessage, "error", 5000);
          
          // Re-enable submit button so user can try again
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
          return;
        }

        const orderData = await saveOrder(order, paymentDetails);
        
        // Clear cart
        cart = {};
        saveDealerCart(cart);
        updateCart();
        renderProducts();
        orderForm.reset();
        
        // Show success message
        showToast(`Order placed successfully! Order #${orderData.id}`, "success", 2000);
        
        // Refresh notifications and orders
        if (dealerNotificationsContainer) {
          setTimeout(() => renderDealerNotifications(), 1000);
        }
        if (dealerOrdersContainer) {
          setTimeout(() => renderDealerOrders(), 1000);
        }
        
        // Scroll to orders section
        setTimeout(() => {
          const ordersSection = document.getElementById("my-orders");
          if (ordersSection) {
            ordersSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 1500);
        
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      } catch (error) {
        console.error("Error placing order:", error);
        showToast(`Failed to place order: ${error.message || "Please try again"}`, "error", 5000);
        
        // Re-enable submit button
        const submitBtn = orderForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Place Order";
        }
      }
    });
  }

  const renderDealerNotifications = async () => {
    if (!dealerNotificationsContainer) return;
    const notifications = await getDealerNotifications();
    if (!Array.isArray(notifications)) {
      console.error("Notifications is not an array:", notifications);
      dealerNotificationsContainer.innerHTML = "<p>No notifications</p>";
      return;
    }
    const unreadCount = notifications.filter(n => !n.read).length;
    
    if (dealerNotificationCount) {
      dealerNotificationCount.textContent = unreadCount;
      dealerNotificationCount.style.display = unreadCount > 0 ? "inline-block" : "none";
    }

    const navNotificationCount = document.getElementById("navNotificationCount");
    if (navNotificationCount) {
      navNotificationCount.textContent = unreadCount;
      navNotificationCount.style.display = unreadCount > 0 ? "inline-block" : "none";
    }

    if (notifications.length === 0) {
      dealerNotificationsContainer.innerHTML = "<p>No notifications</p>";
      return;
    }

    dealerNotificationsContainer.innerHTML = `
      <div class="notifications-header">
        <h3>Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}</h3>
      </div>
      <div class="notifications-list">
        ${notifications.map(notif => `
          <div class="notification-item ${notif.read ? 'read' : 'unread'}" data-notification-id="${notif.id}">
            <div class="notification-content">
              <p><strong>${notif.message}</strong></p>
              <small>${new Date(notif.createdAt).toLocaleString()}</small>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  };

  const renderDealerOrders = async () => {
    if (!dealerOrdersContainer) return;
    try {
      // Get current dealer identifier and fetch their phone from database
      const currentDealer = getCurrentDealer();
      if (!currentDealer) {
        dealerOrdersContainer.innerHTML = `
          <div class="orders-header">
            <h2 style="color: #ffffff;">My Orders</h2>
          </div>
          <p style="text-align: center; padding: 2rem; color: #64748b;">Please <a href="#login">login</a> to view your orders.</p>
        `;
        return;
      }
      
      // Get dealer account to find phone number
      // First try to get phone from account
      let dealerPhone = null;
      const account = await findDealerAccount(currentDealer);
      if (account && account.phone) {
        dealerPhone = account.phone;
      } else if (currentDealer && !currentDealer.includes('@')) {
        // If currentDealer is already a phone number, use it
        dealerPhone = currentDealer;
      } else {
        // Try to get phone from Supabase directly
        if (supabase && typeof supabase.from === 'function') {
          try {
            const normalizedEmail = currentDealer.trim().toLowerCase();
            const { data } = await supabase
              .from('dealers')
              .select('phone')
              .or(`email.eq.${normalizedEmail},phone.eq.${currentDealer}`)
              .maybeSingle();
            
            if (data && data.phone) {
              dealerPhone = data.phone;
            }
          } catch (error) {
            console.error('Error fetching dealer phone:', error);
          }
        }
      }
      
      console.log('Fetching orders for dealer:', { currentDealer, dealerPhone, account });
      
      if (!dealerPhone) {
        console.warn('No dealer phone found, cannot fetch orders');
        dealerOrdersContainer.innerHTML = `
          <div class="orders-header">
            <h2 style="color: #ffffff;">My Orders</h2>
          </div>
          <p style="text-align: center; padding: 2rem; color: #64748b;">Unable to load orders. Please ensure your account has a phone number.</p>
        `;
        return;
      }
      
      // Normalize phone number for query (remove non-digits)
      const normalizedPhone = normalizePhone(dealerPhone);
      console.log('Normalized phone for query:', normalizedPhone);
      
      // Try both normalized and original phone number
      let orders = await getOrders({ dealerPhone: normalizedPhone });
      
      // If no orders found with normalized phone, try original
      if (orders.length === 0 && normalizedPhone !== dealerPhone) {
        console.log('Trying with original phone format...');
        orders = await getOrders({ dealerPhone: dealerPhone });
      }
      
      console.log('Orders fetched:', orders.length, orders);
    
    if (orders.length === 0) {
      dealerOrdersContainer.innerHTML = `
        <div class="orders-header">
          <h2 style="color: #ffffff;">My Orders</h2>
        </div>
        <p style="text-align: center; padding: 2rem; color: #64748b;">No orders yet. <a href="dealer-products.html">Browse products</a> to place your first order.</p>
      `;
      return;
    }

    // Calculate statistics
    const stats = {
      total: orders.length,
      pending: orders.filter(o => o.status === 'PENDING').length,
      approved: orders.filter(o => o.status === 'APPROVED').length,
      delivered: orders.filter(o => o.status === 'DELIVERED').length,
      rejected: orders.filter(o => o.status === 'REJECTED').length
    };

    dealerOrdersContainer.innerHTML = `
      <div class="orders-header">
        <h2 style="color: #ffffff;">My Orders (${stats.total})</h2>
        <div class="order-stats-summary" style="display: flex; gap: 1rem; margin-top: 1rem; flex-wrap: wrap;">
          <span style="padding: 0.5rem 1rem; background: #f1f5f9; border-radius: 6px; font-size: 0.9rem;">
            <strong>Pending:</strong> ${stats.pending}
          </span>
          <span style="padding: 0.5rem 1rem; background: #dbeafe; border-radius: 6px; font-size: 0.9rem;">
            <strong>Approved:</strong> ${stats.approved}
          </span>
          <span style="padding: 0.5rem 1rem; background: #dcfce7; border-radius: 6px; font-size: 0.9rem;">
            <strong>Delivered:</strong> ${stats.delivered}
          </span>
          ${stats.rejected > 0 ? `<span style="padding: 0.5rem 1rem; background: #fee2e2; border-radius: 6px; font-size: 0.9rem;">
            <strong>Rejected:</strong> ${stats.rejected}
          </span>` : ''}
        </div>
      </div>
      <div class="orders-list">
        ${orders.map(order => {
            const status = (order.status || "PENDING").toLowerCase();
            const createdAt = order.created_at ? new Date(order.created_at).toLocaleString() : "N/A";
            const updatedAt = order.updated_at ? new Date(order.updated_at).toLocaleString() : null;
            const orderItems = order.order_items || [];
          
          // Consolidated professional status banner for dealer
          const paymentStatus = (order.payment_status || 'PENDING').toUpperCase();
          let statusBannerHTML = '';
          
          // Single consolidated banner based on order and payment status
          if (status === 'delivered') {
            // Order completed - show one professional banner
            statusBannerHTML = `
              <div class="order-status-banner" style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; padding: 1rem 1.25rem; border-radius: 8px; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.875rem; box-shadow: 0 2px 8px rgba(59, 130, 246, 0.2);">
                <div style="font-size: 1.5rem; line-height: 1;">✓</div>
                <div style="flex: 1;">
                  <div style="font-weight: 600; font-size: 0.95rem; margin-bottom: 0.125rem;">Order Completed</div>
                  <div style="font-size: 0.85rem; opacity: 0.95;">Thank you for your business! We appreciate your trust in Prakruthi Aqua Products.</div>
                </div>
              </div>
            `;
          } else if (status === 'approved') {
            // Order approved - show payment status if paid, otherwise just approved message
            if (paymentStatus === 'PAID') {
              statusBannerHTML = `
                <div class="order-status-banner" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 0.875rem 1.125rem; border-radius: 8px; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.75rem; box-shadow: 0 2px 8px rgba(16, 185, 129, 0.2);">
                  <div style="font-size: 1.25rem; line-height: 1;">✓</div>
                  <div style="flex: 1;">
                    <div style="font-weight: 600; font-size: 0.9rem;">Payment Received • Order Approved</div>
                    <div style="font-size: 0.8rem; opacity: 0.95; margin-top: 0.125rem;">Your order will be delivered in 3-4 days</div>
                  </div>
                </div>
              `;
            } else {
              statusBannerHTML = `
                <div class="order-status-banner" style="background: #dbeafe; border-left: 3px solid #3b82f6; color: #1e40af; padding: 0.875rem 1.125rem; border-radius: 8px; margin-bottom: 1rem;">
                  <div style="font-weight: 600; font-size: 0.9rem;">Order Approved</div>
                  <div style="font-size: 0.8rem; opacity: 0.9; margin-top: 0.125rem;">Your order will be delivered in 3-4 days</div>
                </div>
              `;
            }
          } else if (status === 'pending') {
            // Order pending - show payment status
            if (paymentStatus === 'PAID') {
              statusBannerHTML = `
                <div class="order-status-banner" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 0.875rem 1.125rem; border-radius: 8px; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.75rem; box-shadow: 0 2px 8px rgba(16, 185, 129, 0.2);">
                  <div style="font-size: 1.25rem; line-height: 1;">✓</div>
                  <div style="flex: 1;">
                    <div style="font-weight: 600; font-size: 0.9rem;">Payment Successful</div>
                    <div style="font-size: 0.8rem; opacity: 0.95; margin-top: 0.125rem;">Waiting for admin approval</div>
                  </div>
                </div>
              `;
            } else {
              statusBannerHTML = `
                <div class="order-status-banner" style="background: #fef3c7; border-left: 3px solid #f59e0b; color: #92400e; padding: 0.875rem 1.125rem; border-radius: 8px; margin-bottom: 1rem;">
                  <div style="font-weight: 600; font-size: 0.9rem;">Payment Pending</div>
                  <div style="font-size: 0.8rem; opacity: 0.9; margin-top: 0.125rem;">Awaiting payment confirmation</div>
                </div>
              `;
            }
          } else if (status === 'rejected') {
            statusBannerHTML = `
              <div class="order-status-banner" style="background: #fee2e2; border-left: 3px solid #ef4444; color: #991b1b; padding: 0.875rem 1.125rem; border-radius: 8px; margin-bottom: 1rem;">
                <div style="font-weight: 600; font-size: 0.9rem;">Order Rejected</div>
                <div style="font-size: 0.8rem; opacity: 0.9; margin-top: 0.125rem;">Please contact admin for details</div>
              </div>
            `;
          }
          
          return `
            <div class="order-card" data-order-id="${order.id}">
              <div class="order-header">
                <h3>Order #${order.id}</h3>
                  <span class="order-status ${status}">${status}</span>
              </div>
              ${statusBannerHTML}
              <div class="order-details">
                  <p><strong>Order Date:</strong> ${createdAt}</p>
                  ${updatedAt ? `<p><strong>Last Updated:</strong> ${updatedAt}</p>` : ''}
              </div>
              <div class="order-items">
                <h4>Items:</h4>
                <ul>
                    ${orderItems.map(item => `
                      <li>${item.product_name} - Qty: ${item.quantity} × ₹${parseFloat(item.price).toFixed(2)} = ₹${parseFloat(item.subtotal).toFixed(2)}</li>
                  `).join("")}
                </ul>
                  <p class="order-total"><strong>Total: ₹${parseFloat(order.total).toFixed(2)}</strong></p>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    } catch (error) {
      console.error("Error rendering dealer orders:", error);
      dealerOrdersContainer.innerHTML = "<p>Error loading orders. Please refresh.</p>";
    }
  };

  if (productsContainer) {
    const hydrateDealerPage = async () => {
      try {
        console.log("Loading products for dealer page...");
        await ensureProductsLoaded();
        console.log("Products loaded, rendering...");
        renderProducts();
        updateCart();
      } catch (error) {
        console.error("Error loading products:", error);
        if (productsContainer) {
          productsContainer.innerHTML = `
            <div class="text-center" style="padding: 2rem;">
              <p style="margin-bottom: 1rem; color: #ef4444;">Error loading products</p>
              <p style="font-size: 0.9rem; color: #94a3b8;">${error.message || "Please check your connection and try again."}</p>
              <button class="btn" onclick="location.reload()" style="margin-top: 1rem;">Reload Page</button>
            </div>`;
        }
      }
      // Always try to render notifications and orders (they might work even if products fail)
      try {
        await renderDealerNotifications();
        await renderDealerOrders();
      } catch (err) {
        console.error("Error rendering notifications/orders:", err);
      }
    };
    
    // Wait for Supabase to be ready
    if (supabase) {
      hydrateDealerPage();
    } else {
      console.log("Supabase not ready, waiting...");
      window.addEventListener('supabase:ready', hydrateDealerPage);
      // Also try after a delay in case script loads later
      setTimeout(() => {
        if (supabase) {
          console.log("Supabase ready after delay, loading products...");
          hydrateDealerPage();
        } else {
          console.warn("Supabase still not ready after 1 second");
          // Show error message
          if (productsContainer) {
            productsContainer.innerHTML = `
              <div class="text-center" style="padding: 2rem;">
                <p style="margin-bottom: 1rem; color: #ef4444;">Unable to connect to database</p>
                <p style="font-size: 0.9rem; color: #94a3b8;">Please check your Supabase configuration.</p>
              </div>`;
          }
        }
      }, 1000);
    }

    window.addEventListener("products:updated", () => {
        renderProducts();
        updateCart();
    });
    
    window.addEventListener("orders:updated", () => {
      renderDealerOrders();
    });
  }

  // Initialize cart page separately if productsContainer doesn't exist
  if (cartContainer && !productsContainer) {
    const hydrateCartPage = async () => {
      try {
        // Ensure products are loaded for cart calculations
        await ensureProductsLoaded();
        updateCart();
        
        // Initialize order form
        autoFillOrderForm();
        setTimeout(autoFillOrderForm, 1000);
      } catch (error) {
        console.error("Error initializing cart page:", error);
        updateCart(); // Still try to update cart even if products fail
      }
      
      // Try to render notifications and orders if containers exist
      try {
        await renderDealerNotifications();
        await renderDealerOrders();
      } catch (err) {
        console.error("Error rendering notifications/orders:", err);
      }
    };
    
    // Wait for Supabase to be ready
    if (supabase) {
      hydrateCartPage();
    } else {
      window.addEventListener('supabase:ready', hydrateCartPage);
      setTimeout(() => {
        if (supabase) {
          hydrateCartPage();
        }
      }, 1000);
    }
    
    // Listen for cart updates
    window.addEventListener("products:updated", () => {
      updateCart();
    });
    
    window.addEventListener("orders:updated", () => {
      renderDealerOrders();
    });
  }

  // Initialize notifications page separately if only notifications container exists
  if (dealerNotificationsContainer && !productsContainer && !cartContainer) {
    const hydrateNotificationsPage = async () => {
      try {
        // Wait for Supabase to be ready before rendering notifications
        if (!supabase) {
          await new Promise((resolve) => {
            if (window.supabase) {
              if (typeof initSupabase === 'function') {
                initSupabase();
              }
              resolve();
            } else {
              window.addEventListener('supabase:ready', () => {
                if (typeof initSupabase === 'function') {
                  initSupabase();
                }
                resolve();
              }, { once: true });
              setTimeout(() => resolve(), 2000);
            }
          });
        }
        
        // Render notifications immediately
        await renderDealerNotifications();
        
        // Set up auto-refresh (only set once)
        if (!window.notificationsIntervalSet) {
          window.notificationsIntervalSet = true;
          setInterval(async () => {
            await renderDealerNotifications();
          }, 5000);
        }
      } catch (error) {
        console.error("Error initializing notifications page:", error);
        // Still try to render notifications even if there's an error
        try {
          await renderDealerNotifications();
        } catch (err) {
          console.error("Error rendering notifications:", err);
          if (dealerNotificationsContainer) {
            dealerNotificationsContainer.innerHTML = "<p>Error loading notifications. Please refresh the page.</p>";
          }
        }
      }
    };
    
    // Start initialization immediately, don't wait for Supabase
    // Notifications can work from localStorage even without Supabase
    hydrateNotificationsPage();
    
    // Also wait for Supabase if it's not ready
    if (!supabase) {
      window.addEventListener('supabase:ready', () => {
        if (typeof initSupabase === 'function') {
          initSupabase();
        }
        renderDealerNotifications();
      }, { once: true });
      
      // Fallback timeout
      setTimeout(() => {
        if (supabase) {
          hydrateNotificationsPage();
        } else {
          // Try anyway - localStorage might have notifications
          renderDealerNotifications();
        }
      }, 1000);
    }
    
    // Listen for notification updates
    window.addEventListener("orders:updated", async () => {
      await renderDealerNotifications();
    });
  } else if (dealerNotificationsContainer) {
    // For pages with multiple containers (like dealer.html), use the existing logic
    renderDealerNotifications();
    if (!window.notificationsIntervalSet) {
      window.notificationsIntervalSet = true;
      setInterval(renderDealerNotifications, 5000);
    }
  }

  // Initialize orders page separately if only orders container exists
  if (dealerOrdersContainer && !productsContainer && !cartContainer && !dealerNotificationsContainer) {
    const hydrateOrdersPage = async () => {
      try {
        // Wait for Supabase to be ready before rendering orders
        if (!supabase) {
          await new Promise((resolve) => {
            if (window.supabase) {
              if (typeof initSupabase === 'function') {
                initSupabase();
              }
              resolve();
            } else {
              window.addEventListener('supabase:ready', () => {
                if (typeof initSupabase === 'function') {
                  initSupabase();
                }
                resolve();
              }, { once: true });
              setTimeout(() => resolve(), 2000);
            }
          });
        }
        
        // Render orders immediately
        await renderDealerOrders();
        
        // Set up auto-refresh (only set once)
        if (!window.ordersIntervalSet) {
          window.ordersIntervalSet = true;
          setInterval(async () => {
            await renderDealerOrders();
          }, 5000);
        }
      } catch (error) {
        console.error("Error initializing orders page:", error);
        // Still try to render orders even if there's an error
        try {
          await renderDealerOrders();
        } catch (err) {
          console.error("Error rendering orders:", err);
          if (dealerOrdersContainer) {
            dealerOrdersContainer.innerHTML = "<p>Error loading orders. Please refresh the page.</p>";
          }
        }
      }
    };
    
    // Start initialization immediately
    hydrateOrdersPage();
    
    // Also wait for Supabase if it's not ready
    if (!supabase) {
      window.addEventListener('supabase:ready', () => {
        if (typeof initSupabase === 'function') {
          initSupabase();
        }
        renderDealerOrders();
      }, { once: true });
      
      // Fallback timeout
      setTimeout(() => {
        if (supabase) {
          hydrateOrdersPage();
        } else {
          // Try anyway
          renderDealerOrders();
        }
      }, 1000);
    }
    
    // Listen for order updates
    window.addEventListener("orders:updated", async () => {
      await renderDealerOrders();
    });
  } else if (dealerOrdersContainer) {
    // For pages with multiple containers (like dealer.html), use the existing logic
    // Render orders immediately
    renderDealerOrders();
    
    // Also render when navigating to my-orders section (for hash-based navigation)
    const handleHashChange = () => {
      if (window.location.hash === '#my-orders' || window.location.hash === '#orders') {
        console.log('Hash changed to my-orders, rendering orders...');
        renderDealerOrders();
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    
    // Check if we're already on my-orders section
    if (window.location.hash === '#my-orders' || window.location.hash === '#orders') {
      renderDealerOrders();
    }
    
    // Auto-refresh orders every 5 seconds (only set once)
    if (!window.ordersIntervalSet) {
      window.ordersIntervalSet = true;
      setInterval(() => {
        if (window.location.hash === '#my-orders' || window.location.hash === '#orders' || !window.location.hash) {
          renderDealerOrders();
        }
      }, 5000);
    }
  }
}

// Admin Page - Product Management (only when authenticated)
if (document.body.classList.contains("admin-page")) {
  // This section will only run if admin is authenticated (checked in initAdminPage)
  const productsAdminContainer = document.getElementById("productsAdminContainer");
  const productsPreviewContainer = document.getElementById("productsPreviewContainer");
  const notificationsContainer = document.getElementById("notificationsContainer");
  const notificationCount = document.getElementById("notificationCount");
  const ordersContainer = document.getElementById("ordersContainer");

  const renderAdminProducts = () => {
    if (!productsAdminContainer) return;
    const products = getProducts();
    
    if (!products.length) {
      productsAdminContainer.innerHTML = `
        <div class="admin-products-header">
          <h2>Product Management</h2>
          <p>No products available yet. Add items through the API to see them here.</p>
        </div>`;
      return;
    }
    
    productsAdminContainer.innerHTML = `
      <div class="admin-products-header">
        <h2>Product Management</h2>
        <p>Edit products, prices, and discounts. Changes reflect immediately on dealer page.</p>
      </div>
      <div class="admin-products-grid">
        ${products.map(product => {
          const price = toNumber(product.price);
          const discount = toNumber(product.discount);
          const discountedPrice = price * (1 - discount / 100);
          return `
            <div class="admin-product-card" data-product-id="${product.id}">
              <h3>${product.name}</h3>
              <p class="product-category-admin">${product.category}</p>
              <div class="admin-product-form">
                <label>
                  Price (₹):
                  <input type="number" 
                         class="admin-input" 
                         data-field="price" 
                         data-product-id="${product.id}"
                         value="${price}" 
                         step="0.01" 
                         min="0">
                </label>
                <label>
                  Discount (%):
                  <input type="number" 
                         class="admin-input" 
                         data-field="discount" 
                         data-product-id="${product.id}"
                         value="${discount}" 
                         step="1" 
                         min="0" 
                         max="100">
                </label>
                <label>
                  Min Order:
                  <input type="number" 
                         class="admin-input" 
                         data-field="minOrder" 
                         data-product-id="${product.id}"
                         value="${product.minOrder}" 
                         step="1" 
                         min="1">
                </label>
                <label>
                  Stock:
                  <input type="number" 
                         class="admin-input" 
                         data-field="stock" 
                         data-product-id="${product.id}"
                         value="${product.stock}" 
                         step="1" 
                         min="0">
                </label>
                <p class="calculated-price">Final Price: ₹${discountedPrice.toFixed(2)}</p>
                <button class="btn btn-save-product" data-product-id="${product.id}">Save Changes</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    productsAdminContainer.querySelectorAll(".admin-input").forEach(input => {
      input.addEventListener("change", async () => {
        const productId = input.dataset.productId;
        const field = input.dataset.field;
        let value;
        if (field === "price" || field === "discount") {
          value = parseFloat(input.value);
        } else if (field === "minOrder" || field === "stock") {
          value = parseInt(input.value, 10);
        } else {
          value = input.value;
        }

        if (value === "" || Number.isNaN(value)) {
          showToast("Please enter a valid number", "warning");
          return;
        }

        try {
          await updateProduct(productId, { [field]: value });
          const product = getProducts().find(p => String(p.id) === String(productId));
        const card = input.closest(".admin-product-card");
          const calculatedPriceEl = card?.querySelector(".calculated-price");
        if (calculatedPriceEl && product) {
            const nextPrice = toNumber(product.price);
            const nextDiscount = toNumber(product.discount);
            const discountedPrice = nextPrice * (1 - nextDiscount / 100);
          calculatedPriceEl.textContent = `Final Price: ₹${discountedPrice.toFixed(2)}`;
          }
          showToast("Product updated", "success");
        } catch (error) {
          console.error(error);
          showToast("Failed to update product", "error");
        }
      });
    });

    productsAdminContainer.querySelectorAll(".btn-save-product").forEach(btn => {
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        btn.textContent = "Refreshing...";
        try {
          await fetchProductsFromApi();
          btn.textContent = "Synced!";
        } catch (error) {
          showToast("Sync failed", "error");
          btn.textContent = "Retry";
        } finally {
        setTimeout(() => {
            btn.disabled = false;
          btn.textContent = "Save Changes";
          }, 1500);
        }
      });
    });
  };

  const renderNotifications = async () => {
    if (!notificationsContainer) return;
    const notifications = await getNotifications();
    const unreadCount = notifications.filter(n => !n.read).length;
    
    if (notificationCount) {
      notificationCount.textContent = unreadCount;
      notificationCount.style.display = unreadCount > 0 ? "inline-block" : "none";
    }

    if (notifications.length === 0) {
      notificationsContainer.innerHTML = "<p>No notifications</p>";
      return;
    }

    notificationsContainer.innerHTML = `
      <div class="notifications-header">
        <h3>Notifications (${unreadCount} unread)</h3>
        <div class="notifications-actions">
          ${unreadCount > 0 ? '<button class="btn btn-secondary" id="markAllRead">Mark all as read</button>' : ''}
          ${notifications.length > 0 ? '<button class="btn btn-danger" id="clearAllNotifications" style="background: #ef4444; color: white; margin-left: 0.5rem;">Clear all</button>' : ''}
        </div>
      </div>
      <div class="notifications-list">
        ${notifications.map(notif => `
          <div class="notification-item ${notif.read ? 'read' : 'unread'}" data-notification-id="${notif.id}">
            <div class="notification-content">
              <p><strong>${notif.message}</strong></p>
              <small>${new Date(notif.createdAt).toLocaleString()}</small>
              ${notif.orderId ? `<a href="admin-orders.html" class="view-order-link">View Order</a>` : ''}
            </div>
            <div class="notification-actions">
              ${!notif.read ? '<button class="btn-mark-read" data-notification-id="' + notif.id + '">Mark as read</button>' : ''}
              <button class="btn-delete-notification" data-notification-id="${notif.id}" style="background: #ef4444; color: white; padding: 0.375rem 0.75rem; border: none; border-radius: 6px; cursor: pointer; font-size: 0.875rem; margin-left: 0.5rem;">Delete</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    notificationsContainer.querySelectorAll(".btn-mark-read").forEach(btn => {
      btn.addEventListener("click", async () => {
        await markNotificationAsRead(btn.dataset.notificationId);
        await renderNotifications();
      });
    });

    notificationsContainer.querySelectorAll(".btn-delete-notification").forEach(btn => {
      btn.addEventListener("click", async () => {
        const notificationId = btn.dataset.notificationId;
        const notificationItem = btn.closest(".notification-item");
        
        // Remove any existing confirmations first
        notificationsContainer.querySelectorAll(".delete-confirmation").forEach(el => el.remove());
        
        // Create confirmation message
        const confirmationDiv = document.createElement("div");
        confirmationDiv.className = "delete-confirmation";
        confirmationDiv.innerHTML = `
          <div class="confirmation-message">
            <span>⚠️ Are you sure you want to delete this notification? This action cannot be undone.</span>
            <div class="confirmation-buttons">
              <button class="btn-confirm-delete" data-notification-id="${notificationId}">Yes, Delete</button>
              <button class="btn-cancel-delete">Cancel</button>
            </div>
          </div>
        `;
        
        // Insert confirmation after the notification content
        const notificationContent = notificationItem.querySelector(".notification-content");
        notificationContent.appendChild(confirmationDiv);
        
        // Handle confirm delete
        confirmationDiv.querySelector(".btn-confirm-delete").addEventListener("click", async () => {
          try {
            await deleteNotification(notificationId);
            await renderNotifications();
            showToast("Notification deleted successfully", "success");
          } catch (error) {
            console.error("Error deleting notification:", error);
            showToast("Failed to delete notification", "error");
          }
        });
        
        // Handle cancel
        confirmationDiv.querySelector(".btn-cancel-delete").addEventListener("click", () => {
          confirmationDiv.remove();
        });
      });
    });

    const markAllReadBtn = document.getElementById("markAllRead");
    if (markAllReadBtn) {
      markAllReadBtn.addEventListener("click", async () => {
        await markAllNotificationsAsRead();
        await renderNotifications();
      });
    }

    const clearAllBtn = document.getElementById("clearAllNotifications");
    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", async () => {
        const notificationsHeader = notificationsContainer.querySelector(".notifications-header");
        
        // Check if confirmation already exists
        let confirmationDiv = notificationsContainer.querySelector(".clear-all-confirmation");
        if (confirmationDiv) {
          // If confirmation exists, remove it
          confirmationDiv.remove();
          return;
        }
        
        // Create confirmation message
        confirmationDiv = document.createElement("div");
        confirmationDiv.className = "clear-all-confirmation";
        confirmationDiv.innerHTML = `
          <div class="confirmation-message">
            <span>⚠️ Are you sure you want to delete all notifications? This action cannot be undone.</span>
            <div class="confirmation-buttons">
              <button class="btn-confirm-clear-all">Yes, Clear All</button>
              <button class="btn-cancel-clear-all">Cancel</button>
            </div>
          </div>
        `;
        
        // Insert confirmation after the header
        notificationsHeader.insertAdjacentElement("afterend", confirmationDiv);
        
        // Handle confirm clear all
        confirmationDiv.querySelector(".btn-confirm-clear-all").addEventListener("click", async () => {
          try {
            await deleteAllNotifications();
            await renderNotifications();
            showToast("All notifications cleared successfully", "success");
          } catch (error) {
            console.error("Error clearing all notifications:", error);
            showToast("Failed to clear notifications", "error");
          }
        });
        
        // Handle cancel
        confirmationDiv.querySelector(".btn-cancel-clear-all").addEventListener("click", () => {
          confirmationDiv.remove();
        });
      });
    }
  };

  const renderOrders = async () => {
    if (!ordersContainer) return;
    try {
      const orders = await getOrders();
    
    if (orders.length === 0) {
      ordersContainer.innerHTML = "<p>No orders yet</p>";
      return;
    }

    ordersContainer.innerHTML = `
      <div class="orders-header">
        <h2>Orders (${orders.length})</h2>
      </div>
      <div class="orders-list">
          ${orders.map(order => {
            const status = (order.status || "PENDING").toLowerCase();
            const paymentStatus = (order.payment_status || "PENDING").toUpperCase();
            const createdAt = order.created_at ? new Date(order.created_at).toLocaleString() : "N/A";
            const updatedAt = order.updated_at ? new Date(order.updated_at).toLocaleString() : createdAt;
            const orderItems = order.order_items || [];
            
            // Determine payment status message (Admin view - only show payment status, not completion message)
            let paymentStatusHTML = '';
            if (paymentStatus === 'PAID') {
              paymentStatusHTML = `
                <div class="payment-status-banner" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 1rem 1.25rem; border-radius: 8px; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.75rem; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);">
                  <div style="font-size: 1.5rem;">✅</div>
                  <div style="flex: 1;">
                    <div style="font-weight: 600; font-size: 0.95rem; margin-bottom: 0.25rem;">Payment Successful</div>
                    <div style="font-size: 0.85rem; opacity: 0.95;">${status === 'delivered' ? 'Order completed' : 'Waiting for order to be delivered'}</div>
                  </div>
                </div>
              `;
            } else if (paymentStatus === 'PENDING') {
              paymentStatusHTML = `
                <div class="payment-status-banner" style="background: #fef3c7; border-left: 4px solid #f59e0b; color: #92400e; padding: 0.875rem 1.25rem; border-radius: 8px; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.75rem;">
                  <div style="font-size: 1.25rem;">⏳</div>
                  <div style="flex: 1;">
                    <div style="font-weight: 600; font-size: 0.9rem;">Payment Pending</div>
                    <div style="font-size: 0.85rem; opacity: 0.9;">Awaiting payment confirmation</div>
                  </div>
                </div>
              `;
            }
            
            return `
          <div class="order-card" data-order-id="${order.id}">
            <div class="order-header">
              <h3>Order #${order.id}</h3>
                  <span class="order-status ${status}">${status}</span>
            </div>
            ${paymentStatusHTML}
            <div class="order-details">
                  <div class="dealer-info" style="background: #f1f5f9; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <h4 style="margin: 0 0 0.5rem 0; color: #0f172a;">Dealer Information</h4>
                    <p style="margin: 0.25rem 0;"><strong>Name:</strong> ${order.dealer_name || "N/A"}</p>
                    <p style="margin: 0.25rem 0;"><strong>Phone:</strong> ${order.dealer_phone || "N/A"}</p>
                    <p style="margin: 0.25rem 0;"><strong>Address:</strong> ${order.dealer_address || "N/A"}</p>
                    ${order.payment_id ? `<p style="margin: 0.25rem 0; font-size: 0.85rem; color: #64748b;"><strong>Payment ID:</strong> ${order.payment_id}</p>` : ''}
                  </div>
                  <p><strong>Order Date:</strong> ${createdAt}</p>
            </div>
            <div class="order-items">
              <h4>Items:</h4>
              <ul>
                    ${orderItems.map(item => `
                      <li>${item.product_name} - Qty: ${item.quantity} × ₹${parseFloat(item.price).toFixed(2)} = ₹${parseFloat(item.subtotal).toFixed(2)}</li>
                `).join("")}
              </ul>
                  <p class="order-total"><strong>Total: ₹${parseFloat(order.total).toFixed(2)}</strong></p>
            </div>
            <div class="order-actions">
                  ${status === "pending" ? `
                <button class="btn btn-secondary" data-order-action="approve" data-order-id="${order.id}">Approve</button>
                <button class="btn btn-danger" data-order-action="reject" data-order-id="${order.id}">Reject</button>
              ` : status === "approved" ? `
                <button class="btn" data-order-action="deliver" data-order-id="${order.id}" style="background: #16a34a;">Mark as Delivered</button>
                <p class="order-status-note">Order approved on ${updatedAt}</p>
              ` : `
                    <p class="order-status-note">Order ${status} on ${updatedAt}</p>
              `}
            </div>
          </div>
            `;
          }).join("")}
      </div>
    `;

    ordersContainer.querySelectorAll("[data-order-action]").forEach(btn => {
        btn.addEventListener("click", async () => {
        const orderId = btn.dataset.orderId;
        const action = btn.dataset.orderAction;
          let status = "PENDING";
          if (action === "approve") {
            status = "APPROVED";
          } else if (action === "reject") {
            status = "REJECTED";
          } else if (action === "deliver") {
            status = "DELIVERED";
          }
          try {
            await updateOrderStatus(orderId, status);
            await renderOrders();
        renderNotifications();
            showToast(`Order ${status.toLowerCase()} successfully!`, "success");
          } catch (error) {
            console.error("Error updating order:", error);
            showToast("Failed to update order status", "error");
          }
      });
    });
    } catch (error) {
      console.error("Error rendering orders:", error);
      ordersContainer.innerHTML = "<p>Error loading orders. Please refresh.</p>";
    }
  };

  const renderProductsPreview = () => {
    if (!productsPreviewContainer) return;
    const products = getProducts();
    if (!products.length) {
      productsPreviewContainer.innerHTML = "<p class=\"text-center\">Products preview will appear once items are added.</p>";
      return;
    }
    productsPreviewContainer.innerHTML = `
      <div class="products-grid preview-grid">
        ${products
          .map((product) => {
            const price = toNumber(product.price);
            const discount = toNumber(product.discount);
            const discountedPrice = price * (1 - discount / 100);
            const minOrder = product.minOrder || 1;
            return `
              <div class="product-card preview-card" data-product-id="${product.id}" data-editing="false">
                <div class="product-header">
                  <h4>${product.name}</h4>
                  <span class="product-category">${product.category}</span>
                  <button class="btn-edit-preview" data-product-id="${product.id}" title="Edit product">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11.333 2.00001C11.5084 1.82449 11.7163 1.68507 11.9448 1.58966C12.1733 1.49425 12.418 1.44458 12.6663 1.44458C12.9146 1.44458 13.1593 1.49425 13.3878 1.58966C13.6163 1.68507 13.8242 1.82449 13.9997 2.00001C14.1752 2.17554 14.3146 2.38339 14.41 2.61188C14.5054 2.84037 14.5551 3.08507 14.5551 3.33334C14.5551 3.58162 14.5054 3.82632 14.41 4.05481C14.3146 4.2833 14.1752 4.49115 13.9997 4.66668L5.33301 13.3333L1.33301 14.6667L2.66634 10.6667L11.333 2.00001Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </div>
                <div class="product-price">
                  <span class="price-original">₹${price.toFixed(2)}</span>
                  <span class="price-discounted">₹${discountedPrice.toFixed(2)}</span>
                  <span class="discount-badge">${discount}% off</span>
                </div>
                <p class="product-min-order">Minimum Order: ${minOrder} units</p>
                
                <!-- Edit Form (hidden by default) -->
                <div class="preview-edit-form" style="display: none;">
                  <div class="preview-edit-field">
                    <label>Price (₹):</label>
                    <input type="number" 
                           class="preview-input" 
                           data-field="price" 
                           data-product-id="${product.id}"
                           value="${price}" 
                           step="0.01" 
                           min="0">
                  </div>
                  <div class="preview-edit-field">
                    <label>Discount (%):</label>
                    <input type="number" 
                           class="preview-input" 
                           data-field="discount" 
                           data-product-id="${product.id}"
                           value="${discount}" 
                           step="1" 
                           min="0" 
                           max="100">
                  </div>
                  <div class="preview-edit-field">
                    <label>Min Order:</label>
                    <input type="number" 
                           class="preview-input" 
                           data-field="minOrder" 
                           data-product-id="${product.id}"
                           value="${minOrder}" 
                           step="1" 
                           min="1">
                  </div>
                  <div class="preview-edit-actions">
                    <button class="btn btn-sm btn-save-preview" data-product-id="${product.id}">Save</button>
                    <button class="btn btn-sm btn-cancel-preview" data-product-id="${product.id}">Cancel</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
    
    // Add event listeners for edit buttons
    productsPreviewContainer.querySelectorAll(".btn-edit-preview").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const productId = btn.dataset.productId;
        const card = btn.closest(".preview-card");
        const editForm = card.querySelector(".preview-edit-form");
        const isEditing = card.dataset.editing === "true";
        
        if (!isEditing) {
          // Enter edit mode
          card.dataset.editing = "true";
          editForm.style.display = "block";
          btn.style.display = "none";
        }
      });
    });
    
    // Add event listeners for cancel buttons
    productsPreviewContainer.querySelectorAll(".btn-cancel-preview").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const productId = btn.dataset.productId;
        const card = btn.closest(".preview-card");
        const editForm = card.querySelector(".preview-edit-form");
        const editBtn = card.querySelector(".btn-edit-preview");
        
        // Reset form values
        const product = getProducts().find(p => String(p.id) === String(productId));
        if (product) {
          const price = toNumber(product.price);
          const discount = toNumber(product.discount);
          const minOrder = product.minOrder || 1;
          
          editForm.querySelector('input[data-field="price"]').value = price;
          editForm.querySelector('input[data-field="discount"]').value = discount;
          editForm.querySelector('input[data-field="minOrder"]').value = minOrder;
        }
        
        // Exit edit mode
        card.dataset.editing = "false";
        editForm.style.display = "none";
        editBtn.style.display = "block";
      });
    });
    
    // Add event listeners for save buttons
    productsPreviewContainer.querySelectorAll(".btn-save-preview").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const productId = btn.dataset.productId;
        const card = btn.closest(".preview-card");
        const editForm = card.querySelector(".preview-edit-form");
        const editBtn = card.querySelector(".btn-edit-preview");
        
        // Get values from inputs
        const priceInput = editForm.querySelector('input[data-field="price"]');
        const discountInput = editForm.querySelector('input[data-field="discount"]');
        const minOrderInput = editForm.querySelector('input[data-field="minOrder"]');
        
        const price = parseFloat(priceInput.value);
        const discount = parseFloat(discountInput.value);
        const minOrder = parseInt(minOrderInput.value, 10);
        
        // Validate
        if (isNaN(price) || price < 0) {
          showToast("Please enter a valid price", "warning");
          return;
        }
        if (isNaN(discount) || discount < 0 || discount > 100) {
          showToast("Please enter a valid discount (0-100%)", "warning");
          return;
        }
        if (isNaN(minOrder) || minOrder < 1) {
          showToast("Please enter a valid minimum order quantity", "warning");
          return;
        }
        
        // Disable button during save
        btn.disabled = true;
        btn.textContent = "Saving...";
        
        try {
          // Update product in Supabase
          await updateProduct(productId, { 
            price: price,
            discount: discount,
            minOrder: minOrder
          });
          
          // Exit edit mode and refresh preview
          card.dataset.editing = "false";
          editForm.style.display = "none";
          editBtn.style.display = "block";
          
          // Re-render preview to show updated values
          renderProductsPreview();
          
          showToast("Product updated successfully", "success");
        } catch (error) {
          console.error("Error updating product:", error);
          showToast("Failed to update product", "error");
          btn.disabled = false;
          btn.textContent = "Save";
        }
      });
    });
  };

  // Add Product Form Handlers
  const toggleAddProductForm = document.getElementById('toggleAddProductForm');
  const addProductForm = document.getElementById('addProductForm');
  const cancelAddProduct = document.getElementById('cancelAddProduct');
  const submitAddProduct = document.getElementById('submitAddProduct');
  const toggleFormText = document.getElementById('toggleFormText');
  
  if (toggleAddProductForm && addProductForm) {
    // Toggle form visibility
    toggleAddProductForm.addEventListener('click', () => {
      const isVisible = addProductForm.style.display !== 'none';
      addProductForm.style.display = isVisible ? 'none' : 'block';
      toggleFormText.textContent = isVisible ? '+ Add Product' : '− Hide Form';
    });
    
    // Cancel button
    if (cancelAddProduct) {
      cancelAddProduct.addEventListener('click', () => {
        addProductForm.style.display = 'none';
        toggleFormText.textContent = '+ Add Product';
        addProductForm.reset();
      });
    }
    
    // Form submission
    if (submitAddProduct && addProductForm) {
      addProductForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(addProductForm);
        const productData = {
          name: formData.get('name'),
          category: formData.get('category'),
          price: formData.get('price'),
          discount: formData.get('discount') || '0',
          minOrder: formData.get('minOrder') || '50',
          stock: formData.get('stock') || '1000',
          description: formData.get('description') || ''
        };
        
        // Validate required fields
        if (!productData.name || !productData.category || !productData.price) {
          if (typeof showToast === 'function') {
            showToast('Please fill in all required fields', 'warning');
          } else {
            alert('Please fill in all required fields');
          }
          return;
        }
        
        // Validate price
        const price = parseFloat(productData.price);
        if (isNaN(price) || price < 0) {
          if (typeof showToast === 'function') {
            showToast('Please enter a valid price', 'warning');
          } else {
            alert('Please enter a valid price');
          }
          return;
        }
        
        // Disable submit button
        const submitButtonText = document.getElementById('submitButtonText');
        const originalText = submitButtonText ? submitButtonText.textContent : 'Add Product';
        if (submitButtonText) submitButtonText.textContent = 'Adding...';
        submitAddProduct.disabled = true;
        
        try {
          // Add product to Supabase
          await addProduct(productData);
          
          // Reset form and hide it
          addProductForm.reset();
          addProductForm.style.display = 'none';
          if (toggleFormText) toggleFormText.textContent = '+ Add Product';
          
          // Refresh products preview
          if (productsPreviewContainer) {
            renderProductsPreview();
          }
          
          if (typeof showToast === 'function') {
            showToast('Product added successfully!', 'success');
          } else {
            alert('Product added successfully!');
          }
        } catch (error) {
          console.error('Error adding product:', error);
          if (typeof showToast === 'function') {
            showToast(`Failed to add product: ${error.message}`, 'error');
          } else {
            alert(`Failed to add product: ${error.message}`);
          }
        } finally {
          // Re-enable submit button
          submitAddProduct.disabled = false;
          if (submitButtonText) submitButtonText.textContent = originalText;
        }
      });
    }
  }

  if (productsAdminContainer || productsPreviewContainer) {
    const hydrateAdmin = async () => {
      // Wait for Supabase to be ready
      if (!supabase) {
        await new Promise((resolve) => {
          if (window.supabase) {
            initSupabase();
            resolve();
          } else {
            window.addEventListener('supabase:ready', () => {
              initSupabase();
              resolve();
            }, { once: true });
            // Timeout after 5 seconds
            setTimeout(() => {
              if (!supabase) {
                showToast("Supabase connection timeout. Please refresh the page.", "error");
                resolve();
              }
            }, 5000);
          }
        });
      }
      
      // Wait a bit more for Supabase to fully initialize
      if (!supabase) {
        showToast("Supabase not initialized. Please check your credentials.", "error");
        return;
      }
      
      try {
        await ensureProductsLoaded();
        // renderAdminProducts(); // Removed - Product Management section hidden
        renderProductsPreview();
      } catch (error) {
        console.error("Failed to load products", error);
        showToast("Unable to load products from server. Check browser console for details.", "error");
      }
    };
    hydrateAdmin();

    window.addEventListener("products:updated", () => {
      // renderAdminProducts(); // Removed - Product Management section hidden
      renderProductsPreview();
    });
  }

  if (notificationsContainer) {
    renderNotifications();
    setInterval(renderNotifications, 5000);
  }

  if (ordersContainer) {
    const loadOrders = async () => {
      try {
        await renderOrders();
      } catch (error) {
        console.error("Error loading orders:", error);
      }
    };
    
    if (supabase) {
      loadOrders();
    } else {
      window.addEventListener('supabase:ready', loadOrders);
      setTimeout(() => {
        if (supabase) loadOrders();
      }, 1000);
    }
    
    window.addEventListener("orders:updated", () => {
    renderOrders();
    });
  }
}