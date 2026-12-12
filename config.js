/* ============================ SETUP: EDIT THIS BLOCK ============================ */
const SUPABASE_URL      = "https://mrvngkyscuniizatkozz.supabase.co"; // e.g. https://abcd1234.supabase.co
const SUPABASE_ANON_KEY = "sb_publishable_kcYYjjZwXO4BHLxyDXZHKA_5qv_UoFD"; // anon / publishable key. NEVER the service_role / secret key.
const CAFE_INFO = {                                   // printed on bills and shown on the customer page
  address: "Add your address in config.js",
  hours:   "Add your opening hours in config.js",
  phone:   "",
  gstin:   "",                                        // printed on bills when filled in
  upi:     "",                                        // UPI ID that receives payments (or set it in the counter: Setting > Cafe Setting)
  upiName: "Marathi Meghwani"                         // name shown in the customer's UPI app
};
const DEMO_PIN = "1234";
/* ================================================================================ */
