// Lenskart CRM Demo - Core JavaScript Engine

// --- 1. SEEDABLE RANDOM GENERATOR (For consistent, high-fidelity procedural demo data) ---
class SeededRandom {
  constructor(seed = 42) {
    this.seed = seed;
  }
  next() {
    // LCG random generator
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280.0;
  }
  nextRange(min, max) {
    return min + this.next() * (max - min);
  }
  nextChoice(arr) {
    return arr[Math.floor(this.next() * arr.length)];
  }
}

// --- 2. DATA GENERATOR & PERSISTENT DB ---
const DB_VERSION = "1.2";
let db = null;

function initializeDatabase() {
  const cached = localStorage.getItem("lenskart_db");
  const cachedVersion = localStorage.getItem("lenskart_db_version");
  
  if (cached && cachedVersion === DB_VERSION) {
    db = JSON.parse(cached);
    return;
  }
  
  // No cache or stale version -> Generate high-fidelity seed data
  console.log("Generating 1000+ realistic optical CRM database records...");
  const rng = new SeededRandom(1998);
  
  const firstNames = ["John", "Sarah", "Abdul", "Jane", "Rahman", "Emily", "Chloe", "David", "Michael", "Sophia", "Wei", "Priya", "Arjun", "Zara", "Vikram", "Yuki", "Alex", "Emma", "Daniel", "Olivia", "Fatima", "Carlos", "Anita", "Marcus", "Fatma", "Ali", "George", "Elena", "Ravi", "Meera"];
  const lastNames = ["Doe", "Jenkins", "Ali", "Smith", "Rahman", "Vance", "Vance", "Miller", "Johnson", "Brown", "Chen", "Patel", "Singh", "Khan", "Gupta", "Tanaka", "Taylor", "Jones", "Wilson", "Davies", "Ahmed", "Gomez", "Sharma", "Aurelius", "Yildiz", "Demir", "Baker", "Petrov", "Kumar", "Iyer"];
  const genders = ["Male", "Female"];
  const frameBrands = ["Ray-Ban", "Vincent Chase", "John Jacobs", "Oakley", "Carrera", "Vogue", "Tommy Hilfiger", "Lenskart Air", "Hugo Boss", "Fossil"];
  const frameTypes = ["Clubmaster Black", "Wayfarer Classic", "Aviator Titanium", "Round Metal Gold", "Air Light Rectangle", "Rimless Sleek Blue", "CatEye Modern Haze", "Classic Tortoise Square", "Titan Active Sport", "Hexagonal Light"];
  const lensBrands = ["Essilor Crizal", "Carl Zeiss", "Hoya BlueCut", "Lenskart Premium Lenses", "Transitions Gen8"];
  const lensTypes = ["Single Vision Anti-Glare", "Blue Shield Computer Lenses", "Progressive Max Comfort", "Bifocal Classic Smart", "Photochromic Transitions"];
  const accessories = ["Microfiber Cleaning Pack", "Premium Hard Eyeglasses Case", "Anti-Fog Lens Spray", "Screwdriver Repair Keychain", "Decorative Glasses Chain"];
  const suppliers = ["Lenskart Global Wholesale Ltd", "Essilor Manufacturing India", "Zeiss International", "Ray-Ban Luxottica Group", "Acuvue Johnson & Johnson", "Apex Accessories Corp"];
  const diagnoses = ["Myopia", "Hyperopia", "Astigmatism", "Presbyopia", "Normal Vision"];
  const complaintIssues = ["Broken Frame", "Lens Scratch", "Loose Frame", "Nose Pad Issue", "Wrong Power Shift", "Warranty Claim"];
  
  // Pre-generate family group names
  const familyGroups = ["Rahman Family", "Smith Cohort", "Vance Family Group", "Sharma Family Hub", "Chen Household", "Kumar Family Clan"];
  
  // A. Generate Products Catalog (500 SKUs)
  const products = [];
  // 1. Frames (200 SKUs)
  for (let i = 0; i < 200; i++) {
    const brand = rng.nextChoice(frameBrands);
    const style = rng.nextChoice(frameTypes);
    const cost = Math.round(rng.nextRange(15, 60));
    const retail = Math.round(cost * rng.nextRange(1.8, 2.5));
    products.push({
      sku: `FRM-${1000 + i}`,
      category: "Frames",
      brand: `${brand} ${style}`,
      supplier: rng.nextChoice(suppliers),
      stock: Math.round(rng.nextRange(2, 60)),
      costPrice: cost,
      sellingPrice: retail
    });
  }
  // 2. Lenses (150 SKUs)
  for (let i = 0; i < 150; i++) {
    const brand = rng.nextChoice(lensBrands);
    const style = rng.nextChoice(lensTypes);
    const cost = Math.round(rng.nextRange(20, 80));
    const retail = Math.round(cost * rng.nextRange(1.5, 2.2));
    products.push({
      sku: `LNS-${1000 + i}`,
      category: "Lenses",
      brand: `${brand} ${style}`,
      supplier: rng.nextChoice(suppliers),
      stock: Math.round(rng.nextRange(40, 100)),
      costPrice: cost,
      sellingPrice: retail
    });
  }
  // 3. Contact Lenses (80 SKUs)
  for (let i = 0; i < 80; i++) {
    const brand = rng.nextChoice(["Acuvue Moist 1-Day", "Bausch + Lomb Ultra", "Air Optix Aqua", "Alcon Dailies Total1"]);
    const pwr = rng.nextRange(-6, -0.5).toFixed(2);
    const cost = Math.round(rng.nextRange(12, 35));
    const retail = Math.round(cost * rng.nextRange(1.8, 2.3));
    products.push({
      sku: `CNT-${1000 + i}`,
      category: "Contact Lenses",
      brand: `${brand} (SPH: ${pwr})`,
      supplier: "Acuvue Johnson & Johnson",
      stock: Math.round(rng.nextRange(5, 50)),
      costPrice: cost,
      sellingPrice: retail
    });
  }
  // 4. Sunglasses (50 SKUs)
  for (let i = 0; i < 50; i++) {
    const brand = rng.nextChoice(["Ray-Ban Sunglasses", "Oakley Polarized", "Carrera Sport", "Vogue Sun"]);
    const cost = Math.round(rng.nextRange(35, 120));
    const retail = Math.round(cost * rng.nextRange(1.8, 2.4));
    products.push({
      sku: `SUN-${1000 + i}`,
      category: "Sunglasses",
      brand: `${brand} Polarized`,
      supplier: "Ray-Ban Luxottica Group",
      stock: Math.round(rng.nextRange(3, 20)),
      costPrice: cost,
      sellingPrice: retail
    });
  }
  // 5. Accessories (20 SKUs)
  for (let i = 0; i < 20; i++) {
    const name = accessories[i % accessories.length];
    const cost = Math.round(rng.nextRange(2, 8));
    const retail = Math.round(cost * rng.nextRange(2.0, 3.0));
    products.push({
      sku: `ACC-${1000 + i}`,
      category: "Accessories",
      brand: name,
      supplier: "Apex Accessories Corp",
      stock: Math.round(rng.nextRange(10, 150)),
      costPrice: cost,
      sellingPrice: retail
    });
  }

  // B. Generate Customers CRM (1024 Records)
  const customers = [];
  const cohortOptions = ["Regular Shopper", "Contact Lens User", "VIP Client"];
  
  // Specific static customers for Demo logins and display
  const demoUsers = [
    {
      id: "CUST-1001",
      name: "Abdul Rahman",
      mobile: "+1 555-0198",
      email: "abdul.rahman@gmail.com",
      dob: "1982-04-12",
      gender: "Male",
      address: "45 Green Avenue, Suite 12, New York, NY",
      eyeDetails: {
        left: { sph: "-1.25", cyl: "-0.50", axis: "160", add: "+1.50" },
        right: { sph: "-1.50", cyl: "-0.25", axis: "170", add: "+1.50" }
      },
      pd: 63,
      history: [
        { date: "2024-03-10", le: { sph: "-1.00", cyl: "-0.25", axis: "160", add: "+1.25" }, re: { sph: "-1.25", cyl: "-0.25", axis: "170", add: "+1.25" } },
        { date: "2025-05-24", le: { sph: "-1.25", cyl: "-0.50", axis: "160", add: "+1.50" }, re: { sph: "-1.50", cyl: "-0.25", axis: "170", add: "+1.50" } }
      ],
      familyGroup: "Rahman Family Group",
      cohort: "Regular Shopper",
      status: "Active"
    },
    {
      id: "CUST-1002",
      name: "Jane Doe",
      mobile: "+1 555-0143",
      email: "jane.doe@yahoo.com",
      dob: "1994-08-25",
      gender: "Female",
      address: "102 Broadway Street, Apt 4B, Brooklyn, NY",
      eyeDetails: {
        left: { sph: "-3.25", cyl: "0.00", axis: "0", add: "0.00" },
        right: { sph: "-3.50", cyl: "-0.50", axis: "90", add: "0.00" }
      },
      pd: 61,
      history: [
        { date: "2023-10-12", le: { sph: "-3.00", cyl: "0.00", axis: "0", add: "0.00" }, re: { sph: "-3.00", cyl: "-0.25", axis: "90", add: "0.00" } },
        { date: "2025-02-18", le: { sph: "-3.25", cyl: "0.00", axis: "0", add: "0.00" }, re: { sph: "-3.50", cyl: "-0.50", axis: "90", add: "0.00" } }
      ],
      familyGroup: "Smith Cohort",
      cohort: "Contact Lens User",
      status: "Active"
    },
    {
      id: "CUST-1003",
      name: "Sarah Vance",
      mobile: "+1 555-0177",
      email: "sarahvance@gmail.com",
      dob: "1971-11-03",
      gender: "Female",
      address: "88 Lincoln Blvd, Queens, NY",
      eyeDetails: {
        left: { sph: "+2.00", cyl: "-1.00", axis: "120", add: "+2.25" },
        right: { sph: "+1.75", cyl: "-1.25", axis: "115", add: "+2.25" }
      },
      pd: 64,
      history: [
        { date: "2024-01-15", le: { sph: "+1.75", cyl: "-0.75", axis: "120", add: "+2.00" }, re: { sph: "+1.50", cyl: "-1.00", axis: "115", add: "+2.00" } }
      ],
      familyGroup: "Vance Family Group",
      cohort: "VIP Client",
      status: "Active"
    }
  ];
  
  customers.push(...demoUsers);

  // Generative remaining 1021 customers
  for (let i = 4; i <= 1024; i++) {
    const fn = rng.nextChoice(firstNames);
    const ln = rng.nextChoice(lastNames);
    const gend = rng.nextChoice(genders);
    const phone = `+1 555-${Math.floor(rng.nextRange(1000, 9999))}`;
    const email = `${fn.toLowerCase()}.${ln.toLowerCase()}@${rng.nextChoice(["gmail.com", "yahoo.com", "outlook.com", "corporate.co"])}`;
    const age = Math.round(rng.nextRange(18, 76));
    const birthYear = 2026 - age;
    const dob = `${birthYear}-${String(Math.floor(rng.nextRange(1, 12))).padStart(2, "0")}-${String(Math.floor(rng.nextRange(1, 28))).padStart(2, "0")}`;
    const address = `${Math.floor(rng.nextRange(10, 999))} ${rng.nextChoice(["Oak Road", "Main St", "Blue Ridge Pkwy", "Cedar Avenue", "Lexington Dr"])}, NY`;
    
    // Vision generation: Myopia vs Hyperopia vs Astigmatism
    const hasMyopia = rng.next() > 0.4;
    const lSph = (hasMyopia ? -rng.nextRange(0.5, 6.0) : rng.nextRange(0.5, 4.0)).toFixed(2);
    const rSph = (parseFloat(lSph) + rng.nextRange(-0.5, 0.5)).toFixed(2);
    const lCyl = (rng.next() > 0.5 ? -rng.nextRange(0.25, 2.5) : 0).toFixed(2);
    const rCyl = (parseFloat(lCyl) === 0 ? 0 : parseFloat(lCyl) + rng.nextRange(-0.25, 0.25)).toFixed(2);
    const lAxis = parseFloat(lCyl) !== 0 ? Math.round(rng.nextRange(0, 180)) : 0;
    const rAxis = parseFloat(rCyl) !== 0 ? Math.round(rng.nextRange(0, 180)) : 0;
    const addVal = age > 42 ? `+${(Math.floor(rng.nextRange(3, 10)) * 0.25).toFixed(2)}` : "0.00";
    
    const custId = `CUST-${1000 + i}`;
    
    const hist = [];
    // Generate older eye testing records
    const histDate = `${2023 + Math.floor(rng.nextRange(0, 2))}-06-12`;
    hist.push({
      date: histDate,
      le: { sph: (parseFloat(lSph) + rng.nextRange(-0.5, 0.5)).toFixed(2), cyl: lCyl, axis: lAxis, add: (parseFloat(addVal) > 0 ? `+${(parseFloat(addVal) - 0.25).toFixed(2)}` : "0.00") },
      re: { sph: (parseFloat(rSph) + rng.nextRange(-0.5, 0.5)).toFixed(2), cyl: rCyl, axis: rAxis, add: (parseFloat(addVal) > 0 ? `+${(parseFloat(addVal) - 0.25).toFixed(2)}` : "0.00") }
    });

    customers.push({
      id: custId,
      name: `${fn} ${ln}`,
      mobile: phone,
      email: email,
      dob: dob,
      gender: gend,
      address: address,
      eyeDetails: {
        left: { sph: lSph, cyl: lCyl, axis: String(lAxis), add: addVal },
        right: { sph: rSph, cyl: String(rCyl), axis: String(rAxis), add: addVal }
      },
      pd: Math.round(rng.nextRange(58, 68)),
      history: hist,
      familyGroup: rng.next() > 0.85 ? rng.nextChoice(familyGroups) : "",
      cohort: rng.nextChoice(cohortOptions),
      status: "Active"
    });
  }

  // C. Generate Eye Test Clinique Records (500 Logs)
  const eyeTests = [];
  const doctors = ["Dr. Sarah Jenkins", "Dr. Rahman Ali"];
  for (let i = 0; i < 500; i++) {
    const custIdx = Math.floor(rng.nextRange(0, customers.length));
    const customer = customers[custIdx];
    const testDate = `2025-${String(Math.floor(rng.nextRange(1, 12))).padStart(2, "0")}-${String(Math.floor(rng.nextRange(1, 28))).padStart(2, "0")}`;
    eyeTests.push({
      refId: `RX-2025-${1000 + i}`,
      customerId: customer.id,
      customerName: customer.name,
      testDate: testDate,
      doctor: rng.nextChoice(doctors),
      leftEye: customer.eyeDetails.left,
      rightEye: customer.eyeDetails.right,
      pd: customer.pd,
      diagnosis: rng.nextChoice(diagnoses),
      notes: "Routine subject refraction exam. Client reports optimal clarity with computerized blue-cut specifications."
    });
  }

  // D. Generate Historic POS Invoices & Receipts
  const invoices = [];
  for (let i = 0; i < 600; i++) {
    const custIdx = Math.floor(rng.nextRange(0, customers.length));
    const customer = customers[custIdx];
    const purchaseDate = `2025-${String(Math.floor(rng.nextRange(1, 12))).padStart(2, "0")}-${String(Math.floor(rng.nextRange(1, 28))).padStart(2, "0")}`;
    
    // Choose dynamic products
    const item1 = rng.nextChoice(products);
    const item2 = rng.nextChoice(products);
    const cart = [
      { sku: item1.sku, brand: item1.brand, price: item1.sellingPrice, qty: 1 },
      { sku: item2.sku, brand: item2.brand, price: item2.sellingPrice, qty: Math.round(rng.nextRange(1, 2)) }
    ];
    
    const subtotal = cart.reduce((acc, current) => acc + (current.price * current.qty), 0);
    const disc = rng.next() > 0.7 ? 10 : 0; // 10% or 0% discount
    const discounted = subtotal * (1 - disc/100);
    const taxes = Math.round(discounted * 0.18); // 18% GST flat tax
    const total = Math.round(discounted + taxes);

    invoices.push({
      invoiceId: `INV-2025-${1000 + i}`,
      customerId: customer.id,
      customerName: customer.name,
      purchaseDate: purchaseDate,
      items: cart,
      subtotal: subtotal,
      discountPercent: disc,
      taxes: taxes,
      grandTotal: total,
      paymentInstrument: rng.nextChoice(["UPI / QR Scan", "Visa Credit Card", "Cash Payment"]),
      warrantyStatus: rng.next() > 0.2 ? "Active (Valid)" : "Expired"
    });
  }

  // E. Generate Sales Leads CRM (312 Leads)
  const leads = [];
  const channels = ["Walk-in Enquiry", "Online Enquiry", "WhatsApp Enquiry", "Phone Enquiry", "Social Media"];
  const stages = ["New", "Contacted", "Appointment Booked", "Consultation Done", "Converted", "Lost"];
  const staff = ["Clara Oswald", "Martha Jones", "Rory Williams", "Donna Noble"];
  for (let i = 0; i < 312; i++) {
    const fn = rng.nextChoice(firstNames);
    const ln = rng.nextChoice(lastNames);
    leads.push({
      leadId: `LEAD-${1000 + i}`,
      name: `${fn} ${ln}`,
      mobile: `+1 555-${Math.floor(rng.nextRange(1000, 9999))}`,
      channel: rng.nextChoice(channels),
      stage: rng.nextChoice(stages),
      assignedStaff: rng.nextChoice(staff),
      notes: "Inquired about premium polarized zero-power computer lens coatings during promotional frame week.",
      createdDate: `2026-05-${String(Math.floor(rng.nextRange(1, 25))).padStart(2, "0")}`
    });
  }

  // F. Generate Appointment Scheduler Calendar Booking (205 Bookings)
  const appointments = [];
  const hours = ["09:00 AM", "10:30 AM", "11:45 AM", "01:00 PM", "03:00 PM", "04:30 PM", "06:00 PM"];
  for (let i = 0; i < 205; i++) {
    const leadIdx = Math.floor(rng.nextRange(0, leads.length));
    const lead = leads[leadIdx];
    const apptDate = `2026-05-${String(Math.floor(rng.nextRange(20, 30))).padStart(2, "0")}`;
    appointments.push({
      apptId: `APPT-${1000 + i}`,
      customerId: lead.leadId,
      customerName: lead.name,
      doctor: rng.nextChoice(doctors),
      date: apptDate,
      timeSlot: rng.nextChoice(hours),
      reason: "Refraction eye evaluation checkup",
      status: rng.nextChoice(["Scheduled", "Completed", "Cancelled"])
    });
  }

  // G. Generate Service Complaints (105 Complaints)
  const complaints = [];
  for (let i = 0; i < 105; i++) {
    const custIdx = Math.floor(rng.nextRange(0, customers.length));
    const customer = customers[custIdx];
    const compDate = `2026-05-${String(Math.floor(rng.nextRange(1, 25))).padStart(2, "0")}`;
    const issue = rng.nextChoice(complaintIssues);
    const stages = ["Complaint Registered", "Inspection Started", "Repair In Progress", "Ready for Pickup", "Delivered"];
    complaints.push({
      jobId: `JOB-${1000 + i}`,
      customerId: customer.id,
      customerName: customer.name,
      customerMobile: customer.mobile,
      product: `${rng.nextChoice(frameBrands)} Eyeglasses Frame`,
      issue: issue,
      claimDate: compDate,
      stage: rng.nextChoice(stages),
      warrantyStatus: rng.next() > 0.4 ? "Active (Eligible for free replacement)" : "Expired (Billable repair job)",
      remarks: "Bridge fractured during cleaning. Verified visual fatigue with existing lenses."
    });
  }

  // H. Generate WhatsApp Communication History
  const waLogs = [
    {
      customerId: "CUST-1001", // Abdul Rahman
      messages: [
        { sender: "clinic", text: "Hello Mr. Rahman, your annual eye exam is scheduled with Dr. Sarah Jenkins today at 11:30 AM. Reply CONFIRM to secure.", time: "09:00 AM" },
        { sender: "customer", text: "CONFIRM. Please note my left eye feels a bit strained lately.", time: "09:12 AM" },
        { sender: "clinic", text: "Perfect. We have updated your notes! Our automated subjective refraction testing will diagnose the strain. See you at Lenskart NY Clinic.", time: "09:15 AM" }
      ]
    },
    {
      customerId: "CUST-1002", // Jane Doe
      messages: [
        { sender: "clinic", text: "Hi Jane! Your lens replacement is due. We have a buy-1-get-1 offer on custom contact lenses this week. Would you like to re-order?", time: "Yesterday" },
        { sender: "customer", text: "Oh that is great! Yes, same prescription power from Bausch + Lomb please.", time: "Yesterday" },
        { sender: "clinic", text: "Perfect, processed! Your box CNT-1002 is under delivery. Pay via UPI link once received.", time: "Yesterday" }
      ]
    }
  ];

  // Compile final DB shell
  db = {
    products,
    customers,
    eyeTests,
    invoices,
    leads,
    appointments,
    complaints,
    waLogs,
    auditLogs: [
      { event: "System DB Init", details: "Generated 1000+ realistic optical CRM database records procedurally.", user: "System", type: "create", time: "11:52 AM" }
    ]
  };

  localStorage.setItem("lenskart_db", JSON.stringify(db));
  localStorage.setItem("lenskart_db_version", DB_VERSION);
  console.log("Database initialized successfully!");
}

// --- 3. STATE CONTROLLERS ---
let state = {
  currentUser: null,
  activeRole: "super_admin", // Default Super Admin
  activeModule: "dashboard",
  posCart: [],
  filters: {
    crm: { search: "", gender: "all", condition: "all", cohort: "all" },
    eyetest: { search: "", doctor: "all", diagnosis: "all" },
    leads: { search: "", subtab: "kanban" },
    followup: { type: "all", status: "all" },
    complaints: { search: "", type: "all", status: "all" },
    inventory: { search: "", status: "all", cat: "all" },
    reports: { type: "revenue" }
  },
  pagination: {
    crm: { current: 1, limit: 10 },
    eyetest: { current: 1, limit: 10 }
  },
  theme: "light",
  sidebarCollapsed: false
};

// --- 4. BOOTSTRAP EVENT LISTENERS ---
window.addEventListener("DOMContentLoaded", () => {
  initializeDatabase();
  loadRememberedSession();
  lucide.createIcons();
});

// Load persistent auth session if remembered
function loadRememberedSession() {
  const session = localStorage.getItem("lenskart_session");
  if (session) {
    state.currentUser = JSON.parse(session);
    state.activeRole = state.currentUser.roleCode;
    
    // Update role switcher selector to match
    document.getElementById("role-switcher-select").value = state.activeRole;
    
    showAppShell();
  } else {
    showLoginScreen();
  }
}

// --- 5. AUTH / ROLE SYSTEM HANDLERS ---
function togglePasswordVisibility() {
  const pwdInput = document.getElementById("login-password");
  const pwdIcon = document.getElementById("password-toggle-icon");
  if (pwdInput.type === "password") {
    pwdInput.type = "text";
    pwdIcon.setAttribute("data-lucide", "eye");
  } else {
    pwdInput.type = "password";
    pwdIcon.setAttribute("data-lucide", "eye-off");
  }
  lucide.createIcons();
}

function autofillDemo(email, password) {
  document.getElementById("login-email").value = email;
  document.getElementById("login-password").value = password;
  showToast("Credentials pre-filled! Click 'Secure Sign In'.", "success");
}

function triggerForgotPassword() {
  showToast("A secure password recovery ticket has been logged inside system security audits.", "warning");
  logSystemAction("Auth Recovery", `Client requested password reset from portal.`, "System Security", "auth");
}

function handleLogin() {
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-password").value;
  
  let matchRole = null;
  let userName = "";
  
  if (email === "admin@opticalcrm.com" && pass === "admin123") {
    matchRole = { roleCode: "super_admin", name: "Executive Admin", initials: "EX" };
  } else if (email === "crm@opticalcrm.com" && pass === "crm123") {
    matchRole = { roleCode: "crm_staff", name: "Clara Oswald (CRM)", initials: "CO" };
  } else if (email === "doctor@opticalcrm.com" && pass === "doctor123") {
    matchRole = { roleCode: "optometrist", name: "Dr. Sarah Jenkins", initials: "SJ" };
  } else if (email === "staff@opticalcrm.com" && pass === "staff123") {
    matchRole = { roleCode: "store_staff", name: "Martha Jones (POS)", initials: "MJ" };
  } else if (email === "customer@opticalcrm.com" && pass === "customer123") {
    matchRole = { roleCode: "customer", name: "Abdul Rahman", initials: "AR" };
  }

  if (matchRole) {
    state.currentUser = matchRole;
    state.activeRole = matchRole.roleCode;
    document.getElementById("role-switcher-select").value = state.activeRole;
    
    if (document.getElementById("remember-me").checked) {
      localStorage.setItem("lenskart_session", JSON.stringify(state.currentUser));
    }
    
    logSystemAction("Auth Login", `${matchRole.name} logged into ERP session.`, matchRole.name, "auth");
    
    showToast(`Access granted! Welcome, ${matchRole.name}.`, "success");
    showAppShell();
  } else {
    showToast("Invalid credentials. Try using one of our demo access cards below.", "danger");
  }
}

function handleLogout() {
  logSystemAction("Auth Logout", `${state.currentUser ? state.currentUser.name : "User"} signed out.`, "User Interface", "auth");
  localStorage.removeItem("lenskart_session");
  state.currentUser = null;
  showLoginScreen();
}

function changeActiveRole(newRole) {
  state.activeRole = newRole;
  
  // Patch Mock User structure to mimic correct logins
  if (newRole === "super_admin") {
    state.currentUser = { roleCode: "super_admin", name: "Executive Admin", initials: "EX" };
  } else if (newRole === "crm_staff") {
    state.currentUser = { roleCode: "crm_staff", name: "Clara Oswald (CRM)", initials: "CO" };
  } else if (newRole === "optometrist") {
    state.currentUser = { roleCode: "optometrist", name: "Dr. Sarah Jenkins", initials: "SJ" };
  } else if (newRole === "store_staff") {
    state.currentUser = { roleCode: "store_staff", name: "Martha Jones (POS)", initials: "MJ" };
  } else if (newRole === "customer") {
    state.currentUser = { roleCode: "customer", name: "Abdul Rahman", initials: "AR" };
  }
  
  applyRolePermissions();
  showToast(`Role dynamically shifted to: ${state.activeRole.replace('_', ' ').toUpperCase()}`, "info");
  
  logSystemAction("RBAC Switch", `Privilege altered dynamically to ${state.activeRole.toUpperCase()}.`, state.currentUser.name, "auth");
  
  // Jump to appropriate module matching role for best user experience
  if (newRole === "customer") {
    switchModule("customer-portal");
  } else if (newRole === "optometrist") {
    switchModule("eyetests");
  } else if (newRole === "store_staff") {
    switchModule("billing");
  } else {
    switchModule("dashboard");
  }
}

// Sidebar locks and restrictions matching role permissions
function applyRolePermissions() {
  if (!state.currentUser) return;
  
  // 1. Update Profile Widget
  document.getElementById("profile-display-name").textContent = state.currentUser.name;
  document.getElementById("avatar-initials").textContent = state.currentUser.initials;
  
  let roleTitle = "Super Admin";
  if (state.activeRole === "crm_staff") roleTitle = "CRM Specialist";
  if (state.activeRole === "optometrist") roleTitle = "Optometrist (MD)";
  if (state.activeRole === "store_staff") roleTitle = "Store Checkout Staff";
  if (state.activeRole === "customer") roleTitle = "CRM Customer Account";
  
  document.getElementById("profile-display-role").textContent = roleTitle;

  // 2. Control sidebar visible tabs depending on permissions
  const links = document.querySelectorAll(".sidebar-link");
  links.forEach(lnk => {
    lnk.style.display = "flex"; // Default show all
  });
  
  if (state.activeRole === "customer") {
    // Hide standard operational sidebar tabs, customer only views client panel
    links.forEach(lnk => {
      lnk.style.display = "none";
    });
    // Add specific link or manage view
  } else if (state.activeRole === "optometrist") {
    // Lock clinical views
    document.getElementById("sidebar-billing").style.display = "none";
    document.getElementById("sidebar-inventory").style.display = "none";
    document.getElementById("sidebar-complaints").style.display = "none";
    document.getElementById("sidebar-security").style.display = "none";
  } else if (state.activeRole === "store_staff") {
    // Lock operations
    document.getElementById("sidebar-leads").style.display = "none";
    document.getElementById("sidebar-eyetests").style.display = "none";
    document.getElementById("sidebar-followups").style.display = "none";
    document.getElementById("sidebar-security").style.display = "none";
  } else if (state.activeRole === "crm_staff") {
    // Lock logistics
    document.getElementById("sidebar-billing").style.display = "none";
    document.getElementById("sidebar-inventory").style.display = "none";
    document.getElementById("sidebar-security").style.display = "none";
  }
}

// Shell toggle views
function showLoginScreen() {
  document.getElementById("login-screen").style.display = "flex";
  document.getElementById("app-shell").style.display = "none";
}

function showAppShell() {
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("app-shell").style.display = "flex";
  applyRolePermissions();
  
  // Jump to first allowed page
  if (state.activeRole === "customer") {
    switchModule("customer-portal");
  } else {
    switchModule("dashboard");
  }
}

// Collapsing sidebar menu
function toggleSidebar() {
  const sidebar = document.getElementById("app-sidebar");
  const mainWrp = document.getElementById("main-wrapper");
  sidebar.classList.toggle("collapsed");
  mainWrp.classList.toggle("full-width");
  
  state.sidebarCollapsed = sidebar.classList.contains("collapsed");
}

// Global Theme Mode
function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById("theme-icon");
  const current = html.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  
  html.setAttribute("data-theme", next);
  state.theme = next;
  
  if (next === "dark") {
    icon.setAttribute("data-lucide", "sun");
  } else {
    icon.setAttribute("data-lucide", "moon");
  }
  lucide.createIcons();
  
  // Re-draw charts to match dark mode borders
  if (state.activeModule === "dashboard") {
    renderDashboardCharts();
  }
  showToast(`Interface transformed to premium ${next} mode!`, "success");
}

// Switch panel router
function switchModule(modId, element = null) {
  // Check auth boundary
  if (state.activeRole === "customer" && modId !== "customer-portal") {
    showToast("Access Restricted. Logged in as CRM Client Portal.", "danger");
    return;
  }
  
  state.activeModule = modId;
  
  // Hide all panels
  const views = document.querySelectorAll(".page-view");
  views.forEach(v => v.style.display = "none");
  
  // Toggle sidebar active highlights
  const sidebarLinks = document.querySelectorAll(".sidebar-link");
  sidebarLinks.forEach(lnk => lnk.classList.remove("active"));
  
  if (element) {
    element.classList.add("active");
  } else {
    // If router called from drilldown link, highlight corresponding sidebar icon
    const linkId = `sidebar-${modId}`;
    const correspondingLink = document.getElementById(linkId);
    if (correspondingLink) correspondingLink.classList.add("active");
  }
  
  // Show target page view
  const targetView = document.getElementById(`view-${modId}`);
  if (targetView) {
    targetView.style.display = "block";
    targetView.classList.add("animate-fade");
    
    // Run page specific loaders
    if (modId === "dashboard") {
      loadDashboardKPIs();
      renderDashboardCharts();
    } else if (modId === "crm") {
      renderCustomerCRM();
    } else if (modId === "leads") {
      renderLeadsModule();
    } else if (modId === "eyetests") {
      renderEyeTestsModule();
    } else if (modId === "followups") {
      renderRemindersModule();
    } else if (modId === "complaints") {
      renderComplaintsModule();
    } else if (modId === "inventory") {
      renderInventoryModule();
    } else if (modId === "billing") {
      loadPOSBilling();
    } else if (modId === "reports") {
      switchReportType();
    } else if (modId === "security") {
      renderSecurityModule();
    } else if (modId === "customer-portal") {
      renderCustomerPortal();
    }
  }
}

// --- 6. DASHBOARD ANALYTICS MODULE ---
function loadDashboardKPIs() {
  document.getElementById("kpi-total-customers").textContent = db.customers.length.toLocaleString();
  
  // Today's appointments count
  const today = "2026-05-26";
  const apptsToday = db.appointments.filter(a => a.date === today && a.status !== "Cancelled");
  document.getElementById("kpi-today-appointments").textContent = apptsToday.length;
  
  // Pending follow-ups
  const pendRem = db.complaints.filter(c => c.stage !== "Delivered");
  document.getElementById("kpi-pending-followups").textContent = pendRem.length + 8; // Simulated active queue length
  
  // Eye tests completed
  document.getElementById("kpi-eyetests-completed").textContent = db.eyeTests.length;
  
  // Complaints active
  const activeJobs = db.complaints.filter(c => c.stage !== "Delivered");
  document.getElementById("kpi-complaints-pending").textContent = activeJobs.length;
}

function renderDashboardCharts() {
  renderCustomerGrowthSVG();
  renderRevenueAnalyticsSVG();
  renderPrescriptionPieSVG();
  renderComplaintsStageSVG();
}

function renderCustomerGrowthSVG() {
  const container = document.getElementById("customer-growth-chart-box");
  if (!container) return;
  
  const width = container.clientWidth || 500;
  const height = container.clientHeight || 200;
  
  // Simulated monthly cohorts
  const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const counts = [780, 840, 890, 920, 970, 1024];
  
  const paddingLeft = 40;
  const paddingTop = 20;
  const paddingRight = 20;
  const paddingBottom = 30;
  
  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;
  
  const maxVal = 1100;
  const minVal = 700;
  
  // Compute points
  const points = months.map((m, idx) => {
    const x = paddingLeft + (idx / (months.length - 1)) * plotWidth;
    const y = paddingTop + plotHeight - ((counts[idx] - minVal) / (maxVal - minVal)) * plotHeight;
    return { x, y, val: counts[idx], label: m };
  });
  
  const pathD = points.reduce((acc, p, idx) => {
    return acc + `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y} `;
  }, "");
  
  // Fill gradient path
  const fillD = pathD + `L ${points[points.length-1].x} ${paddingTop + plotHeight} L ${points[0].x} ${paddingTop + plotHeight} Z`;
  
  const gridLines = [700, 800, 900, 1000, 1100].map(val => {
    const y = paddingTop + plotHeight - ((val - minVal) / (maxVal - minVal)) * plotHeight;
    return `<line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" class="chart-grid-line" stroke="#eee" />
            <text x="${paddingLeft - 8}" y="${y + 4}" font-size="9" fill="gray" text-anchor="end">${val}</text>`;
  }).join("");
  
  const labelsHtml = points.map(p => {
    return `<text x="${p.x}" y="${height - 10}" font-size="10" fill="gray" text-anchor="middle">${p.label}</text>
            <circle cx="${p.x}" cy="${p.y}" r="4" fill="var(--primary)" class="chart-point" onclick="showToast('${p.label} Total: ${p.val} Customers', 'info')"/>
            <text x="${p.x}" y="${p.y - 8}" font-size="9" font-weight="700" fill="var(--text-primary)" text-anchor="middle">${p.val}</text>`;
  }).join("");

  container.innerHTML = `
    <svg class="svg-chart" width="${width}" height="${height}">
      <defs>
        <linearGradient id="growthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${fillD}" fill="url(#growthGrad)" />
      <path d="${pathD}" fill="none" stroke="var(--primary)" stroke-width="3" />
      ${labelsHtml}
    </svg>
  `;
}

function renderRevenueAnalyticsSVG() {
  const container = document.getElementById("revenue-analytics-chart-box");
  if (!container) return;
  
  const width = container.clientWidth || 500;
  const height = container.clientHeight || 200;
  
  const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const revenue = [22000, 24500, 21000, 28000, 31000, 34500];
  
  const paddingLeft = 50;
  const paddingTop = 20;
  const paddingRight = 20;
  const paddingBottom = 30;
  
  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;
  
  const maxVal = 40000;
  const barWidth = (plotWidth / months.length) * 0.5;
  const barSpacing = (plotWidth / months.length);
  
  const gridLines = [0, 10000, 20000, 30000, 40000].map(val => {
    const y = paddingTop + plotHeight - (val / maxVal) * plotHeight;
    return `<line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" class="chart-grid-line" stroke="#eee" />
            <text x="${paddingLeft - 8}" y="${y + 4}" font-size="9" fill="gray" text-anchor="end">$${val/1000}k</text>`;
  }).join("");
  
  const barsHtml = months.map((m, idx) => {
    const barHeight = (revenue[idx] / maxVal) * plotHeight;
    const x = paddingLeft + idx * barSpacing + (barSpacing - barWidth) / 2;
    const y = paddingTop + plotHeight - barHeight;
    
    return `
      <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" fill="var(--secondary)" rx="4" class="chart-bar" onclick="showToast('${m} Rev: $${revenue[idx].toLocaleString()}', 'success')"/>
      <text x="${x + barWidth/2}" y="${height - 10}" font-size="10" fill="gray" text-anchor="middle">${m}</text>
      <text x="${x + barWidth/2}" y="${y - 6}" font-size="9" font-weight="700" fill="var(--text-primary)" text-anchor="middle">$${revenue[idx]/1000}k</text>
    `;
  }).join("");

  container.innerHTML = `
    <svg class="svg-chart" width="${width}" height="${height}">
      ${gridLines}
      ${barsHtml}
    </svg>
  `;
}

function renderPrescriptionPieSVG() {
  const container = document.getElementById("prescription-trends-chart-box");
  if (!container) return;
  
  const width = container.clientWidth || 500;
  const height = container.clientHeight || 200;
  
  // Categorize customer prescriptions
  let myopia = 0;
  let hyperopia = 0;
  let normal = 0;
  
  db.customers.forEach(c => {
    const sph = parseFloat(c.eyeDetails.left.sph);
    if (sph < 0) myopia++;
    else if (sph > 0) hyperopia++;
    else normal++;
  });
  
  const total = myopia + hyperopia + normal;
  const pMyopia = Math.round((myopia / total) * 100);
  const pHyperopia = Math.round((hyperopia / total) * 100);
  const pNormal = Math.round((normal / total) * 100);
  
  container.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-around; width: 100%; height: 100%; padding: 10px;">
      <!-- Custom visual CSS ring chart -->
      <div style="position: relative; width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(var(--primary) 0% ${pMyopia}%, var(--secondary) ${pMyopia}% ${pMyopia + pHyperopia}%, var(--accent) ${pMyopia + pHyperopia}% 100%); display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-md);">
        <div style="width: 80px; height: 80px; border-radius: 50%; background: var(--bg-secondary); display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <span style="font-size: 10px; font-weight: 700; color: var(--text-tertiary);">TOTAL RX</span>
          <span style="font-size: 16px; font-weight: 800;" id="prescription-trends-total">${total}</span>
        </div>
      </div>
      <!-- Legends -->
      <div style="display: flex; flex-direction: column; gap: 10px; font-size: 13px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="width: 12px; height: 12px; border-radius: 4px; background: var(--primary);"></span>
          <strong>Myopia (Nearsighted):</strong> <span>${pMyopia}% (${myopia})</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="width: 12px; height: 12px; border-radius: 4px; background: var(--secondary);"></span>
          <strong>Hyperopia (Farsighted):</strong> <span>${pHyperopia}% (${hyperopia})</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="width: 12px; height: 12px; border-radius: 4px; background: var(--accent);"></span>
          <strong>Normal/Plano Vision:</strong> <span>${pNormal}% (${normal})</span>
        </div>
      </div>
    </div>
  `;
}

function renderComplaintsStageSVG() {
  const container = document.getElementById("complaints-dist-chart-box");
  if (!container) return;
  
  const width = container.clientWidth || 500;
  const height = container.clientHeight || 200;
  
  // Count stages
  const stageCounts = {
    "Complaint Registered": 0,
    "Inspection Started": 0,
    "Repair In Progress": 0,
    "Ready for Pickup": 0,
    "Delivered": 0
  };
  
  db.complaints.forEach(c => {
    if (stageCounts[c.stage] !== undefined) stageCounts[c.stage]++;
  });
  
  const labels = ["Registered", "Inspection", "Under Repair", "Ready", "Delivered"];
  const counts = Object.values(stageCounts);
  
  const plotWidth = width - 40;
  const barSpacing = plotWidth / labels.length;
  
  const barsHtml = labels.map((l, idx) => {
    const val = counts[idx];
    const maxVal = Math.max(...counts, 1);
    const pct = val / maxVal;
    
    // Visual bar graphs
    return `
      <div style="display: flex; flex-direction: column; align-items: center; flex: 1;">
        <div style="font-size: 11px; font-weight: 700; margin-bottom: 4px;">${val}</div>
        <div style="height: 120px; width: 22px; background: var(--bg-primary); border-radius: 6px; position: relative; overflow: hidden; display: flex; align-items: flex-end;">
          <div style="height: ${pct * 100}%; width: 100%; background: linear-gradient(0deg, var(--danger), var(--warning)); border-radius: 4px;" onclick="showToast('${l}: ${val} active jobs', 'warning')"></div>
        </div>
        <div style="font-size: 10px; color: var(--text-secondary); font-weight: 600; text-align: center; margin-top: 8px;">${l}</div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div style="display: flex; justify-content: space-around; width: 100%; padding: 15px 10px 5px 10px; height: 100%;">
      ${barsHtml}
    </div>
  `;
}

// --- 7. MODULE 1: CUSTOMER CRM MODULE ---
function renderCustomerCRM() {
  const tbody = document.getElementById("crm-customers-tbody");
  if (!tbody) return;
  
  // Retrieve filtered list
  const search = state.filters.crm.search.toLowerCase().trim();
  const gender = state.filters.crm.gender;
  const condition = state.filters.crm.condition;
  const cohort = state.filters.crm.cohort;
  
  let list = db.customers;
  
  // Apply Search
  if (search !== "") {
    list = list.filter(c => 
      c.id.toLowerCase().includes(search) ||
      c.name.toLowerCase().includes(search) ||
      c.mobile.includes(search) ||
      c.email.toLowerCase().includes(search)
    );
  }
  
  // Apply gender
  if (gender !== "all") {
    list = list.filter(c => c.gender === gender);
  }
  
  // Apply condition
  if (condition !== "all") {
    list = list.filter(c => {
      const sph = parseFloat(c.eyeDetails.left.sph);
      const cyl = parseFloat(c.eyeDetails.left.cyl);
      if (condition === "myopia" && sph < 0) return true;
      if (condition === "hyperopia" && sph > 0) return true;
      if (condition === "astigmatism" && cyl !== 0) return true;
      return false;
    });
  }
  
  // Apply cohort
  if (cohort !== "all") {
    list = list.filter(c => {
      if (cohort === "regular" && c.cohort === "Regular Shopper") return true;
      if (cohort === "contact" && c.cohort === "Contact Lens User") return true;
      if (cohort === "family" && c.familyGroup !== "") return true;
      return false;
    });
  }
  
  // Handle Pagination
  const total = list.length;
  const page = state.pagination.crm.current;
  const limit = state.pagination.crm.limit;
  const totalPages = Math.ceil(total / limit) || 1;
  
  const startIdx = (page - 1) * limit;
  const endIdx = Math.min(startIdx + limit, total);
  
  const paginatedList = list.slice(startIdx, endIdx);
  
  // Update UI stats
  document.getElementById("crm-pagination-info").textContent = `Showing ${total === 0 ? 0 : startIdx + 1} to ${endIdx} of ${total} customers`;
  
  // Render table content
  if (paginatedList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 30px; color: var(--text-secondary);">No customer profiles found matching filters.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = paginatedList.map(c => {
    const nameInitials = c.name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
    
    // Choose nice background gradients for avatars
    const colorSeed = c.name.charCodeAt(0) % 3;
    const avatarGradient = colorSeed === 0 
      ? "linear-gradient(135deg, #2563EB, #06B6D4)"
      : colorSeed === 1 
      ? "linear-gradient(135deg, #10B981, #06B6D4)"
      : "linear-gradient(135deg, #F59E0B, #EF4444)";
      
    // Find last historic invoice date
    const customerInvoices = db.invoices.filter(inv => inv.customerId === c.id);
    const lastDate = customerInvoices.length > 0 
      ? customerInvoices[customerInvoices.length - 1].purchaseDate
      : "No Transactions";
      
    return `
      <tr onclick="openCustomerDetailsModal('${c.id}')">
        <td><strong>${c.id}</strong></td>
        <td>
          <div class="cell-profile">
            <div class="cell-avatar" style="background: ${avatarGradient}; color: white;">${nameInitials}</div>
            <div class="cell-details">
              <span class="cell-name">${c.name}</span>
              <span class="cell-subtext"><i data-lucide="phone" style="width: 10px; height: 10px; vertical-align: middle;"></i> ${c.mobile}</span>
            </div>
          </div>
        </td>
        <td>${c.gender} / ${calculateAge(c.dob)} yrs</td>
        <td>
          <span style="font-weight:700;">L:</span> S:${c.eyeDetails.left.sph} | C:${c.eyeDetails.left.cyl}
        </td>
        <td>
          <span style="font-weight:700;">R:</span> S:${c.eyeDetails.right.sph} | C:${c.eyeDetails.right.cyl}
        </td>
        <td>
          <span class="tag-badge" style="background-color: rgba(37,99,235,0.08); color: var(--primary);">${c.cohort}</span>
          ${c.familyGroup ? `<span class="tag-badge" style="background-color: rgba(16,185,129,0.08); color: var(--accent);"><i data-lucide="users" style="width: 8px; height: 8px;"></i> Family</span>` : ""}
        </td>
        <td>${lastDate}</td>
        <td>
          <div style="display: flex; gap: 8px;" onclick="event.stopPropagation();">
            <button class="btn-secondary" style="padding: 4px 8px; font-size: 11px;" onclick="openEditCustomerModal('${c.id}')"><i data-lucide="edit" style="width: 12px; height: 12px;"></i> Edit</button>
            <button class="btn-secondary text-danger" style="padding: 4px 8px; font-size: 11px;" onclick="deleteCustomer('${c.id}')"><i data-lucide="trash-2" style="width: 12px; height: 12px;"></i> Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
  
  // Render pagination buttons
  const paginContainer = document.getElementById("crm-pagination-buttons");
  let paginHtml = `<button class="btn-page" onclick="changeCRMPage(${page - 1})" ${page === 1 ? "disabled" : ""}><i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i></button>`;
  
  const maxButtons = 5;
  let startBtn = Math.max(1, page - 2);
  let endBtn = Math.min(totalPages, startBtn + maxButtons - 1);
  
  if (endBtn - startBtn + 1 < maxButtons) {
    startBtn = Math.max(1, endBtn - maxButtons + 1);
  }
  
  for (let b = startBtn; b <= endBtn; b++) {
    paginHtml += `<button class="btn-page ${b === page ? "active" : ""}" onclick="changeCRMPage(${b})">${b}</button>`;
  }
  
  paginHtml += `<button class="btn-page" onclick="changeCRMPage(${page + 1})" ${page === totalPages ? "disabled" : ""}><i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i></button>`;
  
  paginContainer.innerHTML = paginHtml;
  
  lucide.createIcons();
}

function calculateAge(dobStr) {
  if (!dobStr) return "N/A";
  const birth = new Date(dobStr);
  const diff = Date.now() - birth.getTime();
  const ageDate = new Date(diff);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}

function filterCustomerCRM() {
  state.filters.crm.search = document.getElementById("crm-filter-search").value;
  state.filters.crm.gender = document.getElementById("crm-filter-gender").value;
  state.filters.crm.condition = document.getElementById("crm-filter-condition").value;
  state.filters.crm.cohort = document.getElementById("crm-filter-cohort").value;
  
  state.pagination.crm.current = 1; // Reset to page 1
  _crmSearchTimer && clearTimeout(_crmSearchTimer);
  _crmSearchTimer = setTimeout(renderCustomerCRM, 180);
}

let _crmSearchTimer = null;

function resetCRMFilters() {
  document.getElementById("crm-filter-search").value = "";
  document.getElementById("crm-filter-gender").value = "all";
  document.getElementById("crm-filter-condition").value = "all";
  document.getElementById("crm-filter-cohort").value = "all";
  
  state.filters.crm = { search: "", gender: "all", condition: "all", cohort: "all" };
  state.pagination.crm.current = 1;
  renderCustomerCRM();
  showToast("CRM Filters reset completed.", "info");
}

function changeCRMPage(p) {
  state.pagination.crm.current = p;
  renderCustomerCRM();
}

// Open modal for details view
function openCustomerDetailsModal(id) {
  const customer = db.customers.find(c => c.id === id);
  if (!customer) return;
  
  const overlay = document.getElementById("modal-customer-details");
  
  // Fill text details
  document.getElementById("custmodal-name").textContent = customer.name;
  document.getElementById("custmodal-id").textContent = customer.id;
  document.getElementById("custmodal-phone").textContent = customer.mobile;
  document.getElementById("custmodal-email").textContent = customer.email || "No Email recorded";
  document.getElementById("custmodal-address").textContent = customer.address || "No Home address";
  
  document.getElementById("custmodal-avatar").textContent = customer.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
  
  // Cohorts
  let tagsHtml = `<span class="tag-badge" style="background-color: var(--primary); color: white;">${customer.cohort}</span>`;
  if (customer.familyGroup) {
    tagsHtml += `<span class="tag-badge" style="background-color: var(--accent); color: white;"><i data-lucide="users" style="width: 8px; height: 8px;"></i> ${customer.familyGroup}</span>`;
  }
  document.getElementById("custmodal-tags").innerHTML = tagsHtml;
  
  // SPH numbers
  document.getElementById("custmodal-le-sph").textContent = customer.eyeDetails.left.sph;
  document.getElementById("custmodal-le-cyl").textContent = customer.eyeDetails.left.cyl;
  document.getElementById("custmodal-le-axis").textContent = customer.eyeDetails.left.axis;
  document.getElementById("custmodal-le-add").textContent = customer.eyeDetails.left.add;
  
  document.getElementById("custmodal-re-sph").textContent = customer.eyeDetails.right.sph;
  document.getElementById("custmodal-re-cyl").textContent = customer.eyeDetails.right.cyl;
  document.getElementById("custmodal-re-axis").textContent = customer.eyeDetails.right.axis;
  document.getElementById("custmodal-re-add").textContent = customer.eyeDetails.right.add;
  
  // Load powers trends comparative line chart
  renderCustomerModalPowerChart(customer);
  
  // Load invoices tab
  const customerInvoices = db.invoices.filter(inv => inv.customerId === customer.id);
  const invTbody = document.getElementById("custmodal-purchases-tbody");
  if (customerInvoices.length === 0) {
    invTbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 15px; color: gray;">No purchases logged yet.</td></tr>`;
  } else {
    invTbody.innerHTML = customerInvoices.map(inv => `
      <tr>
        <td><strong>${inv.invoiceId}</strong></td>
        <td><span style="font-size: 11px;">${inv.items.map(i => i.brand).join(", ")}</span></td>
        <td>$${inv.grandTotal}</td>
        <td><span class="status-badge active" style="font-size: 9px;">${inv.warrantyStatus}</span></td>
        <td><span class="status-badge success" style="font-size: 9px;">Paid</span></td>
        <td><button class="btn-secondary" style="padding: 2px 6px; font-size: 10px;" onclick="viewPOSInvoiceOverlay('${inv.invoiceId}')"><i data-lucide="printer" style="width: 10px; height: 10px;"></i> Print</button></td>
      </tr>
    `).join("");
  }
  
  // Load family tab
  const familyDiv = document.getElementById("custmodal-family-members-list");
  if (!customer.familyGroup) {
    document.getElementById("custmodal-family-group-title").textContent = "No Linked Family cohort";
    familyDiv.innerHTML = `<div style="text-align: center; font-size:12px; color: gray; padding: 20px;">This customer profile is not associated with any family group.</div>`;
  } else {
    document.getElementById("custmodal-family-group-title").textContent = `${customer.familyGroup} linked cohort`;
    const cohortMembers = db.customers.filter(c => c.familyGroup === customer.familyGroup);
    
    familyDiv.innerHTML = cohortMembers.map(m => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: var(--bg-primary); border-radius: 8px; border: 1px solid var(--border-color);">
        <div style="font-size: 13px; font-weight: 600;">
          ${m.name} ${m.id === customer.id ? "<span class='text-primary'>(Self)</span>" : ""}
          <div style="font-size: 11px; color: gray; font-weight: 500;">Sphere: L:${m.eyeDetails.left.sph} | R:${m.eyeDetails.right.sph}</div>
        </div>
        <button class="btn-secondary" style="padding: 2px 6px; font-size: 10px;" onclick="openCustomerDetailsModal('${m.id}')">View CRM Profile</button>
      </div>
    `).join("");
  }
  
  // Save active indices for edit options
  document.getElementById("btn-custmodal-edit-trigger").setAttribute("onclick", `triggerCustomerModalEdit('${customer.id}')`);
  
  // Default to Tab 1
  switchCustomerModalTab("powers", document.getElementById("custmodal-tab-powers"));
  lucide.createIcons();
  openModal("modal-customer-details");
}

function switchCustomerModalTab(tabId, el) {
  const tabs = el.parentElement.querySelectorAll(".tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  
  const panels = document.querySelectorAll(".custmodal-tab-panel");
  panels.forEach(p => p.style.display = "none");
  
  document.getElementById(`custmodal-panel-${tabId}`).style.display = "block";
}

function renderCustomerModalPowerChart(customer) {
  const container = document.getElementById("custmodal-power-trend-box");
  if (!container) return;
  
  const width = container.clientWidth || 400;
  const height = container.clientHeight || 120;
  
  // Gather history points
  const history = [...customer.history];
  // Push active values to represent the full timeline
  history.push({ date: "2026-05-26", le: customer.eyeDetails.left, re: customer.eyeDetails.right });
  
  const paddingLeft = 35;
  const paddingTop = 15;
  const paddingRight = 15;
  const paddingBottom = 20;
  
  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;
  
  // SPH values range
  const maxVal = 0.00;
  const minVal = -6.00;
  
  const pointsLeft = history.map((h, idx) => {
    const x = paddingLeft + (idx / (history.length - 1 || 1)) * plotWidth;
    const sph = parseFloat(h.le.sph);
    const y = paddingTop + plotHeight - ((sph - minVal) / (maxVal - minVal)) * plotHeight;
    return { x, y, sph };
  });

  const pathLeftD = pointsLeft.reduce((acc, p, idx) => {
    return acc + `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y} `;
  }, "");
  
  const gridLines = [-5, -3, -1, 0].map(val => {
    const y = paddingTop + plotHeight - ((val - minVal) / (maxVal - minVal)) * plotHeight;
    return `<line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" stroke="#ddd" stroke-dasharray="2,2"/>
            <text x="${paddingLeft - 6}" y="${y + 3}" font-size="8" fill="gray" text-anchor="end">${val.toFixed(1)}</text>`;
  }).join("");
  
  const pointsHtml = pointsLeft.map((p, idx) => {
    return `<circle cx="${p.x}" cy="${p.y}" r="3" fill="var(--primary)" />
            <text x="${p.x}" y="${height - 4}" font-size="8" fill="gray" text-anchor="middle">${history[idx].date.split("-")[0]}</text>
            <text x="${p.x}" y="${p.y - 6}" font-size="8" font-weight="700" fill="var(--text-primary)" text-anchor="middle">${p.sph.toFixed(2)}</text>`;
  }).join("");

  container.innerHTML = `
    <svg width="${width}" height="${height}" style="overflow: visible;">
      ${gridLines}
      <path d="${pathLeftD}" fill="none" stroke="var(--primary)" stroke-width="2" />
      ${pointsHtml}
    </svg>
  `;
}

// Add/Edit forms
function openAddCustomerModal() {
  document.getElementById("edit-customer-title").textContent = "Add New Customer CRM Profile";
  document.getElementById("edit-customer-form").reset();
  document.getElementById("edit-cust-idx").value = "";
  
  // Set default Plano values
  document.getElementById("edit-cust-le-sph").value = "0.00";
  document.getElementById("edit-cust-le-cyl").value = "0.00";
  document.getElementById("edit-cust-le-axis").value = "0";
  document.getElementById("edit-cust-le-add").value = "0.00";
  
  document.getElementById("edit-cust-re-sph").value = "0.00";
  document.getElementById("edit-cust-re-cyl").value = "0.00";
  document.getElementById("edit-cust-re-axis").value = "0";
  document.getElementById("edit-cust-re-add").value = "0.00";
  
  openModal("modal-edit-customer");
}

function openEditCustomerModal(id) {
  const customer = db.customers.find(c => c.id === id);
  if (!customer) return;
  
  document.getElementById("edit-customer-title").textContent = `Modify Customer Profile - ${customer.id}`;
  document.getElementById("edit-cust-idx").value = customer.id;
  
  document.getElementById("edit-cust-name").value = customer.name;
  document.getElementById("edit-cust-phone").value = customer.mobile;
  document.getElementById("edit-cust-email").value = customer.email || "";
  document.getElementById("edit-cust-dob").value = customer.dob || "";
  document.getElementById("edit-cust-gender").value = customer.gender;
  document.getElementById("edit-cust-address").value = customer.address || "";
  
  document.getElementById("edit-cust-le-sph").value = customer.eyeDetails.left.sph;
  document.getElementById("edit-cust-le-cyl").value = customer.eyeDetails.left.cyl;
  document.getElementById("edit-cust-le-axis").value = customer.eyeDetails.left.axis;
  document.getElementById("edit-cust-le-add").value = customer.eyeDetails.left.add;
  
  document.getElementById("edit-cust-re-sph").value = customer.eyeDetails.right.sph;
  document.getElementById("edit-cust-re-cyl").value = customer.eyeDetails.right.cyl;
  document.getElementById("edit-cust-re-axis").value = customer.eyeDetails.right.axis;
  document.getElementById("edit-cust-re-add").value = customer.eyeDetails.right.add;
  
  document.getElementById("edit-cust-family").value = customer.familyGroup || "";
  document.getElementById("edit-cust-cohort").value = customer.cohort;
  
  openModal("modal-edit-customer");
}

function triggerCustomerModalEdit(id) {
  closeModal("modal-customer-details");
  openEditCustomerModal(id);
}

function submitEditCustomerForm() {
  // Leverage form submit validation
  const form = document.getElementById("edit-customer-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  saveCustomerCRM();
}

function saveCustomerCRM() {
  const id = document.getElementById("edit-cust-idx").value;
  const name = document.getElementById("edit-cust-name").value;
  const phone = document.getElementById("edit-cust-phone").value;
  const email = document.getElementById("edit-cust-email").value;
  const dob = document.getElementById("edit-cust-dob").value;
  const gender = document.getElementById("edit-cust-gender").value;
  const address = document.getElementById("edit-cust-address").value;
  
  const leSph = document.getElementById("edit-cust-le-sph").value;
  const leCyl = document.getElementById("edit-cust-le-cyl").value;
  const leAxis = document.getElementById("edit-cust-le-axis").value;
  const leAdd = document.getElementById("edit-cust-le-add").value;
  
  const reSph = document.getElementById("edit-cust-re-sph").value;
  const reCyl = document.getElementById("edit-cust-re-cyl").value;
  const reAxis = document.getElementById("edit-cust-re-axis").value;
  const reAdd = document.getElementById("edit-cust-re-add").value;
  
  const family = document.getElementById("edit-cust-family").value;
  const cohort = document.getElementById("edit-cust-cohort").value;
  
  const targetEye = {
    left: { sph: leSph, cyl: leCyl, axis: leAxis, add: leAdd },
    right: { sph: reSph, cyl: reCyl, axis: reAxis, add: reAdd }
  };

  if (id === "") {
    // Generate new ID
    const newId = `CUST-${1000 + db.customers.length + 1}`;
    db.customers.unshift({
      id: newId,
      name, mobile: phone, email, dob, gender, address,
      eyeDetails: targetEye,
      pd: 63,
      history: [],
      familyGroup: family,
      cohort: cohort,
      status: "Active"
    });
    
    logSystemAction("CRM Registry", `Added new CRM Patient profile: ${name} (${newId}).`, state.currentUser.name, "create");
    showToast(`Added profile for ${name} successfully!`, "success");
  } else {
    // Modify existing
    const idx = db.customers.findIndex(c => c.id === id);
    if (idx !== -1) {
      const old = db.customers[idx];
      
      // If eye powers altered, push to prescription history timeline
      if (old.eyeDetails.left.sph !== leSph || old.eyeDetails.right.sph !== reSph) {
        old.history.push({
          date: new Date().toISOString().split("T")[0],
          le: { ...old.eyeDetails.left },
          re: { ...old.eyeDetails.right }
        });
      }
      
      db.customers[idx] = {
        ...old,
        name, mobile: phone, email, dob, gender, address,
        eyeDetails: targetEye,
        familyGroup: family,
        cohort: cohort
      };
      
      logSystemAction("CRM Update", `Updated CRM Patient Profile details for ${name} (${id}).`, state.currentUser.name, "update");
      showToast(`Updated profile for ${name}!`, "success");
    }
  }
  
  // Persist & Refresh
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  closeModal("modal-edit-customer");
  renderCustomerCRM();
}

function deleteCustomer(id) {
  if (confirm(`Are you absolutely sure you want to delete patient profile ${id}? This wipes prescription logs.`)) {
    const idx = db.customers.findIndex(c => c.id === id);
    if (idx !== -1) {
      const name = db.customers[idx].name;
      db.customers.splice(idx, 1);
      
      logSystemAction("CRM Delete", `Deleted patient profile for ${name} (${id}).`, state.currentUser.name, "delete");
      localStorage.setItem("lenskart_db", JSON.stringify(db));
      showToast(`Patient profile ${name} deleted successfully.`, "danger");
      renderCustomerCRM();
    }
  }
}

// --- 8. MODULE 2: LEADS & KALENDAR SCHEDULER ---
// Cache flag: only populate the heavy <select> dropdowns once per session
let _schedulerSelectorsPopulated = false;

function renderLeadsModule() {
  // Lazily populate scheduler selectors only the first time (1024+ options is expensive)
  if (!_schedulerSelectorsPopulated) {
    populateSchedulerSelectors();
    _schedulerSelectorsPopulated = true;
  }

  // Ensure kanban sub-tab is visible and calendar is hidden
  const kanbanPanel = document.getElementById("leads-subtab-kanban");
  const calendarPanel = document.getElementById("leads-subtab-calendar");
  if (kanbanPanel) kanbanPanel.style.display = "block";
  if (calendarPanel) calendarPanel.style.display = "none";

  // Restore correct active tab button state
  const tabBtns = document.querySelectorAll("#view-leads .tab-nav .tab-btn");
  tabBtns.forEach((btn, idx) => {
    btn.classList.toggle("active", idx === 0);
  });

  // Track current subtab
  state.filters.leads.subtab = "kanban";

  // Render kanban board immediately — no function name bug anymore
  renderLeadsKanban();
}

function populateSchedulerSelectors() {
  // Build option fragments once using DocumentFragment for zero-reflow injection
  const custFrag = document.createDocumentFragment();
  const testFrag = document.createDocumentFragment();
  const compFrag = document.createDocumentFragment();

  const makePlaceholder = (text) => {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = text;
    return opt;
  };

  custFrag.appendChild(makePlaceholder("-- Choose Patient / Lead --"));
  testFrag.appendChild(makePlaceholder("-- Choose Active Patient --"));
  compFrag.appendChild(makePlaceholder("-- Choose Customer --"));

  // Customer options (1024 entries) — built once via DocumentFragment, no innerHTML
  db.customers.forEach(c => {
    const label = `${c.name} (${c.id})`;
    const o1 = document.createElement("option"); o1.value = c.id; o1.textContent = label;
    const o2 = document.createElement("option"); o2.value = c.id; o2.textContent = label;
    const o3 = document.createElement("option"); o3.value = c.id; o3.textContent = label;
    custFrag.appendChild(o1);
    testFrag.appendChild(o2);
    compFrag.appendChild(o3);
  });

  // Lead options appended only into appt-customer-select
  db.leads.forEach(l => {
    const o = document.createElement("option");
    o.value = l.leadId;
    o.textContent = `${l.name} (${l.leadId})`;
    custFrag.appendChild(o);
  });

  const apptSel  = document.getElementById("appt-customer-select");
  const testSel  = document.getElementById("test-customer-select");
  const compSel  = document.getElementById("comp-customer-select");

  // Clear & attach — single DOM write per select
  apptSel.innerHTML  = ""; apptSel.appendChild(custFrag);
  testSel.innerHTML  = ""; testSel.appendChild(testFrag);
  compSel.innerHTML  = ""; compSel.appendChild(compFrag);
}

function switchLeadsSubTab(tabId, el) {
  const tabs = el.parentElement.querySelectorAll(".tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  
  document.getElementById("leads-subtab-kanban").style.display = tabId === "kanban" ? "block" : "none";
  document.getElementById("leads-subtab-calendar").style.display = tabId === "calendar" ? "block" : "none";
  
  state.filters.leads.subtab = tabId;
  
  if (tabId === "kanban") {
    renderLeadsKanban();
  } else {
    renderSchedulerAppointments();
  }
}

// Kanban Board Scroll Helper
function scrollKanban(dir) {
  const board = document.getElementById("kanban-board-container");
  if (!board) return;
  const scrollAmount = 315; // 300px col + 15px gap
  if (dir === 'left') {
    board.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  } else {
    board.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
}

function renderLeadsKanban() {
  const board = document.getElementById("kanban-board-container");
  if (!board) return;

  const stages = ["New", "Contacted", "Appointment Booked", "Consultation Done", "Converted", "Lost"];
  const stageColors = {
    "New": "var(--primary)",
    "Contacted": "var(--secondary)",
    "Appointment Booked": "var(--info)",
    "Consultation Done": "var(--warning)",
    "Converted": "var(--accent)",
    "Lost": "var(--danger)"
  };

  // Cap cards per column to 25 for performance — full count still shows in header
  const MAX_CARDS = 25;

  // Build using a single array join — no intermediate DOM ops
  const cols = stages.map(stg => {
    const stageLeads = db.leads.filter(l => l.stage === stg);
    const visible = stageLeads.slice(0, MAX_CARDS);
    const overflow = stageLeads.length - visible.length;

    const cardsHtml = visible.map(l => {
      const noteSnippet = (l.notes || "").substring(0, 45);
      const channelTag = (l.channel || "").split(" ")[0];
      return `<div class="kanban-card">
        <div style="font-size:11px;font-weight:700;color:gray;display:flex;justify-content:space-between;">
          <span>${l.leadId}</span>
          <span style="color:var(--primary);">${channelTag}</span>
        </div>
        <div style="font-size:13px;font-weight:700;margin-top:6px;color:var(--text-primary);">${l.name}</div>
        <div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">📞 ${l.mobile}</div>
        <div style="font-size:11px;color:var(--text-tertiary);margin-top:6px;background:var(--bg-primary);padding:4px;border-radius:4px;">${noteSnippet}${noteSnippet.length >= 45 ? "..." : ""}</div>
        <div style="margin-top:8px;display:flex;justify-content:flex-end;gap:6px;">
          <button style="border:none;background:none;color:var(--text-tertiary);cursor:pointer;" title="Move Back" onclick="shiftLeadStage('${l.leadId}','prev')"><i data-lucide="arrow-left" style="width:14px;height:14px;"></i></button>
          <button style="border:none;background:none;color:var(--text-secondary);cursor:pointer;" title="Edit Lead" onclick="openEditLeadModal('${l.leadId}')"><i data-lucide="edit-2" style="width:14px;height:14px;"></i></button>
          <button style="border:none;background:none;color:var(--text-tertiary);cursor:pointer;" title="Move Forward" onclick="shiftLeadStage('${l.leadId}','next')"><i data-lucide="arrow-right" style="width:14px;height:14px;"></i></button>
        </div>
      </div>`;
    }).join("");

    const overflowHtml = overflow > 0
      ? `<div style="text-align:center;font-size:11px;color:var(--text-tertiary);padding:8px 0;">+${overflow} more leads</div>`
      : "";
    const emptyHtml = stageLeads.length === 0
      ? `<div style="text-align:center;color:var(--text-tertiary);font-size:11px;padding:20px;">No leads</div>`
      : "";

    return `<div class="kanban-col">
      <div class="kanban-col-header" style="border-bottom:2px solid ${stageColors[stg] || '#ddd'};padding-bottom:4px;">
        <span>${stg}</span>
        <span class="kanban-count">${stageLeads.length}</span>
      </div>
      <div class="kanban-cards">${emptyHtml}${cardsHtml}${overflowHtml}</div>
    </div>`;
  });

  board.innerHTML = cols.join("");
  lucide.createIcons();
}

function shiftLeadStage(leadId, direction) {
  const stages = ["New", "Contacted", "Appointment Booked", "Consultation Done", "Converted", "Lost"];
  const idx = db.leads.findIndex(l => l.leadId === leadId);
  if (idx === -1) return;
  
  const currentStage = db.leads[idx].stage;
  let sIdx = stages.indexOf(currentStage);
  
  if (direction === "next" && sIdx < stages.length - 1) {
    sIdx++;
  } else if (direction === "prev" && sIdx > 0) {
    sIdx--;
  }
  
  db.leads[idx].stage = stages[sIdx];
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  
  logSystemAction("Lead Funnel Shift", `Shifted Lead stage for ${db.leads[idx].name} to ${stages[sIdx].toUpperCase()}.`, state.currentUser.name, "update");
  
  renderLeadsKanban();
  showToast(`Moved to Stage: ${stages[sIdx]}`, "info");
}

// Add/Edit leads modal
function openAddLeadModal() {
  document.getElementById("lead-modal-title").textContent = "Log Walking Store Lead";
  document.getElementById("lead-form").reset();
  document.getElementById("lead-edit-id").value = "";
  
  openModal("modal-add-lead");
}

function openEditLeadModal(leadId) {
  const lead = db.leads.find(l => l.leadId === leadId);
  if (!lead) return;
  
  document.getElementById("lead-modal-title").textContent = `Edit Sales Lead - ${lead.leadId}`;
  document.getElementById("lead-edit-id").value = lead.leadId;
  
  document.getElementById("lead-name").value = lead.name;
  document.getElementById("lead-phone").value = lead.mobile;
  document.getElementById("lead-channel").value = lead.channel;
  document.getElementById("lead-stage").value = lead.stage;
  document.getElementById("lead-notes").value = lead.notes;
  
  openModal("modal-add-lead");
}

function submitLeadForm() {
  const form = document.getElementById("lead-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  saveLeadInquiry();
}

function saveLeadInquiry() {
  const id = document.getElementById("lead-edit-id").value;
  const name = document.getElementById("lead-name").value;
  const phone = document.getElementById("lead-phone").value;
  const channel = document.getElementById("lead-channel").value;
  const stage = document.getElementById("lead-stage").value;
  const notes = document.getElementById("lead-notes").value;
  
  if (id === "") {
    const newId = `LEAD-${1000 + db.leads.length + 1}`;
    db.leads.unshift({
      leadId: newId,
      name, mobile: phone, channel, stage,
      assignedStaff: state.currentUser.name,
      notes,
      createdDate: new Date().toISOString().split("T")[0]
    });
    logSystemAction("Lead Creation", `Added walk-in customer lead: ${name}.`, state.currentUser.name, "create");
    showToast(`Lead created for ${name}!`, "success");
  } else {
    const idx = db.leads.findIndex(l => l.leadId === id);
    if (idx !== -1) {
      db.leads[idx] = {
        ...db.leads[idx],
        name, mobile: phone, channel, stage, notes
      };
      logSystemAction("Lead Update", `Updated lead specs for ${name} (${id}).`, state.currentUser.name, "update");
      showToast(`Lead updated for ${name}!`, "success");
    }
  }
  
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  closeModal("modal-add-lead");
  renderLeadsKanban();
  // Reset selector cache so next modal open reflects the new lead
  _schedulerSelectorsPopulated = false;
  populateSchedulerSelectors();
  _schedulerSelectorsPopulated = true;
}

function openQuickAddLead() {
  switchModule("leads");
  openAddLeadModal();
}

// Scheduler Calendar sub-tab
function renderSchedulerAppointments() {
  const tbody = document.getElementById("scheduler-tbody");
  if (!tbody) return;
  
  const filterDoc = document.getElementById("calendar-doctor-filter").value;
  
  let list = db.appointments;
  if (filterDoc !== "all") {
    const docName = filterDoc === "sarah" ? "Dr. Sarah Jenkins" : "Dr. Rahman Ali";
    list = list.filter(a => a.doctor === docName);
  }
  
  // Display only upcoming scheduler dates (simulate from today May 26)
  list = list.filter(a => a.date >= "2026-05-26");
  
  // Sort chronologically
  list.sort((a,b) => a.date.localeCompare(b.date) || a.timeSlot.localeCompare(b.timeSlot));
  
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 25px; color: gray;">No clinic slots booked for selected doctor.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = list.map(a => `
    <tr>
      <td><strong>${a.date} (${a.timeSlot})</strong></td>
      <td>
        <span style="font-weight:700;">${a.customerName}</span>
        <div style="font-size: 10px; color: gray;">Ref: ${a.customerId}</div>
      </td>
      <td>${a.doctor}</td>
      <td><span style="font-size:11px;">${a.reason}</span></td>
      <td><span class="status-badge ${a.status.toLowerCase()}">${a.status}</span></td>
      <td>
        <div style="display: flex; gap: 8px;">
          <button class="btn-secondary" style="padding: 2px 6px; font-size: 10px;" onclick="cancelApptSlot('${a.apptId}')">Cancel</button>
          <button class="btn-primary" style="padding: 2px 6px; font-size: 10px;" onclick="triggerStartEyeRefraction('${a.customerId}')">Start Refraction</button>
        </div>
      </td>
    </tr>
  `).join("");
  lucide.createIcons();
}

function cancelApptSlot(apptId) {
  const idx = db.appointments.findIndex(a => a.apptId === apptId);
  if (idx !== -1) {
    db.appointments[idx].status = "Cancelled";
    localStorage.setItem("lenskart_db", JSON.stringify(db));
    
    logSystemAction("Scheduler Cancel", `Cancelled appointment session for ${db.appointments[idx].customerName}.`, state.currentUser.name, "update");
    showToast("Appointment slot cancelled successfully.", "danger");
    renderSchedulerAppointments();
  }
}

function triggerStartEyeRefraction(custId) {
  // Transition to Clinique testing view and trigger Add modal instantly
  switchModule("eyetests");
  openAddEyeTestModal(custId);
}

function openBookAppointmentModal() {
  document.getElementById("appointment-form").reset();
  
  // Set default appointment date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById("appt-date").value = tomorrow.toISOString().split("T")[0];
  
  openModal("modal-book-appointment");
}

function openQuickBookAppointment() {
  switchModule("leads");
  openBookAppointmentModal();
}

function submitAppointmentForm() {
  const form = document.getElementById("appointment-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  saveAppointmentBooking();
}

function saveAppointmentBooking() {
  const custId = document.getElementById("appt-customer-select").value;
  const doctor = document.getElementById("appt-doctor").value;
  const date = document.getElementById("appt-date").value;
  const slot = document.getElementById("appt-time").value;
  const notes = document.getElementById("appt-notes").value;
  
  const customerObj = db.customers.find(c => c.id === custId) || db.leads.find(l => l.leadId === custId);
  if (!customerObj) {
    showToast("Invalid customer pick.", "danger");
    return;
  }
  
  const newApptId = `APPT-${1000 + db.appointments.length + 1}`;
  db.appointments.unshift({
    apptId: newApptId,
    customerId: custId,
    customerName: customerObj.name,
    doctor, date, timeSlot: slot,
    reason: notes || "Standard subjective refraction test",
    status: "Scheduled"
  });
  
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  closeModal("modal-book-appointment");
  
  logSystemAction("Scheduler Book", `Booked Clinique session slot for ${customerObj.name} with ${doctor} on ${date}.`, state.currentUser.name, "create");
  showToast(`Appointment slot locked for ${customerObj.name}!`, "success");
  
  if (state.filters.leads.subtab === "calendar") {
    renderSchedulerAppointments();
  }
}

// --- 9. MODULE 3: EYE TEST CLINIQUE ---
function renderEyeTestsModule() {
  const tbody = document.getElementById("eyetests-tbody");
  if (!tbody) return;
  
  const search = state.filters.eyetest.search.toLowerCase().trim();
  const doctor = state.filters.eyetest.doctor;
  const diagnosis = state.filters.eyetest.diagnosis;
  
  let list = db.eyeTests;
  
  if (search !== "") {
    list = list.filter(t => t.customerName.toLowerCase().includes(search) || t.customerId.toLowerCase().includes(search));
  }
  
  if (doctor !== "all") {
    list = list.filter(t => t.doctor === doctor);
  }
  
  if (diagnosis !== "all") {
    list = list.filter(t => t.diagnosis === diagnosis);
  }
  
  // Pagination
  const total = list.length;
  const page = state.pagination.eyetest.current;
  const limit = state.pagination.eyetest.limit;
  const totalPages = Math.ceil(total / limit) || 1;
  
  const startIdx = (page - 1) * limit;
  const endIdx = Math.min(startIdx + limit, total);
  const paginatedList = list.slice(startIdx, endIdx);
  
  document.getElementById("eyetests-pagination-info").textContent = `Showing ${total === 0 ? 0 : startIdx + 1} to ${endIdx} of ${total} test logs`;
  
  if (paginatedList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 25px; color: gray;">No clinic logs matching requirements.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = paginatedList.map(t => `
    <tr>
      <td><strong>${t.refId}</strong></td>
      <td>
        <span style="font-weight:700;">${t.customerName}</span>
        <div style="font-size: 10px; color: gray;">ID: ${t.customerId}</div>
      </td>
      <td>${t.testDate}</td>
      <td>${t.doctor}</td>
      <td>SPH: ${t.leftEye.sph} | CYL: ${t.leftEye.cyl} | AXIS: ${t.leftEye.axis}</td>
      <td>SPH: ${t.rightEye.sph} | CYL: ${t.rightEye.cyl} | AXIS: ${t.rightEye.axis}</td>
      <td><span class="tag-badge" style="background-color: var(--primary); color: white;">${t.diagnosis}</span></td>
      <td>
        <div style="display: flex; gap: 8px;">
          <button class="btn-secondary" style="padding: 2px 6px; font-size: 10px;" onclick="openCustomerDetailsModal('${t.customerId}')"><i data-lucide="eye" style="width: 10px; height: 10px;"></i> Vision History</button>
        </div>
      </td>
    </tr>
  `).join("");
  
  // Render pagination buttons
  const paginContainer = document.getElementById("eyetests-pagination-buttons");
  let paginHtml = `<button class="btn-page" onclick="changeEyePage(${page - 1})" ${page === 1 ? "disabled" : ""}><i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i></button>`;
  
  const maxButtons = 5;
  let startBtn = Math.max(1, page - 2);
  let endBtn = Math.min(totalPages, startBtn + maxButtons - 1);
  
  for (let b = startBtn; b <= endBtn; b++) {
    paginHtml += `<button class="btn-page ${b === page ? "active" : ""}" onclick="changeEyePage(${b})">${b}</button>`;
  }
  
  paginHtml += `<button class="btn-page" onclick="changeEyePage(${page + 1})" ${page === totalPages ? "disabled" : ""}><i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i></button>`;
  
  paginContainer.innerHTML = paginHtml;
  
  lucide.createIcons();
}

function filterEyeTests() {
  state.filters.eyetest.search = document.getElementById("eyetest-filter-search").value;
  state.filters.eyetest.doctor = document.getElementById("eyetest-filter-doctor").value;
  state.filters.eyetest.diagnosis = document.getElementById("eyetest-filter-diagnosis").value;
  
  state.pagination.eyetest.current = 1;
  _eyeSearchTimer && clearTimeout(_eyeSearchTimer);
  _eyeSearchTimer = setTimeout(renderEyeTestsModule, 180);
}

let _eyeSearchTimer = null;

function resetEyeTestFilters() {
  document.getElementById("eyetest-filter-search").value = "";
  document.getElementById("eyetest-filter-doctor").value = "all";
  document.getElementById("eyetest-filter-diagnosis").value = "all";
  
  state.filters.eyetest = { search: "", doctor: "all", diagnosis: "all" };
  state.pagination.eyetest.current = 1;
  renderEyeTestsModule();
}

function changeEyePage(p) {
  state.pagination.eyetest.current = p;
  renderEyeTestsModule();
}

function openAddEyeTestModal(preSelectedCustId = "") {
  document.getElementById("eyetest-form").reset();
  
  if (preSelectedCustId !== "") {
    document.getElementById("test-customer-select").value = preSelectedCustId;
  }
  
  openModal("modal-edit-eyetest");
}

function submitEyeTestForm() {
  const form = document.getElementById("eyetest-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  saveEyeTestCheckup();
}

function saveEyeTestCheckup() {
  const custId = document.getElementById("test-customer-select").value;
  const doctor = document.getElementById("test-doctor").value;
  const lSph = document.getElementById("test-le-sph").value;
  const lCyl = document.getElementById("test-le-cyl").value;
  const lAxis = document.getElementById("test-le-axis").value;
  const lAdd = document.getElementById("test-le-add").value;
  
  const rSph = document.getElementById("test-re-sph").value;
  const rCyl = document.getElementById("test-re-cyl").value;
  const rAxis = document.getElementById("test-re-axis").value;
  const rAdd = document.getElementById("test-re-add").value;
  
  const diagnosis = document.getElementById("test-diagnosis").value;
  const pd = document.getElementById("test-pd").value;
  const notes = document.getElementById("test-notes").value;
  
  const patient = db.customers.find(c => c.id === custId);
  if (!patient) {
    showToast("Invalid patient select.", "danger");
    return;
  }
  
  const newRxId = `RX-2026-${1000 + db.eyeTests.length + 1}`;
  const testDate = new Date().toISOString().split("T")[0];
  
  const targetLeft = { sph: lSph, cyl: lCyl, axis: lAxis, add: lAdd };
  const targetRight = { sph: rSph, cyl: rCyl, axis: rAxis, add: rAdd };
  
  // Push checkup log
  db.eyeTests.unshift({
    refId: newRxId,
    customerId: custId,
    customerName: patient.name,
    testDate, doctor,
    leftEye: targetLeft,
    rightEye: targetRight,
    pd: parseInt(pd),
    diagnosis, notes
  });
  
  // Automatically update active eye powers on the main CRM directory
  const pIdx = db.customers.findIndex(c => c.id === custId);
  if (pIdx !== -1) {
    const old = db.customers[pIdx];
    
    // Save history
    old.history.push({
      date: old.dob, // approximate older date
      le: { ...old.eyeDetails.left },
      re: { ...old.eyeDetails.right }
    });
    
    old.eyeDetails = { left: targetLeft, right: targetRight };
    old.pd = parseInt(pd);
  }
  
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  closeModal("modal-edit-eyetest");
  
  logSystemAction("Clinic Exam", `Optometrist ${doctor} recorded check-up for ${patient.name} (${newRxId}).`, state.currentUser.name, "create");
  showToast(`Exam values saved successfully!`, "success");
  
  renderEyeTestsModule();
  populateSchedulerSelectors();
}

// --- 10. MODULE 4: AUTOMATED REMINDERS & WHATSAPP CHAT ---
function renderRemindersModule() {
  const tbody = document.getElementById("reminders-tbody");
  if (!tbody) return;
  
  // Synthesize campaign follow-ups
  const nudges = [];
  
  // Lens replacements
  const lensUsers = db.customers.filter(c => c.cohort === "Contact Lens User").slice(0, 15);
  lensUsers.forEach((u, idx) => {
    nudges.push({
      refId: `NDG-LNS-${1000 + idx}`,
      customer: u,
      type: "Lens Replacement",
      message: `Hi ${u.name}! Your contact lenses (SPH: ${u.eyeDetails.left.sph}) are due for renewal. Re-order now for next day delivery.`,
      date: "2026-05-25",
      status: idx < 3 ? "Sent" : "Overdue"
    });
  });
  
  // Service adjustment
  const regularUsers = db.customers.filter(c => c.cohort === "Regular Shopper").slice(0, 15);
  regularUsers.forEach((u, idx) => {
    nudges.push({
      refId: `NDG-SVC-${1000 + idx}`,
      customer: u,
      type: "Service Maintenance",
      message: `Hi ${u.name}! Bring your Vincent Chase frames in for a free ultrasonic servicing and screw adjustment today at Lenskart.`,
      date: "2026-05-26",
      status: idx < 2 ? "Sent" : "Scheduled"
    });
  });
  
  // Offers
  const vips = db.customers.filter(c => c.cohort === "VIP Client").slice(0, 15);
  vips.forEach((u, idx) => {
    nudges.push({
      refId: `NDG-OFF-${1000 + idx}`,
      customer: u,
      type: "Offer/Promotion",
      message: `Dear ${u.name}, as a Lenskart Gold Member, get a flat 40% off on your family member's next computerized refraction frame.`,
      date: "2026-05-27",
      status: "Scheduled"
    });
  });
  
  // Count stats
  document.getElementById("reminder-count-lens").textContent = nudges.filter(n => n.type === "Lens Replacement" && n.status === "Overdue").length;
  document.getElementById("reminder-count-service").textContent = nudges.filter(n => n.type === "Service Maintenance").length;
  document.getElementById("reminder-count-offers").textContent = nudges.filter(n => n.type === "Offer/Promotion").length;
  
  // Filter
  const typeF = document.getElementById("followup-filter-type").value;
  const statusF = document.getElementById("followup-filter-status").value;
  
  let list = nudges;
  if (typeF !== "all") {
    list = list.filter(n => n.type === typeF);
  }
  if (statusF !== "all") {
    list = list.filter(n => n.status === statusF);
  }
  
  tbody.innerHTML = list.map(n => `
    <tr>
      <td><strong>${n.refId}</strong></td>
      <td>
        <span style="font-weight:700;">${n.customer.name}</span>
        <div style="font-size: 10px; color: gray;">Mobile: ${n.customer.mobile}</div>
      </td>
      <td>
        <span class="tag-badge" style="background-color: ${n.type === "Lens Replacement" ? "#E0F2FE" : "#FEF3C7"}; color: ${n.type === "Lens Replacement" ? "#0369A1" : "#B45309"}">${n.type}</span>
      </td>
      <td><span style="font-size:11.5px; font-weight:500;">${n.message}</span></td>
      <td>${n.date}</td>
      <td><span class="status-badge ${n.status.toLowerCase()}">${n.status}</span></td>
      <td>
        <div style="display: flex; gap: 8px;">
          <button class="btn-secondary" style="padding: 4px; border-radius: 50%; color: #075E54; border-color: #075E54;" title="Send WhatsApp Message" onclick="triggerWhatsAppChatMock('${n.customer.id}', '${escapeHtml(n.message)}')">
            <i data-lucide="message-circle" style="width: 14px; height: 14px;"></i>
          </button>
          <button class="btn-secondary" style="padding: 4px; border-radius: 50%; color: var(--primary);" title="Send SMS Nudge" onclick="triggerSMSNudge('${n.customer.name}')">
            <i data-lucide="smartphone" style="width: 14px; height: 14px;"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join("");
  lucide.createIcons();
}

function escapeHtml(text) {
  return text.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function filterReminders() {
  renderRemindersModule();
}

function triggerSMSNudge(name) {
  showToast(`SMS campaign broadcasted successfully to ${name}!`, "success");
  logSystemAction("SMS Nudge", `Broadcasted automated SMS marketing campaign ticket to ${name}.`, state.currentUser.name, "create");
}

function triggerAllDailyFollowups() {
  showToast("Running automated store follow-ups... Broadcasted 24 pending triggers!", "success");
  logSystemAction("Automation Run", `Daily marketing reminders script triggered: 24 nudges completed.`, "Cron Script", "create");
  
  // Reload
  renderRemindersModule();
}

// WhatsApp simulation popup
let activeChatCustId = null;

function triggerWhatsAppChatMock(custId, initialMsg = "") {
  const customer = db.customers.find(c => c.id === custId) || db.leads.find(l => l.leadId === custId);
  if (!customer) return;
  
  activeChatCustId = custId;
  
  const modal = document.getElementById("modal-whatsapp-sim");
  modal.classList.add("open");
  
  document.getElementById("wa-modal-avatar").textContent = customer.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
  document.getElementById("wa-modal-name").textContent = customer.name;
  
  // Fetch old chat logs or push a default
  let chat = db.waLogs.find(w => w.customerId === custId);
  if (!chat) {
    chat = {
      customerId: custId,
      messages: [
        { sender: "clinic", text: initialMsg || `Hello ${customer.name}! Lenskart Refractionists scheduled your free adjustment slot.`, time: "10:15 AM" }
      ]
    };
    db.waLogs.push(chat);
  }
  
  renderWAMessages(chat.messages);
}

function renderWAMessages(msgs) {
  const container = document.getElementById("wa-modal-messages");
  
  container.innerHTML = msgs.map(m => `
    <div class="wa-msg ${m.sender === 'clinic' ? 'out' : 'in'}">
      <div>${m.text}</div>
      <div class="wa-time">${m.time}</div>
    </div>
  `).join("");
  
  // Scroll to bottom
  container.scrollTop = container.scrollHeight;
}

function sendMockWAMessage() {
  const input = document.getElementById("wa-modal-input");
  const text = input.value.trim();
  if (text === "") return;
  
  const chat = db.waLogs.find(w => w.customerId === activeChatCustId);
  if (!chat) return;
  
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  
  chat.messages.push({
    sender: "clinic",
    text: text,
    time: timeStr
  });
  
  input.value = "";
  renderWAMessages(chat.messages);
  
  // Simulate an intelligent response from client after 1.5 seconds
  setTimeout(() => {
    let reply = "Thank you! I will visit Lenskart store this afternoon.";
    if (text.toLowerCase().includes("cost") || text.toLowerCase().includes("price")) {
      reply = "That sounds reasonable. Do you support credit card EMIs?";
    } else if (text.toLowerCase().includes("confirm") || text.toLowerCase().includes("ok")) {
      reply = "Awesome, see you at Lenskart clinic at scheduled slot.";
    }
    
    chat.messages.push({
      sender: "customer",
      text: reply,
      time: timeStr
    });
    
    renderWAMessages(chat.messages);
    showToast(`Incoming WhatsApp reply from ${document.getElementById("wa-modal-name").textContent}!`, "info");
    
    // Save to local storage
    localStorage.setItem("lenskart_db", JSON.stringify(db));
  }, 1500);
  
  localStorage.setItem("lenskart_db", JSON.stringify(db));
}

// --- 11. MODULE 5: COMPLAINTS & REPAIR SERVICE CENTER ---
function renderComplaintsModule() {
  const tbody = document.getElementById("complaints-tbody");
  if (!tbody) return;
  
  const search = state.filters.complaints.search.toLowerCase().trim();
  const type = state.filters.complaints.type;
  const status = state.filters.complaints.status;
  
  let list = db.complaints;
  
  if (search !== "") {
    list = list.filter(c => c.customerName.toLowerCase().includes(search) || c.jobId.toLowerCase().includes(search));
  }
  
  if (type !== "all") {
    list = list.filter(c => c.issue === type);
  }
  
  if (status !== "all") {
    list = list.filter(c => c.stage === status);
  }
  
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 25px; color: gray;">No repair tickets logged matching conditions.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = list.map(c => {
    // Generate repair step indices for visual timeline
    const stages = ["Complaint Registered", "Inspection Started", "Repair In Progress", "Ready for Pickup", "Delivered"];
    const sIdx = stages.indexOf(c.stage);
    
    const stepsHtml = stages.map((stg, idx) => {
      let stepColor = "#ddd"; // incomplete
      if (idx <= sIdx) {
        stepColor = idx === sIdx ? "var(--primary)" : "var(--accent)";
      }
      return `<span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:${stepColor}; margin-right:4px;" title="${stg}"></span>`;
    }).join("");
    
    return `
      <tr>
        <td><strong>${c.jobId}</strong></td>
        <td>
          <span style="font-weight:700;">${c.customerName}</span>
          <div style="font-size: 10px; color: gray;">Mobile: ${c.customerMobile}</div>
        </td>
        <td><span style="font-size:11.5px; font-weight:600;">${c.product}</span></td>
        <td>${c.issue}</td>
        <td>${c.claimDate}</td>
        <td>
          <div style="display:flex; align-items:center;">
            ${stepsHtml}
            <span style="font-size: 10.5px; font-weight:700; margin-left:6px; color:var(--text-secondary);">${c.stage}</span>
          </div>
        </td>
        <td>
          <div style="display: flex; gap: 8px;">
            <button class="btn-secondary" style="padding: 2px 6px; font-size: 10px;" onclick="advanceComplaintStage('${c.jobId}')">Advance Job</button>
            <button class="btn-primary" style="padding: 2px 6px; font-size: 10px; background: var(--accent);" onclick="approveWarrantyClaim('${c.jobId}')">Warranty Replacement</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
  lucide.createIcons();
}

function advanceComplaintStage(jobId) {
  const stages = ["Complaint Registered", "Inspection Started", "Repair In Progress", "Ready for Pickup", "Delivered"];
  const idx = db.complaints.findIndex(c => c.jobId === jobId);
  if (idx === -1) return;
  
  const current = db.complaints[idx].stage;
  let sIdx = stages.indexOf(current);
  
  if (sIdx < stages.length - 1) {
    sIdx++;
    db.complaints[idx].stage = stages[sIdx];
    localStorage.setItem("lenskart_db", JSON.stringify(db));
    
    logSystemAction("Repair Progress", `Advanced repair stage for job ${jobId} to: ${stages[sIdx].toUpperCase()}`, state.currentUser.name, "update");
    showToast(`Workflow advanced: ${stages[sIdx]}`, "success");
    renderComplaintsModule();
  } else {
    showToast("This support job is already completely delivered back to customer.", "info");
  }
}

function approveWarrantyClaim(jobId) {
  const comp = db.complaints.find(c => c.jobId === jobId);
  if (!comp) return;
  
  showToast(`Warranty ticket approved! Logged replacement order for ${comp.customerName}.`, "success");
  logSystemAction("Warranty Claim", `Approved replacement frame/lens claim under active warranty for job ${jobId}.`, state.currentUser.name, "update");
}

function filterComplaints() {
  state.filters.complaints.search = document.getElementById("complaint-filter-search").value;
  state.filters.complaints.type = document.getElementById("complaint-filter-type").value;
  state.filters.complaints.status = document.getElementById("complaint-filter-status").value;
  renderComplaintsModule();
}

function resetComplaintFilters() {
  document.getElementById("complaint-filter-search").value = "";
  document.getElementById("complaint-filter-type").value = "all";
  document.getElementById("complaint-filter-status").value = "all";
  
  state.filters.complaints = { search: "", type: "all", status: "all" };
  renderComplaintsModule();
}

function openRegisterComplaintModal() {
  document.getElementById("complaint-form").reset();
  openModal("modal-register-complaint");
}

function submitComplaintForm() {
  const form = document.getElementById("complaint-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  saveComplaintClaim();
}

function saveComplaintClaim() {
  const custId = document.getElementById("comp-customer-select").value;
  const product = document.getElementById("comp-product").value;
  const type = document.getElementById("comp-type").value;
  const warranty = document.getElementById("comp-warranty").value;
  const remarks = document.getElementById("comp-remarks").value;
  
  const customer = db.customers.find(c => c.id === custId);
  if (!customer) {
    showToast("Invalid customer pick.", "danger");
    return;
  }
  
  const newJobId = `JOB-${1000 + db.complaints.length + 1}`;
  
  db.complaints.unshift({
    jobId: newJobId,
    customerId: custId,
    customerName: customer.name,
    customerMobile: customer.mobile,
    product, issue: type,
    claimDate: new Date().toISOString().split("T")[0],
    stage: "Complaint Registered",
    warrantyStatus: warranty,
    remarks
  });
  
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  closeModal("modal-register-complaint");
  
  logSystemAction("Complaint Logged", `Logged service repair job ${newJobId} for ${customer.name}.`, state.currentUser.name, "create");
  showToast(`Complaint filed! Job Ref: ${newJobId}`, "success");
  
  renderComplaintsModule();
  // Reset selector cache so new customer is available in dropdowns
  _schedulerSelectorsPopulated = false;
  populateSchedulerSelectors();
  _schedulerSelectorsPopulated = true;
}

// --- 12. MODULE 6: LOGISTICS & PRODUCT INVENTORY ---
function renderInventoryModule() {
  const tbody = document.getElementById("inventory-tbody");
  if (!tbody) return;
  
  const search = state.filters.inventory.search.toLowerCase().trim();
  const status = state.filters.inventory.status;
  const category = state.filters.inventory.cat;
  
  let list = db.products;
  
  if (search !== "") {
    list = list.filter(p => p.brand.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search));
  }
  
  if (category !== "all") {
    list = list.filter(p => p.category === category);
  }
  
  if (status !== "all") {
    if (status === "low") {
      list = list.filter(p => p.stock < 10 && p.stock > 0);
    } else if (status === "instock") {
      list = list.filter(p => p.stock >= 10);
    } else if (status === "outofstock") {
      list = list.filter(p => p.stock === 0);
    }
  }
  
  // Update sidebar low stock alert badges dynamically!
  const lowStockCount = db.products.filter(p => p.stock < 10).length;
  document.getElementById("badge-lowstock").textContent = lowStockCount;
  
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 25px; color: gray;">No product SKUs matching requirements.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = list.map(p => `
    <tr class="${p.stock < 10 ? 'text-danger' : ''}">
      <td><strong>${p.sku}</strong></td>
      <td><span class="tag-badge">${p.category}</span></td>
      <td><span style="font-weight:700;">${p.brand}</span></td>
      <td>${p.supplier}</td>
      <td>
        <span style="font-weight:800;">${p.stock}</span>
        ${p.stock < 10 ? `<span class="tag-badge text-danger" style="margin-left:8px; background:rgba(239,68,68,0.12); font-weight:700;">Low Stock!</span>` : ""}
      </td>
      <td>$${p.costPrice.toFixed(2)}</td>
      <td>$${p.sellingPrice.toFixed(2)}</td>
      <td>
        <div style="display:flex; gap:8px;">
          <button class="btn-secondary" style="padding: 2px 6px; font-size:10px;" onclick="restockSKU('${p.sku}')">Restock +50</button>
        </div>
      </td>
    </tr>
  `).join("");
  lucide.createIcons();
}

function restockSKU(sku) {
  const idx = db.products.findIndex(p => p.sku === sku);
  if (idx !== -1) {
    db.products[idx].stock += 50;
    localStorage.setItem("lenskart_db", JSON.stringify(db));
    
    logSystemAction("Inventory Restock", `Restocked +50 units for brand SKU: ${db.products[idx].brand} (${sku})`, state.currentUser.name, "update");
    showToast(`Restocked +50 for SKU ${sku}!`, "success");
    renderInventoryModule();
  }
}

function filterInventory() {
  state.filters.inventory.search = document.getElementById("inventory-filter-search").value;
  state.filters.inventory.status = document.getElementById("inventory-filter-status").value;
  state.filters.inventory.cat = document.getElementById("inventory-filter-cat").value;
  renderInventoryModule();
}

function resetInventoryFilters() {
  document.getElementById("inventory-filter-search").value = "";
  document.getElementById("inventory-filter-status").value = "all";
  document.getElementById("inventory-filter-cat").value = "all";
  
  state.filters.inventory = { search: "", status: "all", cat: "all" };
  renderInventoryModule();
}

function openAddProductModal() {
  document.getElementById("product-form").reset();
  
  // Set random SKU string
  document.getElementById("prod-sku").value = `SKU-${Math.floor(Math.random() * 8000 + 1000)}`;
  openModal("modal-add-product");
}

function submitProductForm() {
  const form = document.getElementById("product-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  saveProductSKU();
}

function saveProductSKU() {
  const sku = document.getElementById("prod-sku").value;
  const category = document.getElementById("prod-category").value;
  const brand = document.getElementById("prod-brand").value;
  const supplier = document.getElementById("prod-supplier").value;
  const qty = document.getElementById("prod-qty").value;
  const cost = document.getElementById("prod-cost").value;
  const retail = document.getElementById("prod-retail").value;
  
  db.products.unshift({
    sku, category, brand, supplier,
    stock: parseInt(qty),
    costPrice: parseFloat(cost),
    sellingPrice: parseFloat(retail)
  });
  
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  closeModal("modal-add-product");
  
  logSystemAction("SKU Created", `Logged new inventory SKU ${sku} - ${brand}.`, state.currentUser.name, "create");
  showToast(`Product SKU ${sku} recorded!`, "success");
  
  renderInventoryModule();
}

// Barcode Hardware Scanning Simulator
function triggerBarcodeScannerMock() {
  openModal("modal-barcode-scan");
}

function executeMockBarcodeScan() {
  closeModal("modal-barcode-scan");
  
  // Trigger scan and choose a random frame from inventory catalog
  const frames = db.products.filter(p => p.category === "Frames" && p.stock > 0);
  if (frames.length === 0) return;
  
  const picked = frames[Math.floor(Math.random() * frames.length)];
  
  // If active page is POS checkout, directly add to checkout cart!
  if (state.activeModule === "billing") {
    addProductToPOSCart(picked.sku);
    showToast(`Laser Hardware Scan Success! Added ${picked.brand} to cart.`, "success");
  } else {
    // Jump to inventory view, and search/highlight target SKU
    switchModule("inventory");
    document.getElementById("inventory-filter-search").value = picked.sku;
    filterInventory();
    showToast(`Laser Hardware Scan: Found brand match ${picked.brand}!`, "success");
  }
}

// --- 13. MODULE 7: POS BILLING & POS DESK ---
function loadPOSBilling() {
  // Populate active customers list inside checkout options
  const select = document.getElementById("pos-customer-select");
  select.innerHTML = `<option value="">-- Choose active CRM Customer --</option>` +
    db.customers.map(c => `<option value="${c.id}">${c.name} (${c.id})</option>`).join("");
    
  renderPOSCatalog();
  renderPOSCartItems();
}

function renderPOSCatalog() {
  const container = document.getElementById("pos-catalog-grid");
  if (!container) return;
  
  const cat = document.getElementById("pos-cat-filter").value;
  
  let list = db.products;
  if (cat !== "all") {
    list = list.filter(p => p.category === cat);
  }
  
  // Only display instock items
  list = list.filter(p => p.stock > 0).slice(0, 30); // show top 30
  
  container.innerHTML = list.map(p => {
    let iconName = "box";
    if (p.category === "Frames") iconName = "eye";
    if (p.category === "Lenses") iconName = "clipboard-check";
    if (p.category === "Contact Lenses") iconName = "disc";
    if (p.category === "Sunglasses") iconName = "glasses";
    
    return `
      <div class="pos-product-card" onclick="addProductToPOSCart('${p.sku}')">
        <div class="pos-product-image">
          <i data-lucide="${iconName}" style="width:28px; height:28px; color:var(--primary);"></i>
        </div>
        <div class="pos-product-brand">${p.sku}</div>
        <div class="pos-product-name">${p.brand}</div>
        <div class="pos-product-price">
          <span>$${p.sellingPrice.toFixed(2)}</span>
          <span style="font-size:10px; color:gray;">Qty: ${p.stock}</span>
        </div>
      </div>
    `;
  }).join("");
  
  lucide.createIcons();
}

function handlePOSCustomerChange(custId) {
  const rxBox = document.getElementById("pos-customer-rx-box");
  if (custId === "") {
    rxBox.style.display = "none";
    return;
  }
  
  const customer = db.customers.find(c => c.id === custId);
  if (customer) {
    rxBox.style.display = "block";
    document.getElementById("pos-customer-rx-date").textContent = "Active Prescription";
    
    document.getElementById("pos-rx-le-sph").textContent = customer.eyeDetails.left.sph;
    document.getElementById("pos-rx-le-cyl").textContent = customer.eyeDetails.left.cyl;
    document.getElementById("pos-rx-le-axis").textContent = customer.eyeDetails.left.axis;
    
    document.getElementById("pos-rx-re-sph").textContent = customer.eyeDetails.right.sph;
    document.getElementById("pos-rx-re-cyl").textContent = customer.eyeDetails.right.cyl;
    document.getElementById("pos-rx-re-axis").textContent = customer.eyeDetails.right.axis;
  }
}

function addProductToPOSCart(sku) {
  const prod = db.products.find(p => p.sku === sku);
  if (!prod) return;
  
  const existing = state.posCart.find(i => i.sku === sku);
  if (existing) {
    if (existing.qty < prod.stock) {
      existing.qty++;
    } else {
      showToast("Cannot add more units. Out of inventory stock limit.", "warning");
    }
  } else {
    state.posCart.push({
      sku: prod.sku,
      brand: prod.brand,
      price: prod.sellingPrice,
      qty: 1
    });
  }
  
  renderPOSCartItems();
}

function renderPOSCartItems() {
  const container = document.getElementById("pos-cart-items-container");
  if (!container) return;
  
  if (state.posCart.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding: 30px 10px; color:var(--text-tertiary); font-size:12px;">Billing checkout cart is empty. Click catalog items or scan barcodes to begin.</div>`;
    recalculatePOSCart();
    return;
  }
  
  container.innerHTML = state.posCart.map(item => `
    <div class="pos-cart-item">
      <div class="pos-cart-item-details">
        <div class="pos-cart-item-name">${item.brand}</div>
        <div class="pos-cart-item-price">$${item.price.toFixed(2)} each</div>
        <div class="pos-qty-ctrl">
          <button class="pos-qty-btn" onclick="updateCartQty('${item.sku}', -1)">-</button>
          <span style="font-weight:700; font-size:12px;">${item.qty}</span>
          <button class="pos-qty-btn" onclick="updateCartQty('${item.sku}', 1)">+</button>
        </div>
      </div>
      <div style="font-weight:800; font-size:13px; align-self:center;">
        $${(item.price * item.qty).toFixed(2)}
      </div>
    </div>
  `).join("");
  
  recalculatePOSCart();
}

function updateCartQty(sku, amount) {
  const item = state.posCart.find(i => i.sku === sku);
  if (!item) return;
  
  const prod = db.products.find(p => p.sku === sku);
  if (amount > 0 && item.qty >= prod.stock) {
    showToast("Max inventory limit reached.", "warning");
    return;
  }
  
  item.qty += amount;
  if (item.qty <= 0) {
    state.posCart = state.posCart.filter(i => i.sku !== sku);
  }
  
  renderPOSCartItems();
}

function recalculatePOSCart() {
  const subtotal = state.posCart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const discountInput = document.getElementById("pos-discount-input");
  const discPercent = discountInput ? parseInt(discountInput.value) || 0 : 0;
  
  const discounted = subtotal * (1 - discPercent / 100);
  const taxes = discounted * 0.18; // 18% flat GST
  const grandTotal = discounted + taxes;
  
  document.getElementById("pos-subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("pos-taxes").textContent = `$${taxes.toFixed(2)}`;
  document.getElementById("pos-grand-total").textContent = `$${grandTotal.toFixed(2)}`;
}

function clearPOSCart() {
  state.posCart = [];
  renderPOSCartItems();
  showToast("Checkout cart cleared.", "info");
}

function checkoutPOSCart() {
  if (state.posCart.length === 0) {
    showToast("Cart is empty. Add products to generate an invoice ticket.", "danger");
    return;
  }
  
  const custId = document.getElementById("pos-customer-select").value;
  if (custId === "") {
    showToast("Required: Link an active CRM customer before checkout.", "warning");
    return;
  }
  
  const customer = db.customers.find(c => c.id === custId);
  if (!customer) return;
  
  // Deduct inventory levels
  state.posCart.forEach(item => {
    const prodIdx = db.products.findIndex(p => p.sku === item.sku);
    if (prodIdx !== -1) {
      db.products[prodIdx].stock = Math.max(0, db.products[prodIdx].stock - item.qty);
    }
  });
  
  // Generate invoice receipt in database
  const subtotal = state.posCart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const discPercent = parseInt(document.getElementById("pos-discount-input").value) || 0;
  const discounted = subtotal * (1 - discPercent / 100);
  const taxes = discounted * 0.18;
  const grandTotal = discounted + taxes;
  const instrument = document.getElementById("pos-payment-instrument").value;
  
  const newInvoiceId = `INV-2026-${1000 + db.invoices.length + 1}`;
  const purchaseDate = new Date().toISOString().split("T")[0];
  
  const finalInvoice = {
    invoiceId: newInvoiceId,
    customerId: custId,
    customerName: customer.name,
    purchaseDate,
    items: [...state.posCart],
    subtotal,
    discountPercent: discPercent,
    taxes,
    grandTotal: Math.round(grandTotal),
    paymentInstrument: instrument,
    warrantyStatus: "Active (Valid)"
  };
  
  db.invoices.unshift(finalInvoice);
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  
  logSystemAction("POS Checkout", `Processed sales invoice ${newInvoiceId} for ${customer.name} (Subtotal: $${subtotal.toFixed(2)}).`, state.currentUser.name, "create");
  showToast(`Sales success! Receipt generated.`, "success");
  
  // Load receipt uploader modal preview
  viewPOSInvoiceOverlay(newInvoiceId);
  
  // Clear Cart
  state.posCart = [];
  renderPOSCartItems();
}

function viewPOSInvoiceOverlay(invoiceId) {
  const invoice = db.invoices.find(inv => inv.invoiceId === invoiceId);
  if (!invoice) return;
  
  const customer = db.customers.find(c => c.id === invoice.customerId);
  const rxDetails = customer 
    ? `LEFT EYE SPH: ${customer.eyeDetails.left.sph} | RIGHT EYE SPH: ${customer.eyeDetails.right.sph} | PD: ${customer.pd}mm`
    : "No clinic subjective refraction required for items.";

  const content = document.getElementById("invoice-printable-area");
  
  const itemsRows = invoice.items.map(item => `
${item.brand.padEnd(30, '.')} x${item.qty} $${(item.price * item.qty).toFixed(2)}
  `).join("");
  
  content.innerHTML = `
==================================================
              LENSKART OPTICAL RETAIL
             Premium SaaS ERP Platform
==================================================
Invoice ID: ${invoice.invoiceId}
Transaction Date: ${invoice.purchaseDate}
Payment Instrument: ${invoice.paymentInstrument}
--------------------------------------------------
Customer Account: ${invoice.customerName}
Patient CRM ID: ${invoice.customerId}
Refraction Specs: 
${rxDetails}
--------------------------------------------------
Purchased Items:
${itemsRows}
--------------------------------------------------
Subtotal:                             $${invoice.subtotal.toFixed(2)}
Discount Approved:                    ${invoice.discountPercent}%
Taxes Flat (18% GST):                 $${invoice.taxes.toFixed(2)}
--------------------------------------------------
GRAND NET TOTAL:                      $${invoice.grandTotal.toFixed(2)}
--------------------------------------------------
Warranty validity: Active 12-Month Coverage
Terms: Goods returnable under physical breakage
==================================================
   Thank you for purchasing Lenskart Vision care!
`;

  openModal("modal-invoice-receipt");
}

// --- 14. MODULE 8: ENTERPRISE AUDIT REPORTS ---
function switchReportType() {
  const type = document.getElementById("report-type-select").value;
  const thead = document.getElementById("reports-table-thead");
  const tbody = document.getElementById("reports-table-tbody");
  const title = document.getElementById("report-table-title");
  
  if (type === "revenue") {
    title.textContent = "Monthly Store Sales & Revenue breakdown";
    thead.innerHTML = `
      <tr>
        <th>Transaction ID</th>
        <th>Customer CRM</th>
        <th>Purchase Date</th>
        <th>Payment Instrument</th>
        <th>Subtotal</th>
        <th>GST Flat Tax</th>
        <th>Paid Total</th>
      </tr>
    `;
    // Slice top 15
    tbody.innerHTML = db.invoices.slice(0, 15).map(inv => `
      <tr>
        <td><strong>${inv.invoiceId}</strong></td>
        <td>${inv.customerName}</td>
        <td>${inv.purchaseDate}</td>
        <td>${inv.paymentInstrument}</td>
        <td>$${inv.subtotal.toLocaleString()}</td>
        <td>$${inv.taxes.toLocaleString()}</td>
        <td><strong>$${inv.grandTotal.toLocaleString()}</strong></td>
      </tr>
    `).join("");
  } else if (type === "eyetest") {
    title.textContent = "Optometrist Clinic visit report logs";
    thead.innerHTML = `
      <tr>
        <th>Rx Ref</th>
        <th>Patient CRM ID</th>
        <th>Patient Name</th>
        <th>Clinic Date</th>
        <th>Refractionist</th>
        <th>Left sphere</th>
        <th>Right sphere</th>
        <th>Diagnosis</th>
      </tr>
    `;
    tbody.innerHTML = db.eyeTests.slice(0, 15).map(t => `
      <tr>
        <td><strong>${t.refId}</strong></td>
        <td>${t.customerId}</td>
        <td>${t.customerName}</td>
        <td>${t.testDate}</td>
        <td>${t.doctor}</td>
        <td>${t.leftEye.sph}</td>
        <td>${t.rightEye.sph}</td>
        <td><span class="tag-badge" style="background-color: var(--primary); color: white;">${t.diagnosis}</span></td>
      </tr>
    `).join("");
  } else if (type === "followup") {
    title.textContent = "Overdue replacements campaign logs";
    thead.innerHTML = `
      <tr>
        <th>Campaign Code</th>
        <th>Customer CRM</th>
        <th>Nudge type</th>
        <th>Log message</th>
        <th>Broadcast Date</th>
        <th>Delivery Status</th>
      </tr>
    `;
    tbody.innerHTML = `
      <tr>
        <td><strong>NDG-LNS-1002</strong></td>
        <td>Jane Doe</td>
        <td>Lens Replacement</td>
        <td>Hi Jane! Your contact lenses are due for renewal. Re-order now.</td>
        <td>2026-05-25</td>
        <td><span class="status-badge success">Sent</span></td>
      </tr>
      <tr>
        <td><strong>NDG-SVC-1004</strong></td>
        <td>Sarah Jenkins</td>
        <td>Service Maintenance</td>
        <td>Bring your Vincent Chase frames in for a free ultrasonic servicing.</td>
        <td>2026-05-26</td>
        <td><span class="status-badge pending">Scheduled</span></td>
      </tr>
    `;
  } else if (type === "complaints") {
    title.textContent = "Customer repair & warranty claims overview";
    thead.innerHTML = `
      <tr>
        <th>Job ID</th>
        <th>Customer Name</th>
        <th>Item brand</th>
        <th>Issue logged</th>
        <th>Service Stage</th>
        <th>Warranty validity</th>
      </tr>
    `;
    tbody.innerHTML = db.complaints.slice(0, 15).map(c => `
      <tr>
        <td><strong>${c.jobId}</strong></td>
        <td>${c.customerName}</td>
        <td>${c.product}</td>
        <td>${c.issue}</td>
        <td><span class="status-badge progress">${c.stage}</span></td>
        <td><span class="status-badge active">${c.warrantyStatus.split(" ")[0]}</span></td>
      </tr>
    `).join("");
  }
  lucide.createIcons();
}

function simulateReportExport(format) {
  showToast(`Synthesizing secure ${format} download package...`, "success");
  
  setTimeout(() => {
    // Generate a simple CSV trigger download
    const rows = [
      ["Lenskart Enterprise Report - Q2 2026"],
      ["Generated Date: 2026-05-26"],
      ["Module: " + document.getElementById("report-type-select").value.toUpperCase()],
      []
    ];
    
    // Fetch header keys
    const headers = [];
    document.querySelectorAll("#reports-table-thead th").forEach(th => headers.push(th.textContent));
    rows.push(headers);
    
    document.querySelectorAll("#reports-table-tbody tr").forEach(tr => {
      const cols = [];
      tr.querySelectorAll("td").forEach(td => cols.push(td.textContent.replace(/,/g, "")));
      rows.push(cols);
    });
    
    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Lenskart_Report_${Date.now()}.${format.toLowerCase() === 'excel' ? 'csv' : 'txt'}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast(`${format} Report generated successfully in downloads folder!`, "success");
  }, 1000);
}

// --- 15. MODULE 9: SECURITY MODULE & CUSTOMER PORTAL ---
function renderSecurityModule() {
  const container = document.getElementById("audit-logs-container");
  if (!container) return;
  
  container.innerHTML = db.auditLogs.map(l => `
    <div class="audit-item">
      <div class="audit-details">
        <span class="audit-badge ${l.type}">${l.type}</span>
        <div>
          <strong>${l.event}</strong>
          <div style="font-size: 11px; color: gray; margin-top:2px;">${l.details}</div>
        </div>
      </div>
      <div style="text-align: right;">
        <span class="audit-time">${l.time}</span>
        <div style="font-size: 10px; color: gray; margin-top:2px;">Operator: ${l.user}</div>
      </div>
    </div>
  `).join("");
}

function logSystemAction(event, details, user, type = "create") {
  if (!db) return;
  
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} AM`;
  
  db.auditLogs.unshift({
    event, details, user, type,
    time: timeStr
  });
  
  localStorage.setItem("lenskart_db", JSON.stringify(db));
  
  // Reload if security panel open
  if (state.activeModule === "security") {
    renderSecurityModule();
  }
}

function clearAuditLogs() {
  if (confirm("Reset audit database logs? This wipes session trials.")) {
    db.auditLogs = [
      { event: "Log Flush", details: "Security audit logs cleared by administrator.", user: state.currentUser.name, type: "auth", time: "Just now" }
    ];
    localStorage.setItem("lenskart_db", JSON.stringify(db));
    renderSecurityModule();
    showToast("Audit logs cleared.", "warning");
  }
}

function triggerDemoBackup() {
  showToast("Compiling manual database backup...", "success");
  
  setTimeout(() => {
    const backupStr = JSON.stringify(db);
    const blob = new Blob([backupStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Lenskart_Backup_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    logSystemAction("Manual Backup", "Operator exported full SQL JSON backup successfully.", state.currentUser.name, "auth");
    showToast("Manual SQL Backup downloaded! persisted securely.", "success");
  }, 1000);
}

// Customer Portal View Loader
function renderCustomerPortal() {
  const patient = db.customers.find(c => c.id === "CUST-1001"); // Represent Abdul Rahman login
  if (!patient) return;
  
  document.getElementById("custportal-name").textContent = patient.name;
  
  // Fill Rx values
  document.getElementById("custportal-le-sph").textContent = patient.eyeDetails.left.sph;
  document.getElementById("custportal-le-cyl").textContent = patient.eyeDetails.left.cyl;
  document.getElementById("custportal-le-axis").textContent = patient.eyeDetails.left.axis;
  document.getElementById("custportal-le-add").textContent = patient.eyeDetails.left.add;
  
  document.getElementById("custportal-re-sph").textContent = patient.eyeDetails.right.sph;
  document.getElementById("custportal-re-cyl").textContent = patient.eyeDetails.right.cyl;
  document.getElementById("custportal-re-axis").textContent = patient.eyeDetails.right.axis;
  document.getElementById("custportal-re-add").textContent = patient.eyeDetails.right.add;
  
  // Get doctor notes
  const customerTests = db.eyeTests.filter(t => t.customerId === patient.id);
  if (customerTests.length > 0) {
    document.getElementById("custportal-doctor-notes").textContent = customerTests[0].notes;
  }
  
  // Family Cohort
  document.getElementById("custportal-family-group").textContent = patient.familyGroup || "No Linked Family cohort";
  
  // Shared reminders
  document.getElementById("custportal-family-reminders").innerHTML = `
    <div style="padding: 10px; background: var(--bg-primary); border-radius: 8px; border-left: 3px solid var(--primary); display:flex; justify-content:space-between;">
      <span><strong>Annual Eye Exam</strong> - Due for Mother (Zara Rahman)</span>
      <span class="status-badge pending" style="padding: 2px 6px; font-size:9px;">Due in 4 days</span>
    </div>
    <div style="padding: 10px; background: var(--bg-primary); border-radius: 8px; border-left: 3px solid var(--accent); display:flex; justify-content:space-between;">
      <span><strong>Buy 1 Get 1 Promotion</strong> - Exclusive frame code active!</span>
      <span class="status-badge success" style="padding: 2px 6px; font-size:9px;">Ready</span>
    </div>
  `;
  
  // Purchase Invoice history
  const customerInvoices = db.invoices.filter(inv => inv.customerId === patient.id);
  const tbody = document.getElementById("custportal-orders-tbody");
  
  if (customerInvoices.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:20px; color:gray;">No purchase history found.</td></tr>`;
  } else {
    tbody.innerHTML = customerInvoices.map(inv => `
      <tr>
        <td><strong>${inv.invoiceId}</strong></td>
        <td><span style="font-size: 11.5px; font-weight:600;">${inv.items.map(i => i.brand).join(", ")}</span></td>
        <td>$${inv.subtotal.toFixed(2)}</td>
        <td>$${inv.taxes.toFixed(2)}</td>
        <td><strong>$${inv.grandTotal.toFixed(2)}</strong></td>
        <td><span class="status-badge success">Paid</span></td>
        <td>
          <button class="btn-secondary" style="padding: 2px 6px; font-size:10px;" onclick="viewPOSInvoiceOverlay('${inv.invoiceId}')"><i data-lucide="printer" style="width: 10px; height: 10px;"></i> Print invoice</button>
        </td>
      </tr>
    `).join("");
  }
  lucide.createIcons();
}

function openCustomerBookAppointment() {
  openBookAppointmentModal();
  
  // Pre-fill selection to active customer
  document.getElementById("appt-customer-select").value = "CUST-1001";
}

// --- 16. GLOBAL AUTOCOMPLETE SEARCH ---
function handleGlobalSearch(val) {
  const container = document.getElementById("search-autocomplete-box");
  if (!container) return;
  
  const query = val.toLowerCase().trim();
  if (query === "") {
    container.classList.remove("open");
    return;
  }
  
  // Search customers CRM
  const results = [];
  db.customers.forEach(c => {
    if (c.name.toLowerCase().includes(query) || c.mobile.includes(query) || c.id.toLowerCase().includes(query)) {
      results.push({ name: c.name, type: "CRM Patient", id: c.id });
    }
  });
  
  // Search inventory SKUs
  db.products.forEach(p => {
    if (p.brand.toLowerCase().includes(query) || p.sku.toLowerCase().includes(query)) {
      results.push({ name: p.brand, type: `Inventory ${p.category}`, id: p.sku });
    }
  });
  
  const sliced = results.slice(0, 8); // top 8 results
  
  if (sliced.length === 0) {
    container.innerHTML = `<div style="padding:10px; font-size:12px; color:gray; text-align:center;">No match found in database records.</div>`;
  } else {
    container.innerHTML = sliced.map(r => `
      <div class="search-result-item" onclick="triggerGlobalSearchSelect('${r.id}', '${r.type}')">
        <span class="search-result-name">${r.name}</span>
        <span class="search-result-type">${r.type}</span>
      </div>
    `).join("");
  }
  
  container.classList.add("open");
}

function triggerGlobalSearchSelect(id, type) {
  document.getElementById("search-autocomplete-box").classList.remove("open");
  document.getElementById("global-search").value = "";
  
  if (type === "CRM Patient") {
    switchModule("crm");
    openCustomerDetailsModal(id);
  } else {
    switchModule("inventory");
    document.getElementById("inventory-filter-search").value = id;
    filterInventory();
  }
}

// Close dropdown on click outside
window.addEventListener("click", (e) => {
  const searchBox = document.getElementById("search-autocomplete-box");
  if (searchBox && !e.target.closest(".global-search-container")) {
    searchBox.classList.remove("open");
  }
});

// --- 17. GLOBAL SYSTEM NOTIFICATIONS SYSTEM ---
function openSystemNotifications() {
  showToast("Clinic notifications: 2 lens replacement nudges delivered today.", "info");
}

// --- 18. HELPER TOAST CONTROLLER ---
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let iconName = "info";
  if (type === "success") iconName = "check-circle";
  if (type === "warning") iconName = "alert-triangle";
  if (type === "danger") iconName = "alert-octagon";
  
  toast.innerHTML = `
    <i data-lucide="${iconName}" style="width:16px; height:16px;"></i>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()"><i data-lucide="x" style="width:14px; height:14px;"></i></button>
  `;
  
  container.appendChild(toast);
  lucide.createIcons();
  
  // Auto remove after 4.5 seconds
  setTimeout(() => {
    toast.remove();
  }, 4500);
}

// ─── MODAL SYSTEM ────────────────────────────────────────────────────────────
// Modals use CSS opacity+pointer-events for animation, BUT we also toggle
// visibility:hidden so that a closed modal is completely removed from the
// stacking context and cannot intercept scrolls or background clicks.
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  // Make it paint-ready before transition fires
  el.style.visibility = "visible";
  el.style.display = "flex";
  // Force reflow so the transition actually runs from opacity:0
  void el.offsetWidth;
  el.classList.add("open");

  // Backdrop click closes this modal
  el._backdropHandler = (e) => {
    if (e.target === el) closeModal(id);
  };
  el.addEventListener("click", el._backdropHandler);
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("open");

  // Remove backdrop listener
  if (el._backdropHandler) {
    el.removeEventListener("click", el._backdropHandler);
    el._backdropHandler = null;
  }

  // After the CSS transition (250ms) fully completes, hide from layout entirely
  setTimeout(() => {
    if (!el.classList.contains("open")) {
      el.style.visibility = "hidden";
      el.style.display = "none";
    }
  }, 280);
}

// Ensure all modals start fully hidden (prevents flash + blocks no events)
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".modal-overlay").forEach(m => {
    m.style.visibility = "hidden";
    m.style.display = "none";
  });
  
  // Kanban Drag-to-Scroll Setup
  const kanbanBoard = document.getElementById("kanban-board-container");
  if (kanbanBoard) {
    let isDown = false;
    let startX;
    let scrollLeft;

    kanbanBoard.addEventListener('mousedown', (e) => {
      // Don't intercept button clicks or interactive elements
      if(e.target.closest('button') || e.target.closest('a')) return;
      isDown = true;
      kanbanBoard.style.cursor = 'grabbing';
      startX = e.pageX - kanbanBoard.offsetLeft;
      scrollLeft = kanbanBoard.scrollLeft;
    });
    
    const stopDrag = () => {
      isDown = false;
      kanbanBoard.style.cursor = 'grab';
    };
    
    kanbanBoard.addEventListener('mouseleave', stopDrag);
    kanbanBoard.addEventListener('mouseup', stopDrag);
    kanbanBoard.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - kanbanBoard.offsetLeft;
      const walk = (x - startX) * 1.5; // Scroll speed multiplier
      kanbanBoard.scrollLeft = scrollLeft - walk;
    });
    
    // Set default cursor
    kanbanBoard.style.cursor = 'grab';
  }
});
