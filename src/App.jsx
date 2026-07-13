import React, { useState, useEffect } from "react";
import { Copy, Download, DollarSign, Radar, Wrench, Search, Factory, Flame, Grid3X3, ClipboardCheck, AlertTriangle, RefreshCw, ShieldCheck, Handshake, Plane, LayoutDashboard, Target, Building2, Users, CheckSquare, Plus, X, Pencil, Trash2, Filter, RotateCcw, UserPlus, TrendingUp, BarChart3, ArrowRight, Phone, Mail, CalendarDays, MessageSquare, Settings, LogOut, Lock, Eye, Package, FileText, Check, ChevronDown, ChevronUp, Send } from "lucide-react";

/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* BAI Africa CRM v70 - Ahmed Youssry field intel, Jul 2026.            */
/*  6 accounts reconciled and updated from live BD field data:          */
/*   + EgyptAir (a5): ownership b1→b2 (Ahmed Youssry). Approval         */
/*     status → Banner approved. Notes from two in-person meetings      */
/*     (21-Jun airside with Tech Svcs / Base Maint. directors; 05-Jul   */
/*     with Material Director — OEM-first policy headwind, agreed on    */
/*     common ground) + 09-Jul doc send. Three interaction records.     */
/*   + Nile Air (a22): ownership b1→b2. Status → Banner approved.       */
/*   + JAC (a24): status confirmed Banner approved (cond.). PO in       */
/*     progress. Two interaction records (Jun enrolment + Jul PO note). */
/*   + Airmaster / Air Master (a32): ownership b3→b2. Note updated.     */
/*   + Sky Vision Airlines (a110): NEW — Tier 2, Egypt, b2. RFQs active.*/
/*   + FlyBeena (a111): NEW — Tier 3, Egypt, b2. Meeting to be scheduled.*/
/*  migrateV69 applies all changes to existing installs (idempotent).   */
/* v69 - Banner approval column + quote gate.                           */
/* v68 - Accounts: true grid columns, Customer flag, Install base.      */
/* v67 - Accounts tab as drop-down detail views (tier accordion).       */
/* v66 - Ilya Gromyko: PM for Oshino/Anjou/Vogt + sole price-list owner */
/* v65 - Products tab reorganized as a collapsible accordion.           */
/* ------------------------------------------------------------------ */

const KEY_V80 = "bai_crm_v80";
const KEY_V79 = "bai_crm_v79";
const KEY_V78 = "bai_crm_v78";
const KEY_V77 = "bai_crm_v77";
const KEY_V76 = "bai_crm_v76";
const KEY_V75 = "bai_crm_v75";
const KEY_V74 = "bai_crm_v74";
const KEY_V73 = "bai_crm_v73";
const KEY_V72 = "bai_crm_v72";
const KEY_V71 = "bai_crm_v71";
const KEY_V70 = "bai_crm_v70";
const KEY_V69 = "bai_crm_v69";
const KEY_V68 = "bai_crm_v68";
const KEY_V67 = "bai_crm_v67";
const KEY_V66 = "bai_crm_v66";
const KEY_V65 = "bai_crm_v65";
const KEY_V64 = "bai_crm_v64";
const KEY_V63 = "bai_crm_v63";
const KEY_V62 = "bai_crm_v62";
const KEY_V61 = "bai_crm_v61";
const KEY_V60 = "bai_crm_v60";
const KEY_V59 = "bai_crm_v59";
const KEY_V58 = "bai_crm_v58";
const KEY_V57 = "bai_crm_v57";
const KEY_V56 = "bai_crm_v56";
const KEY_V55 = "bai_crm_v55";
const KEY_V54 = "bai_crm_v54";
const KEY_V53 = "bai_crm_v53";
const KEY_V52 = "bai_crm_v52";
const KEY_V51 = "bai_crm_v51";
const KEY_V50 = "bai_crm_v50";
const KEY_V49 = "bai_crm_v49";
const KEY_V48 = "bai_crm_v48";
const KEY_V47 = "bai_crm_v47";
const KEY_V46 = "bai_crm_v46";
const KEY_V45 = "bai_crm_v45";
const KEY_V44 = "bai_crm_v44";
const KEY_V43 = "bai_crm_v43";
const KEY_V42 = "bai_crm_v42";
const KEY_V41 = "bai_crm_v41";
const KEY_V40 = "bai_crm_v40";
const KEY_V39 = "bai_crm_v39";
const KEY_V38 = "bai_crm_v38";
const KEY_V37 = "bai_crm_v37";
const KEY_V36 = "bai_crm_v36";
const KEY_V35 = "bai_crm_v35";
const KEY_V34 = "bai_crm_v34";
const KEY_V33 = "bai_crm_v33";
const KEY_V32 = "bai_crm_v32";
const KEY_V31 = "bai_crm_v31";
const KEY_V30 = "bai_crm_v30";
const KEY_V29 = "bai_crm_v29";
const KEY_V28 = "bai_crm_v28";
const KEY_V27 = "bai_crm_v27";
const KEY_V26 = "bai_crm_v26";
const KEY_V25 = "bai_crm_v25";
const KEY_V24 = "bai_crm_v24";
const KEY_V23 = "bai_crm_v23";
const KEY_V22 = "bai_crm_v22";
const KEY_V21 = "bai_crm_v21";
const KEY_V20 = "bai_crm_v20";
const KEY_V19 = "bai_crm_v19";
const KEY_V18 = "bai_crm_v18";
const KEY_V17 = "bai_crm_v17";
const KEY_V16 = "bai_crm_v16";
const KEY_V15 = "bai_crm_v15";
const KEY_V14 = "bai_crm_v14";
const KEY_V13 = "bai_crm_v13";
const KEY_V12 = "bai_crm_v12";
const KEY_V11 = "bai_crm_v11";
const KEY_V10 = "bai_crm_v10";
const KEY_V9 = "bai_crm_v9";
const KEY_V8 = "bai_crm_v8";
const KEY_V7 = "bai_crm_v7";
const KEY_V6 = "bai_crm_v6";
const KEY_V5 = "bai_crm_v5";
const KEY_V4 = "bai_crm_v4";
const KEY_V3 = "bai_crm_v3";
const KEY_V2 = "bai_crm_v2";
const KEY_V1 = "bai_crm_v1";

const PRODUCTS = {
  "Oshino Lamps": { rate: 0.03, short: "Oshino" },
  "Repair Management": { rate: 0.03, short: "Repair Mgmt" },
  "Vogt PMA Parts": { rate: 0.05, short: "Vogt PMA" },
  "Anjou Seat Belts": { rate: 0.05, short: "Anjou" },
  "Novega ULBs": { rate: 0.05, short: "Novega" }, // rate TBC — not in June 2026 memo
  "Tooling & Calibration": { rate: 0.03, short: "Tooling" }, // rate TBC — line from banner.aero, not in June 2026 memo
};

const STAGES = ["Prospect", "Contacted", "Meeting Held", "Quote / RFQ", "Negotiation", "Won", "Lost"];
const STAGE_PROB = { Prospect: 10, Contacted: 20, "Meeting Held": 40, "Quote / RFQ": 60, Negotiation: 75, Won: 100, Lost: 0 };
const STAGE_FCAT = { Prospect: "Pipeline", Contacted: "Pipeline", "Meeting Held": "Pipeline", "Quote / RFQ": "Upside", Negotiation: "Forecast", Won: "Closed", Lost: "Omitted" };
const FORECAST_CATS = ["Omitted", "Pipeline", "Upside", "Forecast", "Closed"]; // Oracle forecast categories
const LEAD_STATUSES = ["Unqualified", "Qualified", "Converted", "Retired"]; // Oracle lead progression
const LEAD_RANKS = ["Hot", "Warm", "Cool"];
const LEAD_SOURCES = ["Referral", "Event / Conference", "LinkedIn", "Cold Outreach", "Inbound", "Existing Relationship"];
const INTERACTION_TYPES = ["Call", "Email", "Meeting", "WhatsApp", "Note"];
const REGIONS = ["East Africa", "West Africa", "Southern Africa", "Central Africa", "North Africa", "Middle East"];
const TIERS = ["Tier 1", "Tier 2", "Tier 3"];
/* v69: Banner customer-approval lifecycle. Quotes can only be created
   for "Banner approved" accounts — due-diligence and not-submitted
   accounts are prospecting targets, not quotable customers yet. */
const APPROVAL_STATUSES = ["Not submitted", "Due diligence", "Banner approved"];

/* ------------------------- roles & approvals ----------------------- */

const ROLES = {
  "Area Director": { scope: "all", edit: true, admin: true, catalog: true, finance: true, blurb: "Full access — all territories, team, quota, catalog & approvals." },
  "Territory Manager (BD)": { scope: "region", edit: true, admin: false, catalog: false, finance: false, blurb: "Works own territory — full edit within assigned region." },
  "Account Manager": { scope: "region", edit: true, admin: false, catalog: false, finance: false, blurb: "Day-to-day execution partner to the BDM — RFQs, quotes, logistics, invoicing on assigned accounts." },
  "Product Manager": { scope: "all", edit: false, admin: false, catalog: true, finance: false, productApproval: true, blurb: "BAI HQ product line owner — updates catalog & compatibility, approves quotes for their line(s)." },
  "Purchasing Director": { scope: "all", edit: false, admin: false, catalog: true, finance: false, blurb: "BAI HQ procurement — vendor sourcing, OEM relationships, supplier contracts. Internal contact for cost/supply questions." },
  "CFO": { scope: "all", edit: false, admin: false, catalog: false, finance: true, blurb: "Chief Financial Officer — oversees collections, commission payouts, and financial reporting. Inherits all Finance rights." },
  "VP of Business Development": { scope: "all", edit: false, admin: false, catalog: false, finance: false, blurb: "View all territories · approves discounts at VP of BD level · Area Director reports here." },
  "CEO": { scope: "all", edit: false, admin: false, catalog: false, finance: false, blurb: "View all territories · approves discounts at CEO level." },
  "President": { scope: "all", edit: false, admin: false, catalog: false, finance: false, blurb: "View all territories · approves discounts at President level." },
  "Analyst": { scope: "all", edit: false, admin: false, catalog: true, finance: false, blurb: "Analytics access — view all data; can update catalog & pricing." },
  "Operations": { scope: "all", edit: false, admin: false, catalog: true, finance: false, blurb: "Tracks orders and quotes across the territory; maintains product list & pricing." },
  "Finance": { scope: "all", edit: false, admin: false, catalog: false, finance: true, blurb: "Tracks collections; processes commission payouts to staff." },
  /* v62: HR Admin — view business data (read-only), manage user accounts
     (create, deactivate, reactivate), see the audit log. Cannot edit any
     deals, quotes, accounts, contacts, catalog, or approvals. This role
     is the ONE non-Area-Director path to user deactivation. */
  "HR Admin": { scope: "all", edit: false, admin: false, catalog: false, finance: false, hr: true, blurb: "BAI HQ HR — creates user accounts, deactivates/reactivates users, and views the audit log. Read-only on all business data." },
};
const ROLE_NAMES = Object.keys(ROLES);
const OWNER_ROLES = ["Area Director", "Territory Manager (BD)"];
const roleColorMap = { "Area Director": "#B8720F", "Territory Manager (BD)": "#0E6E6E", "Account Manager": "#6D4C94", "Product Manager": "#8A4B2E", "Purchasing Director": "#7A6A44", "CFO": "#6B2E2E", "HR Admin": "#5B4E7A", "VP of Business Development": "#14538C", CEO: "#14538C", President: "#0C3557", Analyst: "#6E88A0", Operations: "#256E4E", Finance: "#A63A3A" };

/* v38: Product line -> owning Product Manager (user id).
   Each product line has exactly one primary PM whose approval is required
   when a quote contains that line. Repair Management has TWO named PMs in
   the Sales Guide (Igor primary, Ilia senior EU); Igor is primary here
   and Ilia is a Product Manager user with global visibility but not the
   auto-approver — he can still approve manually since he holds the role. */
const PRODUCT_LINE_MANAGERS = {
  "Oshino Lamps":     "u6", /* v66: Ilya Gromyko reappointed as PM for Oshino (was unassigned since v42) */
  "Anjou Seat Belts": "u6", /* v66: Ilya Gromyko reappointed as PM for Anjou (was unassigned since v42) */
  "Vogt PMA Parts":   "u6", /* v66: Ilya Gromyko appointed as PM for Vogt (was unassigned since v41) */
  "Repair Management": "pm_igor",
  "Novega ULBs":      null, /* no BAI HQ PM assigned yet */
};
/* v66: price-list ownership. Catalog PRICES are maintained by exactly one
   person — Ilya Gromyko. Everyone with catalog rights can still edit
   descriptions, cross-refs, MOQ, lead times, etc.; the listPrice field
   itself is locked to the owner, and every price change he makes is
   written to the audit log (same append-only ledger as v62's voids). */
const PRICE_LIST_OWNER_ID = "u6";

/* v38: Product line compatibility + certifications — displayed on quote
   lines so the customer sees WHAT this part fits and under WHICH approval,
   and the reviewing PM sees the technical envelope they're signing off.
   Kept per-line rather than per-item to avoid a 50+ item rewrite; can be
   overridden on individual items by adding an item-level `spec` field. */
const PRODUCT_LINE_SPEC = {
  "Oshino Lamps": {
    aircraft: "All commercial types (Boeing, Airbus, Embraer, ATR, Bombardier)",
    certs: "FAA-PMA / STC · EASA · Direct-replacement LED variants",
    notes: "OL-prefix cross-reference from aircraft type + current lamp PNs. No lessor approvals typically required. Door-opener product.",
  },
  "Anjou Seat Belts": {
    aircraft: "A320f · A330 · A350 · B737NG/MAX · B777 · B787 · Regional & GA",
    certs: "TSO C22g (lap) · TSO C114 (restraint) · EASA 21J/21G/145",
    notes: "SB route 2-4 wks first time; STC route 3-6 mo where no existing STC. LOPA + seat CMM required. 36-month warranty. Anchor: ~€95/belt vs AmSafe ~$300.",
  },
  "Vogt PMA Parts": {
    aircraft: "B737/747/757/767/777/787 lavatory & galley systems · owned-fleet & MRO channel",
    certs: "FAA-PMA · EASA (per PN)",
    notes: "Confirm NHA and OEM PN cross-reference. Focus on galley/hot-water chapters — lessor consent rarely blocks these vs airframe PMA.",
  },
  "Repair Management": {
    aircraft: "Component-level across all commercial types",
    certs: "400+ FAA/EASA certified shop network · AOG 24/7/365",
    notes: "Provide component PN, condition, required TAT. Real-time repair status via BAI customer portal. High-value ($5K-$50K+), high-commission.",
  },
  "Novega ULBs": {
    aircraft: "All aircraft with L3Harris FA2100/FA5000 or Universal Avionics CVFDR/CVR/FDR recorders",
    certs: "TSO-approved alt. for Dukane DK120/DK180/DK90",
    notes: "GREEN90 is lithium-free — standard shipping, no hazmat. Confirm recorder model & service-letter revision for install eligibility.",
  },
  "Tooling & Calibration": {
    aircraft: "Ground support & workshop — not aircraft-installed",
    certs: "EASA/FAA-approved machine shop services where applicable",
    notes: "Quoted per RFQ. 100+ partner brands across tools, GSE, and consumables.",
  },
};
/* Item-level spec override lookup — falls back to line-level PRODUCT_LINE_SPEC. */
const specFor = (item) => (item && item.spec) || PRODUCT_LINE_SPEC[item?.productLine] || null;

const DEFAULT_THRESHOLDS = { ad: 5, coo: 10, ceo: 15, president: 20 };
const APPROVAL_LEVELS = [
  { key: "ad", role: "Area Director" },
  { key: "coo", role: "VP of Business Development" },
  { key: "ceo", role: "CEO" },
  { key: "president", role: "President" },
];
/* Discount % above a threshold pulls that level into the chain (sequential). */
const requiredChain = (pct, th) => APPROVAL_LEVELS.filter((l) => pct > (Number(th[l.key]) || 0)).map((l) => l.role);

/* Payment terms carry their own approval matrix: credit exposure escalates sign-off. */
const PAYMENT_TERMS = ["Cash on Order", "Cash on Delivery", "Net 20 days", "Net 45 days", "Net 60 days"];
const TERMS_LEVEL_OPTIONS = ["None (auto)", "Area Director", "VP of Business Development", "CEO", "President"];
const DEFAULT_TERMS_MATRIX = {
  "Cash on Order": "None (auto)",
  "Cash on Delivery": "Area Director",
  "Net 20 days": "Area Director",
  "Net 45 days": "VP of Business Development",
  "Net 60 days": "CEO",
};
const discountDepth = (pct, th) => APPROVAL_LEVELS.filter((l) => pct > (Number(th[l.key]) || 0)).length;
const termsDepth = (term, matrix) => {
  const lvl = (matrix || DEFAULT_TERMS_MATRIX)[term] || "None (auto)";
  const i = APPROVAL_LEVELS.findIndex((l) => l.role === lvl);
  return i === -1 ? 0 : i + 1;
};
/* Combined chain = deepest requirement wins; approvals run sequentially AD -> COO -> CEO -> President. */
const chainForQuote = (pct, term, th, matrix) =>
  APPROVAL_LEVELS.slice(0, Math.max(discountDepth(pct, th), termsDepth(term, matrix))).map((l) => l.role);

/* v38: PM chain — every unique product line in the quote pulls its owning
   Product Manager into the approval chain, PREPENDED before the discount/
   terms role chain. Encoded as "u:<userId>" so a chain entry can be either
   a role name (matches by user's role) or a user id (matches that user
   specifically). Order preserved: solution/technical sign-off first, then
   commercial. Lines without a PM (e.g. Novega ULBs) are skipped. */
const requiredPMChain = (lines, catalog) => {
  const pmIds = new Set();
  for (const l of (lines || [])) {
    const item = catalog.find((p) => p.id === l.itemId);
    if (!item) continue;
    const pmId = PRODUCT_LINE_MANAGERS[item.productLine];
    if (pmId) pmIds.add(pmId);
  }
  return Array.from(pmIds).map((id) => "u:" + id);
};
/* Full chain including PM prepend. Discount/terms chain unchanged. */
const fullChainForQuote = (lines, catalog, pct, term, th, matrix) => [
  ...requiredPMChain(lines, catalog),
  ...chainForQuote(pct, term, th, matrix),
];
/* Chain slot -> next approver descriptor. Handles "u:<id>" as well as plain
   role strings. Returns { kind, value, label } where kind is "user"|"role".
   `label` is the human-readable string for UI. */
const describeChainSlot = (slot, users) => {
  if (typeof slot === "string" && slot.startsWith("u:")) {
    const u = (users || []).find((x) => x.id === slot.slice(2));
    return { kind: "user", value: slot.slice(2), label: u ? `${u.name} — Product Manager` : "Product Manager" };
  }
  return { kind: "role", value: slot, label: slot };
};
/* Can `me` decide on this chain slot? Users match by id; roles match by role. */
const canDecideSlot = (slot, me) => {
  if (typeof slot === "string" && slot.startsWith("u:")) return me.id === slot.slice(2);
  return me.role === slot;
};

const QUOTE_STATUSES = ["Draft", "Pending Approval", "Approved", "Rejected", "Sent", "Accepted", "Declined"];
const quoteStatusColor = { Draft: "#8CA0AE", "Pending Approval": "#B8720F", Approved: "#256E4E", Rejected: "#A63A3A", Sent: "#14538C", Accepted: "#256E4E", Declined: "#A63A3A" };

/* Guided selling — requirements & rules per product line (from Banner product docs) */
const GUIDANCE = {
  "Anjou Seat Belts": "Collect Aircraft Type, LOPA and seat CMM. SB route: 2\u20134 wks first time; STC route (A330/A350/B777/B787/737NG without existing STC): 3\u20136 months. Production 2\u20133 wks, delivery \u22641 wk, 36-month warranty. Anchor: Anjou \u2248\u20AC95/belt vs AmSafe \u2248$300.",
  "Novega ULBs": "Confirm recorder models \u2014 L3Harris FA2100/FA5000 and Universal Avionics CVFDR/CVR/FDR service letters support alternate ULB installation. GREEN90 is lithium-free: standard shipping, no hazmat handling.",
  "Vogt PMA Parts": "Confirm NHA and OEM PN cross-reference (e.g. lav systems 24E507009G03 / 24E507040G04). FAA-PMA approved; check lessor consent position early.",
  "Oshino Lamps": "Provide aircraft type and current lamp PNs for OL-prefix cross-reference. LED direct replacements are FAA-PMA/STC and EASA approved.",
  "Repair Management": "Scope per event: component PN, condition, required TAT. 400+ FAA/EASA certified shop network; AOG 24/7/365.",
  "Tooling & Calibration": "Banner partners with 100+ tooling/GSE brands: hand tools, instruments (borescopes, analyzers), GSE (engine stands, lifts), custom manufacturing (3D printing, machining), hardware and maintenance materials. EASA/FAA-approved machine shops; stock and custom solutions per RFQ.",
};

const COND_CODES = ["NE", "NS", "OH", "SV", "AR", "RP", "SVC"]; // New, New Surplus, Overhauled, Serviceable, As Removed, Repaired, Service
const COND_LEGEND = "Condition codes: NE New | NS New Surplus | OH Overhauled | SV Serviceable | AR As Removed | RP Repaired | SVC Service";
const INCOTERMS = ["EXW Hollywood, FL", "FCA Miami, FL", "FOB Miami, FL", "CIP Destination", "CPT Destination", "DAP Destination", "DDP Destination"];

/* -------------------- Aircraft 360 reference data ------------------- */

const ATA_CHAPTERS = [
  { ch: 21, name: "Air Conditioning" }, { ch: 23, name: "Communications" }, { ch: 24, name: "Electrical Power" },
  { ch: 25, name: "Equipment & Furnishings", banner: ["Anjou Seat Belts"] }, { ch: 26, name: "Fire Protection" },
  { ch: 27, name: "Flight Controls" }, { ch: 28, name: "Fuel" }, { ch: 29, name: "Hydraulic Power" },
  { ch: 30, name: "Ice & Rain Protection" }, { ch: 31, name: "Indicating / Recording", banner: ["Novega ULBs"] },
  { ch: 32, name: "Landing Gear" }, { ch: 33, name: "Lights", banner: ["Oshino Lamps"] },
  { ch: 34, name: "Navigation" }, { ch: 35, name: "Oxygen" }, { ch: 36, name: "Pneumatic" },
  { ch: 38, name: "Water / Waste", banner: ["Vogt PMA Parts"] }, { ch: 49, name: "APU" },
  { ch: 52, name: "Doors" }, { ch: 57, name: "Wings" },
];

/* Aircraft family -> recommended Banner lines (opportunity engine) */
const fleetSuggest = (type) => {
  const base = ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"];
  const t = (type || "").toUpperCase();
  if (/737|777|787|767/.test(t)) return [...base, "Vogt PMA Parts"]; // Boeing lav-system PMA fit
  return base;
};

/* Indicative fleet compositions (public sources, 2025) — VERIFY before customer use */
const REVENUE_SEED = {
  a21: { total: 164834, lastActive: "07-2026", monthly: { "01-2025": 2459, "02-2025": 12385, "06-2025": 12984, "08-2025": 9426, "10-2025": 4640, "11-2025": 850, "12-2025": 4030, "02-2026": 1890, "03-2026": 800, "04-2026": 4600, "05-2026": 52200, "06-2026": 51870, "07-2026": 6700 } },
  a23: { total: 0, lastActive: null, monthly: {  } },
  a54: { total: 0, lastActive: null, monthly: {  } },
  a53: { total: 324326, lastActive: "06-2026", monthly: { "01-2025": 63174, "02-2025": 18650, "03-2025": 1000, "04-2025": 6225, "05-2025": 2500, "06-2025": 18920, "07-2025": 30977, "08-2025": 5950, "09-2025": 122944, "11-2025": 31145, "12-2025": 600, "03-2026": 15762, "04-2026": 4530, "06-2026": 1950 } },
  a55: { total: 1485, lastActive: "06-2025", monthly: { "03-2025": 1160, "06-2025": 325 } },
  a52: { total: 53966, lastActive: "07-2026", monthly: { "01-2025": 4100, "05-2025": 1150, "06-2025": 22382, "07-2025": 725, "08-2025": 200, "10-2025": 150, "11-2025": 300, "12-2025": 8000, "01-2026": 1469, "03-2026": 5598, "04-2026": 5587, "05-2026": 3165, "06-2026": 400, "07-2026": 740 } },
  a32: { total: 7154, lastActive: "04-2025", monthly: { "03-2025": 6904, "04-2025": 250 } },
  a27: { total: 526058, lastActive: "05-2026", monthly: { "01-2025": 82485, "02-2025": 40433, "03-2025": 73935, "04-2025": 21300, "05-2025": 2320, "06-2025": 14495, "07-2025": 30780, "08-2025": 42030, "11-2025": 19290, "12-2025": 22700, "01-2026": 625, "02-2026": 47804, "03-2026": 113900, "04-2026": 7110, "05-2026": 6850 } },
  a56: { total: 0, lastActive: null, monthly: {  } },
  a26: { total: 5880, lastActive: "04-2026", monthly: { "07-2025": 2105, "03-2026": 850, "04-2026": 2925 } },
  a31: { total: 96467, lastActive: "07-2026", monthly: { "05-2025": 4642, "06-2025": 8606, "07-2025": 10383, "08-2025": 23189, "09-2025": 10990, "10-2025": 608, "11-2025": 990, "12-2025": 2813, "02-2026": 202, "03-2026": 840, "06-2026": 8609, "07-2026": 24595 } },
  a30: { total: 0, lastActive: null, monthly: {  } },
  a29: { total: 328957, lastActive: "05-2026", monthly: { "01-2025": 100, "02-2025": 140761, "03-2025": 2344, "04-2025": 15804, "05-2025": 64109, "06-2025": 4470, "07-2025": 5060, "08-2025": 28462, "09-2025": 9835, "10-2025": 350, "11-2025": 1152, "01-2026": 1100, "02-2026": 7880, "03-2026": 9950, "04-2026": 36740, "05-2026": 839 } },
  a28: { total: 26943, lastActive: "03-2026", monthly: { "03-2025": 344, "05-2025": 5341, "06-2025": 678, "07-2025": 6450, "08-2025": 2105, "09-2025": 2280, "12-2025": 600, "01-2026": 2450, "03-2026": 6695 } },
  a35: { total: 36520, lastActive: "11-2025", monthly: { "02-2025": 14657, "03-2025": 15123, "05-2025": 1000, "06-2025": 3974, "08-2025": 1280, "11-2025": 485 } },
  a37: { total: 12298, lastActive: "02-2026", monthly: { "01-2026": 7079, "02-2026": 5219 } },
  a36: { total: 110274, lastActive: "05-2026", monthly: { "01-2025": 26307, "02-2025": 8540, "03-2025": 27774, "04-2025": 5205, "06-2025": 3838, "08-2025": 1400, "09-2025": 310, "10-2025": 505, "12-2025": 5195, "01-2026": 2820, "02-2026": 4990, "03-2026": 10350, "05-2026": 13040 } },
  a45: { total: 11168, lastActive: "06-2026", monthly: { "11-2025": 9415, "03-2026": 1513, "06-2026": 240 } },
  a13: { total: 85924, lastActive: "07-2026", monthly: { "04-2026": 4220, "05-2026": 78800, "06-2026": 1395, "07-2026": 1510 } },
  a42: { total: 25505, lastActive: "05-2026", monthly: { "02-2026": 640, "03-2026": 6255, "04-2026": 1800, "05-2026": 16810 } },
  a39: { total: 28861, lastActive: "06-2026", monthly: { "01-2026": 6610, "02-2026": 1150, "03-2026": 4045, "04-2026": 8230, "05-2026": 1860, "06-2026": 6965 } },
  a47: { total: 216086, lastActive: "06-2026", monthly: { "01-2025": 8735, "02-2025": 9925, "03-2025": 7655, "04-2025": 3695, "05-2025": 8090, "06-2025": 7290, "07-2025": 7925, "08-2025": 9236, "09-2025": 22710, "10-2025": 14400, "11-2025": 3592, "12-2025": 3937, "01-2026": 10076, "02-2026": 290, "03-2026": 24060, "04-2026": 24748, "05-2026": 12589, "06-2026": 37133 } },
  a6: { total: 241671, lastActive: "06-2026", monthly: { "01-2025": 2248, "02-2025": 13685, "03-2025": 13100, "04-2025": 18655, "05-2025": 1125, "06-2025": 4900, "07-2025": 41608, "08-2025": 9860, "09-2025": 7500, "10-2025": 27860, "11-2025": 5190, "12-2025": 27065, "01-2026": 7730, "02-2026": 2760, "03-2026": 3700, "04-2026": 45235, "05-2026": 6655, "06-2026": 2795 } },
  a48: { total: 829680, lastActive: "06-2026", monthly: { "01-2025": 36560, "02-2025": 85210, "03-2025": 71550, "04-2025": 25080, "05-2025": 30050, "06-2025": 11240, "07-2025": 43240, "08-2025": 71750, "09-2025": 8700, "11-2025": 79090, "12-2025": 7700, "01-2026": 48820, "02-2026": 181100, "03-2026": 66060, "04-2026": 16730, "05-2026": 5200, "06-2026": 41600 } },
  a49: { total: 250837, lastActive: "07-2026", monthly: { "02-2025": 6586, "03-2025": 23913, "04-2025": 53764, "05-2025": 17204, "07-2025": 951, "11-2025": 950, "12-2025": 53759, "02-2026": 34546, "03-2026": 8569, "04-2026": 12714, "06-2026": 26829, "07-2026": 11052 } },
  a50: { total: 448059, lastActive: "06-2026", monthly: { "01-2025": 2438, "02-2025": 2623, "03-2025": 18674, "04-2025": 59343, "05-2025": 40265, "06-2025": 67081, "07-2025": 12461, "08-2025": 7200, "09-2025": 8033, "10-2025": 8543, "11-2025": 26033, "12-2025": 6911, "01-2026": 45945, "04-2026": 30983, "05-2026": 44648, "06-2026": 66878 } },
  a4: { total: 166182, lastActive: "06-2026", monthly: { "01-2025": 3350, "02-2025": 45122, "03-2025": 5157, "07-2025": 5600, "09-2025": 5000, "10-2025": 5900, "11-2025": 72103, "03-2026": 2100, "04-2026": 2100, "05-2026": 2100, "06-2026": 17650 } },
  a1: { total: 289613, lastActive: "06-2026", monthly: { "01-2025": 3800, "02-2025": 10050, "03-2025": 6500, "04-2025": 15186, "05-2025": 36037, "06-2025": 1910, "07-2025": 39311, "08-2025": 2325, "10-2025": 22130, "11-2025": 975, "12-2025": 1300, "01-2026": 466, "02-2026": 11844, "03-2026": 104533, "04-2026": 19921, "06-2026": 13324 } },
  a57: { total: 0, lastActive: null, monthly: {  } },
  a12: { total: 0, lastActive: null, monthly: {  } },
  a3: { total: 299447, lastActive: "07-2026", monthly: { "01-2025": 32539, "02-2025": 21094, "03-2025": 60082, "04-2025": 3471, "06-2025": 2165, "07-2025": 6300, "09-2025": 25279, "11-2025": 1188, "02-2026": 8000, "04-2026": 3550, "05-2026": 133800, "07-2026": 1980 } },
  a51: { total: 0, lastActive: null, monthly: {  } },
};

const FUNNEL_SEED = {
  months: ["01-2025", "02-2025", "03-2025", "04-2025", "05-2025", "06-2025", "07-2025", "08-2025", "09-2025", "10-2025", "11-2025", "12-2025", "01-2026", "02-2026", "03-2026", "04-2026", "05-2026", "06-2026", "07-2026"],
  rfqUniquePN: [12, 24, 33, 107, 25, 22, 64, 28, 29, 70, 34, 83, 40, 26, 65, 32, 24, 28, 2],
  quotedUniquePN: [10, 20, 13, 84, 21, 18, 63, 26, 22, 50, 22, 53, 35, 20, 65, 22, 19, 23, 2],
  quotedValueUniquePN: [384890, 347929, 426230, 195428, 81874, 145795, 320050, 221894, 164820, 252535, 276736, 492040, 949815, 166879, 386020, 376450, 220520, 1339310, 11500],
  totalQuotesCount: [6, 14, 10, 13, 6, 7, 20, 13, 14, 13, 10, 22, 13, 13, 13, 12, 11, 13, 2],
  totalQuotesValue: [393300, 375814, 763490, 242100, 153324, 182595, 346900, 292874, 224000, 290195, 412636, 751340, 966815, 166879, 386020, 446240, 250470, 2405110, 11500],
  totalSOCount: [1, 3, 0, 0, 0, 2, 1, 2, 0, 1, 1, 2, 0, 1, 1, 1, 4, 2, 1],
  totalSOValue: [4390, 7995, 0, 0, 0, 14100, 840, 8310, 0, 3800, 1800, 3080, 0, 1890, 800, 4600, 91170, 12900, 6700],
  totalInvoices: [2459, 12385, 0, 0, 0, 12984, 0, 9426, 0, 4640, 850, 4030, 0, 1890, 800, 4600, 52200, 51870, 6700],
};

/* Report classification & distribution — mirrors document-handling convention.
   Each role has a ceiling on how sensitive a report it may generate or receive. */
const MONTH_ORD = ["01","02","03","04","05","06","07","08","09","10","11","12"];
const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
/* Display-only: "07-2026" -> "Jul 2026". The underlying MM-YYYY string stays
   the actual data key everywhere else (matching, sorting, storage). */
const formatMonth = (m) => {
  if (!m || typeof m !== "string" || !m.includes("-")) return m;
  const [mm, yy] = m.split("-");
  const idx = Number(mm) - 1;
  return idx >= 0 && idx < 12 ? `${MONTH_NAMES[idx]} ${yy}` : m;
};
const monthKey = (m) => { const [mm, yy] = m.split("-"); return Number(yy) * 12 + MONTH_ORD.indexOf(mm); };
const monthInRange = (m, from, to) => (!from || monthKey(m) >= monthKey(from)) && (!to || monthKey(m) <= monthKey(to));
/* Slice FUNNEL_SEED's parallel arrays down to a date range, preserving alignment. */
const filterFunnel = (from, to) => {
  const idx = FUNNEL_SEED.months.map((m, i) => (monthInRange(m, from, to) ? i : -1)).filter((i) => i >= 0);
  const pick = (arr) => idx.map((i) => arr[i]);
  return {
    months: pick(FUNNEL_SEED.months), rfqUniquePN: pick(FUNNEL_SEED.rfqUniquePN), quotedUniquePN: pick(FUNNEL_SEED.quotedUniquePN),
    quotedValueUniquePN: pick(FUNNEL_SEED.quotedValueUniquePN), totalQuotesCount: pick(FUNNEL_SEED.totalQuotesCount), totalQuotesValue: pick(FUNNEL_SEED.totalQuotesValue),
    totalSOCount: pick(FUNNEL_SEED.totalSOCount), totalSOValue: pick(FUNNEL_SEED.totalSOValue), totalInvoices: pick(FUNNEL_SEED.totalInvoices),
  };
};

const CLASSIFICATIONS = ["Public", "Internal", "Confidential", "Restricted"];
const CLASS_COLOR = { Public: "#256E4E", Internal: "#14538C", Confidential: "#B8720F", Restricted: "#A63A3A" };
/* v56 security audit fix: CLASS_CEILING was never updated as new roles
   were introduced (Account Manager v37, Product Manager v38, Purchasing
   Director v43, CFO v45) — each silently fell back to "Public" via
   maxClassFor's default. Worst instance: CFO (the most senior finance
   role) sat at the "Public" fallback — the LOWEST tier — while her own
   reports (role "Finance") were correctly at "Restricted". Fixed by
   adding CFO at Restricted, matching Area Director and Finance. Finance
   itself is left unchanged — narrowing 4 existing accountants' access is
   a policy call, not a bug, and isn't made here without a decision from
   Zelealem (see the accompanying note). */
const CLASS_CEILING = {
  "Area Director": "Restricted", "CFO": "Restricted", "Finance": "Restricted",
  "VP of Business Development": "Confidential", "CEO": "Confidential", "President": "Confidential",
  "Territory Manager (BD)": "Internal", "Account Manager": "Internal", "Analyst": "Internal", "Operations": "Internal",
  "HR Admin": "Internal", /* v62: HR needs Internal-tier reporting for headcount/team performance context, but not Confidential (per-rep detail) or Restricted (commissions). */
  "Product Manager": "Public", "Purchasing Director": "Public",
};
const classRank = (c) => CLASSIFICATIONS.indexOf(c);
const maxClassFor = (role) => CLASS_CEILING[role] || "Public";

/* Report sections — each can require a minimum classification and/or specific roles. */
const REPORT_SECTIONS = [
  { id: "kpis", label: "Executive KPIs (win rate, cycle time, avg deal size)", minClass: "Public" },
  { id: "revenue", label: "Historic invoiced revenue trend", minClass: "Internal" },
  { id: "monthlyDetail", label: "Monthly tracking — revenue & funnel, month by month", minClass: "Internal" },
  { id: "stageTracking", label: "Sales stage tracking by month", minClass: "Internal" },
  { id: "invoiceAging", label: "Invoice collection & aging (AR)", minClass: "Internal" },
  { id: "repDetail", label: "Detailed breakdown — per rep (named)", minClass: "Confidential" },
  { id: "productDetail", label: "Detailed breakdown — per product line", minClass: "Internal" },
  { id: "accountDetail", label: "Detailed breakdown — per airline / account (full list)", minClass: "Internal" },
  { id: "aircraftDetail", label: "Detailed breakdown — per aircraft model", minClass: "Internal" },
  { id: "rawMatrix", label: "Raw invoice data — account × month (full detail, no summarizing)", minClass: "Internal" },
  { id: "funnel", label: "BD funnel — RFQ / Quoted / Sales Order / Invoiced", minClass: "Internal" },
  { id: "topAccounts", label: "Top accounts by invoiced revenue", minClass: "Internal" },
  { id: "region", label: "Open pipeline by region", minClass: "Public" },
  { id: "product", label: "Open pipeline by product line", minClass: "Public" },
  { id: "owner", label: "Open pipeline by owner (named reps)", minClass: "Confidential" },
  { id: "loss", label: "Lost deal reasons", minClass: "Internal" },
  { id: "commission", label: "Commission summary (CFO/Finance/Area Director only)", minClass: "Restricted", roles: ["Area Director", "CFO", "Finance"] },
];

const FLEET_SEED = {
  /* Verified mid-2026 where sourced (ET factsheet 04/2026: 170+ a/c avg age 7y; KQ ch-aviation/AeroTime 01/2026: ~34 a/c). Others indicative — verify. */
  a1: [{ type: "B787", count: 30, engine: "GEnx" }, { type: "A350", count: 28, engine: "Trent XWB" }, { type: "B777 (pax+F)", count: 28, engine: "GE90" }, { type: "B737NG/MAX", count: 46, engine: "CFM56/LEAP-1B" }, { type: "DHC-8 Q400", count: 30, engine: "PW150A" }, { type: "B767", count: 4, engine: "CF6" }],
  a3: [{ type: "B787-8", count: 9, engine: "GEnx" }, { type: "B737-800", count: 11, engine: "CFM56-7B" }, { type: "B737F (300SF/800SF)", count: 4, engine: "CFM56" }, { type: "E190", count: 9, engine: "CF34-10E" }],
  a4: [{ type: "DHC-8 Q400", count: 10, engine: "PW150A" }],
  a5: [{ type: "B737-800", count: 29, engine: "CFM56-7B" }, { type: "A320neo fam", count: 15, engine: "LEAP-1A" }, { type: "A330", count: 7, engine: "Trent 700" }, { type: "B777-300ER", count: 6, engine: "GE90" }, { type: "B787-9", count: 6, engine: "GEnx" }, { type: "A220", count: 12, engine: "PW1500G" }],
  a6: [{ type: "B737-800/MAX", count: 35, engine: "CFM56/LEAP-1B" }, { type: "B787", count: 9, engine: "GEnx" }, { type: "E190", count: 4, engine: "CF34-10E" }, { type: "ATR 72", count: 6, engine: "PW127" }],
  a7: [{ type: "B737 (Classic/NG)", count: 14, engine: "CFM56" }, { type: "E195-E2", count: 13, engine: "PW1900G" }, { type: "B777", count: 4, engine: "GE90" }, { type: "E145", count: 3, engine: "AE3007" }],
  a8: [{ type: "B737-800", count: 32, engine: "CFM56-7B" }],
  a9: [{ type: "A330", count: 2, engine: "Trent 700" }, { type: "B737-800", count: 4, engine: "CFM56-7B" }, { type: "CRJ900", count: 2, engine: "CF34-8C5" }],
  a10: [{ type: "B737-700/800", count: 7, engine: "CFM56-7B" }, { type: "DHC-8 Q400", count: 2, engine: "PW150A" }],
  a11: [{ type: "A330-800neo", count: 2, engine: "Trent 7000" }, { type: "CRJ900", count: 4, engine: "CF34-8C5" }],
  a12: [{ type: "B787-8", count: 2, engine: "GEnx" }, { type: "A220", count: 4, engine: "PW1500G" }, { type: "DHC-8 Q400", count: 5, engine: "PW150A" }, { type: "B767F", count: 1, engine: "CF6" }],
  a13: [{ type: "Embraer E-Jets (E170/190/195)", count: 45, engine: "CF34-8E/10E" }],
  a21: [{ type: "A320/neo fam", count: 12, engine: "CFM56-5B/LEAP-1A" }],
  a22: [{ type: "A320/A321", count: 5, engine: "V2500/CFM56" }],
  a23: [{ type: "A320", count: 3, engine: "V2500" }],
  a25: [{ type: "A320/neo fam", count: 50, engine: "CFM56/LEAP-1A" }, { type: "A330", count: 4, engine: "Trent 700" }],
  a26: [{ type: "B787-9", count: 10, engine: "GEnx" }, { type: "A320/321neo", count: 23, engine: "LEAP-1A" }],
  a35: [{ type: "ATR 72-600", count: 4, engine: "PW127M" }],
  a36: [{ type: "CRJ900", count: 5, engine: "CF34-8C5" }],
  a40: [{ type: "A320", count: 10, engine: "CFM56/V2500" }, { type: "A330", count: 3, engine: "Trent 700" }],
  a42: [{ type: "B737-400/800 (ACMI)", count: 10, engine: "CFM56" }],
  a45: [{ type: "A350", count: 4, engine: "Trent XWB" }, { type: "A330neo", count: 2, engine: "Trent 7000" }, { type: "ATR 72", count: 3, engine: "PW127" }],
  a48: [{ type: "A330", count: 8, engine: "Trent 700" }, { type: "B737-800", count: 25, engine: "CFM56-7B" }, { type: "ATR 72", count: 12, engine: "PW127" }],
  a49: [{ type: "B737-800", count: 4, engine: "CFM56-7B" }, { type: "DHC-8 Q400/Q200", count: 6, engine: "PW150A/PW123" }],
  a51: [{ type: "Cessna 208 Caravan", count: 9, engine: "PT6A" }, { type: "DHC-8-100/300", count: 3, engine: "PW120" }],
  a53: [{ type: "A320", count: 9, engine: "CFM56-5B" }],
  /* v59: harvested from Banner_Africa_Carrier_Index_v1.pdf for the 52
     new accounts added in v58. Engines inferred from standard type
     pairings where the PDF gave type/count but not engine. Deliberately
     SKIPPED: MRO-only accounts (no aircraft of their own), grounded /
     wet-lease-only / launching-with-no-fleet-yet carriers — an absent
     entry means "no fleet to report," not an oversight. */
  a59: [{ type: "Q400", count: 3, engine: "PW150A" }, { type: "B737-800", count: 2, engine: "CFM56-7B" }],
  a60: [{ type: "B737-700", count: 2, engine: "CFM56-7B" }, { type: "E190", count: 2, engine: "CF34-10E" }, { type: "Q400", count: 2, engine: "PW150A" }],
  a61: [{ type: "ATR 72", count: 2, engine: "PW127" }, { type: "Q400", count: 2, engine: "PW150A" }],
  a62: [{ type: "B737-500", count: 1, engine: "CFM56-3" }, { type: "ERJ-145", count: 1, engine: "AE3007" }],
  a64: [{ type: "B737 Classic", count: 1, engine: "CFM56-3" }],
  a65: [{ type: "B737 Classic", count: 1, engine: "CFM56-3" }, { type: "ATR 72", count: 1, engine: "PW127" }],
  a68: [{ type: "A319", count: 5, engine: "CFM56-5B" }, { type: "A320", count: 3, engine: "CFM56-5B" }, { type: "A330-900neo", count: 2, engine: "Trent 7000" }, { type: "Q400", count: 4, engine: "PW150A" }],
  a69: [{ type: "A321", count: 2, engine: "CFM56-5B" }, { type: "A319", count: 2, engine: "CFM56-5B" }, { type: "ATR 72-600", count: 3, engine: "PW127" }],
  a70: [{ type: "ERJ-145LR", count: 5, engine: "AE3007" }, { type: "Q400", count: 3, engine: "PW150A" }],
  a71: [{ type: "B737-700", count: 2, engine: "CFM56-7B" }, { type: "Q400", count: 2, engine: "PW150A" }, { type: "ERJ-145", count: 2, engine: "AE3007" }, { type: "B737-800", count: 1, engine: "CFM56-7B" }],
  a72: [{ type: "ERJ-145", count: 2, engine: "AE3007" }, { type: "Beechcraft 1900D", count: 2, engine: "PT6A-65B" }],
  a73: [{ type: "B737-700", count: 1, engine: "CFM56-7B" }, { type: "B737-800", count: 2, engine: "CFM56-7B" }],
  a74: [{ type: "ATR 72", count: 2, engine: "PW127" }],
  a75: [{ type: "B737-500", count: 1, engine: "CFM56-3" }, { type: "ERJ-145", count: 1, engine: "AE3007" }],
  a76: [{ type: "E190", count: 1, engine: "CF34-10E" }, { type: "ERJ-145", count: 2, engine: "AE3007" }],
  a78: [{ type: "ATR 72", count: 1, engine: "PW127" }],
  a82: [{ type: "Cessna Caravan", count: 1, engine: "PT6A-114A" }],
  a83: [{ type: "CRJ-100/200", count: 3, engine: "CF34-3B1" }, { type: "Jetstream 31/41", count: 2, engine: "TPE331" }],
  a84: [{ type: "EMB 120 Brasilia", count: 7, engine: "PW118" }, { type: "ERJ-135/145", count: 7, engine: "AE3007" }],
  a85: [{ type: "ERJ-145", count: 4, engine: "AE3007" }],
  a86: [{ type: "ATR 72-600", count: 2, engine: "PW127" }, { type: "ERJ-170", count: 1, engine: "CF34-8E" }],
  a88: [{ type: "B777-200/300ER", count: 4, engine: "GE90" }, { type: "B787-10", count: 2, engine: "GEnx" }, { type: "A220-300", count: 6, engine: "PW1500G" }],
  a89: [{ type: "ATR 72", count: 3, engine: "PW127" }],
  a91: [{ type: "A320", count: 2, engine: "CFM56-5B" }, { type: "ATR 72", count: 3, engine: "PW127" }],
  a92: [{ type: "B737-300", count: 2, engine: "CFM56-3" }, { type: "B737-500", count: 2, engine: "CFM56-3" }],
  a93: [{ type: "ATR 42", count: 2, engine: "PW120" }, { type: "ATR 72", count: 2, engine: "PW127" }],
  a94: [{ type: "ATR 42-500", count: 3, engine: "PW127" }, { type: "ATR 72-600", count: 3, engine: "PW127" }],
  a95: [{ type: "ATR 72", count: 2, engine: "PW127" }],
  a96: [{ type: "B737-800", count: 1, engine: "CFM56-7B" }, { type: "ATR 42/72", count: 2, engine: "PW127" }, { type: "B777 VIP", count: 1, engine: "GE90" }],
  a97: [{ type: "ERJ-145", count: 2, engine: "AE3007" }],
  a99: [{ type: "A319", count: 2, engine: "CFM56-5B" }, { type: "A320", count: 4, engine: "CFM56-5B" }, { type: "A330", count: 2, engine: "Trent 700" }],
  a100: [{ type: "A320", count: 3, engine: "CFM56-5B" }, { type: "A330-200", count: 2, engine: "Trent 700" }],
  a102: [{ type: "B737NG", count: 2, engine: "CFM56-7B" }, { type: "A319", count: 2, engine: "CFM56-5B" }],
  a103: [{ type: "A320", count: 1, engine: "CFM56-5B" }, { type: "B737-800", count: 1, engine: "CFM56-7B" }],
  a104: [{ type: "B737 Classic", count: 7, engine: "CFM56-3" }, { type: "B737NG", count: 8, engine: "CFM56-7B" }],
  a105: [{ type: "ATR 72-500", count: 5, engine: "PW127" }, { type: "ATR 72-600", count: 1, engine: "PW127" }, { type: "DHC-6 Twin Otter", count: 2, engine: "PT6A-27" }],
  a106: [{ type: "A320neo", count: 2, engine: "LEAP-1A" }, { type: "DHC-6 Twin Otter", count: 5, engine: "PT6A-27" }],
  a107: [{ type: "B777-300ER", count: 2, engine: "GE90" }, { type: "B737-800", count: 3, engine: "CFM56-7B" }, { type: "ATR 72", count: 3, engine: "PW127" }],
  a108: [{ type: "ERJ-145", count: 2, engine: "AE3007" }],
  a109: [{ type: "Let L-410", count: 1, engine: "M601" }],
};

/* Model 360 — aircraft family definitions & facts.
   v48: targetLines[] replaces the old ad-hoc "vogt: true/false" flag +
   inline ternary that used to live in the Model 360 render function.
   This is now the single source of truth for "what can Banner sell into
   this airframe" — reflecting actual applicability, not a blanket
   include-everything list. Reasoning per line:
    - Oshino Lamps: nose-to-tail LED — fits everything with a doorframe.
    - Anjou Seat Belts: TSO C22g/C114, certified across mainline, regional
      and GA cabins per Anjou's own scope — excluded only where a seat
      cert path isn't realistically marketed (e.g. A220, still niche).
    - Vogt PMA: lav/galley-system PMAs — Boeing-only per Vogt's actual
      distribution scope (never applies to Airbus/regional/GA airframes).
    - Novega ULBs: alt. to Dukane beacons on FDR/CVR — excluded on types
      that don't typically carry the recorder classes Novega services
      (small GA piston/turboprop singles like the Caravan).
    - Repair Management: component-level, applies wherever Banner has an
      MRO relationship — excluded only on the smallest GA singles where
      Banner's shop network isn't a realistic fit. */
const FAMILY_DEFS = [
  { id: "737NG", label: "B737NG / Classic", re: "737(?!.*MAX)", oem: "Boeing", engines: "CFM56-7B (NG) / CFM56-3 (Classic)", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Vogt PMA Parts", "Novega ULBs", "Repair Management"] },
  { id: "737MAX", label: "B737 MAX", re: "MAX", oem: "Boeing", engines: "LEAP-1B", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Vogt PMA Parts", "Novega ULBs", "Repair Management"] },
  { id: "787", label: "B787 Dreamliner", re: "787", oem: "Boeing", engines: "GEnx-1B / Trent 1000", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Vogt PMA Parts", "Novega ULBs", "Repair Management"] },
  { id: "777", label: "B777", re: "777", oem: "Boeing", engines: "GE90-115B / GE90-94B", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Vogt PMA Parts", "Novega ULBs", "Repair Management"] },
  { id: "767", label: "B767", re: "767", oem: "Boeing", engines: "CF6-80 / PW4000", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Vogt PMA Parts", "Novega ULBs", "Repair Management"] },
  { id: "A320", label: "A320 family", re: "A?32[01]|A320", oem: "Airbus", engines: "CFM56-5B / V2500 / LEAP-1A / PW1100G", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"] },
  { id: "A330", label: "A330 / neo", re: "330", oem: "Airbus", engines: "Trent 700 / CF6-80E / Trent 7000 (neo)", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"] },
  { id: "A350", label: "A350", re: "350", oem: "Airbus", engines: "Trent XWB", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"] },
  { id: "A220", label: "A220", re: "220", oem: "Airbus (ex-CSeries)", engines: "PW1500G", targetLines: ["Oshino Lamps", "Novega ULBs", "Repair Management"] },
  { id: "EJET", label: "Embraer E-Jets / E2", re: "E1[4-9]|E19|E2\\b|Embraer", oem: "Embraer", engines: "CF34-8E/10E · E2: PW1900G", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"] },
  { id: "CRJ", label: "CRJ900", re: "CRJ", oem: "Bombardier/MHI", engines: "CF34-8C5", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"] },
  { id: "Q400", label: "DHC-8 / Q400", re: "Q400|Q200|DHC", oem: "De Havilland Canada", engines: "PW150A / PW120-series", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"] },
  { id: "ATR", label: "ATR 72", re: "ATR", oem: "ATR", engines: "PW127", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs", "Repair Management"] },
  { id: "C208", label: "Cessna 208 Caravan", re: "Caravan|208", oem: "Textron", engines: "PT6A-114A", targetLines: ["Oshino Lamps", "Anjou Seat Belts", "Repair Management"] },
];

/* OEMs Banner represents (per Banner corporate deck) */
const OEM_DIRECTORY = [
  { name: "Oshino Lamps", role: "Authorised distributor", scope: "Nose-to-tail aircraft lighting (OL-prefix); FAA-PMA/STC & EASA LED replacements" },
  { name: "Vogt Aero / Vogt MRO", role: "Distributor — Africa, Asia/Pacific, LATAM", scope: "130+ FAA-PMA, STC & OOP parts; Part 145 component repair (Airmark heritage)" },
  { name: "Anjou Aeronautique", role: "Partner — full cabin support", scope: "Seat belts (TSO C22g / C114), restraints, textiles, composites; EASA 21J/21G/145" },
  { name: "Novega", role: "ULB programme", scope: "SID88 / BLUE90 / GREEN90 underwater locator beacons (L3Harris & UA service letters)" },
  { name: "Thales", role: "Represented manufacturer", scope: "Avionics" },
  { name: "Safran", role: "Represented manufacturer", scope: "Aerospace systems" },
  { name: "Parker", role: "Represented manufacturer", scope: "Hydraulics & fluid systems" },
  { name: "Lufthansa Technik", role: "Partner", scope: "Components & services" },
  { name: "Dayton-Granger", role: "Represented manufacturer", scope: "Antennas, static dischargers" },
  { name: "Bucher", role: "Represented manufacturer", scope: "Cabin interiors" },
  { name: "HRD Aero Systems", role: "Partner", scope: "Safety equipment" },
  { name: "PSE", role: "Partner", scope: "Components" },
  { name: "Kanemats", role: "Represented manufacturer", scope: "Components" },
];

/* African / territory MRO directory (linked to accounts where applicable) */
const MRO_DIRECTORY = [
  { name: "Ethiopian MRO", base: "Addis Ababa (ADD)", accountId: "a1", note: "Largest African MRO; airframe, engine, component — tracked on the Ethiopian Airlines account (a1), not a separate customer" },
  { name: "SAA Technical", base: "Johannesburg (JNB)", accountId: "a39", note: "Wide/narrowbody heavy checks, components" },
  { name: "EgyptAir Maintenance & Engineering", base: "Cairo (CAI)", accountId: "a5", note: "Full MRO arm of EgyptAir" },
  { name: "Kenya Airways Technical", base: "Nairobi (NBO)", accountId: "a58", note: "B787/B737/E190 line & base — recovering EASA Part-145 since Jan 2025, rebuilding certified supplier base" },
  { name: "Aerotechnic Industries", base: "Casablanca (CMN)", accountId: "a47", note: "RAM / AFI KLM E&M JV — narrowbody checks" },
  { name: "JORAMCO", base: "Amman (AMM)", accountId: "a30", note: "Independent MRO — A320/B737/B787/E-Jets" },
  { name: "Air Algérie Technics", base: "Algiers (ALG)", accountId: "a48", note: "Flag-carrier MRO" },
  { name: "Tunisair Technics", base: "Tunis (TUN)", accountId: "a52", note: "Tunisair MRO arm — on banner.aero customer map" },
];

/* Key supplier contacts (from official Banner / Vogt materials) */
const SUPPLIER_CONTACTS = [
  { company: "Vogt Aero", name: "Glen Edwardsen", title: "Business Development Director", email: "Glen.Edwardsen@vogtaero.com", phone: "+1 360 721 6055" },
  { company: "Vogt Aero", name: "Erik Vogt", title: "CEO | DER | Accountable Manager", email: "Erik.Vogt@vogtaero.com", phone: "+1 602 721 8567" },
  { company: "Vogt MRO", name: "Wesley Sperry", title: "General Manager", email: "Wesley.Sperry@vogtmro.com", phone: "+1 520 461 4505" },
  { company: "Banner Aircraft International", name: "Sales / AOG Desk", title: "24/7/365 · Customer portal: store.banner.aero", email: "sales@banner.aero", phone: "+1 (855) 822-6637 · +1 (213) 320-7877" },
  { company: "Anjou Aeronautique", name: "Marketing / Commercial", title: "Paris & Toulouse offices", email: "marketing@anjouaero.com", phone: "" },
];

const V12_CAT_ATA = { n1: { ata: 31 }, n2: { ata: 31 }, n3: { ata: 31 }, v1: { ata: 38, pma: true }, v2: { ata: 38, pma: true }, v3: { ata: 38, pma: true }, v4: { ata: 38, pma: true }, v5: { ata: 38, pma: true }, v6: { ata: 38, pma: true }, v7: { ata: 38, pma: true }, o1: { ata: 33 }, o2: { ata: 33 }, o3: { ata: 33 }, o4: { ata: 33 }, o5: { ata: 33 }, o6: { ata: 33, pma: true }, j1: { ata: 25 }, j2: { ata: 25 }, j3: { ata: 25 }, j4: { ata: 25 }, j5: { ata: 25 }, j6: { ata: 25 }, r1: { ata: 0 }, r2: { ata: 0 } };

const AOG_STATUSES = ["Open", "Quoted", "Shipped", "Closed"];
const aogColor = { Open: "#A63A3A", Quoted: "#B8720F", Shipped: "#14538C", Closed: "#256E4E" };

const REG_STATUSES = ["Not started", "Docs submitted", "Under evaluation", "Audit / site visit", "PVL awarded", "Expired"];
const LOSS_REASONS = ["Price", "Lead time", "OEM lock-in", "Lessor consent", "No budget", "Lost to competitor", "No decision", "Other"];
const STALE_DAYS = 14;
const REORDER_LINES = ["Oshino Lamps", "Anjou Seat Belts", "Novega ULBs"];
const REORDER_DAYS = 180;
const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

const uid = () => Math.random().toString(36).slice(2, 10);
/* v49: opportunity number — unique, 5-char alphanumeric, ambiguous
   characters excluded (0/O, 1/I/L) so it reads cleanly on a phone call
   or a printed quote. Prefixed "OP-" the same way quotes are "Q-2026-".
   Collision-checked against every deal currently in the dataset —
   practically never collides at this volume, but the check costs
   nothing and the alternative (a silent duplicate) is worse. */
const OPP_CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const genOppNumber = (existingDeals) => {
  const used = new Set((existingDeals || []).map((d) => d.oppNumber).filter(Boolean));
  let code;
  do {
    code = "OP-" + Array.from({ length: 5 }, () => OPP_CODE_CHARS[Math.floor(Math.random() * OPP_CODE_CHARS.length)]).join("");
  } while (used.has(code));
  return code;
};
const today = () => new Date().toISOString().slice(0, 10);
const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");
const fmt2 = (n) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const dealValue = (d) => (d.lines || []).reduce((s, l) => s + (Number(l.value) || 0), 0);
/* Owner-based flat commission (replaces per-product-line rates):
   Territory Manager (BD) = 3% of gross deal value on their own deals.
   Area Director = 2% direct on deals they personally register, PLUS a 1%
   override on every deal in the whole territory (including their own). */
/* v80: collection is now a 4-state workflow, not a binary toggle.
   Commission only unlocks at "Collected" — no cash, no commission. */
const COLLECTION_STATUSES = ["Pending", "Invoiced", "Collected", "Overdue", "Disputed"];
const collectionStatusColor = {
  "Pending": "#8CA0AE", "Invoiced": "#B8720F", "Collected": "#256E4E",
  "Overdue": "#A63A3A", "Disputed": "#7B5EA7",
};
/* Legacy: if a deal has no collectionStatus field (old data), derive it
   from the legacy collectedAt toggle so existing data reads correctly. */
const effectiveCollectionStatus = (d) => {
  if (d.collectionStatus) return d.collectionStatus;
  if (d.collectedAt) return "Collected";
  return "Pending";
};
const BDM_RATE = 0.03;
const AD_DIRECT_RATE = 0.02;
const AD_OVERRIDE_RATE = 0.01;
/* Commission only earned when money has actually been collected.
   Won + Invoiced = $0 commission until Finance marks Collected. */
const dealDirectCommission = (d, ownerRole) => {
  if (effectiveCollectionStatus(d) !== "Collected") return 0;
  return dealValue(d) * (ownerRole === "Area Director" ? AD_DIRECT_RATE : BDM_RATE);
};
const dealOverrideCommission = (d) => {
  if (effectiveCollectionStatus(d) !== "Collected") return 0;
  return dealValue(d) * AD_OVERRIDE_RATE;
};
/* Cross-territory agreement: splits the OWNER's direct commission between owner and an assisting BD. */
const commissionShare = (d, userId, roleOf) => {
  const direct = dealDirectCommission(d, roleOf(d.ownerId));
  const agr = d.agreement;
  if (agr && agr.assistBDId) {
    const assistShare = direct * ((Number(agr.splitPct) || 0) / 100);
    if (d.ownerId === userId) return direct - assistShare;
    if (agr.assistBDId === userId) return assistShare;
    return 0;
  }
  return d.ownerId === userId ? direct : 0;
};
/* Legacy alias used where only a flat total (not owner-split) is needed. */
const dealCommission = (d, ownerRole) => dealDirectCommission(d, ownerRole);
const dealWeighted = (d, stageProbMap = STAGE_PROB) => dealValue(d) * ((d.prob ?? stageProbMap[d.stage] ?? 0) / 100);
/* Given "Q3 2026", returns the three "MM-YYYY" months that make up that quarter. */
const monthToQuarter = (m) => {
  const [mm, yy] = m.split("-");
  return `Q${Math.ceil(Number(mm) / 3)} ${yy}`;
};

const monthsInQuarter = (q) => {
  if (!q) return [];
  const [qLabel, year] = q.split(" ");
  const qNum = Number(qLabel.replace("Q", ""));
  const startMonth = (qNum - 1) * 3 + 1;
  return [0, 1, 2].map((i) => String(startMonth + i).padStart(2, "0") + "-" + year);
};

const quarterOf = (dateStr) => {
  if (!dateStr) return "No date";
  const [y, m] = dateStr.split("-").map(Number);
  return `Q${Math.ceil(m / 3)} ${y}`;
};

/* quote maths */
const quoteSubtotal = (q) => (q.lines || []).reduce((s, l) => s + (Number(l.qty) || 0) * (Number(l.unitPrice) || 0), 0);
const quoteNet = (q) => quoteSubtotal(q) * (1 - (Number(q.discountPct) || 0) / 100);
const TERMS_DAYS = { "Cash on Order": 0, "Cash on Delivery": 0, "Net 20 days": 20, "Net 45 days": 45, "Net 60 days": 60 };
/* Expected collection date follows the accepted quote's payment terms from the deal's close date. */
/* Sales-stage tracking by month, built from each deal's stageHistory log.
   Deals that predate this feature carry one baseline entry (their stage as
   of when logging began) rather than a true transition history — noted in
   the report. */
const buildStageTracking = (deals, dateFrom, dateTo) => {
  const rows = {}; // month -> stage -> {count, value}
  deals.forEach((d) => {
    const val = dealValue(d);
    (d.stageHistory || []).forEach((h) => {
      if (!h.date) return;
      const m = h.date.slice(5, 7) + "-" + h.date.slice(0, 4);
      if (!monthInRange(m, dateFrom, dateTo)) return;
      rows[m] = rows[m] || {};
      rows[m][h.stage] = rows[m][h.stage] || { count: 0, value: 0 };
      rows[m][h.stage].count += 1;
      rows[m][h.stage].value += val;
    });
  });
  const months = Object.keys(rows).sort((a, b) => monthKey(a) - monthKey(b));
  return { months, rows };
};

/* Standard AR aging buckets, computed against each Won deal's expected
   collection date (from its accepted quote's payment terms). */
const AGING_BUCKETS = ["Current", "1-30 days", "31-60 days", "61-90 days", "90+ days"];
const agingBucketFor = (daysOverdue) => {
  if (daysOverdue <= 0) return "Current";
  if (daysOverdue <= 30) return "1-30 days";
  if (daysOverdue <= 60) return "31-60 days";
  if (daysOverdue <= 90) return "61-90 days";
  return "90+ days";
};
const buildInvoiceAging = (deals, quotes) => {
  const won = deals.filter((d) => d.stage === "Won" && !d.collectedAt);
  const buckets = {};
  AGING_BUCKETS.forEach((b) => { buckets[b] = { count: 0, value: 0 }; });
  const lines = won.map((d) => {
    const linkedQ = quotes.find((q) => q.oppId === d.id && q.status === "Accepted");
    const expected = expectedCollectionDate(d, linkedQ);
    const daysOverdue = expected ? daysBetween(expected, today()) : 0;
    const bucket = agingBucketFor(daysOverdue);
    buckets[bucket].count += 1;
    buckets[bucket].value += dealValue(d);
    return { name: d.name, accountId: d.accountId, value: dealValue(d), expected, daysOverdue, bucket, terms: linkedQ?.paymentTerms || "—" };
  }).sort((a, b) => b.daysOverdue - a.daysOverdue);
  return { buckets, lines, totalOutstanding: lines.reduce((s, l) => s + l.value, 0) };
};

/* Detailed per-rep breakdown — named individuals, so this section is
   classification-gated to Confidential+ in REPORT_SECTIONS. */
const buildRepDetail = (deals, quotes, users, roleOf, payouts) => {
  const owners = users.filter((u) => OWNER_ROLES.includes(u.role));
  return owners.map((o) => {
    const relevant = deals.filter((d) => d.ownerId === o.id || (d.agreement && d.agreement.assistBDId === o.id));
    const open = relevant.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
    const won = relevant.filter((d) => d.stage === "Won");
    const collected = won.filter((d) => d.collectedAt);
    const shareOf = (d) => commissionShare(d, o.id, roleOf);
    const maturedComm = collected.reduce((s, d) => s + shareOf(d), 0);
    const paid = payouts.filter((p) => p.ownerId === o.id).reduce((s, p) => s + (Number(p.amount) || 0), 0);
    const ownQuotes = quotes.filter((q) => q.ownerId === o.id);
    return {
      name: o.name, region: o.region || "All territories",
      openCount: open.length, openValue: open.reduce((s, d) => s + dealValue(d), 0), weighted: open.reduce((s, d) => s + dealWeighted(d), 0),
      quotesCount: ownQuotes.length, quotesValue: ownQuotes.reduce((s, q) => s + quoteNet(q), 0),
      wonCount: won.length, wonValue: won.reduce((s, d) => s + dealValue(d), 0),
      maturedComm, payableComm: Math.max(0, maturedComm - paid),
    };
  });
};

/* Detailed per-product-line breakdown: pipeline, quoted, won, catalog depth. */
const buildProductDetail = (deals, quotes, catalog) => {
  const open = deals.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
  const won = deals.filter((d) => d.stage === "Won");
  return Object.keys(PRODUCTS).map((line) => {
    const openLines = open.flatMap((d) => (d.lines || []).filter((l) => l.product === line));
    const wonLines = won.flatMap((d) => (d.lines || []).filter((l) => l.product === line));
    const quoteLines = quotes.flatMap((q) => (q.lines || []).filter((l) => catalog.find((p) => p.id === l.itemId)?.productLine === line).map((l) => ({ ...l, qty: Number(l.qty) || 0, unitPrice: Number(l.unitPrice) || 0 })));
    return {
      label: PRODUCTS[line].short,
      openCount: openLines.length, openValue: openLines.reduce((s, l) => s + (Number(l.value) || 0), 0),
      quotesCount: quoteLines.length, quotesValue: quoteLines.reduce((s, l) => s + l.qty * l.unitPrice, 0),
      wonCount: wonLines.length, wonValue: wonLines.reduce((s, l) => s + (Number(l.value) || 0), 0),
      catalogItems: catalog.filter((p) => p.productLine === line).length,
    };
  }).filter((r) => r.openCount || r.quotesCount || r.wonCount || r.catalogItems);
};

/* Detailed per-airline (account) breakdown — the full book, not just top 8. */
const buildAccountDetail = (accounts, deals, userById) => {
  const open = deals.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
  const won = deals.filter((d) => d.stage === "Won");
  return accounts.map((a) => {
    const openA = open.filter((d) => d.accountId === a.id);
    const wonA = won.filter((d) => d.accountId === a.id);
    return {
      name: a.name, region: a.region, tier: a.tier, owner: userById(a.ownerId)?.name || "—",
      fleetSize: (a.fleet || []).reduce((s, f) => s + (Number(f.count) || 0), 0),
      invoiced: a.revenue?.total || 0, lastActive: a.revenue?.lastActive || "—",
      openValue: openA.reduce((s, d) => s + dealValue(d), 0), openCount: openA.length,
      wonCount: wonA.length, regStatus: a.reg?.status || "Not started",
    };
  }).sort((a, b) => b.invoiced - a.invoiced);
};

/* Detailed per-aircraft-model breakdown — mirrors Aircraft 360's Model 360 view. */
const buildAircraftDetail = (accounts, deals) => {
  const open = deals.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
  return FAMILY_DEFS.map((fam) => {
    const re = new RegExp(fam.re, "i");
    const ops = accounts.filter((a) => (a.fleet || []).some((f) => re.test(f.type)));
    const tails = ops.reduce((s, a) => s + (a.fleet || []).filter((f) => re.test(f.type)).reduce((s2, f) => s2 + (Number(f.count) || 0), 0), 0);
    const opIds = new Set(ops.map((a) => a.id));
    const openOnOps = open.filter((d) => opIds.has(d.accountId));
    const engaged = new Set([...deals.filter((d) => opIds.has(d.accountId)).map((d) => d.accountId)]);
    return {
      label: fam.label, oem: fam.oem, tails, operators: ops.length,
      openPipeline: openOnOps.reduce((s, d) => s + dealValue(d), 0), engagedCount: engaged.size,
    };
  }).filter((r) => r.tails > 0);
};

/* Raw account x month invoice matrix — the actual figures from the
   invoice export, not an aggregate. Every account with invoice history,
   every month in range, no top-N cutoff. */
const buildRawMatrix = (accounts, dateFrom, dateTo) => {
  const months = [...new Set(accounts.flatMap((a) => Object.keys(a.revenue?.monthly || {})))]
    .filter((m) => monthInRange(m, dateFrom, dateTo)).sort((a, b) => monthKey(a) - monthKey(b));
  const rows = accounts.filter((a) => a.revenue?.total > 0).map((a) => ({
    name: a.name,
    values: months.map((m) => a.revenue.monthly?.[m] || 0),
    total: months.reduce((s, m) => s + (a.revenue.monthly?.[m] || 0), 0),
  })).sort((a, b) => b.total - a.total);
  return { months, rows, grandTotal: rows.reduce((s, r) => s + r.total, 0) };
};

const expectedCollectionDate = (d, linkedQuote) => {
  if (!d.closedAt) return null;
  const days = linkedQuote ? (TERMS_DAYS[linkedQuote.paymentTerms] ?? 30) : 30;
  const dt = new Date(d.closedAt);
  dt.setDate(dt.getDate() + days);
  return dt.toISOString().slice(0, 10);
};
const quoteCommission = (q, itemById) => (q.lines || []).reduce((s, l) => {
  const item = itemById(l.itemId);
  const rate = PRODUCTS[item?.productLine]?.rate || 0;
  return s + (Number(l.qty) || 0) * (Number(l.unitPrice) || 0) * (1 - (Number(q.discountPct) || 0) / 100) * rate;
}, 0);

/* ------------------------------ seed ------------------------------ */

const SEED_CATALOG = [
  // Novega ULBs — Banner pricing per ULB presentation (bulk tier at qty 10+)
  { id: "n1", productLine: "Novega ULBs", pn: "21435-00", name: "SID88 Low-Frequency ULB 8.8kHz (alt. for Dukane DK180)", unit: "EA", listPrice: 4300, bulkQty: 10, bulkPrice: 4000, lead: "Stock" },
  { id: "n2", productLine: "Novega ULBs", pn: "22960-00", name: "BLUE90 ULB 37.5kHz (alt. for DK120/90)", unit: "EA", listPrice: 1000, bulkQty: 10, bulkPrice: 950, lead: "Stock" },
  { id: "n3", productLine: "Novega ULBs", pn: "18717-00", name: "GREEN90 Lithium-Free ULB 37.5kHz (alt. for DK120/90)", unit: "EA", listPrice: 1000, bulkQty: 10, bulkPrice: 950, lead: "Stock" },
  // Vogt Aero PMA parts — priced per quote (POA)
  { id: "v1", productLine: "Vogt PMA Parts", pn: "VA-2540-T01", name: "Hot Water Tank Assy (OEM 8921110G5)", unit: "EA", listPrice: 0, lead: "2-3 wks" },
  { id: "v2", productLine: "Vogt PMA Parts", pn: "VA-2540-T02", name: "Hot Water Tank Assy (OEM 8921385G1)", unit: "EA", listPrice: 0, lead: "2-3 wks" },
  { id: "v3", productLine: "Vogt PMA Parts", pn: "VA-2540-H01", name: "Cartridge Heater Assy (OEM 24D507239P01)", unit: "EA", listPrice: 0, lead: "2-3 wks" },
  { id: "v4", productLine: "Vogt PMA Parts", pn: "VA-2540-H02", name: "Cartridge Heater Assy (OEM 24D507239P02)", unit: "EA", listPrice: 0, lead: "2-3 wks" },
  { id: "v5", productLine: "Vogt PMA Parts", pn: "3E2534-VA", name: "Water Level Sensor Assy (OEM 3E2534)", unit: "EA", listPrice: 0, lead: "2-3 wks" },
  { id: "v6", productLine: "Vogt PMA Parts", pn: "532T1-1M-140-VA", name: "Pressure Relief Valve (OEM 532T1-1M-140)", unit: "EA", listPrice: 0, lead: "2-3 wks" },
  { id: "v7", productLine: "Vogt PMA Parts", pn: "24B508385P1-VA", name: "Temperature Sensor Probe (OEM 24B508385P1)", unit: "EA", listPrice: 0, lead: "2-3 wks" },
  // Oshino aftermarket lighting — OL-prefix range
  { id: "o1", productLine: "Oshino Lamps", pn: "OL-series", name: "Filament / Halogen Lamps", unit: "EA", listPrice: 0, lead: "Stock-4 wks" },
  { id: "o2", productLine: "Oshino Lamps", pn: "OL-series", name: "Sealed Beam Landing Lights", unit: "EA", listPrice: 0, lead: "Stock-4 wks" },
  { id: "o3", productLine: "Oshino Lamps", pn: "OL-series", name: "Fluorescent Cabin Tubes", unit: "EA", listPrice: 0, lead: "Stock-4 wks" },
  { id: "o4", productLine: "Oshino Lamps", pn: "OL-series", name: "Miniature / Neon / Flash Tube Lamps", unit: "EA", listPrice: 0, lead: "Stock-4 wks" },
  { id: "o5", productLine: "Oshino Lamps", pn: "OL-series", name: "NVIS Filters", unit: "EA", listPrice: 0, lead: "4-6 wks" },
  { id: "o6", productLine: "Oshino Lamps", pn: "OL-LED", name: "LED Direct Replacements (FAA-PMA/STC, EASA)", unit: "EA", listPrice: 0, lead: "4-6 wks" },
  /* v63: Top-100 Oshino PN harvest — 99 real part numbers with 2026
     per-EA pricing (Top_100_PN_Price_2026_4_1.xlsx), joined against the
     716-PN Oshino master DB (Oshino_Master_Complete_rev2_8_1.xlsx) for
     spec-grade names, MOQ, HTS codes, full cross-reference alternatives
     (GE/Wamco/Whelen/Philips/Osram etc.), and per-PN aircraft
     applicability. Three price-sheet PNs missing from the master: two
     near-matched via their own alternatives lists (64621->HLX64621,
     ABS1238-26-30BP->ABS1238-26-30B, noted per item), one (0LN115-18K)
     carried price-only. Duplicate sheet rows deduped; 2233's two price
     tiers resolved to the higher. o1-o6 category rows above retained —
     o6 (LED) still has no PN-level rows, and deletion is retired (v62). */
  { id: "osh1", productLine: "Oshino Lamps", pn: "303", name: "G-6 BA15s 28V 0.3A", unit: "EA", listPrice: 0.41, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "AST303; WL303; LN9333-303; GE303; GE-303; WL-303; CM303; ML303; AML303; SYL303; LP303; PL303", fits: "A320 Series; ATR; B737NG; B757; CRJ; MD80" },
  { id: "osh2", productLine: "Oshino Lamps", pn: "307", name: "S-8 BA15s 28V 0.67A", unit: "EA", listPrice: 0.8, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "M6363/12-4; CM307; ML-0307; GE307; GE-307; WL307; WL-307; ML307; AML307; SYL307; LP307; PL307", fits: "B737NG; CRJ; DASH 8 ; Embraer (175-195); Fairchild Dornier Metroliner; MD80; Helicopter lamps" },
  { id: "osh3", productLine: "Oshino Lamps", pn: "311", name: "S-11 BA15s 29V 0.9A", unit: "EA", listPrice: 0.85, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "LN9333-311; ML-311; WL311; GE311; GE-311; WL-311; CM311; AML311; SYL311; LP311; PL311", fits: "A320 Series; B737NG; Embraer (175-195); MD80" },
  { id: "osh4", productLine: "Oshino Lamps", pn: "313", name: "T3 1/4 BA9s 28V 0.17A", unit: "EA", listPrice: 0.29, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "ABS0073-313; M6363/9-2; AST313; CM313; WL313; GE313; GE-313; WL-313; ML313; AML313; SYL313; LP313; PL313", fits: "A320 Series; ATR; B737NG; B747-400; B767; BAE146; CRJ; MD80; Helicopter lamps" },
  { id: "osh5", productLine: "Oshino Lamps", pn: "327", name: "T1 3/4 MF 28V 40MA", unit: "EA", listPrice: 0.24, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "GE327; ML-327; CM327; GE-327; WL327; WL-327; AML327; SYL327; LP327; PL327", fits: "B737NG; Fokker" },
  { id: "osh6", productLine: "Oshino Lamps", pn: "387", name: "T1 3/4 MF 28V 40MA", unit: "EA", listPrice: 0.24, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "GE387; GE-387; WL387; WL-387; CM387; ML387; AML387; SYL387; LP387; PL387", fits: "Fokker" },
  { id: "osh7", productLine: "Oshino Lamps", pn: "685", name: "T1 SMF 5V 60MA", unit: "EA", listPrice: 0.52, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "WL685; WL-685; GE685; GE-685; CM685; ML685; AML685; SYL685; LP685; PL685" },
  { id: "osh8", productLine: "Oshino Lamps", pn: "718", name: "T1 SMF 5V 115MA", unit: "EA", listPrice: 0.94, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "MS24515-718; WL718; WL-718; GE718; GE-718; CM718; ML718; AML718; SYL718; LP718; PL718", fits: "A320 Series; ATR; B737NG; DASH 8" },
  { id: "osh9", productLine: "Oshino Lamps", pn: "737", name: "T4 MF 28V 45MA", unit: "EA", listPrice: 0.56, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "LAM737; CM737; GE737; GE-737; WL737; WL-737; ML737; AML737; SYL737; LP737; PL737", fits: "A320 Series; B737NG" },
  { id: "osh10", productLine: "Oshino Lamps", pn: "767", name: "T2 1/2 Halogen 6V 2A", unit: "EA", listPrice: 6.99, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "CM767; GE767; GE-767; WL767; WL-767; ML767; AML767; SYL767; LP767; PL767", fits: "B737NG; B757; B777; Fokker" },
  { id: "osh11", productLine: "Oshino Lamps", pn: "1308", name: "B-6 BA15s 28V 0.56A", unit: "EA", listPrice: 0.95, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "AML1308; LP1308; CM1308; ML1308; WL-1308; GE1308; OL1308; ML-1308; IFE1308; ML308; S2805-203; AML-1308; GE-1308; WL1308; SYL1308; PL1308", fits: "B737NG; B747-400; B757; Beechcraft; CRJ; DASH 8 ; Fokker; Q400" },
  { id: "osh12", productLine: "Oshino Lamps", pn: "1317", name: "B-6 BA15s 6V 0.45A", unit: "EA", listPrice: 0.67, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "WL1317; AML-1317; ML1317; CM1317; GE1317; MGG1317; P78749-001; AML1317; 0L1317; ML-1317; 1317-WAM; FON9-4102-1; 1317LASMI; 40081717; PO MIN $250; 6434871; MGG8317-92; MGG 8317-92; 6100976; OL1317; 0000-00-000-0000; WL-1317; MGG8188-92; F0N9-4102-1; P78749-1; GE-1317; SYL1317; LP1317; PL1317", fits: "B737NG; B747-400; B757; B767; B777; CRJ; Fokker" },
  { id: "osh13", productLine: "Oshino Lamps", pn: "1385", name: "R-12 BA15s 28V 0.72", unit: "EA", listPrice: 1.72, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "CM1385; 6240-00-186-6276; GE1385; MS35480-2; WL1385; AA52463D02; AA52463-D02; PL1385; ML1385; A-A-52463; GE 1385; 1385-WAM; AML1385; AML-1385; WL-1385; BACL12H20; 6420-00-186-6276; 6240-00-941-2696; 0L1665; GE-1385; SYL1385; LP1385", fits: "B737NG; B747-400; B767; B777; DASH 8 ; Fokker" },
  { id: "osh14", productLine: "Oshino Lamps", pn: "1495", name: "T4 1/2 BA9s 28V 0.3A", unit: "EA", listPrice: 0.37, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "WL1495; 758-375; MS25069-1495; A1495; 6240002994742; 6240-00-299-4742; PL1495; 40241-01; 87-0552; 10399094; CM1495; W-L-00111/51; 20475-31-1495; ML1495; 23585-5-1495; GE1495; MS25069-1495X; CM1495X; GE1495X; 1495X; 6240000000000; 6240/00/299/4742; 495X; WL-1495; 1495/3; ML-1495; M6363/14-1; 34-0428020-55,1816,7; 19-E; 998502-13; 7310006-00; GE-14; 34-0428020-55; L-65648-1495-02-RP; MS250369-1495; GE-1495; AML1495; SYL1495; LP1495", fits: "B747-400; B777; B787; BAE146; Beechcraft; Helicopter lamps" },
  { id: "osh15", productLine: "Oshino Lamps", pn: "1619", name: "S-8 BA15s 6.7V 1.9A", unit: "EA", listPrice: 0.94, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "AML-1619; ML1619; 0L1619; GE1619; CM1619; WL1619; WL-1619; OL1619; 1619.WL; GE-1619; SYL1619; LP1619; PL1619", fits: "B737NG; DASH 8" },
  { id: "osh16", productLine: "Oshino Lamps", pn: "1665", name: "S-8 BA15s 28V 0.8A", unit: "EA", listPrice: 0.8, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "WL1665; GE1665; CM1665; 2540455; 1655IF; 6240-00-241-9703; MS35478-1665; AML-1665; ML-1665; MGG8665-928; 1665-WAM; MGG8665-92; WH2; 1665/3; 6E1665; 1665IF; OL-1665; 2233; IFE1308; WL-1665; 5310006388429; 5330002854841; 5342013071920; 5360003163489; 11-03034; 1665.WL; GE-1665; SYL1665; LP1665; PL1665", fits: "B737NG; B767; B777; B787; MD80" },
  { id: "osh17", productLine: "Oshino Lamps", pn: "1683", name: "S-8 BA15s 28V 1.02A", unit: "EA", listPrice: 0.78, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "MS35478-1683; WL1683; 6240-00-044-6914; M6363-12-2; CM-1683; ML-1683; GE1683; 456720028708; WL16; LTX1683; WL-1683; 4820-01-354-5066; 8GA 003 048-28; CM1683; ML1683; MS25232-1683; M6363/12-2; MS15570-81; C661003-0201; GE1683,; 0L1683; OL1683; 55-2181-7; M525232-1683; STOCKED IN NETH; LP1683; 6240010954535; 6241000000000; 6002461; MS354478-1683; N7445641683; A15084; A52463-2-10; A-A-52463-B10; 8GA00304828; 620-0796; 10160593.0; 6240PL0219877; 6240PL0897881; VERAF1683-440-N; CPPRK2-1683-16; 8GA003048-28; MS65478-1683; PO MIN $250; N20; 6240/00/044/6914; 3006-001897; 1683/3; AML-1683; ML35478AML; 10.0; 16.08.2003; 20595-23-1683; GE1683F7; MFR CERT; 446914.0; 168-3; 1683-440-N; 2-1683-16; OL-1683; 10512660.0; 5310011481661.0; 5340010787980.0; 11-01014; 1683.WL; 409-63663-1; 409-63663-2; A2064-14-1683; A2064-1683; A2064-7-1683; GE-1683; AST1683; 1683-10PK; SYL1683; PL1683", fits: "ATR; B737NG; B767; Beechcraft; CRJ; DASH 8 ; Embraer (175-195); Fairchild Dornier Metroliner; Fokker; Q400; BAE146" },
  { id: "osh18", productLine: "Oshino Lamps", pn: "1691", name: "S-8 BA15s 28V 0.61A", unit: "EA", listPrice: 0.82, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "MS35478-1691; WL1691; CM1691; WL-1691; GE1691; ML1691; M6363-12-6; 1691IF; 6240-01-537-8020; 0L1691; MS35478-305; 12100N; ML-1691; VEAVD1691-0514; 3006-002249; 6240-00-295-2668; 110; M6363/12-6; 2952668; 1691-0414; 1691-0512; 1691-0514; 1691-0621; 1601-0410; WL-1691IF; 1661-0619; AML-1691; GE-1691; SYL1691; LP1691; PL1691", fits: "B737NG; B747-400; B767; CRJ" },
  { id: "osh19", productLine: "Oshino Lamps", pn: "1810", name: "T3 1/4 BA9s 6.3V 0.4A", unit: "EA", listPrice: 0.53, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "WL1810; N130; 40022; 40046; 40370; CCR264CS-3-02; 8920K72; 6240-00-283-9959; CM1810; GE1810; GE-1810; WL-1810; ML1810; AML1810; SYL1810; LP1810; PL1810", fits: "B777" },
  { id: "osh20", productLine: "Oshino Lamps", pn: "1819", name: "T3 1/4 BA9s 28V 0.04A", unit: "EA", listPrice: 0.27, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "CM1819; GE1819; GE-1819; WL1819; WL-1819; ML1819; AML1819; SYL1819; LP1819; PL1819", fits: "ATR; B777" },
  { id: "osh21", productLine: "Oshino Lamps", pn: "1864", name: "T3 1/4 BA9s 28V 0.17A", unit: "EA", listPrice: 0.27, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "NSA933202-1864; GE1864; ML1864; CM1864; GE-1864; WL1864; WL-1864; AML1864; SYL1864; LP1864; PL1864", fits: "A320 Series; ATR; B737NG; B747-400; B757; B767; B777; B787; Beechcraft; DASH 8 ; Embraer (175-195); MD80; Q400; Fokker" },
  { id: "osh22", productLine: "Oshino Lamps", pn: "1873", name: "T3 1/4 BA9s 28V 0.2A", unit: "EA", listPrice: 0.29, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "MS25231-1873; GE1873; GE-1873; WL1873; WL-1873; CM1873; ML1873; AML1873; SYL1873; LP1873; PL1873", fits: "A320 Series; B737NG; B757" },
  { id: "osh23", productLine: "Oshino Lamps", pn: "1987", name: "T4 Halogen 28V 5.36A", unit: "EA", listPrice: 13.75, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "6240-00-898-9190; Q150T4/DC/HZ/28V; 40-0003; ML-1987; 34-0226010-91; C17312-1; 40-6A; 369A-4562-5; 28V150W; GE1987; GE-1987; WL1987; WL-1987; CM1987; AML1987; SYL1987; LP1987; PL1987", fits: "B777" },
  { id: "osh24", productLine: "Oshino Lamps", pn: "2232", name: "S-8 BA15s 28V 0.64A", unit: "EA", listPrice: 1.1, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "8GA004156-28; EN2240-2232; NSA933239-2232; ML-2232; CM307; CM2232; 307; GE2232; GE-2232; WL2232; WL-2232; AML2232; SYL2232; LP2232; PL2232", fits: "A320 Series; ATR; B767; CRJ; Embraer (175-195); MD80" },
  { id: "osh25", productLine: "Oshino Lamps", pn: "2233", name: "S-8 Ba15s 28V 0.77A", unit: "EA", listPrice: 1.07, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "GE2233; CM2233; ML2233; GE-2233; WL2233; WL-2233; AML2233; SYL2233; LP2233; PL2233", fits: "A320 Series; ATR; B737NG; B757; B777; CRJ; Embraer (175-195); Fokker", notes: "Two price tiers on the 2026 sheet — higher retained." },
  { id: "osh26", productLine: "Oshino Lamps", pn: "3011", name: "S-11 BA15s 28V 1.29A", unit: "EA", listPrice: 0.78, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "MS25235-3011; 8GA004814-28; GE3011; WL3011; ML3011; ML-3011; CM3011; GE-3011; WL-3011; AML3011; SYL3011; LP3011; PL3011", fits: "A320 Series; B737NG; B757; B767; CRJ; Embraer (175-195)" },
  { id: "osh27", productLine: "Oshino Lamps", pn: "3112", name: "T1 SMF 28V 24MA", unit: "EA", listPrice: 0.71, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "NSA933201-01; WL3112; WL-3112; GE3112; GE-3112; CM3112; ML3112; AML3112; SYL3112; LP3112; PL3112" },
  { id: "osh28", productLine: "Oshino Lamps", pn: "4551", name: "PAR46 Sealed Beam 28V 250W", unit: "EA", listPrice: 9.38, lead: "Stock-4 wks", moq: 12, hts: "8539.10.00.60", alts: "GE4551; GE-4551; WL4551; WL-4551; CM4551; ML4551; AML4551; SYL4551; LP4551; PL4551", fits: "B737NG; B747-400; B757; B767; B777; Fokker; MD80" },
  { id: "osh29", productLine: "Oshino Lamps", pn: "4554", name: "PAR46 Sealed Beam 28V 450W", unit: "EA", listPrice: 18.1, lead: "Stock-4 wks", moq: 12, hts: "8539.10.00.60", alts: "GE4554; GE-4554; WL4554; WL-4554; CM4554; ML4554; AML4554; SYL4554; LP4554; PL4554", fits: "A330; B737NG; B767; Fokker" },
  { id: "osh30", productLine: "Oshino Lamps", pn: "4557", name: "PAR64 Sealed Beam 28V 1000W", unit: "EA", listPrice: 32.46, lead: "Stock-4 wks", moq: 6, hts: "8539.10.00.60", alts: "GE4557; GE-4557; WL4557; WL-4557; CM4557; ML4557; AML4557; SYL4557; LP4557; PL4557", fits: "MD80" },
  { id: "osh31", productLine: "Oshino Lamps", pn: "4559", name: "PAR64 Sealed Beam 28V 600W", unit: "EA", listPrice: 29.12, lead: "Stock-4 wks", moq: 6, hts: "8539.10.00.60", alts: "Q4559X; GE4559; GE-4559; WL4559; WL-4559; CM4559; ML4559; AML4559; SYL4559; LP4559; PL4559" },
  { id: "osh32", productLine: "Oshino Lamps", pn: "4587", name: "PAR 36 Sealed Beam 13V 100W", unit: "EA", listPrice: 10.31, lead: "Stock-4 wks", moq: 24, hts: "8539.10.00.60", alts: "GE4587; GE-4587; WL4587; WL-4587; CM4587; ML4587; AML4587; SYL4587; LP4587; PL4587", fits: "ATR; Beechcraft; CRJ; DASH 8 ; Fairchild Dornier Metroliner" },
  { id: "osh33", productLine: "Oshino Lamps", pn: "4594", name: "PAR 36 Sealed Beam 28V 100W", unit: "EA", listPrice: 8.74, lead: "Stock-4 wks", moq: 24, hts: "8539.10.00.60", alts: "GE4594; MS25243-4594; GE-4594; WL4594; WL-4594; CM4594; ML4594; AML4594; SYL4594; LP4594; PL4594", fits: "A320 Series; ATR; B737NG; CRJ; DASH 8 ; MD80" },
  { id: "osh34", productLine: "Oshino Lamps", pn: "4626", name: "PAR 36 Sealed Beam 28V 150W", unit: "EA", listPrice: 8.47, lead: "Stock-4 wks", moq: 24, hts: "8539.10.00.60", alts: "GE4626; GE-4626; WL4626; WL-4626; CM4626; ML4626; AML4626; SYL4626; LP4626; PL4626", fits: "A320 Series; A330; A340; ATR; BAE146; CRJ; Embraer (175-195); Embraer 135-145" },
  { id: "osh35", productLine: "Oshino Lamps", pn: "4627", name: "PAR 36 Sealed Beam 28V 100W", unit: "EA", listPrice: 10.72, lead: "Stock-4 wks", moq: 24, hts: "8539.10.00.60", alts: "GE4527; GE4627; GE-4627; WL4627; WL-4627; CM4627; ML4627; AML4627; SYL4627; LP4627; PL4627", fits: "ATR; B767; Embraer (175-195); Embraer 135-145" },
  { id: "osh36", productLine: "Oshino Lamps", pn: "6034", name: "T1 3/4 MF 28V 24MA", unit: "EA", listPrice: 0.44, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "0L6034; CM6034; WL6034; WL-6034; GE6034; GE-6034; ML6034; AML6034; SYL6034; LP6034; PL6034" },
  { id: "osh37", productLine: "Oshino Lamps", pn: "6839", name: "T1 SMF 28V 24MA", unit: "EA", listPrice: 0.51, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "CM6839; WL6839; WL-6839; GE6839; GE-6839; ML6839; AML6839; SYL6839; LP6839; PL6839" },
  { id: "osh38", productLine: "Oshino Lamps", pn: "7387", name: "T1 1/2 Bi-Pin 28V 40MA", unit: "EA", listPrice: 0.26, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "387BP; WL7387; WL-7387; GE7387; GE-7387; CM7387; ML7387; AML7387; SYL7387; LP7387; PL7387", fits: "B737NG; B747-400; B757" },
  { id: "osh39", productLine: "Oshino Lamps", pn: "9203", name: "T4 1/2 BA15s 28V 1.25A", unit: "EA", listPrice: 7.49, lead: "Stock-4 wks", moq: 25, hts: "8539.21.20.80", alts: "55-2181-7; NLI-9203; ML-9203; 6240-01-455-7331; E4033-3; 70558; Q35T4SC/28V; GE9203; GE-9203; WL9203; WL-9203; CM9203; AML9203; SYL9203; LP9203; PL9203", fits: "B777; CRJ; MD80" },
  { id: "osh40", productLine: "Oshino Lamps", pn: "9204", name: "T2 1/4 Halogen 28V 10W", unit: "EA", listPrice: 8.44, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "998502-10; 55-2253-5; WL-9204; GE9204; GE-9204; WL9204; CM9204; ML9204; AML9204; SYL9204; LP9204; PL9204", fits: "B737NG; B757; B767", notes: "Two price tiers on the 2026 sheet — higher retained." },
  { id: "osh41", productLine: "Oshino Lamps", pn: "1495X", name: "T4 1/2 BA9s 28V 0.3A", unit: "EA", listPrice: 0.46, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", fits: "B737NG; B757; B767; B777; CRJ; DASH 8 ; Q400" },
  { id: "osh42", productLine: "Oshino Lamps", pn: "1873F", name: "T3 1/4 BA9s 28V 0.2A", unit: "EA", listPrice: 0.66, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", fits: "B737NG; B777" },
  { id: "osh43", productLine: "Oshino Lamps", pn: "1978X", name: "T2 3/4 Halogen 10V 100W", unit: "EA", listPrice: 10.01, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "GE1978X; CM1978X; GE-1978X", fits: "ATR; B757; B767" },
  { id: "osh44", productLine: "Oshino Lamps", pn: "2059X", name: "BA9s Halogen 12V 10W", unit: "EA", listPrice: 7.25, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "998502-4; GE2059X; GE-2059X", fits: "B777" },
  { id: "osh45", productLine: "Oshino Lamps", pn: "387BP", name: "T1 3/4 Bi-Pin 28V 40MA", unit: "EA", listPrice: 0.35, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", fits: "A320 Series" },
  { id: "osh46", productLine: "Oshino Lamps", pn: "64621", name: "PG22 Halogen 12V 100W", unit: "EA", listPrice: 9.99, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "64621; LP64621; 64621HLX; WL64621; HLX64621FS", fits: "A320 Series; B737NG; B767; B777; DASH 8 ; Embraer (175-195); Q400", notes: "Spec data via HLX64621 (this PN listed among its alternatives)." },
  { id: "osh47", productLine: "Oshino Lamps", pn: "8A103", name: "T2 3/4 Halogen 28V 50W", unit: "EA", listPrice: 10.47, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "CM8A103; CM8-A103; 29100A2140054K; LN9334-28V50W" },
  { id: "osh48", productLine: "Oshino Lamps", pn: "Q4554", name: "PAR46 Sealed Beam 28V 450W", unit: "EA", listPrice: 19.99, lead: "Stock-4 wks", moq: 12, hts: "8539.10.00.60", alts: "GE Q4554; GE4554", fits: "A320 Series; A330; A340; B737NG; B777; Fairchild Dornier Metroliner; Fokker" },
  { id: "osh49", productLine: "Oshino Lamps", pn: "Q4559", name: "PAR64 Sealed Beam 28V 600W", unit: "EA", listPrice: 29.91, lead: "Stock-4 wks", moq: 6, hts: "8539.10.00.60", alts: "Q4559X" },
  { id: "osh50", productLine: "Oshino Lamps", pn: "Q4631", name: "PAR 36 Sealed Beam 13V 250W", unit: "EA", listPrice: 20.0, lead: "Stock-4 wks", moq: 24, hts: "8539.10.00.60", fits: "B737NG; B747-400; B757; B767" },
  { id: "osh51", productLine: "Oshino Lamps", pn: "Q5551", name: "PAR46 Sealed Beam 28V 250W", unit: "EA", listPrice: 26.88, lead: "Stock-4 wks", moq: 12, hts: "8539.10.00.60", fits: "MD80" },
  { id: "osh52", productLine: "Oshino Lamps", pn: "1982SP", name: "T3 Halogen 28V 75W", unit: "EA", listPrice: 12.85, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "CM1982SP; NLI-1982SP; 761-214; LP-1982SP; U1982-SP; GE-1982SP; 6240-01-294-8600; QBA15S2875/HZ; ML-1982SP; GE1982SP" },
  { id: "osh53", productLine: "Oshino Lamps", pn: "2232SB", name: "S-8 BA15s 28V 0.64A Silvered", unit: "EA", listPrice: 1.68, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", fits: "B777" },
  { id: "osh54", productLine: "Oshino Lamps", pn: "5104WW", name: "T5 G5 Fluo Tube 4W", unit: "EA", listPrice: 2.81, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", fits: "B777; CRJ" },
  { id: "osh55", productLine: "Oshino Lamps", pn: "5106WW", name: "T5 G5 Fluo Tube 6W", unit: "EA", listPrice: 2.94, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", alts: "NSA933223-01; F6T5WW", fits: "A320 Series; B737NG; B747-400; B757; B767; BAE146; Fairchild Dornier Metroliner" },
  { id: "osh56", productLine: "Oshino Lamps", pn: "5108WW", name: "T5 G5 Fluo Tube 8W", unit: "EA", listPrice: 2.87, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", alts: "GE5108WW", fits: "B737NG; B757; B767; BAE146; CRJ; DASH 8" },
  { id: "osh57", productLine: "Oshino Lamps", pn: "5113CW", name: "T5 G5 Fluo Tube 13W", unit: "EA", listPrice: 2.87, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", fits: "A320 Series; B737NG; B757; CRJ; Embraer (175-195); Embraer 135-145" },
  { id: "osh58", productLine: "Oshino Lamps", pn: "OL3124", name: "T1 SMF 28V 18MA", unit: "EA", listPrice: 6.12, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60" },
  { id: "osh59", productLine: "Oshino Lamps", pn: "Q4559X", name: "PAR64 Sealed Beam 28V 600W", unit: "EA", listPrice: 23.12, lead: "Stock-4 wks", moq: 6, hts: "8539.10.00.60", alts: "GE Q4559X; Q4559X.GE", fits: "A320 Series; A330; A340; A380; B737NG; B747-400; B757; B767; B777; BAE146; DASH 8 ; Embraer 135-145; Fairchild Dornier Metroliner; Fokker; MD80; Q400" },
  { id: "osh60", productLine: "Oshino Lamps", pn: "1044-06", name: "T1 Bi-Pin 28V 40MA", unit: "EA", listPrice: 0.55, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "8GS005453-28; MGG1044-06; WL-1044-06; CM1044-06", fits: "A320 Series; Fokker; DASH 8" },
  { id: "osh61", productLine: "Oshino Lamps", pn: "6839BPE", name: "T1 Bi-Pin 28V 24MA", unit: "EA", listPrice: 0.4, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "1280-08; AST7839BP2; E0404-02; 6839BPELAMP; BLS7840; AML-6839BPE; 50010; OL6839BPE", fits: "A320 Series; A330; A340; ATR; B777; CRJ; Embraer (175-195); Embraer 135-145; Sikorsky" },
  { id: "osh62", productLine: "Oshino Lamps", pn: "L30W840", name: "T8 G13 Fluo Tube 30W", unit: "EA", listPrice: 3.19, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", alts: "ABS1238-26-30B; TLD30W840; F30WT8-840; TLD30W25; abs1238-26-30bp", fits: "A320 Series; A330; A340; BAE146" },
  { id: "osh63", productLine: "Oshino Lamps", pn: "E0029-01", name: "T1 MF 28V 24MA", unit: "EA", listPrice: 0.76, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "ML-6034; CM6034; 2825LD28" },
  { id: "osh64", productLine: "Oshino Lamps", pn: "E0404-02", name: "T1 Bi-Pin 28V 24MA", unit: "EA", listPrice: 0.44, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "6839BPE", fits: "A320 Series" },
  { id: "osh65", productLine: "Oshino Lamps", pn: "E0429-01", name: "BA9s Halogen 28V 11.5W", unit: "EA", listPrice: 9.6, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "8GH004554-28; 8GH004-554-28", fits: "A320 Series" },
  { id: "osh66", productLine: "Oshino Lamps", pn: "E0510-01", name: "T1 Bi-Pin 28V 40MA", unit: "EA", listPrice: 0.76, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "8GS005453-28", fits: "A320 Series" },
  { id: "osh67", productLine: "Oshino Lamps", pn: "HLX64621", name: "PG22 Halogen 12V 100W", unit: "EA", listPrice: 10.62, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "64621; LP64621; 64621HLX; WL64621; HLX64621FS", fits: "A320 Series; B737NG; B767; B777; DASH 8 ; Embraer (175-195); Q400", notes: "Two price tiers on the 2026 sheet — higher retained." },
  { id: "osh68", productLine: "Oshino Lamps", pn: "6034BPGPL", name: "T1 3/4 Bi-Pin 28V 24MA GPL", unit: "EA", listPrice: 0.45, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "0L6034BPGPL" },
  { id: "osh69", productLine: "Oshino Lamps", pn: "998502-13", name: "T2 1/4 Halogen 28V 0.36A", unit: "EA", listPrice: 10.54, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", fits: "A320 Series" },
  { id: "osh70", productLine: "Oshino Lamps", pn: "E0029-327", name: "T1 1/2 MF 28V 40MA", unit: "EA", listPrice: 0.29, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "327" },
  { id: "osh71", productLine: "Oshino Lamps", pn: "E0029-387", name: "T1 1/2 MF 28V 40MA", unit: "EA", listPrice: 0.27, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "387" },
  { id: "osh72", productLine: "Oshino Lamps", pn: "F18T5CWRS", name: "T5 G5 Fluo Tube 18W", unit: "EA", listPrice: 4.38, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", fits: "B737NG; B757; DASH 8 ; Q400" },
  { id: "osh73", productLine: "Oshino Lamps", pn: "F18T5WWRS", name: "T5 G5 Fluo Tube 18W", unit: "EA", listPrice: 4.38, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", fits: "B737NG; B757; DASH 8" },
  { id: "osh74", productLine: "Oshino Lamps", pn: "0LN115-18K", name: "Bulb", unit: "EA", listPrice: 6.69, lead: "Stock-4 wks", notes: "On 2026 Top-100 price sheet; not yet in the Oshino master cross-reference DB." },
  { id: "osh75", productLine: "Oshino Lamps", pn: "3071BPEGPL", name: "T1 Bi-Pin 5V 60MA GPL", unit: "EA", listPrice: 0.42, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "3071BPE/GPL; ML-3071BPEGPL; 0L3071BPEGPL; OL3017BPE/GPL; 3071BPE; CM3071BPEGPL" },
  { id: "osh76", productLine: "Oshino Lamps", pn: "EN2240-7070", name: "BA9s Halogen 28V 11.5W", unit: "EA", listPrice: 7.14, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", fits: "A320 Series" },
  { id: "osh77", productLine: "Oshino Lamps", pn: "MS15570-303", name: "G-6 BA15s 28V 0.3A", unit: "EA", listPrice: 0.42, lead: "Stock-4 wks", moq: 10, hts: "8539.29.30.60", alts: "303", fits: "B737NG" },
  { id: "osh78", productLine: "Oshino Lamps", pn: "MS24515-718", name: "T1 SMF 5V 115MA", unit: "EA", listPrice: 0.95, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "ML-0718; GI718; NSA933238-01; CM718" },
  { id: "osh79", productLine: "Oshino Lamps", pn: "MS25231-313", name: "T3 1/4 BA9s 28V 0.17A", unit: "EA", listPrice: 0.38, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "313", fits: "B737NG" },
  { id: "osh80", productLine: "Oshino Lamps", pn: "MS25237-327", name: "T1 1/2 MF 28V 40MA", unit: "EA", listPrice: 0.29, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "327; 55515-327", fits: "B737NG; B767" },
  { id: "osh81", productLine: "Oshino Lamps", pn: "MS25237-387", name: "T1 1/2 MF 28V 40MA", unit: "EA", listPrice: 0.29, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "387; ML-0387; ML-387", fits: "B737NG; B747-400; B757; B767; B777; Helicopter lamps" },
  { id: "osh82", productLine: "Oshino Lamps", pn: "OLN-115-18K", name: "T1 3/4 115V 0.0027A", unit: "EA", listPrice: 6.68, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "OLN115-18K" },
  { id: "osh83", productLine: "Oshino Lamps", pn: "8GH004554-28", name: "BA9s Halogen 28V 11.5W", unit: "EA", listPrice: 5.31, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "E0429-01; BLS7070; EN2240-7070; NLI-8GH004554-28; 998502-7", fits: "A320 Series; A330; A340; BAE146; CRJ; DASH 8 ; Embraer (175-195); Embraer 135-145; Fokker; MD80" },
  { id: "osh84", productLine: "Oshino Lamps", pn: "8GH005448-28", name: "BA9s Halogen 28V 11.5W", unit: "EA", listPrice: 4.74, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "NLI-8GH005448-28; 998502-2", fits: "A320 Series; A330; A340; CRJ; DASH 8 ; Embraer (175-195); Embraer 135-145; Fokker; MD80; Q400" },
  { id: "osh85", productLine: "Oshino Lamps", pn: "8GH005597-12", name: "BA9s Halogen 12V 25W", unit: "EA", listPrice: 6.2, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "WL-8GH005597-12; NLI-8GH005597-12", fits: "A320 Series; A330; A340" },
  { id: "osh86", productLine: "Oshino Lamps", pn: "8GH005678-06", name: "BA9s Halogen 6V 10W", unit: "EA", listPrice: 4.38, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", alts: "CM8A194; 8A194; 8-A194; ML-9431; NLI-8GH003912-06; 998502-18", fits: "A320 Series; A330; A340; ATR; Embraer (175-195); Embraer 135-145" },
  { id: "osh87", productLine: "Oshino Lamps", pn: "8GH007429-28", name: "BA9s Halogen 28V 11.5W", unit: "EA", listPrice: 5.62, lead: "Stock-4 wks", moq: 10, hts: "8539.21.20.80", fits: "CRJ; Embraer (175-195); Embraer 135-145" },
  { id: "osh88", productLine: "Oshino Lamps", pn: "MS25231-1819", name: "T3 1/4 BA9s 28V 0.04A", unit: "EA", listPrice: 0.27, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60" },
  { id: "osh89", productLine: "Oshino Lamps", pn: "MS25243-4594", name: "PAR 36 Sealed Beam 28V 100W", unit: "EA", listPrice: 9.38, lead: "Stock-4 wks", moq: 24, hts: "8539.10.00.60", alts: "4594" },
  { id: "osh90", productLine: "Oshino Lamps", pn: "MS90451-6832", name: "T1 WT 5V 60MA", unit: "EA", listPrice: 0.56, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "6832", fits: "B747-400; B757; B767; B777" },
  { id: "osh91", productLine: "Oshino Lamps", pn: "NSA933201-01", name: "T1 SMF 28V 24MA", unit: "EA", listPrice: 0.73, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "OL3112; 3112", fits: "A320 Series" },
  { id: "osh92", productLine: "Oshino Lamps", pn: "NSA933235-03", name: "T1 Bi-Pin 5V 115MA", unit: "EA", listPrice: 1.5, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "OL718BPA; 1150-01; EN2240-7715; ML-7715; WL-7715; NSA933237-03; GI7715; MGG1150-09; 1150-09", fits: "A320 Series" },
  { id: "osh93", productLine: "Oshino Lamps", pn: "OL3071BPEGPL", name: "T1 Bi-Pin 5V 60MA GPL", unit: "EA", listPrice: 2.79, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "3071BPEGPL; 89903-00088; 6100928; 0L3071BPEGPL; CM3071BPEGPL; OL-3071BPE/GPL", fits: "A320 Series; A330; A340; A380; B737NG; BAE146" },
  { id: "osh94", productLine: "Oshino Lamps", pn: "OL6839BPEGPL", name: "T1 Bi-Pin 28V 24MA GPL", unit: "EA", listPrice: 3.31, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "6839BPEGPL; 0L6839BPEGPL", fits: "CRJ; Q400" },
  { id: "osh95", productLine: "Oshino Lamps", pn: "ABS1238-26-15B", name: "T8 Fluo Tube 15W", unit: "EA", listPrice: 3.94, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", alts: "F15WT8-840; 60081IEC2120-1; TLD15-25; F15W840T8", fits: "A320 Series; A330; A340" },
  { id: "osh96", productLine: "Oshino Lamps", pn: "ABS1238-26-30B", name: "T8 Fluo Tube 30W", unit: "EA", listPrice: 3.44, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", alts: "F30W840; TLD30W25", fits: "A320 Series; A330" },
  { id: "osh97", productLine: "Oshino Lamps", pn: "ABS1238-26-30BP", name: "T8 Fluo Tube 30W", unit: "EA", listPrice: 4.38, lead: "Stock-4 wks", moq: 25, hts: "8539.31.00.70", alts: "F30W840; TLD30W25", fits: "A320 Series; A330", notes: "Spec data via ABS1238-26-30B (this PN listed among its alternatives)." },
  { id: "osh98", productLine: "Oshino Lamps", pn: "MS24515-685AS15", name: "T1 SMF 5V 60MA", unit: "EA", listPrice: 0.72, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "685AS15; CM685; GE685; FB60; FB12; 685-005; AML-685; ML-0685-005; 685", fits: "B747-400; B767; B777; Fokker" },
  { id: "osh99", productLine: "Oshino Lamps", pn: "MS25237-387AS15", name: "T1 1/2 MF 28V 40MA", unit: "EA", listPrice: 0.41, lead: "Stock-4 wks", moq: 100, hts: "8539.29.30.60", alts: "387AS15", fits: "B767" },
  // Anjou Aeronautique — cabin & safety
  { id: "j1", productLine: "Anjou Seat Belts", pn: "349-series", name: "Steel-Buckle Lap Belt (TSO C22g, 16g seats)", unit: "EA", listPrice: 0, lead: "4-7 wks" },
  { id: "j2", productLine: "Anjou Seat Belts", pn: "353-series", name: "Light Aluminium-Buckle Belt (220g)", unit: "EA", listPrice: 0, lead: "4-7 wks" },
  { id: "j3", productLine: "Anjou Seat Belts", pn: "358-series", name: "Rotary-Buckle Restraint System 4/5-pt (TSO C114)", unit: "EA", listPrice: 0, lead: "4-7 wks" },
  { id: "j4", productLine: "Anjou Seat Belts", pn: "Various", name: "Belt Extensions (adult / baby)", unit: "EA", listPrice: 0, lead: "4-7 wks" },
  { id: "j5", productLine: "Anjou Seat Belts", pn: "Custom", name: "Cabin Textiles (covers, cushions, curtains, carpet kits)", unit: "KIT", listPrice: 0, lead: "4-8 wks" },
  { id: "j6", productLine: "Anjou Seat Belts", pn: "Custom", name: "Composite Products (dividers, stowage, literature pockets)", unit: "EA", listPrice: 0, lead: "6-10 wks" },
  // Repair Management — service, quoted per event
  { id: "r1", productLine: "Repair Management", pn: "N/A", name: "Component Repair — per event (400+ FAA/EASA shop network)", unit: "EVT", listPrice: 0, lead: "Per T/A" },
  { id: "r2", productLine: "Repair Management", pn: "N/A", name: "AOG Expedite Support — 24/7/365", unit: "EVT", listPrice: 0, lead: "AOG" },
  // Tooling & Calibration — per banner.aero service page (100+ partner brands); quoted per RFQ
  { id: "t1", productLine: "Tooling & Calibration", pn: "Various", name: "Electronic & Hand Tools, Fixtures", unit: "EA", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t2", productLine: "Tooling & Calibration", pn: "Various", name: "Machinery, Tools & Supplies (abrasives, actuators, bearings, alignment)", unit: "EA", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t3", productLine: "Tooling & Calibration", pn: "Custom", name: "Custom Manufacturing (3D printing, bonding, brazing, assembly)", unit: "LOT", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t4", productLine: "Tooling & Calibration", pn: "Various", name: "Instruments & Controls (borescopes, analyzers, accelerometers)", unit: "EA", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t5", productLine: "Tooling & Calibration", pn: "Various", name: "GSE & Material Handling (engine stands, lifts, pallet jacks)", unit: "EA", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t6", productLine: "Tooling & Calibration", pn: "N/A", name: "Machine Shop Services (EASA/FAA-approved)", unit: "EVT", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t7", productLine: "Tooling & Calibration", pn: "Various", name: "Hardware (fasteners, gaskets, hinges, washers)", unit: "LOT", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t8", productLine: "Tooling & Calibration", pn: "Various", name: "Maintenance Materials (chemicals, adhesives, sealants, metals & alloys)", unit: "LOT", listPrice: 0, lead: "Per RFQ", ata: 0 },
  { id: "t9", productLine: "Tooling & Calibration", pn: "N/A", name: "Calibration Services — per event", unit: "EVT", listPrice: 0, lead: "Per T/A", ata: 0 },
];

/* Official Area Director Africa Region account list (Feb 07 2026 export),
   deduplicated, plus Zelealem's active pipeline targets (ET, ET MRO, Jambojet, ASKY). */
const SEED_ACCOUNTS = [
  { id: "a1", name: "Ethiopian Airlines", tier: "Tier 1", region: "East Africa", country: "Ethiopia", ownerId: "r0", notes: "ACTIVE CUSTOMER — $289,613 invoiced across 16 of the last 19 months (per Jul 2026 invoice export). Not a cold pipeline target — this is an expansion/retention account. Flag carrier, largest fleet in Africa. PDF cross-check (Africa Carrier Index, May 2026): confirmed In Active Pipeline / Tier 1. Personal access to MRO MD & Procurement Head; ET alumni network spans continent. MERGED (was tracked as a separate account 'Ethiopian MRO' — the MRO arm is not a separate legal customer, folded in here): MRO/Technical procurement runs through the same organization. Vogt PMA and Repair Mgmt fit. Contact: Daniel Demeke, MD-MRO.", reg: { status: "Docs submitted", submitted: "2026-07-01", expected: "2027-03-31", expiry: "", notes: "6–12 month cycle. Vendor pre-qualification pack sent." } },
  /* v69 / Ahmed Youssry field intel: two new accounts not previously tracked */
  { id: "a110", name: "Sky Vision Airlines", tier: "Tier 2", region: "North Africa", country: "Egypt", ownerId: "b2", approvalStatus: "Not submitted", notes: "Ahmed Youssry field intel (Jul 2026): Pipeline. Good stability. Met with Procurement Manager Jun-2026, presented Banner portfolio. Supplier questionnaire received, completed and returned. RFQs received and work in progress." },
  { id: "a111", name: "FlyBeena", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "b2", approvalStatus: "Not submitted", notes: "Ahmed Youssry field intel (Jul 2026): Pipeline. Meeting to be scheduled." },
  /* a2 "Ethiopian MRO" removed v60 — merged into a1 (Ethiopian Airlines);
     the MRO/Technical arm is not a separate legal customer. See a1's notes. */
  { id: "a3", name: "Kenya Airways", tier: "Tier 1", region: "East Africa", country: "Kenya", ownerId: "b8", notes: "Home-base account. PDF cross-check: Kenya Airways AMO recovering EASA Part-145 since Jan 2025, building certified supplier base post-KQ restructuring. See also new account 'Kenya Airways AMO' for the MRO-specific engagement." },
  { id: "a4", name: "Jambojet", tier: "Tier 1", region: "East Africa", country: "Kenya", ownerId: "r0", notes: "ACTIVE CUSTOMER — $166,182 invoiced across 11 of the last 19 months (per Jul 2026 invoice export). Not a cold pipeline target — this is an expansion/retention account. LCC, Q400 fleet, 10M passengers. Contact: Kidus Melkamu (CTO). PDF cross-check: Banner not yet approved supplier. MRO MD is a personal acquaintance (ex-ET MRO head). Jet fleet (B737-type) planned 2027-29 — future PMA/Vogt entry point." },
  { id: "a5", name: "EgyptAir", tier: "Tier 1", region: "North Africa", country: "Egypt", ownerId: "b2", approvalStatus: "Banner approved", notes: "Ahmed Youssry field intel (Jul 2026): Pipeline — Approved. Very good stability. Meeting 1: 21-Jun-2026, airside EgyptAir facility with Technical Services Director and Base Maintenance Director. Meeting 2: 05-Jul-2026 with Material Director and team — challenging; EgyptAir policy focuses on OEM-first purchasing due to internal restricted procurement policies. Agreed to find common ground and work closely together. They requested capabilities deck, stock lists, and supporting documentation. All data sent 09-Jul-2026. Awaiting reply.", reg: { status: "Under evaluation", submitted: "2026-06-01", expected: "2026-11-30", expiry: "", notes: "4–6 month cycle." } },
  { id: "a6", name: "Royal Air Maroc", tier: "Tier 1", region: "North Africa", country: "Morocco", ownerId: "b6", notes: "Expanding fleet under national aviation strategy.", reg: { status: "Docs submitted", submitted: "2026-07-01", expected: "2026-10-31", expiry: "", notes: "Fastest cycle (3–5 mo). Register Vogt PMA and Oshino separately — separate procurement committees." } },
  { id: "a7", name: "Air Peace Limited", tier: "Tier 1", region: "West Africa", country: "Nigeria", ownerId: "r0", notes: "Listed N/A on the region sheet — Zelealem interim coverage. PDF cross-check: TIME-CRITICAL — new 7-bay MRO fit-out active now; tooling/calibration decisions being made. B737 MAX on order." },
  { id: "a8", name: "FlySafair", tier: "Tier 1", region: "Southern Africa", country: "South Africa", ownerId: "b5", notes: "737 operator, strong ops discipline. PDF cross-check: confirmed Strong financial health. Africa's largest B737-800 fleet (37 a/c, avg 17.7yr) — high component turnover, strong LCC margins." },
  { id: "a9", name: "RwandAir Limited", tier: "Tier 2", region: "East Africa", country: "Rwanda", ownerId: "b8", notes: "Qatar-backed growth. PDF cross-check: Qatar-backed growth confirmed. No local EASA repair station — Addis hub serves Kigali in 24hrs (ET network angle)." },
  { id: "a10", name: "ASKY Airlines", tier: "Tier 2", region: "West Africa", country: "Togo", ownerId: "r0", notes: "Pipeline target — ET-affiliated. Contact: Ahadu Simachew (CEO)." },
  { id: "a11", name: "Uganda Airlines", tier: "Tier 2", region: "East Africa", country: "Uganda", ownerId: "b8", notes: "Young fleet (A330neo, CRJ900). PDF cross-check (May 2026): VALIDATED — A330-800neo fleet grounded Feb 2026, wet-leasing B737-800+B787 from Ethiopian Airlines since Mar 2026. Parliament approved ~$119M fleet expansion. Structural ET relationship = warm BD entry despite Stressed financial health." },
  { id: "a12", name: "Air Tanzania Company Limited", tier: "Tier 2", region: "East Africa", country: "Tanzania", ownerId: "b8", notes: "Government-backed; 787/A220 fleet. PDF cross-check (May 2026): VALIDATED — modern 16-aircraft fleet incl. A220-300 x4, B737-9 MAX x2, B787-8 x3, Q400 x5, Q300 x1. ET codeshare partner. B787 fleet = Novega SID88 priority target. MAX & leased aircraft need PMA lease-status review before proposal." },
  { id: "a13", name: "Airlink", tier: "Tier 2", region: "Southern Africa", country: "South Africa", ownerId: "b5", approvalStatus: "Banner approved", notes: "Largest Southern Africa regional network. Jacques Brittz field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a21", name: "Air Cairo", tier: "Tier 1", region: "North Africa", country: "Egypt", ownerId: "b1", approvalStatus: "Banner approved", notes: "Upgraded Tier 2→1: $164,834 invoiced over 13 active months (Jul 2026 export). Ahmed Elshahawy field intel (Jul 2026): Banner-approved customer. Airline account under active BD coverage." },
  { id: "a22", name: "Nile Air", tier: "Tier 2", region: "North Africa", country: "Egypt", ownerId: "b2", approvalStatus: "Banner approved", notes: "Ahmed Youssry field intel (Jul 2026): Pipeline — Approved. Meeting to be scheduled." },
  { id: "a23", name: "Nesma Airlines", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "b1", notes: "Owner confirmed as Ahmed Elshahawy per Jul 2026 invoice export." },
  { id: "a24", name: "JAC", tier: "Tier 3", region: "Middle East", country: "", ownerId: "b2", approvalStatus: "Banner approved", notes: "Ahmed Youssry field intel (Jul 2026): Pipeline — Conditionally Approved. Very good stability. Introduced Jun-2026; enrolled as approved supplier. PO already received and in progress." },
  { id: "a25", name: "Flynas", tier: "Tier 1", region: "Middle East", country: "Saudi Arabia", ownerId: "b3", approvalStatus: "Banner approved", notes: "Hazem Abdelhamid field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a26", name: "Gulf Air", tier: "Tier 1", region: "Middle East", country: "Bahrain", ownerId: "b3", approvalStatus: "Banner approved", notes: "Hazem Abdelhamid field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a27", name: "Almasria", tier: "Tier 1", region: "North Africa", country: "Egypt", ownerId: "b3", approvalStatus: "Banner approved", notes: "Upgraded Tier 3→1: $526,058 invoiced over 15 active months — largest account in Hazem's book by revenue (Jul 2026 export). Hazem Abdelhamid field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a28", name: "Red Sea Airlines", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "b3", approvalStatus: "Banner approved", notes: "Hazem Abdelhamid field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a29", name: "Petroleum Air Services", tier: "Tier 1", region: "North Africa", country: "Egypt", ownerId: "b3", approvalStatus: "Banner approved", notes: "Upgraded Tier 3→1: $328,957 invoiced over 16 active months (Jul 2026 export). Hazem Abdelhamid field intel (Jul 2026): Banner approved. Account type: MRO." },
  { id: "a30", name: "JORAMCO (Jordan A/C Maint.)", tier: "Tier 2", region: "Middle East", country: "Jordan", ownerId: "b3", notes: "MRO account — Repair Mgmt / Vogt PMA fit." },
  { id: "a31", name: "Gulf Helicopters Company", tier: "Tier 3", region: "Middle East", country: "Qatar", ownerId: "b3", approvalStatus: "Banner approved", notes: "Hazem Abdelhamid field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a32", name: "Air Master", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "b2", approvalStatus: "Not submitted", notes: "Ahmed Youssry field intel (Jul 2026): Pipeline. Moderate to low stability. Active prospecting under Ahmed Youssry coverage." },
  { id: "a33", name: "Aeroparts Egypt", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "b3", approvalStatus: "Banner approved", notes: "Parts trader. Hazem Abdelhamid field intel (Jul 2026): Banner approved. Account type: Broker." },
  { id: "a34", name: "Pyramids Airlines", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "b3", approvalStatus: "Due diligence", notes: "Hazem Abdelhamid field intel (Jul 2026): Due diligence. Account type: Airline." },
  { id: "a35", name: "Green Africa", tier: "Tier 2", region: "West Africa", country: "Nigeria", ownerId: "b4", notes: "" },
  { id: "a36", name: "ValueJet", tier: "Tier 2", region: "West Africa", country: "Nigeria", ownerId: "b4", approvalStatus: "Banner approved", notes: "Isaac Omotayo field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a37", name: "Pioneer Airlines", tier: "Tier 3", region: "West Africa", country: "Nigeria", ownerId: "b4", approvalStatus: "Banner approved", notes: "Isaac Omotayo field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a38", name: "ExecuJet Aviation Nigeria", tier: "Tier 3", region: "West Africa", country: "Nigeria", ownerId: "b4", notes: "Business aviation." },
  { id: "a39", name: "South African Airways Technical", tier: "Tier 1", region: "Southern Africa", country: "South Africa", ownerId: "b5", approvalStatus: "Due diligence", notes: "SAAT — MRO account. PDF cross-check: 85,000 sqm facility, 50+ calibration equipment brands on site = large recurring repair/calibration opportunity. Advance payment / LC required given Elevated Risk rating. Jacques Brittz field intel (Jul 2026): Due diligence. Account type: MRO." },
  { id: "a40", name: "South African Airways", tier: "Tier 2", region: "Southern Africa", country: "South Africa", ownerId: "b5", notes: "PDF cross-check: fleet expanding (A320-200 x14, A330-300 x2, A340-300 x2). The A340-300 (~25yr, owned outright) is the strongest Vogt exchange argument in the whole book and is PMA-eligible." },
  { id: "a41", name: "Valerex Aviation", tier: "Tier 3", region: "Southern Africa", country: "South Africa", ownerId: "b5", approvalStatus: "Not submitted", notes: "Jacques Brittz field intel (Jul 2026): Not submitted. Account type: Broker." },
  { id: "a42", name: "SAFAIR", tier: "Tier 2", region: "Southern Africa", country: "South Africa", ownerId: "b5", approvalStatus: "Banner approved", notes: "ACMI / ops arm. Jacques Brittz field intel (Jul 2026): Banner approved. Account type: Airline." },
  { id: "a43", name: "Roesch Aviation", tier: "Tier 3", region: "Southern Africa", country: "South Africa", ownerId: "b5", approvalStatus: "Not submitted", notes: "Jacques Brittz field intel (Jul 2026): Not submitted. Account type: MRO." },
  { id: "a44", name: "Century Avionics (Pty) Ltd", tier: "Tier 3", region: "Southern Africa", country: "South Africa", ownerId: "b5", approvalStatus: "Not submitted", notes: "Jacques Brittz field intel (Jul 2026): Not submitted. Account type: MRO." },
  { id: "a45", name: "Air Mauritius", tier: "Tier 2", region: "Southern Africa", country: "Mauritius", ownerId: "b5", approvalStatus: "Due diligence", notes: "Indian Ocean. PDF cross-check: Indian Ocean hub, A330-900neo/A350/A319neo fleet (~12 a/c). Post-2021 restructuring, now Recovering. Widebody repair/exchange opportunity on A350+A330neo. Jacques Brittz field intel (Jul 2026): Due diligence. Account type: Airline." },
  { id: "a46", name: "Africa Charter Airline", tier: "Tier 3", region: "Southern Africa", country: "South Africa", ownerId: "b5", approvalStatus: "Not submitted", notes: "Jacques Brittz field intel (Jul 2026): Not submitted. Account type: Airline." },
  { id: "a47", name: "Aerotechnic Industries", tier: "Tier 1", region: "North Africa", country: "Morocco", ownerId: "b6", notes: "Upgraded Tier 2→1: $216,086 invoiced over 18 of the last 19 months — near-continuous billing (Jul 2026 export). RAM/AFI KLM JV — MRO." },
  { id: "a48", name: "Air Algérie", tier: "Tier 1", region: "North Africa", country: "Algeria", ownerId: "b7", notes: "" },
  { id: "a49", name: "Tassili Airlines", tier: "Tier 1", region: "North Africa", country: "Algeria", ownerId: "b7", notes: "Upgraded Tier 2→1: $250,837 invoiced over 12 active months (Jul 2026 export)." },
  { id: "a50", name: "Tassili Travail Aérien", tier: "Tier 1", region: "North Africa", country: "Algeria", ownerId: "b7", notes: "Upgraded Tier 3→1: $448,059 invoiced over 16 active months — larger than sister account Tassili Airlines (Jul 2026 export)." },
  { id: "a51", name: "Safarilink Aviation Limited", tier: "Tier 3", region: "East Africa", country: "Kenya", ownerId: "b8", notes: "" },
  { id: "a52", name: "Tunisair Technics", tier: "Tier 2", region: "North Africa", country: "Tunisia", ownerId: "r0", notes: "Listed on banner.aero customer map — Tunisia not on region sheet; confirm rep assignment with Darya." },
  { id: "a53", name: "Nouvelair", tier: "Tier 1", region: "North Africa", country: "Tunisia", ownerId: "r0", notes: "Upgraded Tier 2→1: $324,326 invoiced over 14 active months — currently UNASSIGNED to a territory rep despite being a top-5 account by revenue. Assign urgently." },
  { id: "a54", name: "Express Air Cargo", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "r0", notes: "New — surfaced by Jul 2026 invoice export. No BD manager listed on the source sheet; territory unassigned." },
  { id: "a55", name: "Sabena Technics MIR", tier: "Tier 3", region: "North Africa", country: "Morocco", ownerId: "r0", notes: "New — surfaced by Jul 2026 invoice export ($1,485 invoiced, 2 active months). No BD manager listed; territory unassigned." },
  { id: "a56", name: "Fly Egypt", tier: "Tier 3", region: "North Africa", country: "Egypt", ownerId: "b3", notes: "New — surfaced by Jul 2026 invoice export. BD manager listed as Hazem Abdelhamid; $0 invoiced to date." },
  { id: "a57", name: "Blue Bird Aviation Ltd", tier: "Tier 3", region: "East Africa", country: "Kenya", ownerId: "r0", notes: "New — surfaced by Jul 2026 invoice export. No BD manager listed; territory unassigned. Kenyan charter/cargo operator." },
  /* v58: harvested from Banner_Africa_Carrier_Index_v1.pdf (76 carriers,
     50 countries, May 2026). 52 new accounts below — cross-checked
     against the existing book first; carriers already tracked (a1-a2
     Ethiopian, a3 Kenya Airways, a4 Jambojet, a7 Air Peace, a8 FlySafair,
     a9 RwandAir, a11 Uganda Airlines, a12 Air Tanzania, a39 SAAT, a40 SAA,
     a45 Air Mauritius) were enriched in place instead of duplicated — see
     their notes fields. Tier mapping: PDF "In Active Pipeline" -> Tier 1,
     PDF "Tier A" -> Tier 2, PDF "Tier B"/"Tier C" -> Tier 3, PDF "Monitor"
     -> Tier 3 flagged MONITOR in notes. "No Carrier" entries (Guinea-
     Bissau, CAR, Lesotho) were skipped entirely — nothing to track.
     Central Africa accounts are flagged "territory gap" in their notes:
     no BD currently has that region assigned. */
  { id: "a58", name: "Kenya Airways AMO", tier: "Tier 2", region: "East Africa", country: "Kenya", ownerId: "b8", notes: "PDF harvest (Africa Carrier Index, May 2026): distinct MRO/AMO arm of Kenya Airways, recovering EASA Part-145 certification since Jan 2025, actively building a certified supplier base post-restructuring. Separate BD entry point from the KQ mainline account (a3)." },
  { id: "a59", name: "Zambia Airways", tier: "Tier 2", region: "East Africa", country: "Zambia", ownerId: "r0", notes: "PDF harvest: VALIDATED — Ethiopian Airlines holds a confirmed 45% stake; both current aircraft (Q400 x1-4, B737-800 x1-2) are ET-seconded. Target fleet 4 Q400 + 2 B737. Warmest possible entry channel in Zambia via the ET relationship. Territory unassigned — East Africa BD to confirm ownership." },
  { id: "a60", name: "LAM Mozambique Airlines", tier: "Tier 3", region: "East Africa", country: "Mozambique", ownerId: "r0", notes: "PDF harvest (★ added via research): B737-700 / E190 / Q400 fleet (~5-6 a/c), fleet modernisation in progress. E190 + Q400 fit Oshino + direct sales. Financial health Stressed — structured payment terms required. Territory unassigned." },
  { id: "a61", name: "Malawi Airlines", tier: "Tier 3", region: "East Africa", country: "Malawi", ownerId: "r0", notes: "PDF harvest (★ added via research): ATR 72 / Q400 fleet (~4 a/c), ET codeshare partner. ATR/Q400 = Anjou + Oshino opportunity. Approach via the ET area manager network. Territory unassigned." },
  { id: "a62", name: "Air Djibouti", tier: "Tier 3", region: "East Africa", country: "Djibouti", ownerId: "r0", notes: "PDF harvest: minimal active carrier (B737-500, ERJ-145, 2 a/c), Cardiff Aviation backed. Lean Horn of Africa connector with limited near-term procurement capacity. Territory unassigned." },
  { id: "a63", name: "Eritrean Airlines", tier: "Tier 3", region: "East Africa", country: "Eritrea", ownerId: "r0", notes: "PDF harvest: MONITOR — virtually zero active capacity (B737 wet-lease only, 0-1 a/c). Asmara served mainly by Ethiopian, EgyptAir, FlyDubai. Watch for reactivation, no near-term engagement." },
  { id: "a64", name: "Daallo Airlines", tier: "Tier 3", region: "East Africa", country: "Somalia", ownerId: "r0", notes: "PDF harvest: MONITOR — minimal activity (B737 Classic x1-2), fragmented ecosystem, wet-leases dominant. No near-term structured engagement." },
  { id: "a65", name: "Jubba Airways", tier: "Tier 3", region: "East Africa", country: "Somalia", ownerId: "r0", notes: "PDF harvest: MONITOR — minimal activity (B737 Classic + ATR, ~2 a/c), short-term wet-lease dominated." },
  { id: "a66", name: "South Sudan Supreme Airlines", tier: "Tier 3", region: "East Africa", country: "South Sudan", ownerId: "r0", notes: "PDF harvest: MONITOR — domestic hops from Juba only (Antonov / older turboprops, 1-2 a/c). Country reliant on UN charters and regional carriers for international access." },
  { id: "a67", name: "Air Burundi", tier: "Tier 3", region: "East Africa", country: "Burundi", ownerId: "r0", notes: "PDF harvest: MONITOR — grounded for several years, no active aircraft, no reactivation signal. Market served by Brussels Airlines, Kenya Airways, Ethiopian." },
  { id: "a68", name: "Air Côte d'Ivoire", tier: "Tier 1", region: "West Africa", country: "Côte d'Ivoire", ownerId: "b4", notes: "PDF harvest: In Active Pipeline. VALIDATED — first A330-900neo delivered Sep 2025, Paris route launched Oct 2025 (14+ a/c: A319 x5, A320 x3, A330-900neo x2, Q400 x4). Francophone West Africa gateway carrier, financial health Stable." },
  { id: "a69", name: "Air Senegal", tier: "Tier 3", region: "West Africa", country: "Senegal", ownerId: "b4", notes: "PDF harvest: VALIDATED — A330-900neo fleet RETURNED Apr 2026 (Bpifrance debt recovery), exited long-haul entirely. Now narrowbody/turboprop only (A321, A319, ATR 72-600, 5-7 a/c). Financial health Stressed — approach with realistic payment terms." },
  { id: "a70", name: "Africa World Airlines", tier: "Tier 2", region: "West Africa", country: "Ghana", ownerId: "b4", notes: "PDF harvest (★ added via research): Ghana's leading private carrier (ERJ-145LR / Q400, ~8 a/c), considering upgauge from E145. Domestic + regional network (Abidjan, Lagos, Ouagadougou). Cold BDM approach — financial health Stable." },
  { id: "a71", name: "Camair-Co", tier: "Tier 3", region: "West Africa", country: "Cameroon", ownerId: "b4", notes: "PDF harvest: VALIDATED — never profitable, $204M total debt, financial health Critical. New B737-800 added 2025, targeting 14 a/c by 2028. Francophone Central/West Africa gateway — structured payment terms essential." },
  { id: "a72", name: "Transair Senegal", tier: "Tier 3", region: "West Africa", country: "Senegal", ownerId: "b4", notes: "PDF harvest: small regional operator complementary to Air Senegal (ERJ-145 / Beechcraft, ~4 a/c). Domestic + tight West Africa circuits." },
  { id: "a73", name: "Cabo Verde Airlines (TACV)", tier: "Tier 3", region: "West Africa", country: "Cape Verde", ownerId: "b4", notes: "PDF harvest: Atlantic routes (Lisbon, Brazil, Boston) on B737-700/800NG (2 a/c). EU safety documentation requirements apply. Financial health Stressed, limited procurement depth." },
  { id: "a74", name: "BestFly Cabo Verde", tier: "Tier 3", region: "West Africa", country: "Cape Verde", ownerId: "b4", notes: "PDF harvest: high-frequency inter-island operator (ATR 72 x2). Small-scale consumables opportunity only." },
  { id: "a75", name: "Sky Mali", tier: "Tier 3", region: "West Africa", country: "Mali", ownerId: "b4", notes: "PDF harvest: security-sensitive domestic routes (B737-500, ERJ-145, x2), Bamako-north connections. Limited external supplier access." },
  { id: "a76", name: "Air Burkina", tier: "Tier 3", region: "West Africa", country: "Burkina Faso", ownerId: "b4", notes: "PDF harvest: wet-lease-stabilised operations (E190, ERJ-145, 2-3 a/c). Security situation limits growth; E190 + ERJ fleet fits repair opportunity." },
  { id: "a77", name: "Air Sierra Leone", tier: "Tier 3", region: "West Africa", country: "Sierra Leone", ownerId: "b4", notes: "PDF harvest: minimal activity, single wet-leased B737 for basic Freetown connectivity. Limited structured procurement." },
  { id: "a78", name: "Niger Airlines", tier: "Tier 3", region: "West Africa", country: "Niger", ownerId: "b4", notes: "PDF harvest: single ATR 72 serving domestic interior, highly reliant on regional carriers for international access." },
  { id: "a79", name: "Gambia Blue Air", tier: "Tier 3", region: "West Africa", country: "Gambia", ownerId: "r0", notes: "PDF harvest: MONITOR — newly emergent startup, launching, no persistent fleet yet. Watch for establishment." },
  { id: "a80", name: "Guinea Airlines", tier: "Tier 3", region: "West Africa", country: "Guinea", ownerId: "r0", notes: "PDF harvest: MONITOR — grounded/inactive, no active aircraft. Airspace dominated by surrounding West African carriers; ET's West Africa area manager covers Conakry." },
  { id: "a81", name: "Lone Star Air", tier: "Tier 3", region: "West Africa", country: "Liberia", ownerId: "r0", notes: "PDF harvest: MONITOR — minimal/inactive, no organic fleet, reliant on regional hub traffic." },
  { id: "a82", name: "Benin Airlines", tier: "Tier 3", region: "West Africa", country: "Benin", ownerId: "r0", notes: "PDF harvest: MONITOR — niche charter only (Cessna Caravan / light turboprop, x1), no structured procurement depth." },
  { id: "a83", name: "Proflight Zambia", tier: "Tier 3", region: "Southern Africa", country: "Zambia", ownerId: "b5", notes: "PDF harvest: domestic/mine-site dominant operator (CRJ-100/200, Jetstream, ~5 a/c). CRJ fleet fits Oshino opportunity. Financial health Stable." },
  { id: "a84", name: "Fastjet Zimbabwe", tier: "Tier 3", region: "Southern Africa", country: "Zimbabwe", ownerId: "b5", notes: "PDF harvest: VALIDATED — IOSA renewal May 2026, 10th anniversary Oct 2025. Harare-JNB key route. Aging fleet (EMB 120 Brasilia, ERJ, ~14 a/c, avg ~21yr) = ongoing component turnover opportunity." },
  { id: "a85", name: "FlyNamibia", tier: "Tier 2", region: "Southern Africa", country: "Namibia", ownerId: "b5", notes: "PDF harvest: de facto flag carrier post-Air Namibia liquidation, Airlink structural alignment. ERJ-145 fleet (4-5 a/c) fits Oshino + repair. Financial health Stable." },
  { id: "a86", name: "Air Botswana", tier: "Tier 2", region: "Southern Africa", country: "Botswana", ownerId: "b5", notes: "PDF harvest: mining and tourism routes, small but stable (ATR 72-600 x2, ERJ-170 x1). Coverage via Johannesburg BDM." },
  { id: "a87", name: "Air Zimbabwe", tier: "Tier 3", region: "Southern Africa", country: "Zimbabwe", ownerId: "b5", notes: "PDF harvest: MONITOR — VALIDATED effectively grounded: B737-200 last flew Aug 2025, ERJs parked, B767 grounded. $775M turnaround plan announced Jan 2026 — watch for fleet renewal progress before engaging." },
  { id: "a88", name: "TAAG Angola Airlines", tier: "Tier 1", region: "Southern Africa", country: "Angola", ownerId: "b5", notes: "PDF harvest: In Active Pipeline. VALIDATED — major fleet transition underway: 6 A220-300 delivered by early 2026 with 10+ more on order, phasing out B777-200/300ER for incoming B787-10. USD + advance payment/LC required. Financial health Moderate." },
  { id: "a89", name: "Air Congo", tier: "Tier 2", region: "Central Africa", country: "DR Congo", ownerId: "r0", notes: "PDF harvest: VALIDATED — rapid rise with ongoing ATR deliveries (May 2026), positioning as DRC's primary national carrier with European route ambitions. Fast-moving target. NOTE: no BD currently covers Central Africa — territory gap, needs assignment." },
  { id: "a90", name: "Congo Airways", tier: "Tier 3", region: "Central Africa", country: "DR Congo", ownerId: "r0", notes: "PDF harvest: MONITOR — VALIDATED largely grounded 2024-2026 (A320, Q400, 0-2 a/c intermittent). Air Congo emerging as the primary DRC carrier instead. NOTE: Central Africa territory gap." },
  { id: "a91", name: "Compagnie Africaine d'Aviation (CAA)", tier: "Tier 3", region: "Central Africa", country: "DR Congo", ownerId: "r0", notes: "PDF harvest: vital cross-jungle domestic transit operator (A320, ATR 72, ~5 a/c). A320 fits Anjou/Oshino opportunity. NOTE: Central Africa territory gap." },
  { id: "a92", name: "Trans Air Congo", tier: "Tier 3", region: "Central Africa", country: "Republic of Congo", ownerId: "r0", notes: "PDF harvest: main domestic trunk operator (B737-300/500 Classic, ~4 a/c) — Classic B737 fits Oshino legacy lamp types. NOTE: Central Africa territory gap." },
  { id: "a93", name: "Equaflight / Canadian Airways Congo", tier: "Tier 3", region: "Central Africa", country: "Republic of Congo", ownerId: "r0", notes: "PDF harvest: niche regional turboprop operator in Brazzaville (ATR 42/72, 3-5 a/c). NOTE: Central Africa territory gap." },
  { id: "a94", name: "AfriJet Business Air", tier: "Tier 2", region: "Central Africa", country: "Gabon", ownerId: "r0", notes: "PDF harvest: premium corporate/regional connector in the Central African oil block (ATR 42-500, ATR 72-600, ~6 a/c). Efficient and consistent operator. NOTE: Central Africa territory gap." },
  { id: "a95", name: "Fly Gabon", tier: "Tier 3", region: "Central Africa", country: "Gabon", ownerId: "r0", notes: "PDF harvest: state-backed domestic restoration effort, small-scale (ATR, ~2-3 a/c). NOTE: Central Africa territory gap." },
  { id: "a96", name: "CEIBA Intercontinental", tier: "Tier 3", region: "Central Africa", country: "Equatorial Guinea", ownerId: "r0", notes: "PDF harvest: oil-sector supported (B737-800, ATR 42/72, B777 VIP, ~4 a/c). VIP B777 fits Oshino opportunity. Limited public procurement visibility. NOTE: Central Africa territory gap." },
  { id: "a97", name: "Cronos Airlines", tier: "Tier 3", region: "Central Africa", country: "Equatorial Guinea", ownerId: "r0", notes: "PDF harvest: regional jet niche operator (ERJ-145 x2), small but consistent. NOTE: Central Africa territory gap." },
  { id: "a98", name: "Tchadia Airlines", tier: "Tier 3", region: "Central Africa", country: "Chad", ownerId: "r0", notes: "PDF harvest: MONITOR — suspended, no active aircraft. N'Djamena served by charter operators and major regional carriers. NOTE: Central Africa territory gap." },
  { id: "a99", name: "Afriqiyah Airways", tier: "Tier 2", region: "North Africa", country: "Libya", ownerId: "r0", notes: "PDF harvest: VALIDATED — counterfeit parts scandal 2025 (10 officials detained), most fleet grounded mid-2025, partial recovery Oct 2025 (A319/A320/A330, ~8 a/c). Financial health Critical. Libya planning a new consolidated national carrier (Libyan United Airlines) — watch that transition closely before committing BD effort here. Territory unassigned — North Africa BD to confirm." },
  { id: "a100", name: "Libyan Airlines", tier: "Tier 2", region: "North Africa", country: "Libya", ownerId: "r0", notes: "PDF harvest: limited operations amid political instability (A320, A330-200, ~5 a/c). Approach once the Libyan United Airlines consolidation clarifies. Territory unassigned." },
  { id: "a101", name: "Libyan United Airlines", tier: "Tier 3", region: "North Africa", country: "Libya", ownerId: "r0", notes: "PDF harvest: MONITOR — VALIDATED Libya is establishing this as a new national carrier to consolidate/replace Afriqiyah + Libyan Airlines, launching 2026. Fleet not yet announced — watch for the announcement before engaging. Territory unassigned." },
  { id: "a102", name: "Libyan Wings / Buraq Air", tier: "Tier 3", region: "North Africa", country: "Libya", ownerId: "r0", notes: "PDF harvest: niche private operators amid political instability (B737 NG, A319, 3-5 a/c). Territory unassigned." },
  { id: "a103", name: "Sudan Airways", tier: "Tier 3", region: "North Africa", country: "Sudan", ownerId: "r0", notes: "PDF harvest: ongoing conflict severely disrupts operations, Khartoum hub compromised (A320, B737-800, ~2 a/c). Financial health Critical — approach only if stability improves. Territory unassigned." },
  { id: "a104", name: "Tarco Aviation / Badr Airlines", tier: "Tier 3", region: "North Africa", country: "Sudan", ownerId: "r0", notes: "PDF harvest: primary private lifelines out of Port Sudan (B737 Classic + NG, ~15 a/c). B737 fleet fits Oshino opportunity if access becomes possible. Territory unassigned." },
  { id: "a105", name: "Madagascar Airlines", tier: "Tier 3", region: "Southern Africa", country: "Madagascar", ownerId: "b5", notes: "PDF harvest: VALIDATED — Phénix 2030 plan (World Bank backed), new ATR72 delivered Apr 2025, targeting 7 a/c by 2027, standardising on ATR72-600 (currently ATR 72-500 x5, ATR72-600 x1, DHC-6). Financial health Recovering." },
  { id: "a106", name: "Air Seychelles", tier: "Tier 2", region: "Southern Africa", country: "Seychelles", ownerId: "b5", notes: "PDF harvest: JNB + Mumbai routes on A320neo (x2), 5 Twin Otters for island integration. Financial health Stable." },
  { id: "a107", name: "Air Austral", tier: "Tier 3", region: "Southern Africa", country: "Réunion", ownerId: "b5", notes: "PDF harvest (★ added via research): French overseas territory carrier (B777-300ER, B737-800, ATR 72, ~8 a/c). Approach via Johannesburg coverage. Financial health Recovering." },
  { id: "a108", name: "Eswatini Air", tier: "Tier 3", region: "Southern Africa", country: "Eswatini", ownerId: "b5", notes: "PDF harvest: regional schedules to JNB, Durban, Harare (ERJ-145, x2). Small but consistent. Financial health Stable." },
  { id: "a109", name: "R-Komor / Int'Air Îles", tier: "Tier 3", region: "Southern Africa", country: "Comoros", ownerId: "b5", notes: "PDF harvest: island commutes only (Let L-410, regional turboprops, 1-2 a/c). Very limited commercial depth." },
];

/* BD team from the official region sheet */
const emailOf = (name) => name.trim().toLowerCase().replace(/[^a-z ]/g, "").split(/\s+/).join(".") + "@banner.aero";
const SEED_USERS = [
  { id: "r0", name: "Zelealem M.J.", role: "Area Director", region: "", email: "zelealem.mammo@banner.aero", reportsTo: "u2", pin: "1234" },
  { id: "b1", name: "Ahmed Elshahawy", role: "Territory Manager (BD)", region: "North Africa", email: emailOf("Ahmed Elshahawy"), reportsTo: "r0", pin: "1234" },
  { id: "b2", name: "Ahmed Youssry", role: "Territory Manager (BD)", region: "Middle East", email: emailOf("Ahmed Youssry"), reportsTo: "r0", pin: "1234" },
  { id: "b3", name: "Hazem Abdelhamid", role: "Territory Manager (BD)", region: "North Africa / Gulf", email: emailOf("Hazem Abdelhamid"), reportsTo: "r0", pin: "1234" },
  { id: "b4", name: "Isaac Omotayo", role: "Territory Manager (BD)", region: "West Africa", email: emailOf("Isaac Omotayo"), reportsTo: "r0", pin: "1234" },
  { id: "b5", name: "Jacques Brittz", role: "Territory Manager (BD)", region: "Southern Africa", email: emailOf("Jacques Brittz"), reportsTo: "r0", pin: "1234" },
  { id: "b6", name: "Mahdi Sadiq", role: "Territory Manager (BD)", region: "North Africa", email: emailOf("Mahdi Sadiq"), reportsTo: "r0", pin: "1234" },
  { id: "b7", name: "Mohamed Hemissi", role: "Territory Manager (BD)", region: "North Africa", email: emailOf("Mohamed Hemissi"), reportsTo: "r0", pin: "1234" },
  { id: "b8", name: "Wambui Mureithi", role: "Territory Manager (BD)", region: "East Africa", email: emailOf("Wambui Mureithi"), reportsTo: "r0", pin: "1234" },
  { id: "u2", name: "Mikhail Shchadrov", role: "VP of Business Development", region: "HQ", email: "mikhail.shchadrov@bai-inc.eu", phone: "+1-213-320-7877", ext: "7001", address: "2252 Hayes St, Hollywood, FL, 33020", website: "www.banner.aero", reportsTo: "u3", pin: "1234" },
  { id: "u3", name: "Renat Deushev", role: "CEO", region: "USA · San Francisco", email: "renat.deushev@banner.aero", address: "San Francisco, CA, USA", department: "BANNER/BANNER", reportsTo: "u4", pin: "1234" },
  { id: "u4", name: "Ilya Muchnik", role: "President", region: "HQ / EU", email: "ilia.muchnick@bai-inc.eu", reportsTo: "", pin: "1234" },
  { id: "u5", name: "Analyst", role: "Analyst", region: "", email: "analyst@banner.aero", reportsTo: "u3", pin: "1234" },
  { id: "u6", name: "Ilya Gromyko", role: "Operations", title: "Director of Operations/Customer Support", department: "BANNER/Operations/BANNER", region: "HQ", email: "ilya.gromyko@banner.aero", reportsTo: "u3", pin: "1234" },
  { id: "u7", name: "Aleksandra Lapitskaya", role: "CFO", title: "Chief Financial Officer", department: "ADMIN/FIN", region: "Serbia · Niš", address: "Niš, Serbia", workHours: "18:00 - 03:00 CET", email: "aleksandra.lapitskaya@banner.aero", reportsTo: "u3", pin: "1234" },
  /* v43: BAI HQ Purchasing — internal procurement contact for OEM/vendor questions. */
  { id: "u8", name: "James Jacobs", role: "Purchasing Director", title: "Purchasing Director", department: "BANNER/BANNER", region: "USA · Nashville", address: "Nashville, TN, USA", email: "jim.jacobs@banner.aero", reportsTo: "u3", pin: "1234" },
  /* v45: BAI HQ Finance team — Aleksandra's 4 direct reports. */
  { id: "u9",  name: "Natalya Gorohova",  role: "Finance", title: "Accountant",                             department: "ADMIN/FIN", email: "natalya.gorohova@banner.aero",   reportsTo: "u7", pin: "1234" },
  { id: "u10", name: "Yulia Titorenko",   role: "Finance", title: "Accountant",                             department: "ADMIN/FIN", email: "yulia.titorenko@banner.aero",    reportsTo: "u7", pin: "1234" },
  { id: "u11", name: "Ana Milovanovic",   role: "Finance", title: "Bookkeeping Assistant",                  department: "ADMIN/FIN", region: "Serbia · Leskovac", address: "Leskovac, Serbia", email: "ana.milovanovic@banner.aero",    reportsTo: "u7", pin: "1234" },
  { id: "u12", name: "Inga Ilmitova",     role: "Finance", title: "Head of Operating Activity Accounting", department: "ADMIN/FIN", email: "inga.ilmitova@banner.aero",       reportsTo: "u7", pin: "1234" },
  /* v62: BAI HQ HR team. Ekaterina is the primary HR Admin; Darya,
     Veronika, and Daria K. carry the same role. Diana serves as
     Executive Assistant (seated as Analyst — nearest existing role),
     Vladislav as Administrative Manager Operations (Operations role). */
  { id: "u13", name: "Ekaterina Semushkina", role: "HR Admin", title: "Head of HR",                            department: "ADMIN/HR", email: "ekaterina.semushkina@banner.aero", reportsTo: "u3", pin: "1234" },
  { id: "u14", name: "Darya Sahno",           role: "HR Admin", title: "HR Manager / HR Recruiting",            department: "ADMIN/HR", email: "darya.sahno@banner.aero",         reportsTo: "u13", pin: "1234" },
  { id: "u15", name: "Veronika Borisova",     role: "HR Admin", title: "HR Manager / HR Recruiting",            department: "ADMIN/HR", email: "veronika.borisova@banner.aero",   reportsTo: "u13", pin: "1234" },
  { id: "u16", name: "Daria Konareva",        role: "HR Admin", title: "HR Processes",                          department: "ADMIN/HR", email: "daria.konareva@banner.aero",      reportsTo: "u13", pin: "1234" },
  { id: "u17", name: "Diana Krasovskaia",     role: "Analyst",  title: "Executive Assistant",                   department: "ADMIN",     email: "diana.krasovskaia@banner.aero",   reportsTo: "u4", pin: "1234" },
  { id: "u18", name: "Vladislav Dobrovolskiy", role: "Operations", title: "Administrative Manager, Operations", department: "BANNER/Operations", email: "vladislav.dobrovolskiy@banner.aero", reportsTo: "u3", pin: "1234" },
  /* v38: BAI HQ Product Managers — sign in to approve quotes for their line(s). v39: report to CEO.
     v40: pm_ilia removed — Ilya Muchnik is President (u4), not a Product Manager.
     v41: pm_renat removed — Renat Deushev is CEO (u3), not a Product Manager.
     v42: pm_ilya removed — Ilya Gromyko is Director of Ops/Customer Support (u6), not a Product Manager. */
  { id: "pm_igor",  name: "Igor Vynogradov",  role: "Product Manager", title: "Product Manager", department: "BANNER/Operations/BANNER", region: "Ukraine · Kiev", address: "Kiev, Ukraine", workHours: "18:00 - 03:00 Kiev local", email: "igor.vynogradov@banner.aero",  reportsTo: "u3", pin: "1234", productLines: ["Repair Management"] },
];

/* v35 -> v36: industryContacts — relationships that don't belong to any
   customer account (OEM execs, advisors, competitive intel), seeded with
   the 3 people from the NetworkIntel doc that had no account home.
   NOTE: Must be declared BEFORE SEED, since SEED reads it directly.
   v38: reverted to only external contacts. The 4 BAI HQ product managers
   previously staged here in v37 are now Users (they log in and approve). */
const SEED_INDUSTRY_CONTACTS = [
  { id: "ic1", name: "Henok Teferra Shawl", title: "Managing Director, Africa", company: "The Boeing Company", relationship: "Personal Contact", notes: "Based Addis Ababa. Ex-ET senior leadership, ex-CEO ASKY (predecessor to Ahadu Simachew), ex-Ethiopian Ambassador to France/UNESCO. Relationship node for all Boeing-operator relationships continent-wide — relevant for any Boeing-platform positioning." },
  { id: "ic2", name: "Tewolde Gebremariam", title: "Senior Strategic Advisor", company: "Delta Air Lines / TGM Advisory Services LLC", relationship: "Business Contact", notes: "Group CEO Ethiopian Airlines 2011–2022 (grew ET $1B→$4.5B revenue, 33→130 aircraft). Architect of ET's pan-African equity model (ASKY, Zambia, Malawi) — the network Banner's BD strategy is built on. Relationships with heads of state and airline CEOs across Africa remain intact post-retirement." },
  { id: "ic3", name: "Elias Dimitri", title: "VP, Flight Solutions Group (FSG) — Sub-Saharan Africa", company: "GA Telesis", relationship: "Competitive Intel", notes: "30+ yr ET alumnus (ex-Director Fleet & Network Planning). Appointed Jan 2026 as GA Telesis' formal SSA entry point (6th global region) — building an independent aftermarket parts/services platform using the same ET alumni network Banner relies on. DIRECT COMPETITIVE THREAT — track GA Telesis' SSA moves through this relationship." },
  /* v63: harvested from the Oshino-Banner marketing deck (Oshino_Banner_1_1.pdf) —
     Oshino's own sales/BD contact, the factory-side counterpart for pricing,
     cross-reference confirmations, and PMA/EASA documentation requests. */
  { id: "ic4", name: "Edie Muldoon", title: "Sales and Business Development Manager", company: "Oshino Lamps (Aircraft Lighting)", relationship: "Business Contact", notes: "Supplier-side counterpart at Oshino. edie.muldoon@oshinolamps.com · mobile 631-335-1952 · 47550 Avante Dr, Wixom, MI 48393. Route factory-level questions here: cross-reference confirmations beyond the master DB, FAA-PMA/STC & EASA documentation on LED replacements, custom/obsolete lamp sourcing, and volume pricing beyond the 2026 Top-100 sheet." },
];

const SEED = {
  users: SEED_USERS,
  settings: { monthlyQuota: 300000, currentUserId: "", thresholds: DEFAULT_THRESHOLDS, termsMatrix: DEFAULT_TERMS_MATRIX, stageProb: { ...STAGE_PROB }, annualTarget: 3500000, repQuotas: {} },
  catalog: SEED_CATALOG,
  quotes: [
    {
      id: "q1", number: "Q-2026-001", accountId: "a4", oppId: "d1", ownerId: "r0",
      lines: [{ itemId: "n3", qty: 12, unitPrice: 950, cond: "NE", leadTime: "Stock" }],
      discountPct: 12, paymentTerms: "Net 45 days", incoterm: "EXW Hollywood, FL", attention: "Kidus Melkamu", customerRef: "JM-RFQ-2026-114", status: "Pending Approval",
      chain: ["Area Director", "VP of Business Development"], approvals: [{ role: "Area Director", decision: "Approved", byName: "Zelealem M.J.", date: today(), comment: "Fleet-wide GREEN90 retrofit; bulk tier applied." }],
      createdAt: today(), rfqDate: today(), sentAt: "", notes: "Sample: 12× GREEN90 lithium-free ULBs at bulk price, 12% discount — awaiting COO.",
    },
  ],
  leads: [
    { id: "l1", accountId: "a37", contactId: "", contactName: "", title: "", source: "Event / Conference", product: "Oshino Lamps", est: 25000, status: "Unqualified", rank: "Hot", ownerId: "b4", notes: "Met at industry event — Pioneer Airlines, Embraer operator.", createdAt: today() },
  ],
  accounts: SEED_ACCOUNTS,
  contacts: [
    { id: "c1", name: "Daniel Demeke", title: "MD, Ethiopian MRO", accountId: "a1", email: "", phone: "", notes: "Key door for Vogt PMA + Repair Mgmt. | ANCHOR RELATIONSHIP — Personal Contact. Sole approval authority for new supplier qualification at ET (MD-MRO); oversees 6 directors + the MRO Procurement Wing. Submit approved-supplier package here first: FAA/EASA certs, quality manual, catalogue, references, financial capability statement." },
    { id: "c2", name: "Kidus Melkamu", title: "CTO", accountId: "a4", email: "", phone: "", notes: "Technical decision-maker at Jambojet. | Personal Contact — personal friend, met May 2026. CRITICAL ENTRY POINT: Banner not yet an approved supplier at Jambojet. Has personal access to MRO directors and procurement heads continent-wide (ex-ET, ex-ASKY)." },
    { id: "c3", name: "Fitsum Abadi", title: "Director of Cargo", accountId: "a3", email: "", phone: "", notes: "Kenya Airways relationship. | Full name: Fitsum Abadi Gebrehawaria. Personal Contact — 23yr ET alumnus (ex-MD Ethiopian Cargo & Logistics). Not the primary procurement route (Cargo, not Technical/MRO) but strongest personal network into KQ's C-suite for warm introductions." },
    { id: "c4", name: "Ahadu Simachew", title: "CEO", accountId: "a10", email: "", phone: "", notes: "ASKY executive sponsor. | 2nd degree — Personal Friend intro via Hailemelekot Mamo (VP, ET Group). Ex-Malawi Airlines CEO (peer bond with Hailemelekot). ASKY: 15 B737 across 24 cities/21 countries, ET holds 40% equity. Unlocks the Lomé MRO hub build ($100M, 2027 groundbreaking) and Ahadu's West Africa peer network." },
    { id: uid(), name: "Lemma Yadecha Gudeta", title: "Group Chief Commercial Officer (CCO)", accountId: "a1", email: "", phone: "", notes: "Personal Contact — college classmate. Highest-level personal access at ET; widely seen as leading internal candidate for Group CEO succession. Not a procurement entry — a strategic relationship for framework-level discussions (JV supply, preferred-supplier agreements)." },
    { id: uid(), name: "Adamu Tadele Belay", title: "Group Chief Financial Officer (CFO)", accountId: "a1", email: "", phone: "", notes: "Business Contact. Ultimate credit/financial sign-off for large framework deals — advance payment / LC structuring, consignment stock terms. Engage once a framework agreement is being negotiated." },
    { id: uid(), name: "Getinet Tadesse", title: "Group Chief Information Officer (CIO)", accountId: "a1", email: "", phone: "", notes: "Business Contact. Relevant if pursuing digital supplier integration — Repair Ops Portal, AOG ticketing, inventory API. SITA Council member. Lower near-term BD priority." },
    { id: uid(), name: "Samson Arega Bekele", title: "Group VP Customer Experience", accountId: "a1", email: "", phone: "", notes: "Business Contact. Cabin retrofit sign-off (Anjou seat belts, Oshino LED cabin lighting) routes through CX for passenger-facing upgrades — secondary to the MRO/Technical procurement path." },
    { id: uid(), name: "Hailemelekot Mamo", title: "VP — ET Holiday, Digital Sales & GCIC", accountId: "a1", email: "", phone: "", notes: "Personal — Family Friend. PRIMARY VALUE: gateway to Ahadu Simachew (CEO ASKY) — both are former Malawi Airlines CEOs, direct peer bond. Chain: Zelealem → Hailemelekot → Ahadu. Month-1 priority: arrange this introduction, it unlocks the whole West Africa strategy." },
    { id: uid(), name: "Firiehiwot Mekonnen", title: "Country Manager, Nigeria", accountId: "a1", email: "", phone: "", notes: "Business Contact, based Lagos. URGENT — gateway to Air Peace's new 7-bay MRO facility fit-out (time-critical, decisions being made now). Also connects to ASKY (ET 40% stake) and Nigerian NAMA/NCAA." },
    { id: uid(), name: "Gemechis Tujuba", title: "MD, Ethiopian Ground Services", accountId: "a1", email: "", phone: "", notes: "Personal Contact. Secondary procurement path (separate from MRO) for GSE consumables and lavatory accessories (VOGT pool). Confirm whether Ground Services has independent procurement authority for lav accessories." },
    { id: uid(), name: "Ms. Mekdes", title: "Head, MRO Procurement Wing", accountId: "a1", email: "", phone: "", notes: "Personal Business Contact, reports to Daniel Demeke. OPERATIONAL GATE after MD-MRO approval — oversees 4 category managers. Map Banner's lines before the meeting: cabin/safety = Anjou/Oshino, avionics/recorders = Novega, lavatory = VOGT, repair services = Calibration." },
    { id: uid(), name: "Telila Deressa Gutema", title: "Director, Aircraft Maintenance Technician School", accountId: "a1", email: "", phone: "", notes: "Personal Contact. Secondary BD relevance — trains technicians seeded across African carriers via the ET alumni network; useful intel source on which carriers are ET-trained (= warm BD targets). Explore calibration-service training endorsement." },
  { id: "c5", name: "Amr Adel", title: "Stock Control Deputy Manager", accountId: "a5", email: "amradel@egyptair.com", phone: "+20 100 173 4124", notes: "EgyptAir Maintenance and Engineering. Office: +20 2 2265 1000 ext. 85412. Fax: +202 2681 814. URL: www.egyptair.com. Procurement-side contact — Stock Control. Key account contact for spare parts and materials engagement." },
  { id: "c6", name: "Misgana Tamyalew", title: "Procurement Supervisor", accountId: "a7", email: "", phone: "", notes: "Air Peace Limited, Nigeria. Key procurement contact for spare parts and materials at Air Peace. Seeded from Zelealem field contact list." },
  { id: "c7", name: "Firaol Tulema Gudeta", title: "Senior Aviation Procurement | Aircraft Spare Parts | Sales & Business Development", accountId: "a1", email: "", phone: "", notes: "Ethiopian Airlines. LinkedIn: https://www.linkedin.com/in/firaol-tulema-gudeta-1a4442308/ — Senior procurement and BD professional covering spare parts and sales. Cross-functional role bridging procurement and BD." },
  ],
  deals: [
    { id: "d1", name: "Q400 fleet ULB + lamp programme", accountId: "a4", ownerId: "r0", lines: [{ product: "Novega ULBs", value: 11400 }, { product: "Oshino Lamps", value: 34000 }], stage: "Quote / RFQ", prob: 60, forecastCat: "Upside", closeDate: "2026-09-30", notes: "GREEN90 retrofit + lamp consumables. Quote Q-2026-001 issued.", createdAt: "2026-07-01", lastTouch: today(), closedAt: "", meetingNotes: [], agreement: null, stageHistory: [] },
    { id: "d2", name: "PMA parts evaluation", accountId: "a1", ownerId: "r0", lines: [{ product: "Vogt PMA Parts", value: 250000 }, { product: "Repair Management", value: 40000 }], stage: "Meeting Held", prob: 40, forecastCat: "Pipeline", closeDate: "2026-11-30", notes: "Lav system PMAs (VA-2540 family) + repair pilot. AFRAA follow-up.", createdAt: "2026-07-01", lastTouch: today(), closedAt: "", meetingNotes: [], agreement: null, stageHistory: [] },
    { id: "d3", name: "Component repair pilot", accountId: "a3", ownerId: "b8", lines: [{ product: "Repair Management", value: 120000 }], stage: "Prospect", prob: 10, forecastCat: "Pipeline", closeDate: "2026-10-31", notes: "Position ahead of Aviation Africa Summit (Sep, Nairobi).", createdAt: "2026-07-01", lastTouch: today(), closedAt: "", meetingNotes: [], agreement: null, stageHistory: [] },
    { id: "d4", name: "Anjou cabin belt refresh", accountId: "a8", ownerId: "b5", lines: [{ product: "Anjou Seat Belts", value: 60000 }], stage: "Prospect", prob: 10, forecastCat: "Pipeline", closeDate: "2026-12-15", notes: "349/353 belts — SB route, ~2-4 wk lead. Tie to cabin refurb cycle.", createdAt: "2026-07-01", lastTouch: today(), closedAt: "", meetingNotes: [], agreement: null, stageHistory: [] },
    { id: "d5", name: "Oshino lamp starter order", accountId: "a7", ownerId: "r0", lines: [{ product: "Oshino Lamps", value: 35000 }], stage: "Contacted", prob: 20, forecastCat: "Pipeline", closeDate: "2026-10-15", notes: "Air Peace — interim coverage account.", createdAt: "2026-07-01", lastTouch: today(), closedAt: "", meetingNotes: [], agreement: null, stageHistory: [] },
  ],
  activities: [
    { id: "t1", text: "Confirm meetings for Aviation Africa Summit (Nairobi, Sep 2026)", accountId: "", due: "2026-08-01", done: false },
    { id: "t2", text: "Send Vogt PMA technical pack (VA-2540 family) to Ethiopian MRO", accountId: "a1", due: "2026-07-10", done: false },
    { id: "t3", text: "Book AFRAA 58th AGA travel (Libreville, Nov 2026)", accountId: "", due: "2026-09-15", done: false },
    { id: "t4", text: "Confirm Novega ULB commission rate with BAI (not in June memo)", accountId: "", due: "2026-07-15", done: false },
  ],
  interactions: [
  { id: "int_egy1", accountId: "a5", type: "Meeting", date: "2026-06-21", summary: "Meeting at EgyptAir airside facility — Technical Services Director and Base Maintenance Director. Presented Banner; positive reception. Next step: material director.", actorId: "b2" },
  { id: "int_egy2", accountId: "a5", type: "Meeting", date: "2026-07-05", summary: "Meeting with Material Director and team. Challenging session — EgyptAir internal policy prioritises OEM-first purchasing; restricted procurement rules limit aftermarket engagement. Agreed to work closely to find common ground. Customer requested Banner capabilities deck, stock lists, and full supporting documentation.", actorId: "b2" },
  { id: "int_egy3", accountId: "a5", type: "Email", date: "2026-07-09", summary: "Sent all requested documentation (capabilities, stock lists, supporting docs). Awaiting reply.", actorId: "b2" },
  { id: "int_jac1", accountId: "a24", type: "Meeting", date: "2026-06-01", summary: "Introduced Banner to JAC (June 2026). Enrolled as approved supplier.", actorId: "b2" },
  { id: "int_jac2", accountId: "a24", type: "Note", date: "2026-07-05", summary: "PO received and in progress. Conditional approval confirmed.", actorId: "b2" },
  { id: "int_skyv1", accountId: "a110", type: "Meeting", date: "2026-06-01", summary: "Meeting with Procurement Manager — presented Banner portfolio. Supplier questionnaire received, completed and returned. RFQs received and work in progress.", actorId: "b2" },
  ],
  payouts: [],
  aircraft: [
    { id: "ac1", accountId: "a4", type: "DHC-8 Q400", reg: "5Y-JXA", msn: "", deliveryYear: "", engine: "PW150A", status: "Active", notes: "Sample record — verify against Jambojet fleet list" },
  ],
  aogCases: [],
  industryContacts: SEED_INDUSTRY_CONTACTS,
  auditLog: [], /* v62: append-only ledger of soft-destructive actions (void/deactivate/reactivate). Never edited via UI; entries land via the void/deactivate handlers only. */
};
/* Accounts named on banner.aero's public customer map (Africa section) */
const WEB_CUSTOMERS = ["a1", "a3", "a4", "a5", "a6", "a7", "a13", "a21", "a27", "a28", "a29", "a36", "a37", "a39", "a47", "a49", "a50", "a52", "a53"];
/* fold indicative fleets + website-customer flags into seed accounts */
SEED.accounts = SEED.accounts.map((a) => ({ fleet: FLEET_SEED[a.id] || [], webCustomer: WEB_CUSTOMERS.includes(a.id), revenue: REVENUE_SEED[a.id] || null, ...a, ownerId: a.ownerId || "r0" }));
/* v69: initial approval status is DERIVED from evidence, not invented:
   an account Banner has actually invoiced, or that transacts on
   store.banner.aero, is factually an approved customer. Everyone else
   starts "Not submitted" — the Area Director moves them through Due
   diligence -> Banner approved from the Accounts tab as it happens. */
SEED.accounts = SEED.accounts.map((a) => ({
  ...a,
  approvalStatus: a.approvalStatus || (((a.revenue?.total || 0) > 0 || a.webCustomer) ? "Banner approved" : "Not submitted"),
}));
SEED.catalog = SEED.catalog.map((p) => (V12_CAT_ATA[p.id] ? { ...p, ...V12_CAT_ATA[p.id] } : p));
SEED.deals = SEED.deals.map((d) => ({ ...d, stageHistory: (d.stageHistory && d.stageHistory.length) ? d.stageHistory : [{ stage: d.stage, date: d.createdAt || today() }] }));
/* v49: assign oppNumber sequentially (not via a one-shot .map) so each
   generated code sees every code assigned before it — genOppNumber's
   collision check is only useful if the "used" set actually accumulates. */
(() => {
  const seen = [];
  SEED.deals = SEED.deals.map((d) => {
    const oppNumber = d.oppNumber || genOppNumber(seen);
    seen.push({ oppNumber });
    return { ...d, oppNumber };
  });
})();
SEED.users = SEED.users.map((u) => ({ pin: "1234", ...u }));

/* --------------------------- migrations ---------------------------- */

const FCAT_MAP = { "Best Case": "Upside", "Committed": "Forecast" };

/* v35 -> v36: adds the industryContacts collection (seeded once). */

/* v34 -> v35: harvested contacts from Banner_NetworkIntel_Personas_v3.docx
   (validated May 2026). Enriches 4 existing contacts and adds 9 new ones at
   Ethiopian Airlines / Ethiopian MRO — matched only where an account exists;
   people at Boeing, Delta/TGM Advisory, and GA Telesis were left out since
   there's no CRM account to attach them to (see chat reply for those). */
const NETWORKINTEL_UPDATES = {
  "Daniel Demeke": "ANCHOR RELATIONSHIP — Personal Contact. Sole approval authority for new supplier qualification at ET (MD-MRO); oversees 6 directors + the MRO Procurement Wing. Submit approved-supplier package here first: FAA/EASA certs, quality manual, catalogue, references, financial capability statement.",
  "Kidus Melkamu": "Personal Contact — personal friend, met May 2026. CRITICAL ENTRY POINT: Banner not yet an approved supplier at Jambojet. Has personal access to MRO directors and procurement heads continent-wide (ex-ET, ex-ASKY).",
  "Ahadu Simachew": "2nd degree — Personal Friend intro via Hailemelekot Mamo (VP, ET Group). Ex-Malawi Airlines CEO (peer bond with Hailemelekot). ASKY: 15 B737 across 24 cities/21 countries, ET holds 40% equity. Unlocks the Lomé MRO hub build ($100M, 2027 groundbreaking) and Ahadu's West Africa peer network.",
  "Fitsum Abadi": "Full name: Fitsum Abadi Gebrehawaria. Personal Contact — 23yr ET alumnus (ex-MD Ethiopian Cargo & Logistics). Not the primary procurement route (Cargo, not Technical/MRO) but strongest personal network into KQ's C-suite for warm introductions.",
};
function migrateV34(v34) {
  const contacts = (v34.contacts || []).map((c) => (
    NETWORKINTEL_UPDATES[c.name] ? { ...c, notes: c.notes ? c.notes + " | " + NETWORKINTEL_UPDATES[c.name] : NETWORKINTEL_UPDATES[c.name] } : c
  ));
  const haveNames = new Set(contacts.map((c) => c.name.toLowerCase()));
  const newContacts = [
    { id: uid(), name: "Lemma Yadecha Gudeta", title: "Group Chief Commercial Officer (CCO)", accountId: "a1", email: "", phone: "", notes: "Personal Contact — college classmate. Highest-level personal access at ET; widely seen as leading internal candidate for Group CEO succession. Not a procurement entry — a strategic relationship for framework-level discussions (JV supply, preferred-supplier agreements)." },
    { id: uid(), name: "Adamu Tadele Belay", title: "Group Chief Financial Officer (CFO)", accountId: "a1", email: "", phone: "", notes: "Business Contact. Ultimate credit/financial sign-off for large framework deals — advance payment / LC structuring, consignment stock terms. Engage once a framework agreement is being negotiated." },
    { id: uid(), name: "Getinet Tadesse", title: "Group Chief Information Officer (CIO)", accountId: "a1", email: "", phone: "", notes: "Business Contact. Relevant if pursuing digital supplier integration — Repair Ops Portal, AOG ticketing, inventory API. SITA Council member. Lower near-term BD priority." },
    { id: uid(), name: "Samson Arega Bekele", title: "Group VP Customer Experience", accountId: "a1", email: "", phone: "", notes: "Business Contact. Cabin retrofit sign-off (Anjou seat belts, Oshino LED cabin lighting) routes through CX for passenger-facing upgrades — secondary to the MRO/Technical procurement path." },
    { id: uid(), name: "Hailemelekot Mamo", title: "VP — ET Holiday, Digital Sales & GCIC", accountId: "a1", email: "", phone: "", notes: "Personal — Family Friend. PRIMARY VALUE: gateway to Ahadu Simachew (CEO ASKY) — both are former Malawi Airlines CEOs, direct peer bond. Chain: Zelealem → Hailemelekot → Ahadu. Month-1 priority: arrange this introduction, it unlocks the whole West Africa strategy." },
    { id: uid(), name: "Firiehiwot Mekonnen", title: "Country Manager, Nigeria", accountId: "a1", email: "", phone: "", notes: "Business Contact, based Lagos. URGENT — gateway to Air Peace's new 7-bay MRO facility fit-out (time-critical, decisions being made now). Also connects to ASKY (ET 40% stake) and Nigerian NAMA/NCAA." },
    { id: uid(), name: "Gemechis Tujuba", title: "MD, Ethiopian Ground Services", accountId: "a1", email: "", phone: "", notes: "Personal Contact. Secondary procurement path (separate from MRO) for GSE consumables and lavatory accessories (VOGT pool). Confirm whether Ground Services has independent procurement authority for lav accessories." },
    { id: uid(), name: "Ms. Mekdes", title: "Head, MRO Procurement Wing", accountId: "a1", email: "", phone: "", notes: "Personal Business Contact, reports to Daniel Demeke. OPERATIONAL GATE after MD-MRO approval — oversees 4 category managers. Map Banner's lines before the meeting: cabin/safety = Anjou/Oshino, avionics/recorders = Novega, lavatory = VOGT, repair services = Calibration." },
    { id: uid(), name: "Telila Deressa Gutema", title: "Director, Aircraft Maintenance Technician School", accountId: "a1", email: "", phone: "", notes: "Personal Contact. Secondary BD relevance — trains technicians seeded across African carriers via the ET alumni network; useful intel source on which carriers are ET-trained (= warm BD targets). Explore calibration-service training endorsement." },
  ].filter((c) => !haveNames.has(c.name.toLowerCase()));
  return {
    ...v34,
    contacts: [...contacts, ...newContacts],
    settings: { ...v34.settings, currentUserId: "" },
  };
}

/* v68 -> v69: the only real change is wiring onApproval into the
   Accounts invocation — the column, gate, and SEED-level default were
   already present. migrateV68 is a passthrough; no shape change. */
function migrateV68(v68) {
  return { ...v68, settings: { ...v68.settings, currentUserId: "" } };
}

/* v77 -> v78: ownership fix applied to existing installs. migrateV76
   was overriding notes and approvalStatus but omitted ownerId — a5,
   a22 stayed on b1 and a32 stayed on b3 in any install that had run
   prior migrations. Now corrected: migrateV76 includes ownerId: "b2"
   for all 6 Ahmed Youssry accounts, and migrateV72 no longer reverts
   a32 to Hazem. migrateV77 is a clean passthrough (schema unchanged). */
function migrateV77(v77) {
  return { ...v77, settings: { ...v77.settings, currentUserId: "" } };
}

/* v76 -> v77: Ahmed Youssry data corrected and overridden. Full
   comments now explicit. Notes fully replaced (not appended) on
   a5/a22/a24/a32/a110/a111. Interaction records int_egy2 and
   int_skyv1 corrected in-place. Idempotent on repeat run. */
function migrateV76(v76) {
  const OVERRIDE = {
    a5:  { approvalStatus: "Banner approved", ownerId: "b2" },  /* EgyptAir: b1→b2 Ahmed Youssry */
    a22: { approvalStatus: "Banner approved", ownerId: "b2" },  /* Nile Air: b1→b2 Ahmed Youssry */
    a32: { approvalStatus: "Not submitted",   ownerId: "b2" },  /* Airmaster: already b2, explicit */
    a24: { approvalStatus: "Banner approved" },                  /* JAC: already b2, no change */
    a110:{ approvalStatus: "Not submitted" },                    /* Sky Vision: already b2 */
    a111:{ approvalStatus: "Not submitted" },                    /* FlyBeena: already b2 */
  };
  const marker = "Ahmed Youssry field intel (Jul 2026)";
  const accounts = (v76.accounts || []).map((a) => {
    if (!OVERRIDE[a.id]) return a;
    const seedA = (SEED.accounts || []).find((s) => s.id === a.id);
    // Full notes override — replace any prior version of this marker's data
    const notes = seedA?.notes || a.notes || "";
    return { ...a, ...OVERRIDE[a.id], notes };
  });
  // Correct the two interaction records if they exist
  const INT_FIX = {
    "int_egy2": "Meeting with Material Director and team. Challenging session — EgyptAir internal policy prioritises OEM-first purchasing; restricted procurement rules limit aftermarket engagement. Agreed to work closely to find common ground. Customer requested Banner capabilities deck, stock lists, and full supporting documentation.",
    "int_skyv1": "Meeting with Procurement Manager — presented Banner portfolio. Supplier questionnaire received, completed and returned. RFQs received and work in progress.",
  };
  const interactions = (v76.interactions || []).map((i) =>
    INT_FIX[i.id] ? { ...i, summary: INT_FIX[i.id] } : i
  );
  return { ...v76, accounts, interactions, settings: { ...v76.settings, currentUserId: "" } };
}

/* v75 -> v76: adds c6 Misgana Tamyalew (Procurement Supervisor,
   Air Peace Limited) and c7 Firaol Tulema Gudeta (Senior Aviation
   Procurement, Ethiopian Airlines) to existing installs. Idempotent. */
function migrateV75(v75) {
  const have = new Set((v75.contacts || []).map((c) => c.id));
  const newC = (SEED.contacts || []).filter((c) => ["c6","c7"].includes(c.id) && !have.has(c.id));
  return {
    ...v75,
    contacts: [...(v75.contacts || []), ...newC],
    settings: { ...v75.settings, currentUserId: "" },
  };
}

/* v74 -> v75: Jacques Brittz field intel (Jul 2026). 8 accounts:
   Airlink (a13) + SAFAIR (a42) → Banner approved;
   Air Mauritius (a45) + SAAT (a39) → Due diligence (Cond. Approved);
   Africa Charter (a46) + Century Avionics (a44) + Roesch (a43) +
   Valerex (a41) → Not submitted (Pipeline). Idempotent. */
function migrateV74(v74) {
  const STATUS = { a13:"Banner approved",a39:"Due diligence",a41:"Not submitted",
    a42:"Banner approved",a43:"Not submitted",a44:"Not submitted",
    a45:"Due diligence",a46:"Not submitted" };
  const marker = "Jacques Brittz field intel (Jul 2026)";
  const accounts = (v74.accounts || []).map((a) => {
    if (!STATUS[a.id]) return a;
    let next = { ...a, approvalStatus: STATUS[a.id] };
    const seedA = (SEED.accounts || []).find((s) => s.id === a.id);
    if (seedA?.notes && !(next.notes || "").includes(marker))
      next = { ...next, notes: (next.notes ? next.notes + " " : "") + seedA.notes };
    return next;
  });
  return { ...v74, accounts, settings: { ...v74.settings, currentUserId: "" } };
}

/* v73 -> v74: Isaac Omotayo field intel (Jul 2026). Banner approved
   on Pioneer Airlines (a37) and ValueJet (a36). Idempotent. */
function migrateV73(v73) {
  const marker = "Isaac Omotayo field intel (Jul 2026)";
  const accounts = (v73.accounts || []).map((a) => {
    if (!["a36","a37"].includes(a.id)) return a;
    let next = { ...a, approvalStatus: "Banner approved" };
    const seedA = (SEED.accounts || []).find((s) => s.id === a.id);
    if (seedA?.notes && !(next.notes || "").includes(marker))
      next = { ...next, notes: (next.notes ? next.notes + " " : "") + seedA.notes };
    return next;
  });
  return { ...v73, accounts, settings: { ...v73.settings, currentUserId: "" } };
}

/* v72 -> v73: Hazem Abdelhamid field intel (Jul 2026). Sets Banner
   approved on 8 accounts (a25-a29,a31,a32,a33) and Due diligence on
   Pyramids Airlines (a34). Also reverts Air Master (a32) owner b2→b3
   (v70 moved it to Ahmed Youssry; Hazem's sheet confirms it's his).
   Appends field-intel note marker. Idempotent. */
function migrateV72(v72) {
  const HAZEM = "b3";
  const STATUS = { a25:"Banner approved",a26:"Banner approved",a27:"Banner approved",
    a28:"Banner approved",a29:"Banner approved",a31:"Banner approved",
    a33:"Banner approved",a34:"Due diligence" };  /* a32 removed — owned by b2 Ahmed Youssry, not Hazem */
  const marker = "Hazem Abdelhamid field intel (Jul 2026)";
  const accounts = (v72.accounts || []).map((a) => {
    if (!STATUS[a.id]) return a;
    let next = { ...a, approvalStatus: STATUS[a.id] };
    const seedA = (SEED.accounts || []).find((s) => s.id === a.id);
    if (seedA?.notes && !(next.notes || "").includes(marker))
      next = { ...next, notes: (next.notes ? next.notes + " " : "") + seedA.notes };
    return next;
  });
  return { ...v72, accounts, settings: { ...v72.settings, currentUserId: "" } };
}

/* v71 -> v72: Air Cairo (a21) set to Banner approved; notes enriched
   with Ahmed Elshahawy field intel (Jul 2026). Idempotent. */
function migrateV71(v71) {
  const accounts = (v71.accounts || []).map((a) => {
    if (a.id !== "a21") return a;
    const seedA = (SEED.accounts || []).find((s) => s.id === "a21");
    let next = { ...a, approvalStatus: "Banner approved" };
    const marker = "Ahmed Elshahawy field intel";
    if (seedA?.notes && !(next.notes || "").includes(marker))
      next = { ...next, notes: (next.notes ? next.notes + " " : "") + seedA.notes };
    return next;
  });
  return { ...v71, accounts, settings: { ...v71.settings, currentUserId: "" } };
}

/* v70 -> v71: backfills c5 Amr Adel (EgyptAir MRO, Stock Control
   Deputy Manager) into existing installs. Idempotent by id. */
function migrateV70(v70) {
  const have = new Set((v70.contacts || []).map((c) => c.id));
  const newC = (SEED.contacts || []).filter((c) => c.id === "c5" && !have.has(c.id));
  return {
    ...v70,
    contacts: [...(v70.contacts || []), ...newC],
    settings: { ...v70.settings, currentUserId: "" },
  };
}

/* v68 -> v69: Ahmed Youssry field intel from Jul-2026.
   Applies: ownership fixes (a5, a22 b1→b2; a32 b3→b2), approval-status
   and notes on a5/a22/a24/a32, two new accounts (a110/a111), and the
   6 new interaction records. All idempotent (checked by id / marker). */
function migrateV69(v68) {
  const OWNER_FIXES = { a5: "b2", a22: "b2", a32: "b2" }; /* v77 fix: a5 EgyptAir + a22 Nile Air → b2 Ahmed Youssry (was incorrectly blocked in original migrateV69) */
  const APPROVAL_FIXES = { a5: "Banner approved", a22: "Banner approved", a24: "Banner approved" };
  const NOTE_MARKER = "Ahmed Youssry field intel (Jul 2026)";

  const accounts = (v68.accounts || []).map((a) => {
    let next = a;
    if (OWNER_FIXES[a.id]) next = { ...next, ownerId: OWNER_FIXES[a.id] };
    if (APPROVAL_FIXES[a.id] && next.approvalStatus !== APPROVAL_FIXES[a.id])
      next = { ...next, approvalStatus: APPROVAL_FIXES[a.id] };
    // Append field-intel notes only once
    if (["a5","a22","a24","a32"].includes(a.id) && !(next.notes || "").includes(NOTE_MARKER)) {
      const seedAcct = (SEED.accounts || []).find((s) => s.id === a.id);
      if (seedAcct?.notes) next = { ...next, notes: (next.notes ? next.notes + " " : "") + seedAcct.notes };
    }
    return next;
  });
  // New accounts
  const existIds = new Set(accounts.map((a) => a.id));
  const newAccts = (SEED.accounts || []).filter((a) => ["a110","a111"].includes(a.id) && !existIds.has(a.id));
  // New interactions
  const existIntIds = new Set((v68.interactions || []).map((i) => i.id));
  const newInts = (SEED.interactions || []).filter((i) => !existIntIds.has(i.id));
  // New contacts
  const existContactIds = new Set((v68.contacts || []).map((c) => c.id));
  const newContacts = (SEED.contacts || []).filter((c) => !existContactIds.has(c.id));
  return {
    ...v68,
    accounts: [...accounts, ...newAccts],
    contacts: [...(v68.contacts || []), ...newContacts],
    interactions: [...(v68.interactions || []), ...newInts],
    settings: { ...v68.settings, currentUserId: "" },
  };
}

/* v67 -> v68: no persisted-shape change — Accounts column formatting,
   derived Customer flag, and derived Install base are rendering-only.
   Bumped for chain consistency. */
function migrateV67(v67) {
  return { ...v67, settings: { ...v67.settings, currentUserId: "" } };
}

/* v66 -> v67: no persisted-shape change — Accounts accordion is
   rendering-only. Bumped for chain consistency. */
function migrateV66(v66) {
  return { ...v66, settings: { ...v66.settings, currentUserId: "" } };
}

/* v65 -> v66: no persisted-shape change — PM assignments and price-list
   ownership are code constants; price-change audit entries append to
   the existing auditLog. Bumped for chain consistency. */
function migrateV65(v65) {
  return { ...v65, settings: { ...v65.settings, currentUserId: "" } };
}

/* v64 -> v65: no persisted-shape change — Products accordion is
   rendering-only. Bumped for consistency with the version chain. */
function migrateV64(v64) {
  return { ...v64, settings: { ...v64.settings, currentUserId: "" } };
}

/* v63 -> v64: no persisted-shape change — Products tab column layout
   only. Bumped for consistency with the rest of the version chain. */
function migrateV63(v63) {
  return { ...v63, settings: { ...v63.settings, currentUserId: "" } };
}

/* v62 -> v63: Oshino catalog harvest. Merges the 99 osh* catalog items
   and the ic4 Oshino supplier contact into existing installs — both
   sourced from SEED (already built with them by the time this runs),
   so the harvested data lives in exactly one place. Idempotent: items
   and contact skip if their id already exists. User-added catalog
   items are untouched. */
function migrateV62(v62) {
  const haveCat = new Set((v62.catalog || []).map((p) => p.id));
  const newItems = (SEED.catalog || []).filter((p) => p.id.startsWith("osh") && !haveCat.has(p.id));
  const haveIc = new Set((v62.industryContacts || []).map((c) => c.id));
  const newIcs = (SEED.industryContacts || []).filter((c) => c.id === "ic4" && !haveIc.has(c.id));
  return {
    ...v62,
    catalog: [...(v62.catalog || []), ...newItems],
    industryContacts: [...(v62.industryContacts || []), ...newIcs],
    settings: { ...v62.settings, currentUserId: "" },
  };
}

/* v61 -> v62: deletion retired from the CRM. For existing installs:
    - ensures auditLog exists (was possibly never persisted before this
      version even if a fresh SEED load already had it)
    - backfills the 6 HR/ops seats (Ekaterina Semushkina as Head of HR,
      Darya Sahno, Veronika Borisova, Daria Konareva as HR Managers,
      Diana Krasovskaia as Executive Assistant/Analyst, Vladislav
      Dobrovolskiy as Operations) if not already present, matched by id
   No backfill needed for `active` on users or `voidedAt` on deals —
   both are treated as present-but-false/empty when absent, so an
   undefined value already means "active" / "not voided" correctly. */
function migrateV61(v61) {
  const hrSeats = (SEED.users || []).filter((u) => ["u13", "u14", "u15", "u16", "u17", "u18"].includes(u.id));
  const existingIds = new Set((v61.users || []).map((u) => u.id));
  const users = [...(v61.users || []), ...hrSeats.filter((u) => !existingIds.has(u.id))];
  return {
    ...v61,
    users,
    auditLog: v61.auditLog || [],
    settings: { ...v61.settings, currentUserId: "" },
  };
}

/* v35 -> v36: adds the industryContacts collection (seeded once). */
/* v60 -> v61: no persisted-shape change — the deepened Fleet
   Intelligence drill-down reads quotes/catalog/aogCases already in the
   store. Bumped for consistency with the rest of the version chain. */
function migrateV60(v60) {
  return { ...v60, settings: { ...v60.settings, currentUserId: "" } };
}

/* v59 -> v60: Ethiopian Airlines and Ethiopian MRO are one account, not
   two. Repoints accountId "a2" -> "a1" across every collection that
   carries one, merges a2's notes into a1 if a2 still exists in this
   install's data (skips the merge if already done, checked via the
   "MERGED" marker), then drops a2 from accounts entirely. Idempotent —
   safe whether this install has a2, already ran this migration, or
   never had a2 in the first place (fresh installs from SEED). */
function migrateV59(v59) {
  const repoint = (list) => (list || []).map((x) => (x.accountId === "a2" ? { ...x, accountId: "a1" } : x));
  const contacts = repoint(v59.contacts);
  const deals = repoint(v59.deals);
  const activities = repoint(v59.activities);
  const leads = repoint(v59.leads);
  const quotes = repoint(v59.quotes);
  const aircraft = repoint(v59.aircraft);
  const aogCases = repoint(v59.aogCases);

  const a2 = (v59.accounts || []).find((a) => a.id === "a2");
  let accounts = (v59.accounts || []).filter((a) => a.id !== "a2");
  if (a2) {
    accounts = accounts.map((a) => {
      if (a.id !== "a1" || (a.notes || "").includes("MERGED")) return a;
      const addition = `MERGED (was tracked as a separate account 'Ethiopian MRO' — the MRO arm is not a separate legal customer, folded in here): ${a2.notes || ""}`;
      return { ...a, notes: (a.notes ? a.notes + " " : "") + addition };
    });
  }

  return {
    ...v59,
    contacts, deals, activities, leads, quotes, aircraft, aogCases, accounts,
    settings: { ...v59.settings, currentUserId: "" },
  };
}

/* v58 -> v59: backfills fleet composition onto the 52 accounts added in
   v58, for installs that already ran that migration before this
   version's FLEET_SEED entries existed (their copy of those accounts
   would have landed with fleet: [] baked in at merge time). Only fills
   accounts with an EMPTY fleet array — never overwrites anything, so a
   user's own edits are always left alone. Untouched for every other
   account (pre-existing accounts already carry whatever fleet data they
   had; this migration has nothing to say about them). */
function migrateV58(v58) {
  const accounts = (v58.accounts || []).map((a) => {
    const seedFleet = FLEET_SEED[a.id];
    if (!seedFleet) return a;
    if (a.fleet && a.fleet.length > 0) return a; // already has data, don't touch
    return { ...a, fleet: seedFleet };
  });
  return {
    ...v58,
    accounts,
    settings: { ...v58.settings, currentUserId: "" },
  };
}

/* v57 -> v58: merges the Africa Carrier Index harvest into existing
   installs. Unlike most recent migrations this ISN'T a passthrough —
   real new account rows need to land in localStorage, not just in a
   fresh SEED load. Sources both the 52 new accounts and the 11
   enrichment notes from SEED.accounts (already built with both by the
   time this runs), so there's exactly one place the carrier data lives.
   Idempotent: new accounts skip if the id already exists; enrichment
   notes only append if the "PDF cross-check" marker isn't already
   present on that account. */
function migrateV57(v57) {
  const existingIds = new Set((v57.accounts || []).map((a) => a.id));
  const newFromSeed = (SEED.accounts || []).filter((a) => !existingIds.has(a.id) && Number(a.id.slice(1)) >= 58);
  const accounts = [...(v57.accounts || []), ...newFromSeed].map((a) => {
    const seedMatch = SEED.accounts.find((s) => s.id === a.id);
    if (!seedMatch || !seedMatch.notes || !seedMatch.notes.includes("PDF cross-check")) return a;
    if ((a.notes || "").includes("PDF cross-check")) return a; // already enriched
    const addition = seedMatch.notes.slice(seedMatch.notes.indexOf("PDF cross-check"));
    return { ...a, notes: (a.notes ? a.notes + " " : "") + addition };
  });
  return {
    ...v57,
    accounts,
    settings: { ...v57.settings, currentUserId: "" },
  };
}

/* v56 -> v57: no persisted-shape change — Fleet Intelligence drill-down
   reads existing deals/aircraft/aogCases props, nothing new stored.
   Bumped for consistency with the rest of the version chain. */
function migrateV56(v56) {
  return { ...v56, settings: { ...v56.settings, currentUserId: "" } };
}

/* v55 -> v56: no persisted-shape change — CLASS_CEILING and the
   commission report section's roles allowlist are code constants, not
   stored data. Bumped for consistency with the rest of the version
   chain. */
function migrateV55(v55) {
  return { ...v55, settings: { ...v55.settings, currentUserId: "" } };
}

/* v54 -> v55: no persisted-shape change — chart reformatting and a
   sort-order bug fix, both rendering-only. Bumped for consistency with
   the rest of the version chain. */
function migrateV54(v54) {
  return { ...v54, settings: { ...v54.settings, currentUserId: "" } };
}

/* v53 -> v54: no persisted-shape change — Dashboard drill-downs are all
   rendering-only, computed from fields already in the store. Bumped
   for consistency with the rest of the version chain. */
function migrateV53(v53) {
  return { ...v53, settings: { ...v53.settings, currentUserId: "" } };
}

/* v52 -> v53: no persisted-shape change — Sales Velocity and Forecast
   Accuracy are both computed from existing fields (deals, stageHistory).
   Bumped for consistency with the rest of the version chain. */
function migrateV52(v52) {
  return { ...v52, settings: { ...v52.settings, currentUserId: "" } };
}

/* v51 -> v52: no persisted-shape change — Pipeline commission column
   removed and Insights drill-downs added, both rendering-only.
   Bumped for consistency with the rest of the version chain. */
function migrateV51(v51) {
  return { ...v51, settings: { ...v51.settings, currentUserId: "" } };
}

/* v50 -> v51: no persisted-shape change — landing hero type sizes only.
   Bumped for consistency with the rest of the version chain. */
function migrateV50(v50) {
  return { ...v50, settings: { ...v50.settings, currentUserId: "" } };
}

/* v49 -> v50: no persisted-shape change — Pipeline's opportunity number
   moved from a subtitle to its own table column, a rendering change
   only. Bumped for consistency with the rest of the version chain. */
function migrateV49(v49) {
  return { ...v49, settings: { ...v49.settings, currentUserId: "" } };
}

/* v48 -> v49: opportunity numbers. Backfills oppNumber onto every deal
   missing one — sequentially, so the collision check in genOppNumber
   actually sees prior assignments in this same pass. Also reconciles AOG
   cases created under v48's flow: those got a quoteId link but the
   opportunity's id/number was never stored back onto the case (that
   linking only shipped in v49) — recovered here via quote.oppId. */
function migrateV48(v48) {
  const seen = [];
  const deals = (v48.deals || []).map((d) => {
    const oppNumber = d.oppNumber || genOppNumber(seen);
    seen.push({ oppNumber });
    return { ...d, oppNumber };
  });
  const dealById = Object.fromEntries(deals.map((d) => [d.id, d]));
  const quoteById = Object.fromEntries((v48.quotes || []).map((q) => [q.id, q]));
  const aogCases = (v48.aogCases || []).map((c) => {
    if (c.oppId) return c; // already linked (v49-created case)
    if (!c.quoteId) return c; // never converted — nothing to reconcile
    const q = quoteById[c.quoteId];
    const opp = q && dealById[q.oppId];
    if (!opp) return c;
    return { ...c, oppId: opp.id, oppNumber: opp.oppNumber };
  });
  return {
    ...v48,
    deals,
    aogCases,
    settings: { ...v48.settings, currentUserId: "" },
  };
}

/* v47 -> v48: AOG cases gain a quoteId field (empty string if not yet
   linked to a quote) so the AOG Desk's new "Quote" column and Model
   360's AOG-conversion stat have a consistent field to read. Also nudges
   FAMILY_DEFS-dependent screens by doing nothing else — targetLines is a
   pure code-side change, no stored data references the old vogt flag. */
function migrateV47(v47) {
  const aogCases = (v47.aogCases || []).map((c) => ({ quoteId: "", ...c }));
  return {
    ...v47,
    aogCases,
    settings: { ...v47.settings, currentUserId: "" },
  };
}

/* v46 -> v47: Zelealem's email corrected to zelealem.mammo@banner.aero
   (was zelealem.mj@banner.aero). Idempotent — matches by id r0 OR by
   the old email, so it's safe whichever version an install is on. */
function migrateV46(v46) {
  const users = (v46.users || []).map((u) => {
    if (u.id === "r0" || (u.email || "").toLowerCase() === "zelealem.mj@banner.aero") {
      return { ...u, email: "zelealem.mammo@banner.aero" };
    }
    return u;
  });
  return {
    ...v46,
    users,
    settings: { ...v46.settings, currentUserId: "" },
  };
}

/* v45 -> v46: User accounts finalized — every user in existing installs
   gets an explicit `pin` field. Uses the current value if present, else
   "1234" (the demo default that the sign-in gate already falls back to).
   Idempotent, non-destructive. */
function migrateV45(v45) {
  const users = (v45.users || []).map((u) => ({ pin: u.pin || "1234", ...u }));
  return {
    ...v45,
    users,
    settings: { ...v45.settings, currentUserId: "" },
  };
}

/* v44 -> v45: CFO Aleksandra Lapitskaya seated at u7 (was generic
   Finance seat) and her 4 direct reports added as Finance users.
   Idempotent — matches u7 by id OR by generic "Finance" email; skips
   any of the 4 reports already present by id or email. */
function migrateV44(v44) {
  const users = (v44.users || []).map((u) => {
    if (u.id === "u7" || (u.role === "Finance" && (!u.email || u.email === "finance@banner.aero"))) {
      return {
        ...u,
        name: "Aleksandra Lapitskaya",
        role: "CFO",
        title: "Chief Financial Officer",
        department: "ADMIN/FIN",
        region: "Serbia · Niš",
        address: "Niš, Serbia",
        workHours: "18:00 - 03:00 CET",
        email: "aleksandra.lapitskaya@banner.aero",
        reportsTo: "u3",
        pin: u.pin || "1234",
      };
    }
    return u;
  });
  const financeReports = [
    { id: "u9",  name: "Natalya Gorohova",  title: "Accountant",                            email: "natalya.gorohova@banner.aero" },
    { id: "u10", name: "Yulia Titorenko",   title: "Accountant",                            email: "yulia.titorenko@banner.aero" },
    { id: "u11", name: "Ana Milovanovic",   title: "Bookkeeping Assistant",                 email: "ana.milovanovic@banner.aero" },
    { id: "u12", name: "Inga Ilmitova",     title: "Head of Operating Activity Accounting", email: "inga.ilmitova@banner.aero" },
  ];
  const existingIds    = new Set(users.map((u) => u.id));
  const existingEmails = new Set(users.map((u) => (u.email || "").toLowerCase()));
  for (const r of financeReports) {
    if (existingIds.has(r.id) || existingEmails.has(r.email.toLowerCase())) continue;
    users.push({
      id: r.id,
      name: r.name,
      role: "Finance",
      title: r.title,
      department: "ADMIN/FIN",
      email: r.email,
      reportsTo: "u7",
      pin: "1234",
    });
  }
  return {
    ...v44,
    users,
    settings: { ...v44.settings, currentUserId: "" },
  };
}

/* v43 -> v44: Igor Vynogradov enrichment — patches pm_igor's record
   with department, Kiev location, and work hours. No role or approval
   change. Idempotent: overwrites only these specific enrichment fields
   on the target user, matched by id OR by email. */
function migrateV43(v43) {
  const users = (v43.users || []).map((u) => {
    if (u.id === "pm_igor" || (u.email || "").toLowerCase() === "igor.vynogradov@banner.aero") {
      return {
        ...u,
        title: "Product Manager",
        department: "BANNER/Operations/BANNER",
        region: "Ukraine · Kiev",
        address: "Kiev, Ukraine",
        workHours: "18:00 - 03:00 Kiev local",
      };
    }
    return u;
  });
  return {
    ...v43,
    users,
    settings: { ...v43.settings, currentUserId: "" },
  };
}

/* v42 -> v43: James Jacobs (Purchasing Director) seeded into existing
   installs. Idempotent: skips if u8 already present or if any user with
   the jim.jacobs@banner.aero email already exists. */
function migrateV42(v42) {
  const users = [...(v42.users || [])];
  const hasById = users.some((u) => u.id === "u8");
  const hasByEmail = users.some((u) => (u.email || "").toLowerCase() === "jim.jacobs@banner.aero");
  if (!hasById && !hasByEmail) {
    users.push({
      id: "u8",
      name: "James Jacobs",
      role: "Purchasing Director",
      title: "Purchasing Director",
      department: "BANNER/BANNER",
      region: "USA · Nashville",
      address: "Nashville, TN, USA",
      email: "jim.jacobs@banner.aero",
      reportsTo: "u3",
      pin: "1234",
    });
  }
  return {
    ...v42,
    users,
    settings: { ...v42.settings, currentUserId: "" },
  };
}

/* v41 -> v42: Ilya Gromyko is Director of Operations/Customer Support at
   Banner (not a Product Manager). Applies to existing installs:
    · u6 (Operations seat) → Ilya Gromyko with title, department, real email
    · removes any pm_ilya user record that was seeded in v38
    · sweeps quotes so any lingering PM-slot chain entry "u:pm_ilya" is
      dropped (Oshino Lamps & Anjou Seat Belts have no dedicated PM
      approver until reappointed)
    · sweeps approvals array likewise
   Idempotent — safe to re-run. */
function migrateV41(v41) {
  const users = (v41.users || [])
    .filter((u) => u.id !== "pm_ilya")
    .map((u) => {
      if (u.id === "u6" || (u.role === "Operations" && (!u.email || u.email === "operations@banner.aero"))) {
        return { ...u, name: "Ilya Gromyko", email: "ilya.gromyko@banner.aero", title: "Director of Operations/Customer Support", department: "BANNER/Operations/BANNER", region: u.region || "HQ", pin: u.pin || "1234", reportsTo: "u3" };
      }
      return u;
    });
  const quotes = (v41.quotes || []).map((q) => ({
    ...q,
    chain: (q.chain || []).filter((s) => s !== "u:pm_ilya"),
    approvals: (q.approvals || []).filter((a) => a.byUserId !== "pm_ilya"),
  }));
  return {
    ...v41,
    users,
    quotes,
    settings: { ...v41.settings, currentUserId: "" },
  };
}

/* v40 -> v41: Renat Deushev is CEO of Banner (not a Product Manager).
   Applies to existing installs:
    · u3 (CEO seat) → Renat Deushev's real name + email + SF location
    · removes any pm_renat user record that was seeded in v38
    · sweeps quotes so any lingering PM-slot chain entry "u:pm_renat" is
      dropped (Vogt PMA has no dedicated PM approver until reassigned;
      quotes still reach Renat via the CEO commercial chain if their
      discount/terms warrant CEO approval)
    · sweeps approvals array likewise
   Idempotent — safe to re-run. */
function migrateV40(v40) {
  const users = (v40.users || [])
    .filter((u) => u.id !== "pm_renat")
    .map((u) => {
      if (u.id === "u3" || (u.role === "CEO" && (!u.email || u.email === "ceo@banner.aero"))) {
        return { ...u, name: "Renat Deushev", email: "renat.deushev@banner.aero", region: "USA · San Francisco", address: "San Francisco, CA, USA", department: "BANNER/BANNER", pin: u.pin || "1234", reportsTo: "u4" };
      }
      return u;
    });
  const quotes = (v40.quotes || []).map((q) => ({
    ...q,
    chain: (q.chain || []).filter((s) => s !== "u:pm_renat"),
    approvals: (q.approvals || []).filter((a) => a.byUserId !== "pm_renat"),
  }));
  return {
    ...v40,
    users,
    quotes,
    settings: { ...v40.settings, currentUserId: "" },
  };
}

/* v39 -> v40: Ilya Muchnik is President of Banner (not a Product Manager).
   Applies to existing installs:
    · u4 (President seat) → Ilya Muchnik's real name + email
    · removes any pm_ilia user record that was seeded in v38
    · sweeps quotes so any lingering PM-slot chain entry "u:pm_ilia" is
      dropped (Igor Vynogradov remains the sole Repair Management PM
      approver via PRODUCT_LINE_MANAGERS)
    · sweeps approvals array likewise
   Idempotent — safe to re-run. */
function migrateV39(v39) {
  const users = (v39.users || [])
    .filter((u) => u.id !== "pm_ilia")
    .map((u) => {
      if (u.id === "u4" || (u.role === "President" && (!u.email || u.email === "president@banner.aero"))) {
        return { ...u, name: "Ilya Muchnik", email: "ilia.muchnick@bai-inc.eu", region: u.region || "HQ / EU", pin: u.pin || "1234", reportsTo: "" };
      }
      return u;
    });
  const quotes = (v39.quotes || []).map((q) => ({
    ...q,
    chain: (q.chain || []).filter((s) => s !== "u:pm_ilia"),
    approvals: (q.approvals || []).filter((a) => a.byUserId !== "pm_ilia"),
  }));
  return {
    ...v39,
    users,
    quotes,
    settings: { ...v39.settings, currentUserId: "" },
  };
}

/* v38 -> v39: Org restructure — COO role retired in favor of "VP of
   Business Development" (Mikhail Shchadrov). This migration:
    · renames role "COO" -> "VP of Business Development" on every user
    · patches the u2 record with Mikhail's real contact details
    · updates reportsTo chains to reflect the new org (Area Director now
      reports to Mikhail; Analyst/Ops/Finance/PMs report to CEO; CEO
      reports to President)
    · rewrites every stored quote's chain[] and approvals[].role that
      referenced "COO"
    · updates settings.termsMatrix values from "COO" -> new role
   All operations are idempotent — running twice is safe. */
function migrateV38(v38) {
  const patch = {
    name: "Mikhail Shchadrov",
    role: "VP of Business Development",
    email: "mikhail.shchadrov@bai-inc.eu",
    phone: "+1-213-320-7877",
    ext: "7001",
    address: "2252 Hayes St, Hollywood, FL, 33020",
    website: "www.banner.aero",
    region: "HQ",
    pin: "1234",
    reportsTo: "u3",
  };
  const reportsToByRole = {
    "Area Director": "u2",
    "CEO": "u4",
    "President": "",
    "Analyst": "u3",
    "Operations": "u3",
    "Finance": "u3",
    "Product Manager": "u3",
  };
  const users = (v38.users || []).map((u) => {
    let next = { ...u };
    if (u.id === "u2" || u.role === "COO") next = { ...next, ...patch };
    if (next.role === "COO") next.role = "VP of Business Development";
    if (reportsToByRole[next.role] !== undefined) next.reportsTo = reportsToByRole[next.role];
    return next;
  });
  const quotes = (v38.quotes || []).map((q) => ({
    ...q,
    chain: (q.chain || []).map((s) => s === "COO" ? "VP of Business Development" : s),
    approvals: (q.approvals || []).map((a) => a.role === "COO" ? { ...a, role: "VP of Business Development" } : a),
  }));
  const termsMatrix = { ...(v38.settings?.termsMatrix || {}) };
  for (const k of Object.keys(termsMatrix)) {
    if (termsMatrix[k] === "COO") termsMatrix[k] = "VP of Business Development";
  }
  return {
    ...v38,
    users,
    quotes,
    settings: { ...v38.settings, termsMatrix, currentUserId: "" },
  };
}

/* v37 -> v38: migrates the 4 BAI HQ product managers from industryContacts
   (where v37 briefly staged them) into users, and removes any BAI HQ
   relationship rows. Both operations are idempotent by name/email — safe
   even if run against a v36 install that never had the BAI HQ contacts,
   and safe if run twice. */
function migrateV37(v37) {
  const v38Users = [...(v37.users || [])];
  const existingEmails = new Set(v38Users.map((u) => (u.email || "").toLowerCase()));
  const existingIds = new Set(v38Users.map((u) => u.id));
  const seedPMs = (SEED.users || []).filter((u) => u.role === "Product Manager");
  for (const pm of seedPMs) {
    if (existingIds.has(pm.id) || existingEmails.has((pm.email || "").toLowerCase())) continue;
    v38Users.push(pm);
  }
  const cleanedContacts = (v37.industryContacts || []).filter((c) => c.relationship !== "BAI HQ");
  return {
    ...v37,
    users: v38Users,
    industryContacts: cleanedContacts,
    settings: { ...v37.settings, currentUserId: "" },
  };
}

/* v36 -> v37: merges 4 BAI HQ contacts from the v37 seed into existing
   installs. Idempotent by name — will not duplicate what's already there.
   All other user-touchable data is preserved. */
function migrateV36(v36) {
  const existing = v36.industryContacts || [];
  const existingNames = new Set(existing.map((c) => (c.name || "").toLowerCase()));
  const additions = SEED_INDUSTRY_CONTACTS.filter(
    (c) => c.relationship === "BAI HQ" && !existingNames.has(c.name.toLowerCase())
  );
  return {
    ...v36,
    industryContacts: [...existing, ...additions],
    settings: { ...v36.settings, currentUserId: "" },
  };
}

function migrateV35(v35) {
  return {
    ...v35,
    industryContacts: (v35.industryContacts && v35.industryContacts.length) ? v35.industryContacts : SEED_INDUSTRY_CONTACTS,
    settings: { ...v35.settings, currentUserId: "" },
  };
}

/* v33 -> v34: no persisted-shape change - month display formatting only. */
function migrateV33(v33) {
  return { ...v33, settings: { ...v33.settings, currentUserId: "" } };
}

/* v32 -> v33: users gain a pin field (default "1234" - a placeholder
   deterrent, not real security; Area Director should set real PINs per
   person via Users & Roles). */
function migrateV32(v32) {
  return {
    ...v32,
    users: (v32.users || []).map((u) => ({ pin: "1234", ...u })),
    settings: { ...v32.settings, currentUserId: "" },
  };
}

/* v31 -> v32: no persisted-shape change - purely a sign-in screen
   redesign. */
function migrateV31(v31) {
  return { ...v31, settings: { ...v31.settings, currentUserId: "" } };
}

/* v30 -> v31: no persisted-shape change - dual coverage is computed at
   render time from data that already exists. */
function migrateV30(v30) {
  return { ...v30, settings: { ...v30.settings, currentUserId: "" } };
}

/* v29 -> v30: no persisted-shape change - the trailing-2-quarter basis and
   the Area Director's flat (no-growth) treatment are computed at render
   time from data that already exists. */
function migrateV29(v29) {
  return { ...v29, settings: { ...v29.settings, currentUserId: "" } };
}

/* v28 -> v29: settings gain an editable annual company target (default
   $3.5M) and a per-rep annual quota override map. Defaults for any rep
   without an explicit override are computed live (25% over their historic
   invoiced achievement), so nothing needs to be set until someone edits it. */
function migrateV28(v28) {
  return {
    ...v28,
    settings: { annualTarget: 3500000, repQuotas: {}, ...v28.settings, currentUserId: "" },
  };
}

/* v27 -> v28: no persisted-shape change — per-rep actual-invoiced
   reconciliation is computed at render time from account ownership. */
function migrateV27(v27) {
  return { ...v27, settings: { ...v27.settings, currentUserId: "" } };
}

/* v26 -> v27: settings gain an editable stageProb map (defaults to the
   existing hardcoded STAGE_PROB constant, so nothing changes until the
   Area Director actually edits a value). */
function migrateV26(v26) {
  return {
    ...v26,
    settings: { stageProb: { ...STAGE_PROB }, ...v26.settings, currentUserId: "" },
  };
}

/* v25 -> v26: no persisted-shape change — historical quarters are derived
   at render time from existing account revenue and deal close dates. */
function migrateV25(v25) {
  return { ...v25, settings: { ...v25.settings, currentUserId: "" } };
}

/* v24 -> v25: no persisted-shape change — PDF pagination is assembled at
   export time only. */
function migrateV24(v24) {
  return { ...v24, settings: { ...v24.settings, currentUserId: "" } };
}

/* v23 -> v24: no persisted-shape change — the monthly-within-quarter
   breakdown is computed at render time from each deal's closeDate. */
function migrateV23(v23) {
  return { ...v23, settings: { ...v23.settings, currentUserId: "" } };
}

/* v22 -> v23: no persisted-shape change — the raw matrix and PDF
   pagination are computed/assembled at render/export time. */
function migrateV22(v22) {
  return { ...v22, settings: { ...v22.settings, currentUserId: "" } };
}

/* v21 -> v22: no persisted-shape change — detailed report breakdowns are
   computed at render/export time from data already in the document. */
function migrateV21(v21) {
  return { ...v21, settings: { ...v21.settings, currentUserId: "" } };
}

/* v20 -> v21: stage-history log on deals (one baseline entry for existing
   deals, since transitions before this feature existed aren't known). */
function migrateV20(v20) {
  return {
    ...v20,
    deals: (v20.deals || []).map((d) => ({
      stageHistory: (d.stageHistory && d.stageHistory.length) ? d.stageHistory : [{ stage: d.stage, date: d.lastTouch || d.createdAt || today() }],
      ...d,
    })),
    settings: { ...v20.settings, currentUserId: "" },
  };
}

/* v19 -> v20: no persisted-shape change — report date-range filtering and
   A4 layout are generated at render/export time, not stored. */
function migrateV19(v19) {
  return { ...v19, settings: { ...v19.settings, currentUserId: "" } };
}

/* v18 -> v19: no persisted-shape change — FUNNEL_SEED/classification
   constants are static reference data, not part of the stored document. */
function migrateV18(v18) {
  return { ...v18, settings: { ...v18.settings, currentUserId: "" } };
}

/* v17 -> v18: no persisted-shape change — v18 was a CSS/responsive-only
   release. (Declared here, correctly wired into the chain — a prior patch
   introduced KEY_V18 without actually chaining it, which this fixes.) */
function migrateV17(v17) {
  return { ...v17, settings: { ...v17.settings, currentUserId: "" } };
}

/* v16 -> v17: unassigned accounts default to the Area Director; users gain
   email + reportsTo for a real create-user/reporting-line flow */
function migrateV16(v16) {
  return {
    ...v16,
    accounts: (v16.accounts || []).map((a) => ({ ...a, ownerId: a.ownerId || "r0" })),
    users: (v16.users || []).map((u) => ({ email: u.email || "", reportsTo: u.reportsTo !== undefined ? u.reportsTo : (u.role === "Area Director" ? "" : "r0"), ...u })),
    settings: { ...v16.settings, currentUserId: "" },
  };
}

/* v15 -> v16: real invoiced-revenue history reconciled from Jul 2026 export */
function migrateV15(v15) {
  return {
    ...v15,
    accounts: (v15.accounts || []).map((a) => (REVENUE_SEED[a.id] ? { ...a, revenue: REVENUE_SEED[a.id] } : { revenue: a.revenue || null, ...a })),
    settings: { ...v15.settings, currentUserId: "" },
  };
}

/* v14 -> v15: governance fields — meetingNotes/agreement on deals, payouts, roles, lead->account linking */
function migrateV14(v14) {
  const rolesNeeded = ["Operations", "Finance"];
  const haveRoles = new Set((v14.users || []).map((u) => u.role));
  const newUsers = rolesNeeded.filter((r) => !haveRoles.has(r)).map((r, i) => ({ id: `u${6 + i}`, name: r, role: r, region: "" }));
  return {
    ...v14,
    users: [...(v14.users || []), ...newUsers],
    payouts: v14.payouts || [],
    deals: (v14.deals || []).map((d) => ({ meetingNotes: [], agreement: null, ...d })),
    leads: (v14.leads || []).map((l) => ({ accountId: l.accountId || "", contactId: l.contactId || "", ...l })),
    settings: { ...v14.settings, currentUserId: "" },
  };
}

/* v13 -> v14: Tooling & Calibration line + banner.aero customer flags + Tunisia accounts */
const V14_TOOLING_IDS = ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9"];
function migrateV13(v13) {
  const have = new Set((v13.catalog || []).map((p) => p.id));
  const toolingItems = SEED_CATALOG.filter((p) => V14_TOOLING_IDS.includes(p.id) && !have.has(p.id));
  const haveNames = new Set((v13.accounts || []).map((a) => (a.name || "").toLowerCase()));
  const newAccounts = SEED.accounts.filter((a) => ["a52", "a53"].includes(a.id) && !haveNames.has(a.name.toLowerCase()));
  return {
    ...v13,
    catalog: [...(v13.catalog || []), ...toolingItems],
    accounts: [...(v13.accounts || []).map((a) => ({ ...a, webCustomer: WEB_CUSTOMERS.includes(a.id) || a.webCustomer || false })), ...newAccounts],
    activities: [...(v13.activities || []), { id: uid(), text: "Confirm Tooling & Calibration commission rate with BAI (line found on banner.aero, not in June memo); request portal data feed (store.banner.aero) for live stock/pricing", accountId: "", due: today(), done: false }],
    settings: { ...v13.settings, currentUserId: "" },
  };
}

/* v12 -> v13: refresh fleets with verified mid-2026 data + fleets for previously missing accounts */
function migrateV12(v12) {
  return {
    ...v12,
    accounts: (v12.accounts || []).map((a) => (FLEET_SEED[a.id] ? { ...a, fleet: FLEET_SEED[a.id] } : { fleet: [], ...a })),
    settings: { ...v12.settings, currentUserId: "" },
  };
}

/* v11 -> v12: Aircraft 360 — fleets on accounts, registry, AOG cases, ATA/PMA on catalog */
function migrateV11(v11) {
  return {
    ...v11,
    accounts: (v11.accounts || []).map((a) => ({ fleet: FLEET_SEED[a.id] || [], ...a })),
    catalog: (v11.catalog || []).map((p) => (V12_CAT_ATA[p.id] ? { ...p, ...V12_CAT_ATA[p.id] } : p)),
    aircraft: v11.aircraft || [],
    aogCases: v11.aogCases || [],
    settings: { ...v11.settings, currentUserId: "" },
  };
}

function migrateV10(v10) {
  return {
    ...v10,
    deals: (v10.deals || []).map((d) => ({ collectedAt: "", ...d })),
    settings: { ...v10.settings, currentUserId: "" },
  };
}

/* v9 -> v10: aviation quote format — PNs on catalog, condition/lead on lines, incoterms */
const V10_CAT_PATCH = {
  n1: { pn: "21435-00", name: "SID88 Low-Frequency ULB 8.8kHz (alt. for Dukane DK180)", unit: "EA", lead: "Stock" },
  n2: { pn: "22960-00", name: "BLUE90 ULB 37.5kHz (alt. for DK120/90)", unit: "EA", lead: "Stock" },
  n3: { pn: "18717-00", name: "GREEN90 Lithium-Free ULB 37.5kHz (alt. for DK120/90)", unit: "EA", lead: "Stock" },
  v1: { pn: "VA-2540-T01", name: "Hot Water Tank Assy (OEM 8921110G5)", unit: "EA", lead: "2-3 wks" },
  v2: { pn: "VA-2540-T02", name: "Hot Water Tank Assy (OEM 8921385G1)", unit: "EA", lead: "2-3 wks" },
  v3: { pn: "VA-2540-H01", name: "Cartridge Heater Assy (OEM 24D507239P01)", unit: "EA", lead: "2-3 wks" },
  v4: { pn: "VA-2540-H02", name: "Cartridge Heater Assy (OEM 24D507239P02)", unit: "EA", lead: "2-3 wks" },
  v5: { pn: "3E2534-VA", name: "Water Level Sensor Assy (OEM 3E2534)", unit: "EA", lead: "2-3 wks" },
  v6: { pn: "532T1-1M-140-VA", name: "Pressure Relief Valve (OEM 532T1-1M-140)", unit: "EA", lead: "2-3 wks" },
  v7: { pn: "24B508385P1-VA", name: "Temperature Sensor Probe (OEM 24B508385P1)", unit: "EA", lead: "2-3 wks" },
  o1: { pn: "OL-series", unit: "EA", lead: "Stock-4 wks" }, o2: { pn: "OL-series", unit: "EA", lead: "Stock-4 wks" }, o3: { pn: "OL-series", unit: "EA", lead: "Stock-4 wks" },
  o4: { pn: "OL-series", unit: "EA", lead: "Stock-4 wks" }, o5: { pn: "OL-series", unit: "EA", lead: "4-6 wks" }, o6: { pn: "OL-LED", unit: "EA", lead: "4-6 wks" },
  j1: { pn: "349-series", unit: "EA", lead: "4-7 wks" }, j2: { pn: "353-series", unit: "EA", lead: "4-7 wks" }, j3: { pn: "358-series", unit: "EA", lead: "4-7 wks" },
  j4: { pn: "Various", unit: "EA", lead: "4-7 wks" }, j5: { pn: "Custom", unit: "KIT", lead: "4-8 wks" }, j6: { pn: "Custom", unit: "EA", lead: "6-10 wks" },
  r1: { pn: "N/A", unit: "EVT", lead: "Per T/A" }, r2: { pn: "N/A", unit: "EVT", lead: "AOG" },
};
function migrateV9(v9) {
  return {
    ...v9,
    catalog: (v9.catalog || []).map((p) => (V10_CAT_PATCH[p.id] ? { ...p, ...V10_CAT_PATCH[p.id] } : { pn: p.pn || "TBD", ...p })),
    quotes: (v9.quotes || []).map((q) => ({
      incoterm: "EXW Hollywood, FL", attention: "", customerRef: "",
      ...q,
      lines: (q.lines || []).map((l) => ({ cond: "NE", leadTime: "", ...l })),
    })),
    settings: { ...v9.settings, currentUserId: "" },
  };
}

/* v8 -> v9: registrations, RFQ dates, stale tracking, loss reasons */
function migrateV8(v8) {
  return {
    ...v8,
    accounts: (v8.accounts || []).map((a) => ({ reg: { status: "Not started", submitted: "", expected: "", expiry: "", notes: "" }, ...a })),
    deals: (v8.deals || []).map((d) => ({ lastTouch: d.createdAt || today(), lossReason: "", lossNote: "", ...d })),
    quotes: (v8.quotes || []).map((q) => ({ rfqDate: "", sentAt: "", ...q })),
    settings: { ...v8.settings, currentUserId: "" },
  };
}

/* v7 -> v8: add payment terms to quotes and the terms approval matrix to settings */
function migrateV7(v7) {
  return {
    ...v7,
    quotes: (v7.quotes || []).map((q) => ({ paymentTerms: "Cash on Order", ...q })),
    settings: { ...v7.settings, termsMatrix: v7.settings?.termsMatrix || DEFAULT_TERMS_MATRIX, currentUserId: "" },
  };
}

/* v6 -> v7: add volume tiers to Novega catalog items */
const BULK_TIERS = { n1: { bulkQty: 10, bulkPrice: 4000 }, n2: { bulkQty: 10, bulkPrice: 950 }, n3: { bulkQty: 10, bulkPrice: 950 } };
function migrateV6(v6) {
  return {
    ...v6,
    catalog: (v6.catalog || []).map((p) => (BULK_TIERS[p.id] ? { ...p, ...BULK_TIERS[p.id] } : p)),
    settings: { ...v6.settings, currentUserId: "" },
  };
}

/* v5 -> v6: merge official account list & BD team into user data, swap in real catalog */
const normName = (s) => (s || "").toLowerCase().replace(/[^a-z ]/g, "").split(" ").filter((w) => !["limited", "ltd", "company", "pty", "plc"].includes(w)).join(" ").trim();
function migrateV5(v5) {
  const oldSeedCatalogIds = new Set(["p1","p2","p3","p4","p5","p6","p7","p8","p9","p10","p11","p12"]);
  const userCatalogItems = (v5.catalog || []).filter((p) => !oldSeedCatalogIds.has(p.id));
  const catalog = [...SEED_CATALOG, ...userCatalogItems];
  const catIds = new Set(catalog.map((p) => p.id));

  const existing = [...(v5.accounts || [])];
  const byNorm = {};
  existing.forEach((a) => { byNorm[normName(a.name)] = a; });
  const accounts = [...existing];
  SEED_ACCOUNTS.forEach((na) => {
    const hit = byNorm[normName(na.name)];
    if (hit) { hit.ownerId = na.ownerId; hit.region = na.region; hit.country = hit.country || na.country; }
    else accounts.push(na);
  });

  const oldUsers = v5.users || [];
  const users = [...oldUsers.filter((u) => u.role !== "Territory Manager (BD)" || !SEED_USERS.some((su) => normName(su.name) === normName(u.name)))];
  SEED_USERS.forEach((su) => { if (!users.some((u) => u.id === su.id || normName(u.name) === normName(su.name))) users.push(su); });

  const quotes = (v5.quotes || []).map((q) => ({ ...q, lines: (q.lines || []).filter((l) => catIds.has(l.itemId)) })).filter((q) => q.lines.length > 0);

  return {
    ...v5,
    users, accounts, catalog, quotes,
    leads: (v5.leads || []).map((l) => ({ ownerId: "r0", ...l })),
    settings: { ...v5.settings, currentUserId: "" },
  };
}
const LEAD_STATUS_MAP = { New: "Unqualified", Working: "Unqualified", Disqualified: "Retired" };
function migrateV4(v4) {
  return {
    ...v4,
    settings: { ...v4.settings, currentUserId: "" },
    deals: (v4.deals || []).map((d) => ({ ...d, forecastCat: FCAT_MAP[d.forecastCat] || d.forecastCat })),
    leads: (v4.leads || []).map((l) => ({ rank: "Warm", ...l, status: LEAD_STATUS_MAP[l.status] || l.status })),
  };
}

function migrateV3(v3) {
  return {
    ...v3,
    catalog: SEED_CATALOG,
    quotes: SEED.quotes,
    settings: { ...v3.settings, thresholds: DEFAULT_THRESHOLDS, currentUserId: "" },
  };
}
function migrateV2(v2) {
  const users = (v2.reps || []).map((r, i) => ({
    id: r.id, name: r.name, region: r.region || "",
    role: r.id === "r0" || i === 0 ? "Area Director" : "Territory Manager (BD)",
  }));
  SEED_USERS.forEach((su) => { if (!users.some((u) => u.role === su.role && su.role !== "Territory Manager (BD)")) users.push({ ...su, id: users.some((u) => u.id === su.id) ? uid() : su.id }); });
  return migrateV3({
    users,
    settings: { monthlyQuota: v2.settings?.monthlyQuota ?? 300000, currentUserId: "" },
    leads: v2.leads || SEED.leads,
    accounts: v2.accounts || SEED.accounts,
    contacts: v2.contacts || SEED.contacts,
    deals: v2.deals || SEED.deals,
    activities: v2.activities || SEED.activities,
    interactions: v2.interactions || [],
  });
}
function migrateV1(v1) {
  return {
    reps: [{ id: "r0", name: "Zelealem M.J.", region: "" }],
    settings: { monthlyQuota: 300000 },
    leads: SEED.leads,
    accounts: (v1.accounts || SEED.accounts).map((a) => ({ ownerId: "r0", ...a })),
    contacts: v1.contacts || SEED.contacts,
    activities: v1.activities || SEED.activities,
    interactions: [],
    deals: (v1.deals || []).map((d) => ({
      id: d.id, name: d.name, accountId: d.accountId, ownerId: "r0",
      lines: [{ product: d.product, value: d.value }],
      stage: d.stage, prob: STAGE_PROB[d.stage] ?? 10, forecastCat: STAGE_FCAT[d.stage] || "Pipeline",
      closeDate: d.closeDate || "", notes: d.notes || "", createdAt: today(), closedAt: d.stage === "Won" || d.stage === "Lost" ? today() : "",
    })),
  };
}

/* ------------------------------ theme ----------------------------- */

const C = {
  bg: "#F4F6F8", surface: "#FFFFFF", line: "#DDE3E9",
  ink: "#15242F", sub: "#5A6B78", faint: "#8CA0AE",
  blue: "#14538C", blueDeep: "#0C3557", teal: "#0E6E6E",
  amber: "#B8720F", amberBg: "#FBF3E4",
  green: "#256E4E", greenBg: "#E7F3ED",
  red: "#A63A3A", redBg: "#F9ECEC",
};
const tierColor = { "Tier 1": C.amber, "Tier 2": C.teal, "Tier 3": C.faint };
const stageColor = { Prospect: C.faint, Contacted: "#6E88A0", "Meeting Held": C.teal, "Quote / RFQ": C.blue, Negotiation: C.amber, Won: C.green, Lost: C.red };
const fcatColor = { Omitted: C.faint, Pipeline: "#6E88A0", Upside: C.blue, Forecast: C.amber, Closed: C.green };
const leadColor = { Unqualified: "#6E88A0", Qualified: C.teal, Converted: C.green, Retired: C.faint };
const rankColor = { Hot: C.red, Warm: C.amber, Cool: C.faint };
const regColor = { "Not started": C.faint, "Docs submitted": "#6E88A0", "Under evaluation": C.blue, "Audit / site visit": C.amber, "PVL awarded": C.green, Expired: C.red };
const approvalColor = { "Not submitted": C.faint, "Due diligence": C.amber, "Banner approved": C.green };

const inputStyle = { width: "100%", boxSizing: "border-box", padding: "8px 10px", border: `1px solid ${C.line}`, borderRadius: 4, fontSize: 14, color: C.ink, background: "#fff", fontFamily: "inherit" };

const Tag = ({ color, children }) => (
  <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 3, fontSize: 11, fontWeight: 600, letterSpacing: "0.03em", color: "#fff", background: color, whiteSpace: "nowrap" }}>{children}</span>
);

const Field = ({ label, children, flex }) => (
  <label style={{ display: "block", marginBottom: 12, flex: flex ? 1 : undefined }}>
    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 4 }}>{label}</div>
    {children}
  </label>
);

const Btn = ({ onClick, kind = "primary", children, small, disabled }) => {
  const base = { border: "none", borderRadius: 4, cursor: disabled ? "not-allowed" : "pointer", fontWeight: 600, fontFamily: "inherit", fontSize: small ? 12 : 13, padding: small ? "5px 10px" : "9px 14px", display: "inline-flex", alignItems: "center", gap: 6, opacity: disabled ? 0.5 : 1 };
  const kinds = {
    primary: { background: C.blue, color: "#fff" },
    green: { background: C.green, color: "#fff" },
    amber: { background: C.amber, color: "#fff" },
    ghost: { background: "transparent", color: C.blue, border: `1px solid ${C.line}` },
    danger: { background: "transparent", color: C.red, border: `1px solid ${C.line}` },
  };
  return <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{ ...base, ...kinds[kind] }}>{children}</button>;
};

const IconBtn = ({ onClick, color = C.sub, title, children }) => (
  <button onClick={onClick} title={title} style={{ background: "none", border: "none", cursor: "pointer", color, padding: 4 }}>{children}</button>
);

const Modal = ({ title, onClose, children, wide }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(12,25,35,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 16 }} onClick={onClose}>
    <div style={{ background: "#fff", borderRadius: 8, width: "100%", maxWidth: wide ? 680 : 480, maxHeight: "90vh", overflowY: "auto", padding: 20 }} onClick={(e) => e.stopPropagation()}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h3 style={{ margin: 0, fontSize: 16, color: C.ink }}>{title}</h3>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.sub }}><X size={18} /></button>
      </div>
      {children}
    </div>
  </div>
);

const Card = ({ children, style }) => (
  <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 6, ...style }}>{children}</div>
);

const SectionTitle = ({ children, right }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
    <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: C.blueDeep }}>{children}</div>
    {right}
  </div>
);

/* ------------------------------- App ------------------------------ */

export default function BAICrmV36() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("dashboard");
  /* v48: a360Sub lifted to App level so Dashboard's AOG summary card can
     deep-link straight into the AOG Desk sub-tab of Aircraft 360, instead
     of just landing on the default Fleet Intelligence view. */
  const [a360Sub, setA360Sub] = useState("fleet");
  const jumpToAog = () => { setTab("a360"); setA360Sub("aog"); };
  const [modal, setModal] = useState(null);
  const [loginStep, setLoginStep] = useState("landing"); // "landing" -> "gate"
  const [loginQuery, setLoginQuery] = useState("");
  const [loginPin, setLoginPin] = useState("");
  const [loginSelected, setLoginSelected] = useState(null);
  const [loginError, setLoginError] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [saveState, setSaveState] = useState("");

  useEffect(() => {
    (async () => {
      for (const [key, mig] of [[KEY_V80, (x) => x], [KEY_V79, migrateV79], [KEY_V78, (x) => migrateV79(migrateV78(x))], [KEY_V77, (x) => migrateV79(migrateV78(migrateV77(x)))], [KEY_V76, (x) => migrateV79(migrateV78(migrateV77(migrateV76(x))))], [KEY_V75, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(x)))))], [KEY_V74, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(x))))))], [KEY_V73, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(x)))))))], [KEY_V72, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(x))))))))], [KEY_V71, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(x)))))))))], [KEY_V70, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(x))))))))))], [KEY_V69, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(x)))))))))))], [KEY_V68, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(x))))))))))))], [KEY_V67, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(x)))))))))))))], [KEY_V66, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(x))))))))))))))], [KEY_V65, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(x)))))))))))))))], [KEY_V64, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(x))))))))))))))))], [KEY_V63, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(x)))))))))))))))))], [KEY_V62, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(x))))))))))))))))))], [KEY_V61, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(x)))))))))))))))))))], [KEY_V60, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(x))))))))))))))))))))], [KEY_V59, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(x)))))))))))))))))))))], [KEY_V58, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(x))))))))))))))))))))))], [KEY_V57, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(x)))))))))))))))))))))))], [KEY_V56, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(x))))))))))))))))))))))))], [KEY_V55, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(x)))))))))))))))))))))))))], [KEY_V54, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(x))))))))))))))))))))))))))], [KEY_V53, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(x)))))))))))))))))))))))))))], [KEY_V52, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(x))))))))))))))))))))))))))))], [KEY_V51, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(x)))))))))))))))))))))))))))))], [KEY_V50, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(x))))))))))))))))))))))))))))))], [KEY_V49, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(x)))))))))))))))))))))))))))))))], [KEY_V48, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(x))))))))))))))))))))))))))))))))], [KEY_V47, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(x)))))))))))))))))))))))))))))))))], [KEY_V46, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(x))))))))))))))))))))))))))))))))))], [KEY_V45, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(x)))))))))))))))))))))))))))))))))))], [KEY_V44, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(x))))))))))))))))))))))))))))))))))))], [KEY_V43, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(x)))))))))))))))))))))))))))))))))))))], [KEY_V42, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(x))))))))))))))))))))))))))))))))))))))], [KEY_V41, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(x)))))))))))))))))))))))))))))))))))))))], [KEY_V40, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(x))))))))))))))))))))))))))))))))))))))))], [KEY_V39, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(x)))))))))))))))))))))))))))))))))))))))))], [KEY_V38, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(x))))))))))))))))))))))))))))))))))))))))))], [KEY_V37, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(x)))))))))))))))))))))))))))))))))))))))))))], [KEY_V36, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(x))))))))))))))))))))))))))))))))))))))))))))], [KEY_V35, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(x)))))))))))))))))))))))))))))))))))))))))))))], [KEY_V34, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(x))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V33, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(x)))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V32, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(x))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V31, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(x)))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V30, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(x))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V29, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(x)))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V28, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(x))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V27, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(x)))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V26, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(x))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V25, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V24, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V23, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V22, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V21, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V20, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V19, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V18, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V17, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V16, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V15, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V14, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V13, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V12, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V11, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V10, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V9, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V8, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V7, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(migrateV7(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V6, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(migrateV7(migrateV6(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V5, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(migrateV7(migrateV6(migrateV5(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V4, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(migrateV7(migrateV6(migrateV5(migrateV4(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V3, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(migrateV7(migrateV6(migrateV5(migrateV4(migrateV3(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V2, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(migrateV7(migrateV6(migrateV5(migrateV4(migrateV2(x)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))], [KEY_V1, (x) => migrateV79(migrateV78(migrateV77(migrateV76(migrateV75(migrateV74(migrateV73(migrateV72(migrateV71(migrateV70(migrateV69(migrateV68(migrateV67(migrateV66(migrateV65(migrateV64(migrateV63(migrateV62(migrateV61(migrateV60(migrateV59(migrateV58(migrateV57(migrateV56(migrateV55(migrateV54(migrateV53(migrateV52(migrateV51(migrateV50(migrateV49(migrateV48(migrateV47(migrateV46(migrateV45(migrateV44(migrateV43(migrateV42(migrateV41(migrateV40(migrateV39(migrateV38(migrateV37(migrateV36(migrateV35(migrateV34(migrateV33(migrateV32(migrateV31(migrateV30(migrateV29(migrateV28(migrateV27(migrateV26(migrateV25(migrateV24(migrateV23(migrateV22(migrateV21(migrateV20(migrateV19(migrateV18(migrateV17(migrateV16(migrateV15(migrateV14(migrateV13(migrateV12(migrateV11(migrateV10(migrateV9(migrateV8(migrateV7(migrateV6(migrateV5(migrateV4(migrateV2(migrateV1(x))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))]]) {
        try {
          const res = await window.storage.get(key);
          if (res && res.value) {
            const d = mig(JSON.parse(res.value));
            setData(d);
            if (key !== KEY_V36) { try { await window.storage.set(KEY_V80, JSON.stringify(d)); } catch (e) {} }
            return;
          }
        } catch (e) { /* try next */ }
      }
      setData(SEED);
      try { await window.storage.set(KEY_V80, JSON.stringify(SEED)); } catch (e) { console.error(e); }
    })();
  }, []);

  const persist = async (next) => {
    setData(next);
    setSaveState("Saving…");
    try {
      await window.storage.set(KEY_V80, JSON.stringify(next));
      setSaveState("Saved");
      setTimeout(() => setSaveState(""), 1500);
    } catch (e) { setSaveState("Save failed — data kept in session"); }
  };

  if (!data) return <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", padding: 40, color: C.sub }}>Loading your pipeline…</div>;

  const { accounts, contacts, deals, activities, leads, users, interactions, settings, catalog, quotes, aircraft = [], aogCases = [], payouts = [], industryContacts = [] } = data;
  const thresholds = settings.thresholds || DEFAULT_THRESHOLDS;
  const termsMatrix = settings.termsMatrix || DEFAULT_TERMS_MATRIX;
  /* v62: a deactivated account can't sign in AND can't stay signed in —
     if HR deactivates someone mid-session, the next render drops them to
     the sign-in screen exactly like an unrecognized user would. */
  const me = users.find((u) => u.id === settings.currentUserId && u.active !== false);

  /* ---------- sign-in: landing page, then a name + PIN gate ---------- */
  if (!me) {
    /* --- v37 landing: editorial refinement, scoped to this branch only ---
       Local design tokens (L, displayStack, bodyStack, monoStack) intentionally
       do NOT touch the global palette C — once we're past sign-in, the app
       reverts to the existing corporate palette without any disruption.      */
    const L = {
      ink:       "#0A1F33",  // deep aviation midnight (hero bg — flat, no marketing gradient)
      paper:     "#F6F4EE",  // warm ivory (right panel — replaces cool #F4F6F8)
      paperLine: "#E3DFD3",  // fine ivory divider
      paperInk:  "#1B2733",  // heading ink on ivory
      paperSub:  "#5A6472",  // body ink on ivory
      paperFaint:"#8B94A0",  // meta / eyebrow on ivory
      gold:      "#B0873B",  // burnished gold — restrained instrument-panel accent
      goldSoft:  "#D9B679",  // soft gold for the one italic emphasis word
      inkOn:     "#EFEAE0",  // primary text on ink (warm off-white, not pure #fff)
      inkSub:    "rgba(239,234,224,0.62)",
      inkFaint:  "rgba(239,234,224,0.22)",
      inkField:  "#FBFAF6",  // input fills on ivory
    };
    const displayStack = "'Iowan Old Style', 'Charter', 'Palatino Linotype', Palatino, Georgia, serif";
    const bodyStack    = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
    const monoStack    = "'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Roboto Mono', monospace";

    const features = [
      [Building2, "46-account book across Africa and the Middle East — with real fleet and revenue data behind every name."],
      [TrendingUp, "Live pipeline, CPQ quoting, and territory-scoped forecasting under one roof."],
      [ShieldCheck, "Role-based access — every rep sees only their own accounts and commissions."],
    ];
    // Signature element: priority hubs actually in the account book.
    // ICAO codes read fluently to aviation professionals and substitute for the vague "30+ countries" stat.
    const HUBS = ["ADD", "NBO", "CAI", "CMN", "JNB", "ACC", "LOS", "KGL", "DAR", "LAD"];

    /* v62: deactivated users don't appear here — an inactive account is
       hidden from sign-in entirely, never a delete, just no way in. */
    const matches = loginQuery.trim().length > 0
      ? users.filter((u) => u.active !== false && u.name.toLowerCase().includes(loginQuery.trim().toLowerCase()))
      : [];

    const trySignIn = () => {
      if (!loginSelected) { setLoginError("Select your name from the list first."); return; }
      if (loginSelected.active === false) { setLoginError("This account has been deactivated."); return; }
      if (loginPin !== (loginSelected.pin || "1234")) { setLoginError("Incorrect PIN."); return; }
      persist({ ...data, settings: { ...settings, currentUserId: loginSelected.id } });
    };

    const inkBtnStyle = {
      fontFamily: bodyStack, background: L.ink, color: L.inkOn, border: "none",
      borderRadius: 3, padding: "12px 20px", fontSize: 13, fontWeight: 600,
      letterSpacing: "0.02em", cursor: "pointer", display: "inline-flex",
      alignItems: "center", gap: 8,
    };
    const ivoryInputStyle = {
      width: "100%", boxSizing: "border-box", padding: "11px 14px",
      border: `1px solid ${L.paperLine}`, borderRadius: 3, fontSize: 14,
      color: L.paperInk, background: L.inkField, fontFamily: bodyStack, outline: "none",
    };
    const eyebrow = (color) => ({
      fontFamily: bodyStack, fontSize: 10.5, fontWeight: 600,
      letterSpacing: "0.22em", textTransform: "uppercase", color,
    });

    const HeroPanel = (
      <div className="bai-login-hero" style={{
        flex: "1 1 460px", background: L.ink, color: L.inkOn,
        padding: "80px 64px 56px", display: "flex", flexDirection: "column",
        justifyContent: "space-between", minHeight: 560, position: "relative", overflow: "hidden",
      }}>
        {/* very subtle gold vignette — depth without a marketing gradient */}
        <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 100% 0%, rgba(176,135,59,0.12), transparent 55%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", maxWidth: 520 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 40 }}>
            <Plane size={22} style={{ transform: "rotate(-45deg)", color: L.gold, opacity: 0.95, flexShrink: 0 }} />
            <span style={{
              fontFamily: bodyStack, fontSize: 19, fontWeight: 700,
              letterSpacing: "0.04em", color: L.inkOn,
            }}>Banner Aircraft International</span>
          </div>

          <h1 style={{
            fontFamily: displayStack, fontSize: "clamp(28px, 3.4vw, 40px)", lineHeight: 1.08,
            fontWeight: 600, margin: 0, marginBottom: 22, letterSpacing: "-0.01em", color: L.inkOn,
          }}>
            Africa Business<br />
            Development, <em style={{ fontStyle: "italic", color: L.goldSoft, fontWeight: 500 }}>unified</em>.
          </h1>

          <div style={{ fontFamily: bodyStack, fontSize: 15, opacity: 0.78, lineHeight: 1.65, marginBottom: 40, maxWidth: 440 }}>
            Every account, quote, and pipeline stage across the region — kept honest by one shared record.
          </div>

          {loginStep === "landing" && (
            <div style={{ borderTop: `1px solid ${L.inkFaint}` }}>
              {features.map(([Icon, text], i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 18, padding: "18px 0", borderBottom: `1px solid ${L.inkFaint}` }}>
                  <Icon size={16} color={L.gold} style={{ flexShrink: 0, marginTop: 3 }} />
                  <div style={{ fontFamily: bodyStack, fontSize: 13.5, lineHeight: 1.55, color: L.inkOn, opacity: 0.88 }}>{text}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Signature: COVERAGE flight-strip. Monospaced ICAO codes read as
            "these are the hubs we serve" — evidence, not marketing copy. */}
        <div style={{ position: "relative", marginTop: 48 }}>
          <div style={{ ...eyebrow(L.inkSub), opacity: 0.7, marginBottom: 12 }}>Coverage</div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0 14px", fontFamily: monoStack, fontSize: 13, letterSpacing: "0.08em", color: L.inkOn, opacity: 0.9 }}>
            {HUBS.map((code, i) => (
              <React.Fragment key={code}>
                <span>{code}</span>
                {i < HUBS.length - 1 && <span style={{ color: L.inkFaint }}>·</span>}
              </React.Fragment>
            ))}
          </div>
          <div style={{ display: "flex", gap: 44, marginTop: 26, paddingTop: 22, borderTop: `1px solid ${L.inkFaint}`, flexWrap: "wrap" }}>
            {[["1994", "Founded"], ["150+", "Clients"], ["100+", "Airlines"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: monoStack, fontSize: 22, fontWeight: 500, color: L.inkOn, letterSpacing: "-0.01em" }}>{n}</div>
                <div style={{ fontFamily: bodyStack, fontSize: 10, opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.18em", marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );

    return (
      <div style={{ fontFamily: bodyStack, minHeight: "100vh", display: "flex", flexWrap: "wrap", background: L.paper }}>
        {HeroPanel}

        <div style={{ flex: "1 1 400px", background: L.paper, display: "flex", alignItems: "center", justifyContent: "center", padding: "56px 40px" }}>
          <div style={{ width: "100%", maxWidth: 340 }}>
            {loginStep === "landing" ? (
              <div>
                <div style={{ ...eyebrow(L.paperFaint), marginBottom: 22 }}>Africa Area · Restricted</div>
                <div style={{ fontFamily: displayStack, fontSize: 34, fontWeight: 600, color: L.paperInk, lineHeight: 1.1, letterSpacing: "-0.01em", marginBottom: 14 }}>
                  Welcome back.
                </div>
                <div style={{ fontFamily: bodyStack, fontSize: 13.5, color: L.paperSub, marginBottom: 32, lineHeight: 1.6 }}>
                  Sign in to pick up where you left off — pipeline, quotes, and the day's actions.
                </div>
                <button onClick={() => setLoginStep("gate")} style={inkBtnStyle}>
                  Sign in <span style={{ opacity: 0.55 }}>→</span>
                </button>
              </div>
            ) : (
              <div>
                <button onClick={() => { setLoginStep("landing"); setLoginQuery(""); setLoginSelected(null); setLoginPin(""); setLoginError(""); }}
                  style={{ background: "none", border: "none", color: L.paperSub, fontSize: 12, cursor: "pointer", fontFamily: bodyStack, padding: 0, marginBottom: 22, display: "inline-flex", alignItems: "center", gap: 6 }}>
                  ← Back
                </button>
                <div style={{ fontFamily: displayStack, fontSize: 30, fontWeight: 600, color: L.paperInk, lineHeight: 1.1, letterSpacing: "-0.01em", marginBottom: 8 }}>
                  Sign in.
                </div>
                <div style={{ fontFamily: bodyStack, fontSize: 13, color: L.paperSub, marginBottom: 24, lineHeight: 1.6 }}>
                  Type your name, then enter your PIN.
                </div>

                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontFamily: bodyStack, fontSize: 10.5, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: L.paperFaint, marginBottom: 8 }}>Name</div>
                  <input
                    style={ivoryInputStyle}
                    placeholder="Start typing…"
                    value={loginSelected ? loginSelected.name : loginQuery}
                    onChange={(e) => { setLoginQuery(e.target.value); setLoginSelected(null); setLoginError(""); }}
                    autoFocus
                  />
                </div>
                {!loginSelected && matches.length > 0 && (
                  <div style={{ marginBottom: 12, border: `1px solid ${L.paperLine}`, borderRadius: 3, overflow: "hidden", background: L.inkField }}>
                    {matches.slice(0, 6).map((u, idx) => (
                      <button key={u.id} onClick={() => { setLoginSelected(u); setLoginQuery(""); setLoginError(""); }}
                        style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", gap: 8, background: "none", border: "none", borderTop: idx === 0 ? "none" : `1px solid ${L.paperLine}`, padding: "10px 12px", cursor: "pointer", fontFamily: bodyStack, textAlign: "left" }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: L.paperInk }}>{u.name}</span>
                        <Tag color={roleColorMap[u.role] || C.faint}>{u.role}</Tag>
                      </button>
                    ))}
                  </div>
                )}
                {!loginSelected && loginQuery.trim() && matches.length === 0 && (
                  <div style={{ fontFamily: bodyStack, fontSize: 12, color: L.paperFaint, marginBottom: 12 }}>
                    No match — check your spelling.
                  </div>
                )}

                {loginSelected && (
                  <div>
                    <div style={{ fontFamily: bodyStack, fontSize: 10.5, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: L.paperFaint, marginTop: 6, marginBottom: 8 }}>PIN</div>
                    <input
                      type="password" inputMode="numeric" maxLength={4} style={ivoryInputStyle}
                      value={loginPin} onChange={(e) => { setLoginPin(e.target.value.replace(/\D/g, "")); setLoginError(""); }}
                      onKeyDown={(e) => e.key === "Enter" && trySignIn()}
                      autoFocus
                    />
                    {loginError && <div style={{ fontFamily: bodyStack, fontSize: 12, color: C.red, marginTop: 10 }}>{loginError}</div>}
                    <button onClick={trySignIn} style={{ ...inkBtnStyle, marginTop: 16 }}>
                      Continue <span style={{ opacity: 0.55 }}>→</span>
                    </button>
                  </div>
                )}
                {!loginSelected && loginError && <div style={{ fontFamily: bodyStack, fontSize: 12, color: C.red, marginTop: 10 }}>{loginError}</div>}

                <div style={{ fontFamily: bodyStack, fontSize: 11, color: L.paperFaint, marginTop: 32, lineHeight: 1.6, borderTop: `1px solid ${L.paperLine}`, paddingTop: 16 }}>
                  PIN is a basic demo deterrent, not real security. Production sign-in will use banner.aero Google accounts.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const perm = ROLES[me.role] || ROLES["Analyst"];
  const canEdit = perm.edit;
  const isAdmin = perm.admin;
  const canEditCatalog = isAdmin || !!perm.catalog; // Area Director, Analyst, Operations
  const canProcessPayouts = isAdmin || !!perm.finance; // Area Director, Finance
  /* v62: HR Admin can create/deactivate/reactivate user accounts and view
     the audit log, without inheriting isAdmin's full cross-tab rights
     (catalog edit, discount thresholds, terms matrix, etc). Area Director
     retains everything HR Admin has, plus everything else. */
  const canManageUsers = isAdmin || !!perm.hr;
  /* v66: list prices are maintained by exactly one person (Ilya Gromyko),
     regardless of role — not even the Area Director edits prices, by
     explicit policy. Changing the owner means changing this constant. */
  const canEditPriceList = me.id === PRICE_LIST_OWNER_ID;
  const isApproverRole = APPROVAL_LEVELS.some((l) => l.role === me.role);
  const isBD = perm.scope === "region"; // BDs are scoped to the accounts they own (per region sheet)
  const roleOf = (uid_) => users.find((u) => u.id === uid_)?.role;
  /* No backend mail server here — this composes a mailto: draft to the approver's inferred
     banner.aero address (first.last@banner.aero) as an escalation NOTIFICATION INTENT.
     True automated send requires the Supabase backend discussed earlier. */
  const approverEmailOf = (roleOrSlot) => {
    /* v38: slot may be "u:<userId>" — resolve to that user's actual email
       (already on file for PMs). For pure role slots, guess the address
       from the first user with that role (existing behavior). */
    if (typeof roleOrSlot === "string" && roleOrSlot.startsWith("u:")) {
      const u = users.find((x) => x.id === roleOrSlot.slice(2));
      return u?.email || null;
    }
    const u = users.find((x) => x.role === roleOrSlot);
    if (!u) return null;
    return u.email || (u.name.trim().toLowerCase().replace(/[^a-z ]/g, "").split(/\s+/).join(".") + "@banner.aero");
  };
  const notifyApprover = (roleOrSlot, q) => {
    const email = approverEmailOf(roleOrSlot);
    const acctName = acct(q.accountId)?.name || "";
    const desc = describeChainSlot(roleOrSlot, users);
    const subject = encodeURIComponent(`Approval needed — Quote ${q.number} (${acctName})`);
    const body = encodeURIComponent(
      `Quote ${q.number} for ${acctName} requires your approval (${desc.label}).\n\n` +
      `Discount: ${q.discountPct}%\nPayment terms: ${q.paymentTerms || "Cash on Order"}\nNet value: ${fmt(quoteNet(q))}\n\n` +
      `Please review and approve/reject in the Quotes tab of the CRM.\n— Sent from BAI Africa CRM approval workflow`
    );
    if (email) window.open(`mailto:${email}?subject=${subject}&body=${body}`, "_blank");
    persist({ ...data, activities: [...data.activities, { id: uid(), text: `Approval escalation e-mailed to ${desc.label}${email ? " (" + email + ")" : ""} — Quote ${q.number}`, accountId: q.accountId, due: today(), done: true }] });
  };

  const acct = (id) => accounts.find((a) => a.id === id);
  const userById = (id) => users.find((u) => u.id === id);
  const itemById = (id) => catalog.find((p) => p.id === id);
  const owners = users.filter((u) => OWNER_ROLES.includes(u.role));

  /* ---------- scoping: BDs see their own book of accounts; others filter by region ---------- */
  const acctOK = (a) => {
    if (isBD) return a ? a.ownerId === me.id : false;
    if (!a) return true;
    return regionFilter === "All" || a.region === regionFilter;
  };
  const vAccounts = accounts.filter(acctOK);
  const vDeals = deals.filter((d) => acctOK(acct(d.accountId)));
  const vLeads = isBD ? leads.filter((l) => l.ownerId === me.id) : leads.filter((l) => regionFilter === "All" || l.region === regionFilter);
  const vContacts = contacts.filter((c) => acctOK(acct(c.accountId)));
  const vActivities = activities.filter((t) => !t.accountId ? !isBD : acctOK(acct(t.accountId)));
  const vQuotes = quotes.filter((q) => acctOK(acct(q.accountId)));
  const vAircraft = aircraft.filter((x) => acctOK(acct(x.accountId)));
  const vAog = aogCases.filter((x) => acctOK(acct(x.accountId)));

  /* v38: pendingSlotOf returns the raw chain slot (role name OR "u:<id>")
     for the next approver. pendingApproverOf resolves it to a UI descriptor.
     pendingRoleOf is kept for back-compat where existing code compared to
     a role — for user-slot chains, it returns "Product Manager". */
  const pendingSlotOf = (q) => q.status === "Pending Approval" ? q.chain[q.approvals.filter((a) => a.decision === "Approved").length] : null;
  const pendingApproverOf = (q) => {
    const s = pendingSlotOf(q);
    return s == null ? null : describeChainSlot(s, users);
  };
  const pendingRoleOf = (q) => {
    const s = pendingSlotOf(q);
    if (s == null) return null;
    return typeof s === "string" && s.startsWith("u:") ? "Product Manager" : s;
  };
  const myApprovalQueue = quotes.filter((q) => {
    const s = pendingSlotOf(q);
    return s != null && canDecideSlot(s, me);
  });

  /* ---------- mutations ---------- */
  const guard = (fn) => (...args) => { if (!canEdit) return; fn(...args); };

  const upsert = (key, item) => {
    if (key === "deals") {
      const prev = data.deals.find((x) => x.id === item.id);
      const stageChanged = !prev || prev.stage !== item.stage;
      item = {
        ...item, lastTouch: today(),
        stageHistory: stageChanged ? [...(item.stageHistory || prev?.stageHistory || []), { stage: item.stage, date: today() }] : (item.stageHistory || prev?.stageHistory || []),
      };
      const list = data.deals;
      const exists = list.some((x) => x.id === item.id);
      persist({ ...data, deals: exists ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item] });
      if (item.stage === "Meeting Held" && (!prev || prev.stage !== "Meeting Held")) setModal({ type: "meetingNote", dealId: item.id });
      else setModal(null);
      return;
    }
    if (key === "quotes" && item.aogCaseId) {
      /* v48: quote created from an AOG case — link back and flip the AOG
         case Open -> Quoted (only if it hadn't already moved on, e.g.
         Shipped/Closed shouldn't be dragged backwards by a late save). */
      const list = data.quotes;
      const exists = list.some((x) => x.id === item.id);
      const nextAog = data.aogCases.map((c) => (c.id === item.aogCaseId ? { ...c, quoteId: item.id, status: c.status === "Open" ? "Quoted" : c.status } : c));
      persist({ ...data, quotes: exists ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item], aogCases: nextAog });
      setModal(null);
      return;
    }
    const list = data[key];
    const exists = list.some((x) => x.id === item.id);
    persist({ ...data, [key]: exists ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item] });
    setModal(null);
  };
  const remove = guard((key, id) => {
    if (!window.confirm("Delete this record?")) return;
    let next = { ...data, [key]: data[key].filter((x) => x.id !== id) };
    if (key === "accounts") next = { ...next, deals: next.deals.filter((d) => d.accountId !== id), contacts: next.contacts.filter((c) => c.accountId !== id), interactions: next.interactions.filter((i) => i.accountId !== id), quotes: next.quotes.filter((q) => q.accountId !== id) };
    persist(next);
  });
  const setStage = guard((dealId, stage) => {
    const prev = deals.find((d) => d.id === dealId);
    persist({
      ...data,
      deals: deals.map((d) => d.id === dealId ? {
        ...d, stage,
        prob: settings.stageProb?.[stage] ?? STAGE_PROB[stage] ?? d.prob,
        forecastCat: STAGE_FCAT[stage] || d.forecastCat,
        closedAt: (stage === "Won" || stage === "Lost") ? (d.closedAt || today()) : "",
        lastTouch: today(),
        stageHistory: (prev && prev.stage === stage) ? (d.stageHistory || []) : [...(d.stageHistory || []), { stage, date: today() }],
      } : d),
    });
    if (stage === "Lost") setModal({ type: "lostReason", dealId });
    else if (stage === "Meeting Held" && prev && prev.stage !== "Meeting Held") setModal({ type: "meetingNote", dealId });
  });
  const toggleTask = guard((id) => persist({ ...data, activities: activities.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
  /* v80: collection status workflow. BD can move to Invoiced; Finance/AD
     can set any status. Commission only triggers at Collected.
     Every status change is audit-logged. */
  const setCollectionStatus = (dealId, newStatus) => {
    const d = deals.find((x) => x.id === dealId);
    if (!d) return;
    const myRole = me.role;
    if (!canSetCollectionStatus(newStatus, myRole)) {
      alert(`Your role (${myRole}) cannot set status "${newStatus}" — BD can set Invoiced; Finance and Area Director can set any status.`);
      return;
    }
    const prev = effectiveCollectionStatus(d);
    const collectedAt = newStatus === "Collected" ? (d.collectedAt || today()) : (newStatus === "Invoiced" ? "" : d.collectedAt || "");
    persist({
      ...data,
      deals: deals.map((x) => (x.id === dealId ? { ...x, collectionStatus: newStatus, collectedAt } : x)),
      auditLog: [...(data.auditLog || []), auditEntry("collection-status", "deal", dealId, d.name, `${prev} → ${newStatus}`)],
    });
  };
  /* Legacy toggle for any code still referencing it — routes through setCollectionStatus */
  const toggleCollected = (dealId) => {
    const d = deals.find((x) => x.id === dealId);
    if (!d) return;
    const cur = effectiveCollectionStatus(d);
    setCollectionStatus(dealId, cur === "Collected" ? "Invoiced" : "Collected");
  };
  /* Cross-territory agreement — arranged by the Area Director between two BDs on one deal */
  const setAgreement = (dealId, agreement) => {
    if (!isAdmin) return;
    persist({ ...data, deals: deals.map((d) => (d.id === dealId ? { ...d, agreement } : d)) });
  };
  const recordPayout = (payout) => {
    if (!canProcessPayouts) return;
    persist({ ...data, payouts: [...payouts, { id: uid(), ...payout }] });
  };
  const setLeadStatus = guard((id, status) => persist({ ...data, leads: leads.map((l) => (l.id === id ? { ...l, status } : l)) }));
  const setLeadRank = guard((id, rank) => persist({ ...data, leads: leads.map((l) => (l.id === id ? { ...l, rank } : l)) }));

  /* v62: deletion is retired from the CRM. Soft, logged operations
     replace it everywhere. auditEntry() builds one append-only record;
     every void/reactivate/deactivate handler below appends one. */
  /* v69: customer approval lifecycle. Status changes are an Area
     Director compliance decision, and every change is audit-logged
     (old -> new). isQuotable() is the single gate every quote-creation
     path checks: only "Banner approved" accounts can be quoted. */
  const setApprovalStatus = (acctId, status) => {
    if (!isAdmin || !APPROVAL_STATUSES.includes(status)) return;
    const a = accounts.find((x) => x.id === acctId);
    if (!a || (a.approvalStatus || "Not submitted") === status) return;
    persist({
      ...data,
      accounts: accounts.map((x) => (x.id === acctId ? { ...x, approvalStatus: status } : x)),
      auditLog: [...(data.auditLog || []), auditEntry("approval-status", "account", acctId, a.name, `${a.approvalStatus || "Not submitted"} -> ${status}`)],
    });
  };
  /* v79: Area Director can reassign account ownership inline from the
     Accounts tab. Enforced server-side at save; every reassignment is
     audit-logged with the old and new owner names. */
  const setAccountOwner = (acctId, newOwnerId) => {
    if (!isAdmin) return;
    const a = accounts.find((x) => x.id === acctId);
    if (!a || a.ownerId === newOwnerId) return;
    const prevName = userById(a.ownerId)?.name || a.ownerId || "Unassigned";
    const newName = users.find((u) => u.id === newOwnerId)?.name || newOwnerId;
    persist({
      ...data,
      accounts: accounts.map((x) => (x.id === acctId ? { ...x, ownerId: newOwnerId } : x)),
      auditLog: [...(data.auditLog || []), auditEntry("owner-change", "account", acctId, a.name, `${prevName} -> ${newName}`)],
    });
  };
  const isQuotable = (acctId) => {
    const a = accounts.find((x) => x.id === acctId);
    return (a?.approvalStatus || "Not submitted") === "Banner approved";
  };
  const quoteGateAlert = (acctId) => {
    const a = accounts.find((x) => x.id === acctId);
    alert(`${a?.name || "This account"} is not a Banner-approved customer yet (status: ${a?.approvalStatus || "Not submitted"}). Quotes can only be created for approved customers — move the account through due diligence first.`);
  };

  const auditEntry = (action, targetType, targetId, targetLabel, reason) => ({
    id: uid(), at: new Date().toISOString(), action, targetType, targetId, targetLabel,
    reason: reason || "", actorId: me.id, actorName: me.name,
  });

  /* Opportunities are VOIDED, never deleted. Requires a reason. Voided
     opps disappear from Pipeline's default view (a "Show voided" toggle
     reveals them) but the record — and every quote/activity that ever
     referenced it — stays completely intact. */
  const voidDeal = guard((dealId, reason) => {
    if (!reason || !reason.trim()) return;
    const d = deals.find((x) => x.id === dealId);
    if (!d) return;
    persist({
      ...data,
      deals: deals.map((x) => (x.id === dealId ? { ...x, voidedAt: today(), voidReason: reason.trim(), voidedBy: me.id, voidedByName: me.name } : x)),
      auditLog: [...(data.auditLog || []), auditEntry("void", "opportunity", dealId, `${d.oppNumber || ""} ${d.name}`.trim(), reason.trim())],
    });
    setModal(null);
  });
  /* Reactivation is Area-Director-only — voiding-in-error happens, and
     forcing a full re-key of a legitimate opportunity is worse than a
     logged undo. Still fully audited. */
  const reactivateDeal = (dealId) => {
    if (!isAdmin) return;
    const d = deals.find((x) => x.id === dealId);
    if (!d) return;
    persist({
      ...data,
      deals: deals.map((x) => (x.id === dealId ? { ...x, voidedAt: "", voidReason: "", voidedBy: "", voidedByName: "" } : x)),
      auditLog: [...(data.auditLog || []), auditEntry("reactivate", "opportunity", dealId, `${d.oppNumber || ""} ${d.name}`.trim(), `Previously voided: ${d.voidReason || ""}`)],
    });
  };

  /* Users are DEACTIVATED, never deleted. Everything they own — deals,
     contacts, activities, quote history — stays intact and visible
     under their name; only sign-in access is revoked. Available to the
     Area Director or HR Admin (canManageUsers), never to a user acting
     on themselves or on the Area Director seat. */
  const deactivateUser = (userId, reason) => {
    if (!canManageUsers || !reason || !reason.trim()) return;
    const u = users.find((x) => x.id === userId);
    if (!u || u.role === "Area Director" || userId === me.id) return;
    persist({
      ...data,
      users: users.map((x) => (x.id === userId ? { ...x, active: false } : x)),
      auditLog: [...(data.auditLog || []), auditEntry("deactivate", "user", userId, u.name, reason.trim())],
    });
  };
  const reactivateUser = (userId) => {
    if (!canManageUsers) return;
    const u = users.find((x) => x.id === userId);
    if (!u) return;
    persist({
      ...data,
      users: users.map((x) => (x.id === userId ? { ...x, active: true } : x)),
      auditLog: [...(data.auditLog || []), auditEntry("reactivate", "user", userId, u.name, "")],
    });
  };

  /* v48: AOG -> Quote. AOG doesn't wait for lead qualification — it's
     already a confirmed, urgent need — so this auto-creates a fresh
     opportunity (same "create fresh" path Pipeline already offers) and
     opens the SAME QuoteForm every other quote uses. No separate CPQ,
     approval matrix, or PDF path: consistency by construction, not by
     convention. The quote links back to the AOG case on save (see
     upsert's "quotes" branch), flipping status Open -> Quoted. */
  const createQuoteFromAog = guard((cse) => {
    const account = accounts.find((a) => a.id === cse.accountId);
    if (!account) { alert("This AOG case has no linked account. Edit the case and link an account first."); return; }
    /* v69: the quote gate applies to AOG too — an unapproved operator's
       AOG case still can't receive a Banner quote until approval. */
    if (!isQuotable(cse.accountId)) { quoteGateAlert(cse.accountId); return; }
    /* v49: reuse the opportunity if one was already created for this case
       (e.g. the quote modal was opened once and cancelled) rather than
       spawning a duplicate every time "Create quote" is clicked. */
    let oppId = cse.oppId;
    let oppNumber = cse.oppNumber;
    if (!oppId || !deals.some((d) => d.id === oppId)) {
      oppId = uid();
      oppNumber = genOppNumber(deals);
      const opp = {
        id: oppId, oppNumber, accountId: cse.accountId, ownerId: account.ownerId || me.id,
        name: `AOG — ${cse.acType || "aircraft"}${cse.reg ? " " + cse.reg : ""} — ${cse.need || "part need"}`,
        stage: "Quote / RFQ", value: 0, lines: [], forecastCat: "Best Case",
        lastTouch: today(), stageHistory: [{ stage: "Quote / RFQ", date: today() }],
        notes: `Opened directly from AOG case ${cse.number}.`,
      };
      persist({
        ...data, deals: [...deals, opp],
        aogCases: aogCases.map((c) => (c.id === cse.id ? { ...c, oppId, oppNumber } : c)),
      });
    }
    setModal({
      type: "quote",
      preset: {
        accountId: cse.accountId, oppId,
        customerRef: cse.number,
        notes: `AOG case ${cse.number} — ${cse.need || "part need"} — ${cse.acType || ""}${cse.reg ? " " + cse.reg : ""}.`,
        aogCaseId: cse.id,
      },
    });
  });

  const convertLead = guard((lead) => {
    /* v39 discipline: a lead must be Qualified before it can become an
       opportunity. Unqualified leads need discovery first; Converted /
       Retired leads are already terminal. */
    if (lead.status !== "Qualified") {
      alert(`Only Qualified leads can be converted. This lead is "${lead.status}" — set its status to Qualified first (or, if the lead isn't going to progress, create the opportunity fresh in Pipeline and mark the lead Retired).`);
      return;
    }
    const account = accounts.find((a) => a.id === lead.accountId);
    if (!account) { alert("This lead has no linked account. Edit the lead and link an existing account, or create the account first."); return; }
    let newContacts = contacts;
    if (!lead.contactId && lead.contactName) {
      newContacts = [...contacts, { id: uid(), name: lead.contactName, title: lead.title || "", accountId: account.id, email: "", phone: "", notes: `From lead conversion.` }];
    }
    const opp = {
      id: uid(), oppNumber: genOppNumber(deals), name: `${PRODUCTS[lead.product]?.short || lead.product} — ${account.name}`, accountId: account.id, ownerId: lead.ownerId || me.id,
      lines: [{ product: lead.product, value: Number(lead.est) || 0 }],
      stage: "Contacted", prob: 20, forecastCat: "Pipeline", closeDate: "", notes: lead.notes || "", createdAt: today(), closedAt: "", lastTouch: today(), meetingNotes: [], agreement: null,
    };
    persist({
      ...data, contacts: newContacts, deals: [...deals, opp],
      leads: leads.map((l) => (l.id === lead.id ? { ...l, status: "Converted" } : l)),
    });
    setTab("pipeline");
  });

  /* ---------- quote workflow ---------- */
  const updateQuote = (id, patch) => persist({ ...data, quotes: quotes.map((q) => (q.id === id ? { ...q, ...patch } : q)) });

  const submitQuote = guard((q) => {
    if (!q.rfqDate) { alert("RFQ received date is mandatory before a quote can be submitted."); return; }
    const term = q.paymentTerms || "Cash on Order";
    /* v38: fullChainForQuote prepends Product Manager slots (one per unique
       product line in the quote, keyed by user id "u:<pmId>") before the
       existing discount/terms role chain. Technical/solution sign-off first,
       commercial sign-off second. */
    const chain = fullChainForQuote(q.lines || [], catalog, Number(q.discountPct) || 0, term, thresholds, termsMatrix);
    if (chain.length === 0) {
      updateQuote(q.id, { status: "Approved", chain: [], approvals: [{ role: "Auto", decision: "Approved", byName: "System", date: today(), comment: `Discount ${q.discountPct}% within standard discretion (≤${thresholds.ad}%), terms "${term}" require no approval, and no BAI HQ Product Manager sign-off required for these product lines.` }] });
    } else {
      updateQuote(q.id, { status: "Pending Approval", chain, approvals: [] });
      notifyApprover(chain[0], q);
    }
  });

  const decideQuote = (q, decision) => {
    const slot = pendingSlotOf(q);
    if (slot == null || !canDecideSlot(slot, me)) return;
    let comment = "";
    if (decision === "Rejected") comment = window.prompt("Reason for rejection (shared with the owner):", "") || "";
    /* Store role name even for user slots so historical rendering stays readable. */
    const roleLabel = typeof slot === "string" && slot.startsWith("u:") ? "Product Manager" : me.role;
    const approvals = [...q.approvals, { role: roleLabel, decision, byName: me.name, byUserId: me.id, date: today(), comment }];
    if (decision === "Rejected") {
      updateQuote(q.id, { approvals, status: "Rejected" });
    } else {
      const approvedCount = approvals.filter((a) => a.decision === "Approved").length;
      const stillPending = approvedCount < q.chain.length;
      updateQuote(q.id, { approvals, status: stillPending ? "Pending Approval" : "Approved" });
      if (stillPending) notifyApprover(q.chain[approvedCount], { ...q, approvals });
    }
  };

  /* Oracle-style CRM<->CPQ sync: quote status drives the linked opportunity and order hand-off */
  const setQuoteStatus = (qid, status) => {
    if (!canEdit) return;
    const q = quotes.find((x) => x.id === qid);
    if (!q) return;
    let next = { ...data, quotes: quotes.map((x) => (x.id === qid ? { ...x, status, sentAt: status === "Sent" ? today() : x.sentAt } : x)) };
    if (q.oppId) {
      next = {
        ...next,
        deals: next.deals.map((d) => {
          if (d.id !== q.oppId) return d;
          if (status === "Sent" && STAGES.indexOf(d.stage) < STAGES.indexOf("Quote / RFQ")) {
            return { ...d, stage: "Quote / RFQ", prob: settings.stageProb?.["Quote / RFQ"] ?? STAGE_PROB["Quote / RFQ"], forecastCat: STAGE_FCAT["Quote / RFQ"] };
          }
          if (status === "Accepted") {
            const byLine = {};
            (q.lines || []).forEach((l) => {
              const item = catalog.find((p) => p.id === l.itemId);
              const pl = item?.productLine || "Oshino Lamps";
              byLine[pl] = (byLine[pl] || 0) + (Number(l.qty) || 0) * (Number(l.unitPrice) || 0) * (1 - (Number(q.discountPct) || 0) / 100);
            });
            return { ...d, stage: "Won", prob: 100, forecastCat: "Closed", closedAt: today(), lines: Object.entries(byLine).map(([product, value]) => ({ product, value: Math.round(value) })) };
          }
          return d;
        }),
      };
    }
    if (status === "Accepted") {
      next = { ...next, activities: [...next.activities, { id: uid(), text: `Raise sales order for ${q.number} — ${acct(q.accountId)?.name || ""} (order-to-cash hand-off)`, accountId: q.accountId, due: today(), done: false }] };
    }
    persist(next);
  };

  const signOut = () => persist({ ...data, settings: { ...settings, currentUserId: "" } });
  const resetAll = async () => {
    if (!isAdmin) return;
    if (!window.confirm("Reset the CRM to the starter dataset? All changes will be lost.")) return;
    await persist(SEED);
  };

  const tabs = [
    ["dashboard", "Dashboard", LayoutDashboard],
    ["leads", "Leads", UserPlus],
    ["pipeline", "Opportunities", Target],
    ["quotes", `Quotes${myApprovalQueue.length ? ` (${myApprovalQueue.length})` : ""}`, FileText],
    ["products", "Products", Package],
    ["accounts", "Accounts", Building2],
    ["contacts", "Contacts", Users],
    ["actions", "Actions", CheckSquare],
    ["forecast", "Forecast", TrendingUp],
    ["insights", "Insights", BarChart3],
    ["commissions", "Commissions", DollarSign],
    ["a360", "Aircraft 360", Radar],
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", background: C.bg, minHeight: "100vh", color: C.ink }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; width: 100%; max-width: 100vw; overflow-x: hidden; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
        #root { width: 100%; max-width: 100vw; overflow-x: hidden; }
        img, svg { max-width: 100%; }
        input, select, textarea, button { max-width: 100%; font-family: inherit; }
        select:focus, input:focus, textarea:focus, button:focus-visible { outline: 2px solid ${C.blue}; outline-offset: 1px; }
        table { border-collapse: collapse; width: 100%; }
        th { text-align: left; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: ${C.sub}; padding: 8px 10px; border-bottom: 1px solid ${C.line}; white-space: nowrap; }
        td { padding: 10px; border-bottom: 1px solid ${C.line}; font-size: 14px; vertical-align: top; }
        select:disabled { opacity: 0.7; cursor: not-allowed; }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
        /* Prevent iOS Safari's auto-zoom when focusing a form field smaller than 16px */
        @media (max-width: 640px) {
          input, select, textarea { font-size: 16px !important; }
          .bai-header-title { font-size: 14px !important; }
          .bai-header-sub { display: none; }
          .bai-main { padding: 14px 10px 50px !important; }
          th, td { padding: 7px 8px !important; }
        }
      `}</style>

      <header style={{ background: C.blueDeep, color: "#fff", padding: "14px 20px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Plane size={22} style={{ transform: "rotate(-45deg)" }} />
            <div>
              <div className="bai-header-title" style={{ fontSize: 16, fontWeight: 700, letterSpacing: "0.02em" }}>BAI Africa CRM</div>
              <div className="bai-header-sub" style={{ fontSize: 11, opacity: 0.75, letterSpacing: "0.08em", textTransform: "uppercase" }}>Banner Aircraft International · Africa Area</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, flexWrap: "wrap" }}>
            <span style={{ opacity: 0.8 }}>{saveState}</span>
            {myApprovalQueue.length > 0 && (
              <button onClick={() => setTab("quotes")} style={{ background: C.amber, border: "none", color: "#fff", borderRadius: 4, padding: "6px 9px", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>
                {myApprovalQueue.length} awaiting your approval
              </button>
            )}
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", borderRadius: 4, padding: "5px 9px" }}>
              {canEdit ? null : <Eye size={12} />}
              <strong>{me.name}</strong>
              <Tag color={roleColorMap[me.role] || C.faint}>{me.role}</Tag>
            </span>
            {isBD ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, border: "1px solid rgba(255,255,255,0.35)", borderRadius: 4, padding: "5px 9px" }}>
                <Lock size={12} /> My accounts{me.region ? ` · ${me.region}` : ""}
              </span>
            ) : (
              <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} style={{ ...inputStyle, width: "auto", padding: "6px 8px", fontSize: 12 }}>
                <option>All</option>
                {REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            )}
            {canManageUsers && (
              <button onClick={() => setModal({ type: "team" })} title="Users & roles" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.35)", color: "#fff", borderRadius: 4, padding: "6px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}>
                <Settings size={13} /> Users
              </button>
            )}
            {isAdmin && (
              <button onClick={resetAll} title="Reset to starter data" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.35)", color: "#fff", borderRadius: 4, padding: "6px 8px", cursor: "pointer", fontSize: 12 }}>
                <RotateCcw size={13} />
              </button>
            )}
            <button onClick={signOut} title="Switch user" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.35)", color: "#fff", borderRadius: 4, padding: "6px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}>
              <LogOut size={13} /> Switch
            </button>
          </div>
        </div>
      </header>

      {!canEdit && (
        <div style={{ background: C.amberBg, borderBottom: `1px solid ${C.line}`, padding: "8px 20px", fontSize: 12, color: C.amber, textAlign: "center", fontWeight: 600 }}>
          <Eye size={12} style={{ verticalAlign: "-2px", marginRight: 5 }} />
          View-only access — {me.role} can review all data{isApproverRole ? " and approve or reject quotes pending at their level" : ""}.
        </div>
      )}

      <nav style={{ background: C.surface, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", overflowX: "auto" }}>
          {tabs.map(([key, label, Icon]) => (
            <button key={key} onClick={() => setTab(key)} style={{ background: "none", border: "none", cursor: "pointer", padding: "12px 13px", fontSize: 13, fontWeight: 600, fontFamily: "inherit", color: tab === key ? C.blue : C.sub, borderBottom: tab === key ? `2px solid ${C.blue}` : "2px solid transparent", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
      </nav>

      <main className="bai-main" style={{ maxWidth: 1180, margin: "0 auto", padding: "20px 16px 60px", width: "100%" }}>
        {tab === "dashboard" && <Dashboard deals={vDeals} leads={vLeads} activities={vActivities} quotes={vQuotes} accounts={vAccounts} aogCases={vAog} acct={acct} userById={userById} setTab={setTab} jumpToAog={jumpToAog} />}
        {tab === "leads" && <Leads leads={vLeads} acct={acct} canEdit={canEdit} setStatus={setLeadStatus} setRank={setLeadRank} convert={convertLead} onAdd={() => setModal({ type: "lead" })} onEdit={(l) => setModal({ type: "lead", item: l })} />}
        {tab === "pipeline" && <Pipeline deals={vDeals} quotes={quotes} acct={acct} userById={userById} canEdit={canEdit} isAdmin={isAdmin} canProcessPayouts={canProcessPayouts} me={me} toggleCollected={toggleCollected} setCollectionStatus={setCollectionStatus} onAgreement={(d) => setModal({ type: "agreement", dealId: d.id })} setStage={setStage} onAdd={() => setModal({ type: "deal" })} onEdit={(d) => setModal({ type: "deal", item: d })} onVoid={(d) => setModal({ type: "voidDeal", item: d })} onReactivateDeal={reactivateDeal} onQuote={(d) => { if (!isQuotable(d.accountId)) { quoteGateAlert(d.accountId); return; } setModal({ type: "quote", preset: { accountId: d.accountId, oppId: d.id } }); }} />}
        {tab === "quotes" && <Quotes quotes={vQuotes} deals={deals} me={me} users={users} canEdit={canEdit} thresholds={thresholds} isAdmin={isAdmin} acct={acct} userById={userById} itemById={itemById} pendingRoleOf={pendingRoleOf} pendingSlotOf={pendingSlotOf} pendingApproverOf={pendingApproverOf} decideQuote={decideQuote} submitQuote={submitQuote} setQuoteStatus={setQuoteStatus} termsMatrix={termsMatrix} onTermsMatrix={(m) => isAdmin && persist({ ...data, settings: { ...settings, termsMatrix: m } })} onAdd={() => setModal({ type: "quote" })} onEdit={(q) => setModal({ type: "quote", item: q })} updateQuote={updateQuote} onThresholds={(th) => isAdmin && persist({ ...data, settings: { ...settings, thresholds: th } })} />}
        {tab === "products" && <Products catalog={catalog} users={users} isAdmin={canEditCatalog} canEditPriceList={canEditPriceList} onQuickPrice={(itemId, newPrice) => {
          /* v66: inline price edit — owner only, guarded here as well. */
          if (!canEditPriceList) return;
          const prev = catalog.find((x) => x.id === itemId);
          if (!prev || Number(prev.listPrice) === Number(newPrice)) return;
          persist({
            ...data,
            catalog: catalog.map((x) => (x.id === itemId ? { ...x, listPrice: Number(newPrice) || 0 } : x)),
            auditLog: [...(data.auditLog || []), auditEntry("price-update", "catalog item", itemId, `${prev.pn || prev.name}`, `${fmt2(Number(prev.listPrice) || 0)} -> ${fmt2(Number(newPrice) || 0)}`)],
          });
        }} onAdd={() => setModal({ type: "product" })} onEdit={(p) => setModal({ type: "product", item: p })} />}
        {tab === "accounts" && <Accounts accounts={vAccounts} deals={deals} quotes={vQuotes} catalog={catalog} interactions={interactions} userById={userById} users={users} canEdit={canEdit} isAdmin={isAdmin} onAdd={() => setModal({ type: "account" })} onEdit={(a) => setModal({ type: "account", item: a })} onLog={(a) => setModal({ type: "interaction", account: a })} onReg={(a) => setModal({ type: "reg", account: a })} onApproval={setApprovalStatus} onChangeOwner={setAccountOwner} />}
        {tab === "contacts" && <Contacts contacts={vContacts} acct={acct} canEdit={canEdit} onAdd={() => setModal({ type: "contact" })} onEdit={(c) => setModal({ type: "contact", item: c })} />}
        {tab === "actions" && <Actions activities={vActivities} acct={acct} canEdit={canEdit} toggle={toggleTask} onAdd={() => setModal({ type: "activity" })} />}
        {tab === "forecast" && <Forecast deals={vDeals} accounts={vAccounts} settings={settings} isAdmin={isAdmin} userById={userById} users={users} isBD={isBD} me={me} onQuota={(q) => isAdmin && persist({ ...data, settings: { ...settings, monthlyQuota: q } })} onStageProb={(sp) => isAdmin && persist({ ...data, settings: { ...settings, stageProb: sp } })} onQuotaPlan={(annualTarget, repQuotas) => isAdmin && persist({ ...data, settings: { ...settings, annualTarget, repQuotas } })} />}
        {tab === "insights" && <Insights deals={vDeals} accounts={vAccounts} quotes={vQuotes} catalog={catalog} acct={acct} userById={userById} users={users} me={me} isBD={isBD} isAdmin={isAdmin} roleOf={roleOf} payouts={payouts} />}
        {tab === "commissions" && <Commissions deals={deals} users={users} me={me} isBD={isBD} isAdmin={isAdmin} canProcessPayouts={canProcessPayouts} payouts={payouts} roleOf={roleOf} onRecordPayout={(owner, defaultAmount) => setModal({ type: "payout", owner, defaultAmount })} />}
        {tab === "a360" && <Aircraft360 accounts={vAccounts} allAccounts={accounts} aircraft={vAircraft} aogCases={vAog} catalog={catalog} deals={vDeals} quotes={vQuotes} contacts={vContacts} acct={acct} userById={userById} canEdit={canEdit} isAdmin={isAdmin} isBD={isBD} industryContacts={industryContacts} sub={a360Sub} setSub={setA360Sub} onAddAircraft={(preset) => setModal({ type: "aircraft", preset })} onEditAircraft={(x) => setModal({ type: "aircraft", item: x })} onAddAog={() => setModal({ type: "aog" })} onEditAog={(x) => setModal({ type: "aog", item: x })} setAogStatus={(id, status) => canEdit && persist({ ...data, aogCases: aogCases.map((c) => (c.id === id ? { ...c, status, closedAt: status === "Closed" ? today() : "" } : c)) })} onCreateQuoteFromAog={createQuoteFromAog} onAddIndustry={() => setModal({ type: "industryContact" })} onEditIndustry={(x) => setModal({ type: "industryContact", item: x })} />}
      </main>

      {canEdit && modal?.type === "deal" && <DealForm item={modal.item} deals={deals} accounts={isBD ? accounts.filter((a) => a.ownerId === me.id) : accounts} owners={owners} me={me} lockOwner={isBD} roleOf={roleOf} stageProb={settings.stageProb} onSave={(d) => upsert("deals", d)} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "voidDeal" && <VoidDealModal deal={modal.item} acct={acct} onVoid={voidDeal} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "quote" && <QuoteForm item={modal.item} preset={modal.preset} accounts={(isBD ? accounts.filter((a) => a.ownerId === me.id) : accounts).filter((a) => modal.item ? true : (a.approvalStatus || "Not submitted") === "Banner approved")} deals={deals} contacts={contacts} quotes={quotes} catalog={catalog} me={me} thresholds={thresholds} termsMatrix={termsMatrix} quoteCount={quotes.length} onSave={(q) => upsert("quotes", q)} onClose={() => setModal(null)} />}
      {canEditCatalog && modal?.type === "product" && <ProductForm item={modal.item} canEditPriceList={canEditPriceList} priceOwnerName={users.find((u) => u.id === PRICE_LIST_OWNER_ID)?.name || "the price-list owner"} onSave={(p) => {
        /* v66: enforcement lives HERE, not just in the disabled input —
           same principle as decideQuote's internal check. A non-owner's
           save keeps the stored price no matter what the payload says;
           an owner's price change is audit-logged. */
        const prev = catalog.find((x) => x.id === p.id);
        let next = p;
        if (!canEditPriceList) {
          next = { ...p, listPrice: prev ? prev.listPrice : 0 };
        } else if (prev && Number(prev.listPrice) !== Number(p.listPrice)) {
          persist({
            ...data,
            catalog: catalog.map((x) => (x.id === p.id ? next : x)),
            auditLog: [...(data.auditLog || []), auditEntry("price-update", "catalog item", p.id, `${p.pn || p.name}`, `${fmt2(Number(prev.listPrice) || 0)} -> ${fmt2(Number(p.listPrice) || 0)}`)],
          });
          setModal(null);
          return;
        }
        upsert("catalog", next);
      }} onClose={() => setModal(null)} />}
      {(isAdmin || (canEdit && modal?.item)) && modal?.type === "account" && <AccountForm item={modal.item} owners={owners} me={me} lockOwner={isBD} onSave={(a) => upsert("accounts", a)} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "contact" && <ContactForm item={modal.item} accounts={isBD ? accounts.filter((a) => a.ownerId === me.id) : accounts} onSave={(c) => upsert("contacts", c)} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "activity" && <ActivityForm accounts={isBD ? accounts.filter((a) => a.ownerId === me.id) : accounts} onSave={(t) => upsert("activities", t)} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "lead" && <LeadForm item={modal.item} accounts={isBD ? accounts.filter((a) => a.ownerId === me.id) : accounts} contacts={contacts} onSave={(l) => upsert("leads", { ...l, ownerId: l.ownerId || me.id })} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "interaction" && <InteractionForm account={modal.account} onSave={(i) => upsert("interactions", i)} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "aircraft" && <AircraftForm item={modal.item} preset={modal.preset} accounts={isBD ? accounts.filter((a) => a.ownerId === me.id) : accounts} onSave={(x) => upsert("aircraft", x)} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "aog" && <AogForm item={modal.item} accounts={isBD ? accounts.filter((a) => a.ownerId === me.id) : accounts} me={me} onSave={(x) => upsert("aogCases", x)} onClose={() => setModal(null)} />}
      {isAdmin && modal?.type === "industryContact" && <IndustryContactForm item={modal.item} onSave={(x) => upsert("industryContacts", x)} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "meetingNote" && <MeetingNoteForm onSave={(note) => { persist({ ...data, deals: deals.map((d) => (d.id === modal.dealId ? { ...d, meetingNotes: [...(d.meetingNotes || []), note] } : d)) }); setModal(null); }} onClose={() => setModal(null)} />}
      {isAdmin && modal?.type === "agreement" && <AgreementForm deal={deals.find((d) => d.id === modal.dealId)} bds={users.filter((u) => u.role === "Territory Manager (BD)")} onSave={(agr) => { setAgreement(modal.dealId, agr); setModal(null); }} onClose={() => setModal(null)} />}
      {canProcessPayouts && modal?.type === "payout" && <PayoutForm owner={modal.owner} defaultAmount={modal.defaultAmount} onSave={(p) => { recordPayout(p); setModal(null); }} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "lostReason" && <LostReasonForm onSave={(reason, note) => { persist({ ...data, deals: deals.map((d) => (d.id === modal.dealId ? { ...d, lossReason: reason, lossNote: note } : d)) }); setModal(null); }} onClose={() => setModal(null)} />}
      {canEdit && modal?.type === "reg" && <RegForm account={modal.account} onSave={(reg) => upsert("accounts", { ...modal.account, reg })} onClose={() => setModal(null)} />}
      {canManageUsers && modal?.type === "team" && <UsersForm users={users} me={me} isAdmin={isAdmin} canManageUsers={canManageUsers} auditLog={data.auditLog} onSave={(newUsers, newAudit) => { persist({ ...data, users: newUsers, auditLog: [...(data.auditLog || []), ...(newAudit || [])] }); setModal(null); }} onClose={() => setModal(null)} />}
    </div>
  );
}

/* ---------------------------- Dashboard ---------------------------- */

function Dashboard({ deals, leads, activities, quotes, accounts, aogCases = [], acct, userById, setTab, jumpToAog }) {
  const [openKpi, setOpenKpi] = useState(null);
  const [openStage, setOpenStage] = useState(null);
  const [expandRadar, setExpandRadar] = useState(null);

  const open = deals.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
  const won = deals.filter((d) => d.stage === "Won");
  const totals = {
    open: open.reduce((s, d) => s + dealValue(d), 0),
    weighted: open.reduce((s, d) => s + dealWeighted(d), 0),
    forecastCat: open.filter((d) => d.forecastCat === "Forecast").reduce((s, d) => s + dealValue(d), 0),
    commMatured: won.filter((d) => d.collectedAt).reduce((s, d) => s + dealCommission(d, userById ? userById(d.ownerId)?.role : undefined), 0),
    commPending: won.filter((d) => !d.collectedAt).reduce((s, d) => s + dealCommission(d, userById ? userById(d.ownerId)?.role : undefined), 0),
  };
  const pendingQuotes = quotes.filter((q) => q.status === "Pending Approval");
  const openLeads = leads.filter((l) => l.status !== "Converted" && l.status !== "Retired");
  const overdue = activities.filter((t) => !t.done && t.due && t.due < today());
  const nextActions = activities.filter((t) => !t.done).sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999")).slice(0, 5);

  /* v48: AOG moved into daily visibility — open cases, oldest open case
     age, and how many have already been converted to a quote. */
  const openAog = aogCases.filter((c) => c.status !== "Closed");
  const oldestAogDays = openAog.length ? Math.max(...openAog.map((c) => daysBetween(c.openedAt, today()))) : 0;
  const aogQuoted = aogCases.filter((c) => c.quoteId).length;

  const stageAgg = STAGES.filter((s) => s !== "Lost").map((s) => {
    const list = deals.filter((d) => d.stage === s);
    return { stage: s, count: list.length, value: list.reduce((sum, d) => sum + dealValue(d), 0), items: list };
  });
  const maxVal = Math.max(...stageAgg.map((s) => s.value), 1);

  /* v54: every dashboard figure drills down — same philosophy as
     Insights (v52/v53), applied here too. detailRow/kpi/RadarList are
     small shared helpers so the four KPI cards, the stage bars, and the
     four radar cards all expand consistently instead of some being
     drillable and others not. */
  const detailRow = (label, sub, value, valueColor) => (
    <div key={label + sub} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 12, padding: "4px 0", borderBottom: `1px solid ${C.bg}` }}>
      <div><strong>{label}</strong>{sub && <span style={{ color: C.faint }}> — {sub}</span>}</div>
      <div style={{ fontVariantNumeric: "tabular-nums", color: valueColor || C.ink, flexShrink: 0, whiteSpace: "nowrap" }}>{value}</div>
    </div>
  );

  const kpi = (label, value, note, color, id) => (
    <Card style={{ padding: "14px 16px", flex: "1 1 180px", cursor: id ? "pointer" : "default", outline: openKpi === id ? `2px solid ${C.teal}` : "none" }} onClick={() => id && setOpenKpi(openKpi === id ? null : id)}>
      <div style={{ fontSize: 11, letterSpacing: "0.07em", textTransform: "uppercase", color: C.sub, marginBottom: 6, display: "flex", alignItems: "center", gap: 4 }}>
        {label}{id && (openKpi === id ? <ChevronUp size={11} /> : <ChevronDown size={11} />)}
      </div>
      <div style={{ fontSize: 23, fontWeight: 700, color: color || C.ink, fontVariantNumeric: "tabular-nums" }}>{value}</div>
      {note && <div style={{ fontSize: 12, color: C.faint, marginTop: 2 }}>{note}</div>}
    </Card>
  );

  /* Small helper for the four radar cards: shows up to 5 items, and a
     "+N more" toggle that reveals the rest inline instead of silently
     truncating (the pre-v54 behavior). */
  const RadarList = ({ id, items, empty, renderItem }) => {
    const expanded = expandRadar === id;
    const shown = expanded ? items : items.slice(0, 5);
    if (items.length === 0) return empty;
    return (
      <div>
        {shown.map(renderItem)}
        {items.length > 5 && (
          <button onClick={() => setExpandRadar(expanded ? null : id)} style={{ background: "none", border: "none", color: C.blue, fontSize: 11, fontWeight: 600, cursor: "pointer", padding: 0, fontFamily: "inherit", marginTop: 2 }}>
            {expanded ? "Show fewer" : `+${items.length - 5} more`}
          </button>
        )}
      </div>
    );
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
        {kpi("Open pipeline", fmt(totals.open), `${open.length} opportunities · ${openLeads.length} open leads`, undefined, "open")}
        {kpi("Weighted pipeline", fmt(totals.weighted), "By win probability", undefined, "weighted")}
        {kpi("Quotes in approval", pendingQuotes.length, pendingQuotes.length ? fmt(pendingQuotes.reduce((s, q) => s + quoteNet(q), 0)) + " net value" : "None pending", C.amber, "quotes")}
        {kpi("Matured commission", fmt(totals.commMatured), totals.commPending > 0 ? `${fmt(totals.commPending)} accrued, awaiting collection` : "Matures upon collection", C.green, "commission")}
      </div>

      {openKpi && (
        <Card style={{ padding: 16, marginBottom: 16 }}>
          {openKpi === "open" && (
            <div>
              <SectionTitle>Open opportunities — {open.length}</SectionTitle>
              {open.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No open opportunities in view.</div>}
              {[...open].sort((a, b) => dealValue(b) - dealValue(a)).map((d) =>
                detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.stage}`, fmt(dealValue(d)))
              )}
            </div>
          )}
          {openKpi === "weighted" && (
            <div>
              <SectionTitle>Weighted pipeline — probability-adjusted</SectionTitle>
              {open.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No open opportunities in view.</div>}
              {[...open].sort((a, b) => dealWeighted(b) - dealWeighted(a)).map((d) =>
                detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.prob ?? STAGE_PROB[d.stage]}% · ${fmt(dealValue(d))} full value`, fmt(dealWeighted(d)))
              )}
            </div>
          )}
          {openKpi === "quotes" && (
            <div>
              <SectionTitle right={<button onClick={() => setTab("quotes")} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Open Quotes tab →</button>}>Quotes awaiting approval — {pendingQuotes.length}</SectionTitle>
              {pendingQuotes.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>Nothing pending.</div>}
              {[...pendingQuotes].sort((a, b) => quoteNet(b) - quoteNet(a)).map((q) =>
                detailRow(q.number, acct(q.accountId)?.name || "—", fmt(quoteNet(q)), C.amber)
              )}
            </div>
          )}
          {openKpi === "commission" && (
            <div>
              <SectionTitle>Commission — matured vs pending</SectionTitle>
              <div style={{ fontSize: 11, color: C.sub, marginBottom: 6 }}>
                <span style={{ color: C.green, fontWeight: 700 }}>{fmt(totals.commMatured)} matured</span> · <span style={{ color: C.amber, fontWeight: 700 }}>{fmt(totals.commPending)} pending</span>
              </div>
              {won.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No won deals in view yet.</div>}
              {[...won].sort((a, b) => (a.collectedAt ? 1 : 0) - (b.collectedAt ? 1 : 0)).map((d) => {
                const c = dealCommission(d, userById ? userById(d.ownerId)?.role : undefined);
                return detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.collectedAt ? "collected " + d.collectedAt : "awaiting collection"}`, fmt(c), d.collectedAt ? C.green : C.amber);
              })}
            </div>
          )}
        </Card>
      )}

      {/* v48: AOG summary card — moved here from being buried inside Aircraft
          360, since an open AOG case is the single most time-sensitive
          thing on any given day. Red when cases are open, quiet otherwise. */}
      {aogCases.length > 0 && (
        <Card style={{ padding: "14px 16px", marginBottom: 20, background: openAog.length > 0 ? C.redBg : undefined, cursor: "pointer" }}>
          <div onClick={jumpToAog} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Flame size={18} color={openAog.length > 0 ? C.red : "#F0A050"} />
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: openAog.length > 0 ? C.red : C.ink }}>
                  {openAog.length > 0 ? `${openAog.length} AOG case${openAog.length > 1 ? "s" : ""} open` : "AOG Desk — all clear"}
                </div>
                <div style={{ fontSize: 12, color: C.sub, marginTop: 1 }}>
                  {openAog.length > 0 ? `Oldest open ${oldestAogDays}d · ` : ""}{aogQuoted} converted to quote · {aogCases.length} logged total
                </div>
              </div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.blue }}>Jump to AOG Desk →</span>
          </div>
        </Card>
      )}

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
        <Card style={{ padding: 16, flex: "2 1 380px" }}>
          <SectionTitle>Pipeline by stage</SectionTitle>
          {stageAgg.map((s) => (
            <div key={s.stage}>
              <div onClick={() => s.count > 0 && setOpenStage(openStage === s.stage ? null : s.stage)} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, cursor: s.count > 0 ? "pointer" : "default" }}>
                <div style={{ width: 100, fontSize: 12, color: C.sub, flexShrink: 0, display: "flex", alignItems: "center", gap: 3 }}>
                  {s.count > 0 && (openStage === s.stage ? <ChevronUp size={10} color={C.faint} /> : <ChevronDown size={10} color={C.faint} />)}
                  <span>{s.stage}</span>
                </div>
                <div style={{ flex: 1, background: C.bg, borderRadius: 3, height: 20 }}>
                  <div style={{ width: `${(s.value / maxVal) * 100}%`, minWidth: s.value > 0 ? 4 : 0, height: "100%", background: stageColor[s.stage], borderRadius: 3, transition: "width .3s" }} />
                </div>
                <div style={{ width: 115, fontSize: 12, textAlign: "right", fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>
                  {s.count > 0 ? `${fmt(s.value)} · ${s.count}` : "—"}
                </div>
              </div>
              {openStage === s.stage && (
                <div style={{ marginLeft: 20, marginBottom: 10, paddingLeft: 10, borderLeft: `2px solid ${C.line}` }}>
                  {s.items.map((d) => detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${userById(d.ownerId)?.name || "Unassigned"}`, fmt(dealValue(d))))}
                </div>
              )}
            </div>
          ))}
        </Card>

        <Card style={{ padding: 16, flex: "1 1 280px" }}>
          <SectionTitle right={overdue.length > 0 && <span style={{ fontSize: 12, color: C.red, fontWeight: 600 }}>{overdue.length} overdue</span>}>Next actions</SectionTitle>
          {nextActions.length === 0 && <div style={{ fontSize: 13, color: C.faint }}>No open actions.</div>}
          {nextActions.map((t) => (
            <div key={t.id} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: `1px solid ${C.bg}` }}>
              <div style={{ fontSize: 13 }}>{t.text}</div>
              <div style={{ fontSize: 11, color: t.due && t.due < today() ? C.red : C.faint, marginTop: 2 }}>
                {t.due ? `Due ${t.due}` : "No date"}{t.accountId && acct(t.accountId) ? ` · ${acct(t.accountId).name}` : ""}
              </div>
            </div>
          ))}
          <button onClick={() => setTab("actions")} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", padding: 0, fontFamily: "inherit" }}>View all actions →</button>
        </Card>
      </div>

      {/* Radar: hygiene, registrations, reorders — each list now expands
          past its top-5 preview instead of silently truncating. */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 16 }}>
        <Card style={{ padding: 16, flex: "1 1 260px" }}>
          <SectionTitle><span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><AlertTriangle size={13} color={C.red} /> Stale deals ({">"}{STALE_DAYS}d)</span></SectionTitle>
          {(() => {
            const stale = open.filter((d) => d.lastTouch && daysBetween(d.lastTouch, today()) > STALE_DAYS).sort((a, b) => daysBetween(b.lastTouch, today()) - daysBetween(a.lastTouch, today()));
            return (
              <RadarList id="stale" items={stale}
                empty={<div style={{ fontSize: 13, color: C.green, fontWeight: 600 }}>Pipeline is clean — every open deal touched inside {STALE_DAYS} days.</div>}
                renderItem={(d) => (
                  <div key={d.id} style={{ fontSize: 12, marginBottom: 7 }}>
                    <strong>{d.name}</strong> — {acct(d.accountId)?.name}
                    <div style={{ fontSize: 11, color: C.red }}>{daysBetween(d.lastTouch, today())} days idle · {fmt(dealValue(d))}</div>
                  </div>
                )} />
            );
          })()}
        </Card>
        <Card style={{ padding: 16, flex: "1 1 260px" }}>
          <SectionTitle><span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><ShieldCheck size={13} color={C.red} /> Collections ageing</span></SectionTitle>
          {(() => {
            /* v80: per-account ageing — shows every Won deal that hasn't
               reached Collected status, sorted by age (oldest first).
               BDs see only their own accounts; AD sees all. */
            const outstanding = won
              .filter((d) => effectiveCollectionStatus(d) !== "Collected")
              .map((d) => {
                const linkedQ = quotes.find((q) => q.oppId === d.id && q.status === "Accepted");
                const expected = expectedCollectionDate(d, linkedQ);
                const ageDays = expected ? daysBetween(expected, today()) : null;
                const status = effectiveCollectionStatus(d);
                return { d, expected, ageDays, status };
              })
              .sort((a, b) => (b.ageDays || 0) - (a.ageDays || 0));
            return (
              <RadarList id="collections" items={outstanding}
                empty={<div style={{ fontSize: 13, color: C.green, fontWeight: 600 }}>All won deals collected.</div>}
                renderItem={({ d, expected, ageDays, status }) => (
                  <div key={d.id} style={{ fontSize: 12, marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                      <strong>{acct(d.accountId)?.name}</strong>
                      <span style={{ fontVariantNumeric: "tabular-nums", color: C.ink, fontWeight: 700 }}>{fmt(dealValue(d))}</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 2, alignItems: "center" }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: collectionStatusColor[status] || C.sub, background: C.bg, borderRadius: 3, padding: "1px 5px", border: `1px solid ${collectionStatusColor[status] || C.line}` }}>{status}</span>
                      {ageDays !== null && ageDays > 0
                        ? <span style={{ fontSize: 10, color: C.red, fontWeight: 700 }}>{ageDays}d overdue</span>
                        : expected
                        ? <span style={{ fontSize: 10, color: C.faint }}>due {expected}</span>
                        : null}
                    </div>
                    <div style={{ fontSize: 10, color: C.faint }}>{d.name} · {userById(d.ownerId)?.name || "—"}</div>
                  </div>
                )}
              />
            );
          })()}
        </Card>
        <Card style={{ padding: 16, flex: "1 1 260px" }}>
          <SectionTitle><span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><ClipboardCheck size={13} color={C.amber} /> Vendor registrations</span></SectionTitle>
          {(() => {
            const regs = accounts.filter((a) => a.reg && !["Not started", "PVL awarded"].includes(a.reg.status));
            const awarded = accounts.filter((a) => a.reg?.status === "PVL awarded").length;
            return (
              <RadarList id="regs" items={regs}
                empty={<div style={{ fontSize: 13, color: C.faint }}>No registrations in progress.{awarded ? ` ${awarded} awarded.` : ""}</div>}
                renderItem={(a) => (
                  <div key={a.id} style={{ fontSize: 12, marginBottom: 7 }}>
                    <strong>{a.name}</strong> <Tag color={regColor[a.reg.status]}>{a.reg.status}</Tag>
                    <div style={{ fontSize: 11, color: C.faint }}>{a.reg.expected ? `Expected award: ${a.reg.expected}` : "No target date set"}</div>
                  </div>
                )} />
            );
          })()}
        </Card>
        <Card style={{ padding: 16, flex: "1 1 260px" }}>
          <SectionTitle><span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><RefreshCw size={13} color={C.teal} /> Reorder radar</span></SectionTitle>
          {(() => {
            const suggestions = [];
            accounts.forEach((a) => {
              REORDER_LINES.forEach((line) => {
                const wonDates = deals.filter((d) => d.accountId === a.id && d.stage === "Won" && d.closedAt && (d.lines || []).some((l) => l.product === line)).map((d) => d.closedAt).sort();
                if (wonDates.length) {
                  const last = wonDates[wonDates.length - 1];
                  const days = daysBetween(last, today());
                  if (days > REORDER_DAYS) suggestions.push({ a, line, days });
                }
              });
            });
            suggestions.sort((x, y) => y.days - x.days);
            return (
              <RadarList id="reorder" items={suggestions}
                empty={<div style={{ fontSize: 13, color: C.faint }}>Populates as consumable orders close Won — flags accounts {">"}6 months since their last lamp, belt or ULB order.</div>}
                renderItem={(s, i) => (
                  <div key={s.a.id + s.line} style={{ fontSize: 12, marginBottom: 7 }}>
                    <strong>{s.a.name}</strong> — {PRODUCTS[s.line]?.short}
                    <div style={{ fontSize: 11, color: C.teal }}>Last order {Math.round(s.days / 30)} months ago — time to call.</div>
                  </div>
                )} />
            );
          })()}
        </Card>
      </div>

      <div style={{ marginTop: 16, background: C.amberBg, border: `1px solid ${C.line}`, borderRadius: 6, padding: "12px 16px", fontSize: 13 }}>
        <strong style={{ color: C.amber }}>On the calendar:</strong>&nbsp; Aviation Africa Summit — Nairobi, September 2026 · AFRAA 58th AGA — Libreville, November 2026
      </div>
    </div>
  );
}

/* ------------------------------ Quotes ----------------------------- */

function Quotes({ quotes, deals = [], me, users, canEdit, thresholds, isAdmin, acct, userById, itemById, pendingRoleOf, pendingSlotOf, pendingApproverOf, decideQuote, submitQuote, setQuoteStatus, termsMatrix, onTermsMatrix, onAdd, onEdit, onDelete, updateQuote, onThresholds }) {
  const [docQ, setDocQ] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [showTh, setShowTh] = useState(false);
  const [thDraft, setThDraft] = useState(thresholds);
  const [tmDraft, setTmDraft] = useState(termsMatrix);

  const mine = quotes.filter((q) => pendingRoleOf(q) === me.role);
  const rest = quotes.filter((q) => pendingRoleOf(q) !== me.role);
  const ordered = [...mine, ...rest];

  const chainDisplay = (q) => {
    const approvedRoles = q.approvals.filter((a) => a.decision === "Approved").map((a) => a.role);
    const approvedUserIds = new Set(q.approvals.filter((a) => a.decision === "Approved" && a.byUserId).map((a) => a.byUserId));
    const rejected = q.approvals.find((a) => a.decision === "Rejected");
    const pendingSlot = pendingSlotOf(q);
    return (
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
        {q.chain.length === 0 && <span style={{ fontSize: 11, color: C.faint }}>Auto (within discretion)</span>}
        {q.chain.map((slot, i) => {
          /* v38: slot may be a role name or "u:<userId>". Resolve label,
             short label, and status independently for each. */
          const isUserSlot = typeof slot === "string" && slot.startsWith("u:");
          const userId = isUserSlot ? slot.slice(2) : null;
          const u = isUserSlot ? users.find((x) => x.id === userId) : null;
          const shortLabel = isUserSlot
            ? (u ? (u.name.split(" ")[0]) : "PM")
            : (slot === "Territory Manager (BD)" ? "BD" : slot);
          const fullLabel = isUserSlot
            ? (u ? `${u.name} · PM (${(u.productLines || []).join(", ") || "Product Manager"})` : "Product Manager")
            : slot;
          const done = isUserSlot ? approvedUserIds.has(userId) : approvedRoles.includes(slot);
          const isRejected = rejected && ((isUserSlot && rejected.byUserId === userId) || (!isUserSlot && rejected.role === slot));
          const isPending = q.status === "Pending Approval" && slot === pendingSlot;
          const bg = isRejected ? C.red : done ? C.green : isPending ? C.amber : C.faint;
          return (
            <span key={slot + ":" + i} style={{ display: "inline-flex", alignItems: "center", gap: 3 }} title={fullLabel}>
              {i > 0 && <span style={{ color: C.faint, fontSize: 10 }}>→</span>}
              <span style={{ fontSize: 10, fontWeight: 700, color: "#fff", background: bg, borderRadius: 3, padding: "2px 6px", whiteSpace: "nowrap" }}>
                {done && <Check size={9} style={{ verticalAlign: "-1px", marginRight: 2 }} />}
                {isUserSlot && <span style={{ opacity: 0.75, marginRight: 4 }}>PM·</span>}
                {shortLabel}
              </span>
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: C.sub }}>
          Approvals: discount ≤{thresholds.ad}% auto · &gt;{thresholds.ad}% AD · &gt;{thresholds.coo}% +COO · &gt;{thresholds.ceo}% +CEO · &gt;{thresholds.president}% +President. Payment terms escalate separately (credit = risk) — the deeper requirement sets the chain.
          {isAdmin && <button onClick={() => { setThDraft(thresholds); setTmDraft(termsMatrix); setShowTh(!showTh); }} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", marginLeft: 6 }}>{showTh ? "Hide" : "Edit thresholds"}</button>}
        </div>
        {canEdit && <Btn onClick={onAdd}><Plus size={14} /> New quote</Btn>}
      </div>

      {isAdmin && showTh && (
        <Card style={{ padding: 14, marginBottom: 14 }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}>
            {APPROVAL_LEVELS.map((l) => (
              <Field key={l.key} label={`${l.role} above (%)`}>
                <input type="number" min="0" max="100" style={{ ...inputStyle, width: 90 }} value={thDraft[l.key]} onChange={(e) => setThDraft({ ...thDraft, [l.key]: Number(e.target.value) })} />
              </Field>
            ))}
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, margin: "6px 0" }}>Payment terms approval matrix</div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}>
            {PAYMENT_TERMS.map((t) => (
              <Field key={t} label={t}>
                <select style={{ ...inputStyle, width: 150 }} value={tmDraft[t] || "None (auto)"} onChange={(e) => setTmDraft({ ...tmDraft, [t]: e.target.value })}>
                  {TERMS_LEVEL_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
            ))}
            <div style={{ marginBottom: 12 }}><Btn small onClick={() => { onThresholds(thDraft); onTermsMatrix(tmDraft); setShowTh(false); }}>Save matrix</Btn></div>
          </div>
          <div style={{ fontSize: 11, color: C.faint }}>Applies to newly submitted quotes. The chain runs sequentially to the deepest level required by either the discount or the payment terms.</div>
        </Card>
      )}

      {mine.length > 0 && (
        <div style={{ background: C.amberBg, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 14px", marginBottom: 14, fontSize: 13, fontWeight: 600, color: C.amber }}>
          {mine.length} quote{mine.length > 1 ? "s" : ""} awaiting your approval as {me.role} — shown first below.
        </div>
      )}

      <Card style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th></th><th>Quote</th><th>Account</th><th>Products &amp; PM</th><th>Owner</th><th>List value</th><th>Discount</th><th>Net value</th><th>Terms</th><th>Approval chain</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {ordered.length === 0 && <tr><td colSpan={12} style={{ color: C.faint, textAlign: "center", padding: 24 }}>No quotes in view. Build one from the catalog.</td></tr>}
            {ordered.map((q) => {
              const sub = quoteSubtotal(q);
              const net = quoteNet(q);
              const isExp = expanded === q.id;
              const myTurn = pendingRoleOf(q) === me.role;
              const isOwnerish = canEdit;
              return (
                <React.Fragment key={q.id}>
                  <tr style={myTurn ? { background: C.amberBg } : undefined}>
                    <td style={{ width: 30 }}>
                      <IconBtn onClick={() => setExpanded(isExp ? null : q.id)}>{isExp ? <ChevronUp size={15} /> : <ChevronDown size={15} />}</IconBtn>
                    </td>
                    <td>
                      <div style={{ fontWeight: 700 }}>{q.number}</div>
                      <div style={{ fontSize: 11, color: C.faint }}>{q.createdAt}</div>
                      {q.rfqDate && q.sentAt && <div style={{ fontSize: 10, color: daysBetween(q.rfqDate, q.sentAt) <= 2 ? C.green : C.amber, fontWeight: 700 }}>RFQ→quote: {daysBetween(q.rfqDate, q.sentAt)}d</div>}
                      {q.rfqDate && !q.sentAt && q.status !== "Accepted" && q.status !== "Declined" && <div style={{ fontSize: 10, color: daysBetween(q.rfqDate, today()) > 3 ? C.red : C.faint }}>RFQ open {daysBetween(q.rfqDate, today())}d</div>}
                    </td>
                    <td>
                      {acct(q.accountId)?.name || "—"}
                      {/* v49: every quote traces back to an opportunity number —
                          the one identifier meant to follow a deal everywhere. */}
                      {(() => {
                        const opp = deals.find((d) => d.id === q.oppId);
                        return opp?.oppNumber ? (
                          <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 10.5, fontWeight: 700, color: C.teal, marginTop: 2 }}>{opp.oppNumber}</div>
                        ) : null;
                      })()}
                    </td>
                    <td style={{ minWidth: 220, maxWidth: 280 }}>
                      {/* v38: line-item summary with cert/PMA tag + PM sign-off strip.
                          Description shows product name × qty and cert (FAA-PMA / TSO / EASA)
                          derived from PRODUCT_LINE_SPEC. PM badges show only the "u:" chain
                          slots so approval status is readable at a glance without expanding. */}
                      {(q.lines || []).length === 0 && <span style={{ fontSize: 11, color: C.faint }}>No lines</span>}
                      {(q.lines || []).slice(0, 3).map((l, i) => {
                        const it = itemById(l.itemId);
                        const sp = it ? (it.spec || PRODUCT_LINE_SPEC[it.productLine]) : null;
                        return (
                          <div key={i} style={{ fontSize: 11.5, lineHeight: 1.35, marginBottom: 3 }}>
                            <span style={{ fontWeight: 600 }}>{it?.name || "—"}</span>
                            <span style={{ color: C.faint }}> · ×{l.qty}</span>
                            {sp?.certs && <div style={{ fontSize: 10, color: C.teal, fontWeight: 600, letterSpacing: "0.02em" }}>{sp.certs}</div>}
                          </div>
                        );
                      })}
                      {(q.lines || []).length > 3 && <div style={{ fontSize: 10.5, color: C.faint, marginBottom: 4 }}>+{q.lines.length - 3} more…</div>}
                      {(() => {
                        /* Isolate the PM slots from the chain and render their status compactly. */
                        const pmSlots = (q.chain || []).filter((s) => typeof s === "string" && s.startsWith("u:"));
                        if (pmSlots.length === 0) return <div style={{ fontSize: 10.5, color: C.faint, marginTop: 4, fontStyle: "italic" }}>No BAI HQ PM sign-off required</div>;
                        const approvedIds = new Set((q.approvals || []).filter((a) => a.decision === "Approved" && a.byUserId).map((a) => a.byUserId));
                        const rejected = (q.approvals || []).find((a) => a.decision === "Rejected");
                        const pendingSlot = pendingSlotOf(q);
                        return (
                          <div style={{ marginTop: 6, paddingTop: 6, borderTop: `1px solid ${C.line}`, display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center" }}>
                            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: C.sub, marginRight: 2 }}>PM:</span>
                            {pmSlots.map((slot) => {
                              const uid_ = slot.slice(2);
                              const u = users.find((x) => x.id === uid_);
                              const short = u ? u.name.split(" ")[0] : "PM";
                              const done = approvedIds.has(uid_);
                              const isRej = rejected && rejected.byUserId === uid_;
                              const isPend = slot === pendingSlot;
                              const bg = isRej ? C.red : done ? C.green : isPend ? C.amber : C.faint;
                              return (
                                <span key={uid_} title={u ? `${u.name} — ${(u.productLines || []).join(", ")}` : ""}
                                  style={{ fontSize: 10, fontWeight: 700, color: "#fff", background: bg, borderRadius: 3, padding: "2px 6px", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 3 }}>
                                  {done && <Check size={9} />}{isRej && <span>✕</span>}{short}
                                </span>
                              );
                            })}
                          </div>
                        );
                      })()}
                    </td>
                    <td style={{ fontSize: 13 }}>{userById(q.ownerId)?.name || "—"}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(sub)}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700, color: q.discountPct > thresholds.ad ? C.amber : C.ink }}>{q.discountPct}%</td>
                    <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{fmt(net)}</td>
                    <td style={{ fontSize: 12, color: (q.paymentTerms || "").startsWith("Net") ? C.amber : C.sub, fontWeight: 600, whiteSpace: "nowrap" }}>{q.paymentTerms || "Cash on Order"}</td>
                    <td>{chainDisplay(q)}</td>
                    <td><Tag color={quoteStatusColor[q.status]}>{q.status}</Tag></td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {myTurn && (
                        <>
                          <Btn small kind="green" onClick={() => decideQuote(q, "Approved")}><Check size={12} /> Approve</Btn>{" "}
                          <Btn small kind="danger" onClick={() => decideQuote(q, "Rejected")}>Reject</Btn>
                        </>
                      )}
                      {isOwnerish && q.status === "Draft" && (
                        <>
                          <Btn small onClick={() => submitQuote(q)}><Send size={12} /> Submit</Btn>{" "}
                          <IconBtn onClick={() => onEdit(q)}><Pencil size={14} /></IconBtn>
                        </>
                      )}
                      {isOwnerish && q.status === "Rejected" && (
                        <Btn small kind="ghost" onClick={() => updateQuote(q.id, { status: "Draft", chain: [], approvals: [] })}>Revise</Btn>
                      )}
                      {isOwnerish && q.status === "Approved" && (
                        <Btn small onClick={() => setQuoteStatus(q.id, "Sent")}><Send size={12} /> Mark sent</Btn>
                      )}
                      {isOwnerish && q.status === "Sent" && (
                        <>
                          <Btn small kind="green" onClick={() => setQuoteStatus(q.id, "Accepted")}>Accepted</Btn>{" "}
                          <Btn small kind="danger" onClick={() => setQuoteStatus(q.id, "Declined")}>Declined</Btn>
                        </>
                      )}
                      {["Approved", "Sent", "Accepted"].includes(q.status) && (
                        <IconBtn title="Quote document" onClick={() => setDocQ(q)} color={C.blue}><Copy size={14} /></IconBtn>
                      )}
                    </td>
                  </tr>
                  {isExp && (
                    <tr>
                      <td colSpan={12} style={{ background: C.bg }}>
                        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", padding: "4px 6px" }}>
                          <div style={{ flex: "2 1 320px" }}>
                            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 6 }}>Line items</div>
                            {(q.lines || []).map((l, i) => {
                              const item = itemById(l.itemId);
                              const spec = specFor(item);
                              return (
                                <div key={i} style={{ marginBottom: 10, paddingBottom: 8, borderBottom: i < (q.lines.length - 1) ? `1px dashed ${C.line}` : "none" }}>
                                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, gap: 10 }}>
                                    <span><strong>{item?.name || "Unknown item"}</strong> <span style={{ color: C.faint, fontSize: 11 }}>({item?.productLine ? PRODUCTS[item.productLine]?.short : "—"}{item?.pn && item.pn !== "N/A" ? ` · ${item.pn}` : ""})</span></span>
                                    <span style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{l.qty} × {fmt2(l.unitPrice)} = <strong>{fmt(l.qty * l.unitPrice)}</strong></span>
                                  </div>
                                  {spec && (
                                    <div style={{ fontSize: 11.5, color: C.sub, marginTop: 3, lineHeight: 1.5 }}>
                                      <div><span style={{ color: C.faint, fontWeight: 600 }}>Fits:</span> {spec.aircraft}</div>
                                      <div><span style={{ color: C.faint, fontWeight: 600 }}>Cert / approval:</span> {spec.certs}</div>
                                      {spec.notes && <div style={{ color: C.sub, opacity: 0.85, marginTop: 2 }}>{spec.notes}</div>}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                            <div style={{ borderTop: `1px solid ${C.line}`, marginTop: 6, paddingTop: 6, fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                              <span>Subtotal {fmt(sub)} · Discount −{fmt(sub - net)} ({q.discountPct}%)</span>
                              <strong>Net {fmt(net)}</strong>
                            </div>
                            <div style={{ fontSize: 12, color: C.teal, marginTop: 4 }}>Commission on net: {fmt(quoteCommission(q, itemById))}</div>
                            {q.notes && <div style={{ fontSize: 12, color: C.sub, marginTop: 6 }}>{q.notes}</div>}
                          </div>
                          <div style={{ flex: "1 1 240px" }}>
                            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 6 }}>Approval log</div>
                            {q.approvals.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No decisions yet.</div>}
                            {q.approvals.map((a, i) => (
                              <div key={i} style={{ fontSize: 12, marginBottom: 6 }}>
                                <strong style={{ color: a.decision === "Approved" ? C.green : C.red }}>{a.decision}</strong> — {a.role} ({a.byName}), {a.date}
                                {a.comment && <div style={{ color: C.sub, marginTop: 1 }}>"{a.comment}"</div>}
                              </div>
                            ))}
                            {q.status === "Pending Approval" && (() => { const d = pendingApproverOf(q); return d ? <div style={{ fontSize: 12, color: C.amber, fontWeight: 600 }}>Awaiting: {d.label}</div> : null; })()}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </Card>

      {docQ && (
        <QuoteDocModal q={docQ} acct={acct} userById={userById} itemById={itemById} onClose={() => setDocQ(null)} />
      )}
    </div>
  );
}

/* ------------------- native PDF generation (no libs) ---------------- */

const PDF_REPL = { "\u2014": "-", "\u2013": "-", "\u00B7": "|", "\u2022": "*", "\u2248": "~", "\u20AC": "EUR ", "\u2192": "->", "\u00D7": "x", "\u2264": "<=", "\u2265": ">=", "\u2019": "'", "\u2018": "'", "\u201C": '"', "\u201D": '"', "\u00A0": " ", "\u00E9": "e", "\u00E8": "e", "\u00C9": "E" };
const pdfAscii = (s) => String(s ?? "").split("").map((ch) => (ch.charCodeAt(0) < 127 ? ch : (PDF_REPL[ch] ?? "?"))).join("");
const pdfEsc = (s) => pdfAscii(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
const pdfWrap = (s, max) => {
  const words = pdfAscii(s).split(" ");
  const out = []; let cur = "";
  words.forEach((w) => { if ((cur + " " + w).trim().length > max) { if (cur.trim()) out.push(cur.trim()); cur = w; } else cur += " " + w; });
  if (cur.trim()) out.push(cur.trim());
  return out.length ? out : [""];
};

/* Aviation-industry standard terms & conditions of sale */
const quoteTerms = (term, incoterm) => [
  `1. VALIDITY: This quotation is valid for 30 days from date of issue. All offers are subject to prior sale and stock availability at time of order.`,
  `2. PRICES: All prices are in US Dollars, exclusive of taxes, duties, bank charges and freight unless otherwise stated.`,
  `3. DELIVERY: ${incoterm}, Incoterms 2020. Quoted lead times are estimates from receipt of purchase order and are not guaranteed.`,
  `4. PAYMENT: ${term}. Overdue balances may accrue interest at 1.5% per month or the maximum permitted by law.`,
  `5. CERTIFICATION & TRACEABILITY: Material is supplied with FAA 8130-3, EASA Form 1, or Certificate of Conformance as applicable, with full back-to-birth or last-operator trace where stated.`,
  `6. WARRANTY: Manufacturer's warranty is passed through to Buyer (Anjou Aeronautique products: 36 months). Repaired units are warranted per the repair station's teardown report.`,
  `7. RETURNS: No returns accepted without prior written RMA authorization. Returned material must be in original condition with certification intact; a restocking fee may apply.`,
  `8. EXPORT CONTROL: Sale is subject to U.S. Export Administration Regulations (EAR) and, where applicable, ITAR. Buyer is responsible for end-use and end-user compliance and shall not re-export contrary to U.S. law.`,
  `9. AOG SUPPORT: 24/7/365 AOG desk — sales@banner.aero / +1 (855) 822-6637.`,
  `10. GOVERNING LAW: This quotation and any resulting order are governed by the laws of the State of Florida, USA. Banner Aircraft International standard conditions of sale apply.`,
];

function buildQuotePdf({ q, a, owner, itemById, sub, net, term, validUntil }) {
  const PW = 612, PH = 792, MARGIN = 36, RIGHT = PW - MARGIN; // US Letter — unchanged from the original quote format
  const FOOTER_Y = 52, CONTENT_FLOOR = 66;
  const NAVY = "0.047 0.208 0.341", TEAL = "0.243 0.788 0.690", INK = "0.082 0.141 0.184", GRAY = "0.353 0.420 0.471", RED = "0.651 0.227 0.227", LINE = "0.855 0.886 0.914";
  const incoterm = q.incoterm || "EXW Hollywood, FL";

  const pages = [];
  let curOps = [];
  let y = PH;

  const R = (x, yy, w, h, c) => curOps.push(`${c} rg ${x} ${yy} ${w} ${h} re f`);
  const L = (x1, y1, x2, y2, c, wd = 0.8) => curOps.push(`${c} RG ${wd} w ${x1} ${y1} m ${x2} ${y2} l S`);
  const T = (x, yy, s, size, bold, c) => curOps.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${c} rg 1 0 0 1 ${x} ${yy} Tm (${pdfEsc(s)}) Tj ET`);
  const TR = (right, yy, s, size, bold, c) => T(right - pdfAscii(s).length * size * 0.5, yy, s, size, bold, c);

  const drawLineTableHeader = () => {
    T(MARGIN, y, "PART NUMBER", 6.5, true, GRAY); T(128, y, "DESCRIPTION", 6.5, true, GRAY);
    TR(352, y, "CD", 6.5, true, GRAY); TR(384, y, "QTY", 6.5, true, GRAY); TR(416, y, "UOM", 6.5, true, GRAY);
    TR(470, y, "LEAD TIME", 6.5, true, GRAY); TR(522, y, "UNIT USD", 6.5, true, GRAY); TR(RIGHT, y, "EXT USD", 6.5, true, GRAY);
    L(MARGIN, y - 4, RIGHT, y - 4, NAVY, 1.3); y -= 16;
  };

  const drawFullLetterhead = () => {
    y = PH;
    R(0, y - 66, PW, 66, NAVY);
    T(MARGIN, y - 28, "BANNER AIRCRAFT INTERNATIONAL", 14, true, "1 1 1");
    T(MARGIN, y - 43, "A I R W O R T H I N E S S   S U P P O R T   E X P E R T S", 6.5, false, TEAL);
    T(MARGIN, y - 55, "2252 Hayes St, Hollywood, FL 33020, USA | sales@banner.aero | +1 (855) 822-6637", 6.5, false, "0.75 0.83 0.89");
    TR(RIGHT, y - 30, "QUOTATION", 15, true, "1 1 1");
    TR(RIGHT, y - 45, q.number, 10, true, TEAL);
    TR(RIGHT, y - 57, `Date: ${q.createdAt}  Valid until: ${validUntil}`, 7, false, "0.75 0.83 0.89");
    y -= 88;

    const meta = [
      ["TO", `${a?.name || "-"}${a?.country ? ", " + a.country : ""}`],
      ["ATTENTION", q.attention || "-"],
      ["YOUR REF / RFQ", q.customerRef || "-"],
      ["DELIVERY", `${incoterm} (Incoterms 2020)`],
      ["PAYMENT TERMS", term],
      ["PREPARED BY", `${owner?.name || "-"}, Africa Area`],
    ];
    meta.forEach(([k, v]) => { T(MARGIN, y, k, 6.5, true, GRAY); T(130, y, v, 9, k === "TO", INK); y -= 13; });

    y -= 4;
    R(MARGIN, y - 5, 540, 15, "0.905 0.953 0.929");
    T(42, y - 1, "All material supplied with FAA 8130-3 / EASA Form 1 dual release or Certificate of Conformance as applicable, with full traceability.", 7, true, "0.145 0.431 0.306");
    y -= 24;
    drawLineTableHeader();
  };

  const drawContinuationHeader = () => {
    y = PH;
    R(0, y - 30, PW, 30, NAVY); y -= 14;
    T(MARGIN, y, `${q.number} - ${a?.name || ""} (continued)`, 9.5, true, "1 1 1");
    y -= 22;
    drawLineTableHeader();
  };

  const finalizePage = () => { pages.push(curOps); };
  const newPage = () => { finalizePage(); curOps = []; drawContinuationHeader(); };
  const ensureSpace = (needed) => { if (y - needed < CONTENT_FLOOR) newPage(); };

  drawFullLetterhead();

  (q.lines || []).forEach((l) => {
    const it = itemById(l.itemId);
    const descLines = pdfWrap(it?.name || "Item", 40);
    const rowHeight = Math.max(descLines.length * 9.5, 10) + 8;
    ensureSpace(rowHeight);
    T(MARGIN, y, it?.pn || "-", 7.5, true, INK);
    descLines.forEach((dl, di) => T(128, y - di * 9.5, dl, 8, false, INK));
    TR(352, y, l.cond || "NE", 8, false, INK);
    TR(384, y, String(l.qty), 8, false, INK);
    TR(416, y, it?.unit || "EA", 8, false, INK);
    TR(470, y, l.leadTime || it?.lead || "-", 7.5, false, INK);
    TR(522, y, fmt2(l.unitPrice).replace("$", ""), 8, false, INK);
    TR(RIGHT, y, fmt(l.qty * l.unitPrice).replace("$", ""), 8, true, INK);
    y -= rowHeight;
    L(MARGIN, y + 5, RIGHT, y + 5, LINE, 0.5);
  });

  // Totals + T&Cs travel together as one block, kept on the same page as a unit —
  // if there isn't room left, they start a fresh page rather than splitting awkwardly.
  const approvedBy = (q.approvals || []).filter((x) => x.decision === "Approved" && x.role !== "Auto");
  const tcWrapped = [];
  quoteTerms(term, incoterm).forEach((clause) => { pdfWrap(clause, 134).forEach((ln) => tcWrapped.push(ln)); });
  const authLine = approvedBy.length ? "Authorised: " + approvedBy.map((x) => `${x.byName} (${x.role}, ${x.date})`).join(" | ") : null;
  const totalsBlockHeight = 6 + 12 + 5 + 12 + 12 + 16; // subtotal, discount, rule, total, legend, spacing
  const tcBlockHeight = 14 + tcWrapped.length * 7.4 + (authLine ? 10 : 0);
  ensureSpace(totalsBlockHeight + tcBlockHeight);

  y -= 6;
  TR(500, y, "Subtotal", 8.5, false, GRAY); TR(RIGHT, y, fmt(sub).replace("$", ""), 8.5, false, INK); y -= 12;
  TR(500, y, `Discount (${q.discountPct}%)`, 8.5, false, GRAY); TR(RIGHT, y, "-" + fmt(sub - net).replace("$", ""), 8.5, false, RED); y -= 5;
  L(450, y, RIGHT, y, NAVY, 1.1); y -= 12;
  TR(500, y, "TOTAL (USD)", 10.5, true, INK); TR(RIGHT, y, fmt(net).replace("$", ""), 10.5, true, INK); y -= 12;
  T(MARGIN, y, pdfAscii(COND_LEGEND), 6, false, GRAY); y -= 16;

  // T&Cs — bottom-anchored on whichever page they land on, same as before
  const tcTop = Math.max(y, FOOTER_Y + 8 + tcBlockHeight);
  L(MARGIN, tcTop + 8, RIGHT, tcTop + 8, LINE, 0.6);
  T(MARGIN, tcTop, "TERMS AND CONDITIONS OF SALE", 6.8, true, NAVY);
  let yy = tcTop - 11;
  tcWrapped.forEach((ln) => { T(MARGIN, yy, ln, 6, false, GRAY); yy -= 7.4; });
  if (authLine) { yy -= 2; T(MARGIN, yy, authLine, 6, true, GRAY); }

  finalizePage();

  // ---- two-pass footer: only now do we know the total page count, so every
  // page gets an accurate "Page X of Y" rather than a hardcoded "Page 1 of 1". ----
  const numPages = pages.length;
  pages.forEach((ops, i) => {
    ops.push(`${LINE} RG 0.8 w ${MARGIN} ${FOOTER_Y} m ${RIGHT} ${FOOTER_Y} l S`);
    ops.push(`BT /F1 6.5 Tf ${GRAY} rg 1 0 0 1 ${MARGIN} 40 Tm (${pdfEsc("Banner Aircraft International | www.banner.aero | ASA member | ISO 9001")}) Tj ET`);
    const label = `${q.number} | Page ${i + 1} of ${numPages}`;
    const rx = RIGHT - pdfAscii(label).length * 6.5 * 0.5;
    ops.push(`BT /F1 6.5 Tf ${GRAY} rg 1 0 0 1 ${rx} 40 Tm (${pdfEsc(label)}) Tj ET`);
  });

  // ---- assemble the N-page PDF ----
  const fontsObjIndex = 2 + numPages * 2 + 1;
  const kids = Array.from({ length: numPages }, (_, i) => `${3 + i * 2} 0 R`).join(" ");
  const objs = [];
  objs.push("<</Type/Catalog/Pages 2 0 R>>");
  objs.push(`<</Type/Pages/Kids[${kids}]/Count ${numPages}>>`);
  pages.forEach((ops, i) => {
    const pageObjNum = 3 + i * 2;
    const streamObjNum = pageObjNum + 1;
    objs[pageObjNum - 1] = `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</Font<</F1 ${fontsObjIndex} 0 R/F2 ${fontsObjIndex + 1} 0 R>>>>/Contents ${streamObjNum} 0 R>>`;
    const stream = ops.join("\n");
    objs[streamObjNum - 1] = `<</Length ${stream.length}>>\nstream\n${stream}\nendstream`;
  });
  objs[fontsObjIndex - 1] = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>";
  objs[fontsObjIndex] = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>";

  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((off) => { pdf += String(off).padStart(10, "0") + " 00000 n \n"; });
  pdf += `trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${xrefPos}\n%%EOF`;
  return pdf;
}


function buildReportPdf({ title, classification, sections, distribution, preparedBy, data, genDate, period, dateFrom, dateTo, commissionRows, stageTracking, invoiceAging, repDetail, productDetail, accountDetail, aircraftDetail, rawMatrix }) {
  // A4 page in points: 595.28 x 841.89 (vs US Letter 612 x 792 used by the quote PDF).
  const PW = 595.28, PH = 841.89, MARGIN = 34, RIGHT = PW - MARGIN;
  const FOOTER_Y = 40, CONTENT_FLOOR = 56; // below this, a section must break to a new page rather than be clipped
  const NAVY = "0.047 0.208 0.341", TEAL = "0.243 0.788 0.690", INK = "0.082 0.141 0.184", GRAY = "0.353 0.420 0.471", LINE = "0.855 0.886 0.914";
  const CLASS_RGB = { Public: "0.145 0.431 0.306", Internal: "0.078 0.325 0.549", Confidential: "0.722 0.447 0.055", Restricted: "0.651 0.227 0.227" };
  const classRgb = CLASS_RGB[classification] || GRAY;

  // ---- multi-page assembly: every section renders through ensureSpace(), so a
  // long table starts a new page instead of being silently cut off. ----
  const pages = [];
  let curOps = [];
  let pageNum = 1;
  let y = PH;

  const R = (x, yy, w, h, c) => curOps.push(`${c} rg ${x} ${yy} ${w} ${h} re f`);
  const L = (x1, y1, x2, y2, c, wd = 0.8) => curOps.push(`${c} RG ${wd} w ${x1} ${y1} m ${x2} ${y2} l S`);
  const T = (x, yy, s, size, bold, c) => curOps.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${c} rg 1 0 0 1 ${x} ${yy} Tm (${pdfEsc(s)}) Tj ET`);
  const TR = (right, yy, s, size, bold, c) => T(right - pdfAscii(s).length * size * 0.5, yy, s, size, bold, c);

  const drawFooter = () => {
    L(MARGIN, FOOTER_Y, RIGHT, FOOTER_Y, LINE);
    R(0, 0, PW, 24, classRgb);
    T(MARGIN, 7, `${classification.toUpperCase()} - Banner Aircraft International - Africa Area`, 7.5, true, "1 1 1");
    TR(RIGHT, 7, `Page ${pageNum} - Generated ${genDate} - A4`, 7.5, false, "1 1 1");
  };

  const finalizePage = () => { drawFooter(); pages.push(curOps); };

  const drawFullLetterhead = () => {
    y = PH;
    R(0, y - 60, PW, 60, NAVY); y -= 22;
    T(MARGIN, y, "BANNER AIRCRAFT INTERNATIONAL", 13, true, "1 1 1"); y -= 12;
    T(MARGIN, y, "AFRICA BUSINESS DEVELOPMENT", 6.5, false, TEAL); y -= 18;
    T(MARGIN, y, pdfAscii(title), 15, true, "1 1 1");
    y = PH - 60 - 4;
    R(0, y - 13, PW, 13, classRgb);
    T(PW / 2 - pdfAscii(classification).length * 3.2, y - 9, `${classification.toUpperCase()} - NOT FOR DISTRIBUTION OUTSIDE THE LIST BELOW`, 7.5, true, "1 1 1");
    y -= 24;
    const meta = [["PREPARED BY", preparedBy.name], ["GENERATED", genDate], ["PERIOD", period], ["DISTRIBUTION", distribution.map((u) => u.name).join(", ") || "-"]];
    meta.forEach(([k, v]) => { T(MARGIN, y, k, 6.5, false, GRAY); T(140, y, pdfAscii(v), 9, true, INK); y -= 12.5; });
    L(MARGIN, y - 2, RIGHT, y - 2, LINE); y -= 16;
  };

  const drawContinuationHeader = () => {
    y = PH;
    R(0, y - 30, PW, 30, NAVY); y -= 14;
    T(MARGIN, y, pdfAscii(title) + " (continued)", 10, true, "1 1 1");
    TR(RIGHT, y, classification.toUpperCase(), 8.5, true, "1 1 1");
    y -= 22;
  };

  const newPage = () => { finalizePage(); curOps = []; pageNum += 1; drawContinuationHeader(); };
  const ensureSpace = (needed) => { if (y - needed < CONTENT_FLOOR) newPage(); };

  drawFullLetterhead();

  // ---- section-drawing primitives ----
  const secTitle = (s) => { ensureSpace(14); T(MARGIN, y, s.toUpperCase(), 9, true, NAVY); y -= 12; };
  const kvRow = (label, value, size = 8.5) => { ensureSpace(10.5); T(MARGIN, y, label, size, false, GRAY); TR(RIGHT, y, value, size, true, INK); y -= 10.5; };
  const barRow = (label, value, max, colorRgb) => {
    ensureSpace(11);
    T(MARGIN, y, pdfAscii(label).slice(0, 42), 8, false, INK);
    const barX = 280, barMaxW = RIGHT - barX - 70;
    R(barX, y - 6.5, max ? (value / max) * barMaxW : 0, 7.5, colorRgb);
    TR(RIGHT, y, fmt(value).replace("$", ""), 8, false, INK);
    y -= 11;
  };

  const rangedMonths = data.allMonths.filter((m) => monthInRange(m, dateFrom, dateTo));
  const rangedMonthlyTotals = data.monthlyTotals.filter((m) => monthInRange(m.month, dateFrom, dateTo));
  const rangedRevenueTotal = rangedMonthlyTotals.reduce((s, m) => s + m.value, 0);
  const rangedFunnel = filterFunnel(dateFrom, dateTo);
  const monthlyTableMonths = [...new Set([...rangedMonths, ...rangedFunnel.months])].sort((a, b) => monthKey(a) - monthKey(b));

  if (sections.includes("kpis")) {
    secTitle("Executive KPIs");
    kvRow("Win rate", data.winRate === null ? "-" : `${data.winRate.toFixed(0)}%`);
    kvRow("Avg deal size (won)", data.avgSize === null ? "-" : fmt(data.avgSize));
    kvRow("Avg sales cycle", data.avgCycle === null ? "-" : `${Math.round(data.avgCycle)} days`);
    kvRow("RFQ to quote turnaround", data.avgRfq === null ? "-" : `${data.avgRfq.toFixed(1)} days`);
    y -= 5;
  }

  if (sections.includes("revenue") && rangedMonthlyTotals.length) {
    ensureSpace(45);
    secTitle(`Historic invoiced revenue - ${fmt(rangedRevenueTotal)} in range`);
    const max = Math.max(...rangedMonthlyTotals.map((m) => m.value), 1);
    let bx = MARGIN;
    const bw = Math.min(9, (RIGHT - MARGIN) / rangedMonthlyTotals.length - 1.5);
    rangedMonthlyTotals.forEach((m) => {
      const h = Math.max((m.value / max) * 32, m.value > 0 ? 1 : 0);
      R(bx, y - 32, bw, h, TEAL);
      bx += bw + 1.5;
    });
    y -= 40;
  }

  if (sections.includes("funnel")) {
    ensureSpace(70);
    secTitle("BD funnel - RFQ to Quote to Sales Order to Invoice");
    T(MARGIN, y, "Scope note: invoiced total in this export matches a single account's history - confirm scope before external use.", 6.5, false, "0.722 0.447 0.055");
    y -= 10;
    const rfq = rangedFunnel.rfqUniquePN.reduce((a, b) => a + b, 0);
    const quoted = rangedFunnel.quotedUniquePN.reduce((a, b) => a + b, 0);
    const so = rangedFunnel.totalSOCount.reduce((a, b) => a + b, 0);
    const soVal = rangedFunnel.totalSOValue.reduce((a, b) => a + b, 0);
    const quotedVal = rangedFunnel.totalQuotesValue.reduce((a, b) => a + b, 0);
    kvRow("RFQ lines (unique PN)", String(rfq));
    kvRow("Quoted", `${quoted} (${rfq ? ((quoted / rfq) * 100).toFixed(0) : 0}% of RFQ)`);
    kvRow("Total quoted value", fmt(quotedVal));
    kvRow("Sales orders raised", String(so));
    kvRow("Sales order value", `${fmt(soVal)} (${quotedVal ? ((soVal / quotedVal) * 100).toFixed(1) : 0}% of quoted)`);
    y -= 5;
  }

  if (sections.includes("monthlyDetail") && monthlyTableMonths.length) {
    secTitle("Monthly tracking");
    const cols = [["Month", MARGIN, "left"], ["Invoiced", 160, "right"], ["RFQ", 240, "right"], ["Quoted", 290, "right"], ["Quoted $", 350, "right"], ["SO#", 430, "right"], ["SO $", 470, "right"]];
    cols.forEach(([label, x]) => T(x, y, label.toUpperCase(), 6.5, true, GRAY));
    y -= 3; L(MARGIN, y, RIGHT, y, NAVY, 1); y -= 9;
    monthlyTableMonths.forEach((m) => {
      ensureSpace(9.5);
      const rev = rangedMonthlyTotals.find((x) => x.month === m)?.value || 0;
      const fi = rangedFunnel.months.indexOf(m);
      const rfq = fi === -1 ? 0 : rangedFunnel.rfqUniquePN[fi];
      const quoted = fi === -1 ? 0 : rangedFunnel.quotedUniquePN[fi];
      const quotedVal = fi === -1 ? 0 : rangedFunnel.totalQuotesValue[fi];
      const so = fi === -1 ? 0 : rangedFunnel.totalSOCount[fi];
      const soVal = fi === -1 ? 0 : rangedFunnel.totalSOValue[fi];
      T(MARGIN, y, formatMonth(m), 7.5, true, INK);
      TR(230, y, rev ? fmt(rev).replace("$", "") : "-", 7.5, false, INK);
      TR(285, y, rfq ? String(rfq) : "-", 7.5, false, INK);
      TR(340, y, quoted ? String(quoted) : "-", 7.5, false, INK);
      TR(420, y, quotedVal ? fmt(quotedVal).replace("$", "") : "-", 7.5, false, INK);
      TR(465, y, so ? String(so) : "-", 7.5, false, INK);
      TR(RIGHT, y, soVal ? fmt(soVal).replace("$", "") : "-", 7.5, false, INK);
      y -= 9.5;
    });
    y -= 6;
  }

  // ---- Raw invoice matrix: chunked into blocks of 6 months so columns stay
  // readable in portrait; every account and every month appears somewhere,
  // nothing is cut for space (that's the whole point of this section). ----
  if (sections.includes("rawMatrix") && rawMatrix && rawMatrix.rows.length) {
    ensureSpace(20);
    secTitle(`Raw invoice data - account x month - ${fmt(rawMatrix.grandTotal)} total, ${rawMatrix.rows.length} accounts`);
    T(MARGIN, y, "Exact figures from the invoice export - every account, every month in range, no summarizing.", 6.5, false, GRAY);
    y -= 10;
    const CHUNK = 6;
    for (let c0 = 0; c0 < rawMatrix.months.length; c0 += CHUNK) {
      const chunkMonths = rawMatrix.months.slice(c0, c0 + CHUNK);
      ensureSpace(14);
      T(MARGIN, y, "ACCOUNT", 6.5, true, GRAY);
      TR(170, y, "TOTAL", 6.5, true, GRAY);
      const colW = (RIGHT - 190) / chunkMonths.length;
      chunkMonths.forEach((m, i) => TR(190 + colW * (i + 1), y, formatMonth(m), 6.5, true, GRAY));
      y -= 3; L(MARGIN, y, RIGHT, y, NAVY, 1); y -= 8.5;
      rawMatrix.rows.forEach((r) => {
        ensureSpace(8.5);
        T(MARGIN, y, pdfAscii(r.name).slice(0, 26), 7, false, INK);
        TR(170, y, fmt(r.total).replace("$", ""), 7, true, INK);
        chunkMonths.forEach((m, i) => {
          const idx = rawMatrix.months.indexOf(m);
          const v = r.values[idx] || 0;
          TR(190 + colW * (i + 1), y, v ? fmt(v).replace("$", "") : "-", 6.8, false, v ? INK : "0.780 0.816 0.847");
        });
        y -= 8.5;
      });
      y -= 8;
      if (c0 + CHUNK < rawMatrix.months.length) ensureSpace(14); // next chunk gets its own header block
    }
    y -= 4;
  }

  if (sections.includes("stageTracking") && stageTracking && stageTracking.months.length) {
    ensureSpace(20);
    secTitle("Sales stage tracking by month");
    T(MARGIN, y, "Deals predating this feature carry a single baseline entry, not a full transition history.", 6.5, false, GRAY);
    y -= 10;
    stageTracking.months.forEach((m) => {
      ensureSpace(9);
      const cells = STAGES.map((st) => {
        const c = stageTracking.rows[m]?.[st];
        return c ? `${st.slice(0, 4)}:${c.count}` : "";
      }).filter(Boolean).join("  ");
      T(MARGIN, y, formatMonth(m), 7.5, true, INK);
      T(90, y, cells, 6.8, false, GRAY);
      y -= 9;
    });
    y -= 6;
  }

  if (sections.includes("invoiceAging") && invoiceAging) {
    ensureSpace(35);
    secTitle(`Invoice collection & aging - ${fmt(invoiceAging.totalOutstanding)} outstanding`);
    let bx = MARGIN;
    AGING_BUCKETS.forEach((b) => {
      T(bx, y, fmt(invoiceAging.buckets[b].value).replace("$", ""), 9, true, b === "Current" ? "0.145 0.431 0.306" : b === "90+ days" ? "0.651 0.227 0.227" : "0.722 0.447 0.055");
      T(bx, y - 9, `${b} (${invoiceAging.buckets[b].count})`, 6.5, false, GRAY);
      bx += 100;
    });
    y -= 24;
    invoiceAging.lines.forEach((l) => {
      ensureSpace(9.5);
      T(MARGIN, y, pdfAscii(l.name).slice(0, 34), 7.5, false, INK);
      TR(360, y, fmt(l.value).replace("$", ""), 7.5, false, INK);
      T(370, y, l.terms, 6.8, false, GRAY);
      TR(RIGHT, y, l.bucket, 7.5, true, l.daysOverdue > 0 ? "0.651 0.227 0.227" : "0.145 0.431 0.306");
      y -= 9.5;
    });
    y -= 6;
  }

  const detailTable = (label, cols, rows, rowFn) => {
    if (!rows || rows.length === 0) return;
    ensureSpace(20);
    secTitle(label);
    let cx = MARGIN;
    const widths = cols.map((c) => c.w);
    cols.forEach((c, i) => { (c.align === "right" ? TR(cx + widths[i], y, c.h, 6.5, true, GRAY) : T(cx, y, c.h, 6.5, true, GRAY)); cx += widths[i]; });
    y -= 3; L(MARGIN, y, RIGHT, y, NAVY, 1); y -= 8.5;
    rows.forEach((row) => {
      ensureSpace(8.5);
      let cx2 = MARGIN;
      const vals = rowFn(row);
      cols.forEach((c, i) => {
        if (c.align === "right") TR(cx2 + widths[i], y, vals[i], 7, false, INK);
        else T(cx2, y, pdfAscii(String(vals[i])).slice(0, Math.floor(widths[i] / 3.6)), 7, i === 0, INK);
        cx2 += widths[i];
      });
      y -= 8.5;
    });
    y -= 5;
  };

  if (sections.includes("repDetail") && repDetail && repDetail.length) {
    detailTable("Detailed breakdown - per rep",
      [{ h: "Rep", w: 110 }, { h: "Open #/$", w: 90, align: "right" }, { h: "Weighted", w: 70, align: "right" }, { h: "Quotes #/$", w: 90, align: "right" }, { h: "Won #/$", w: 90, align: "right" }, { h: "Payable", w: 82, align: "right" }],
      repDetail,
      (r) => [r.name, `${r.openCount}/${fmt(r.openValue).replace("$", "")}`, fmt(r.weighted).replace("$", ""), `${r.quotesCount}/${fmt(r.quotesValue).replace("$", "")}`, `${r.wonCount}/${fmt(r.wonValue).replace("$", "")}`, fmt(r.payableComm).replace("$", "")]
    );
  }

  if (sections.includes("productDetail") && productDetail && productDetail.length) {
    detailTable("Detailed breakdown - per product line",
      [{ h: "Product line", w: 140 }, { h: "Items", w: 60, align: "right" }, { h: "Open #/$", w: 120, align: "right" }, { h: "Quoted #/$", w: 120, align: "right" }, { h: "Won #/$", w: 96, align: "right" }],
      productDetail,
      (r) => [r.label, String(r.catalogItems), `${r.openCount}/${fmt(r.openValue).replace("$", "")}`, `${r.quotesCount}/${fmt(r.quotesValue).replace("$", "")}`, `${r.wonCount}/${fmt(r.wonValue).replace("$", "")}`]
    );
  }

  if (sections.includes("accountDetail") && accountDetail && accountDetail.length) {
    detailTable(`Detailed breakdown - per airline / account (${accountDetail.length})`,
      [{ h: "Account", w: 110 }, { h: "Tier", w: 45 }, { h: "Owner", w: 85 }, { h: "Fleet", w: 40, align: "right" }, { h: "Invoiced", w: 70, align: "right" }, { h: "Open $", w: 70, align: "right" }, { h: "Won", w: 40, align: "right" }, { h: "Reg. status", w: 76 }],
      accountDetail,
      (r) => [r.name, r.tier.replace("Tier ", "T"), r.owner, r.fleetSize || "-", r.invoiced ? fmt(r.invoiced).replace("$", "") : "-", r.openValue ? fmt(r.openValue).replace("$", "") : "-", r.wonCount || "-", r.regStatus]
    );
  }

  if (sections.includes("aircraftDetail") && aircraftDetail && aircraftDetail.length) {
    detailTable("Detailed breakdown - per aircraft model",
      [{ h: "Model", w: 130 }, { h: "OEM", w: 110 }, { h: "Tails", w: 60, align: "right" }, { h: "Operators", w: 80, align: "right" }, { h: "Open pipeline", w: 90, align: "right" }, { h: "Engaged", w: 70, align: "right" }],
      aircraftDetail,
      (r) => [r.label, r.oem, String(r.tails), String(r.operators), r.openPipeline ? fmt(r.openPipeline).replace("$", "") : "-", `${r.engagedCount}/${r.operators}`]
    );
  }

  const barSection = (label, rows) => {
    if (!rows || rows.length === 0) return;
    ensureSpace(20);
    secTitle(label);
    const max = Math.max(...rows.map((r) => r.value ?? r.revenue?.total ?? 0), 1);
    rows.forEach((r) => barRow(r.label || r.name, r.value ?? r.revenue?.total ?? 0, max, NAVY));
    y -= 5;
  };

  if (sections.includes("topAccounts")) barSection("Top accounts by invoiced revenue", data.topAccountsByRevenue);
  if (sections.includes("region")) barSection("Open pipeline by region", data.byRegion);
  if (sections.includes("product")) barSection("Open pipeline by product line", data.byProduct);
  if (sections.includes("owner")) barSection("Open pipeline by owner", data.byOwner);
  if (sections.includes("loss")) barSection("Lost deal reasons", data.byLoss);
  if (sections.includes("commission") && commissionRows && commissionRows.length) {
    ensureSpace(20);
    secTitle("Commission summary - matured, by rep");
    const max = Math.max(...commissionRows.map((r) => r.maturedAll), 1);
    commissionRows.forEach((r) => barRow(`${r.name} (payable ${fmt(r.payable)})`, r.maturedAll, max, NAVY));
  }

  finalizePage(); // push whatever's left on the current page

  // ---- assemble a proper N-page PDF: Pages/Kids lists every page, each with
  // its own content stream, all sharing the same two font resources. ----
  const numPages = pages.length;
  const fontsObjIndex = 2 + numPages * 2 + 1; // 1 catalog + 1 pages-node + (page+stream) pairs, then F1
  const kids = Array.from({ length: numPages }, (_, i) => `${3 + i * 2} 0 R`).join(" ");

  const objs = [];
  objs.push("<</Type/Catalog/Pages 2 0 R>>"); // 1
  objs.push(`<</Type/Pages/Kids[${kids}]/Count ${numPages}>>`); // 2
  pages.forEach((ops, i) => {
    const pageObjNum = 3 + i * 2;
    const streamObjNum = pageObjNum + 1;
    objs[pageObjNum - 1] = `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</Font<</F1 ${fontsObjIndex} 0 R/F2 ${fontsObjIndex + 1} 0 R>>>>/Contents ${streamObjNum} 0 R>>`;
    const stream = ops.join("\n");
    objs[streamObjNum - 1] = `<</Length ${stream.length}>>\nstream\n${stream}\nendstream`;
  });
  objs[fontsObjIndex - 1] = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>";
  objs[fontsObjIndex] = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>";

  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((off) => { pdf += String(off).padStart(10, "0") + " 00000 n \n"; });
  pdf += `trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${xrefPos}\n%%EOF`;
  return pdf;
}



function QuoteDocModal({ q, acct, userById, itemById, onClose }) {
  const a = acct(q.accountId);
  const owner = userById(q.ownerId);
  const sub = quoteSubtotal(q);
  const net = quoteNet(q);
  const disc = sub - net;
  const term = q.paymentTerms || "Cash on Order";
  const incoterm = q.incoterm || "EXW Hollywood, FL";
  const approvedBy = (q.approvals || []).filter((x) => x.decision === "Approved" && x.role !== "Auto");
  const validUntil = (() => { const d = new Date(q.createdAt || today()); d.setDate(d.getDate() + 30); return d.toISOString().slice(0, 10); })();

  const downloadPdf = () => {
    try {
      const pdf = buildQuotePdf({ q, a, owner, itemById, sub, net, term, validUntil });
      const bytes = new Uint8Array(pdf.length);
      for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const el = document.createElement("a");
      el.href = url;
      el.download = `${q.number}_Banner_Quotation.pdf`;
      document.body.appendChild(el);
      el.click();
      document.body.removeChild(el);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch (e) { console.error("PDF generation failed", e); }
  };

  const th = { textAlign: "left", fontSize: 9, letterSpacing: "0.07em", textTransform: "uppercase", color: "#5A6B78", padding: "5px 6px", borderBottom: "2px solid #0C3557", whiteSpace: "nowrap" };
  const td = { padding: "6px", borderBottom: "1px solid #E4E9EE", fontSize: 11.5, verticalAlign: "top" };
  const metaLabel = { fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A6B78" };
  const metaVal = { fontSize: 12, fontWeight: 600, color: "#15242F" };

  return (
    <Modal title={`Quotation — ${q.number}`} onClose={onClose} wide>
      <div style={{ border: "1px solid #DDE3E9", borderRadius: 6, overflow: "hidden", background: "#fff", display: "flex", flexDirection: "column", minHeight: 640 }}>
        {/* letterhead */}
        <div style={{ background: "#0C3557", color: "#fff", padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Plane size={24} style={{ transform: "rotate(-45deg)", color: "#3EC9B0" }} />
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "0.05em" }}>BANNER AIRCRAFT INTERNATIONAL</div>
              <div style={{ fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "#3EC9B0" }}>Airworthiness Support Experts</div>
              <div style={{ fontSize: 9, color: "#BFD3E4", marginTop: 2 }}>2252 Hayes St, Hollywood, FL 33020, USA · sales@banner.aero · +1 (855) 822-6637</div>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "0.06em" }}>QUOTATION</div>
            <div style={{ fontSize: 12, color: "#3EC9B0", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{q.number}</div>
            <div style={{ fontSize: 10, color: "#BFD3E4" }}>Date {q.createdAt} · Valid until {validUntil}</div>
          </div>
        </div>

        {/* reference block */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, padding: "12px 18px", borderBottom: "1px solid #E4E9EE" }}>
          <div><div style={metaLabel}>To</div><div style={metaVal}>{a?.name || "—"}{a?.country ? `, ${a.country}` : ""}</div></div>
          <div><div style={metaLabel}>Attention</div><div style={metaVal}>{q.attention || "—"}</div></div>
          <div><div style={metaLabel}>Your ref / RFQ</div><div style={metaVal}>{q.customerRef || "—"}</div></div>
          <div><div style={metaLabel}>Delivery</div><div style={metaVal}>{incoterm}</div></div>
          <div><div style={metaLabel}>Payment terms</div><div style={{ ...metaVal, color: "#B8720F" }}>{term}</div></div>
        </div>

        {/* certification banner */}
        <div style={{ background: "#E7F3ED", padding: "7px 18px", fontSize: 10.5, fontWeight: 700, color: "#256E4E" }}>
          All material supplied with FAA 8130-3 / EASA Form 1 dual release or Certificate of Conformance as applicable, with full traceability.
        </div>

        {/* line items — aviation columns */}
        <div style={{ padding: "4px 18px 0", overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead><tr>
              <th style={th}>Part Number</th><th style={th}>Description</th><th style={th}>CD</th>
              <th style={{ ...th, textAlign: "right" }}>Qty</th><th style={th}>UOM</th><th style={th}>Lead Time</th>
              <th style={{ ...th, textAlign: "right" }}>Unit USD</th><th style={{ ...th, textAlign: "right" }}>Ext USD</th>
            </tr></thead>
            <tbody>
              {(q.lines || []).map((l, i) => {
                const it = itemById(l.itemId);
                return (
                  <tr key={i}>
                    <td style={{ ...td, fontFamily: "ui-monospace, monospace", fontWeight: 700, whiteSpace: "nowrap" }}>{it?.pn || "—"}</td>
                    <td style={td}>
                      <div>{it?.name || "Item"}</div>
                      <div style={{ fontSize: 9.5, color: "#8CA0AE" }}>{it?.productLine}</div>
                    </td>
                    <td style={td}>{l.cond || "NE"}</td>
                    <td style={{ ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{l.qty}</td>
                    <td style={td}>{it?.unit || "EA"}</td>
                    <td style={{ ...td, whiteSpace: "nowrap" }}>{l.leadTime || it?.lead || "—"}</td>
                    <td style={{ ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmt2(l.unitPrice)}</td>
                    <td style={{ ...td, textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{fmt(l.qty * l.unitPrice)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* totals + legend */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "8px 18px", gap: 12, flexWrap: "wrap" }}>
          <div style={{ fontSize: 9, color: "#8CA0AE", maxWidth: 300 }}>{COND_LEGEND}</div>
          <div style={{ width: 250 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "2px 0" }}><span style={{ color: "#5A6B78" }}>Subtotal</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(sub)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "2px 0" }}><span style={{ color: "#5A6B78" }}>Discount ({q.discountPct}%)</span><span style={{ fontVariantNumeric: "tabular-nums", color: "#A63A3A" }}>−{fmt(disc)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14.5, fontWeight: 800, padding: "5px 0", borderTop: "2px solid #0C3557", marginTop: 3 }}><span>Total (USD)</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(net)}</span></div>
          </div>
        </div>

        {/* T&Cs — pinned to the bottom of the sheet */}
        <div style={{ padding: "10px 18px 12px", marginTop: "auto", borderTop: "1px solid #E4E9EE" }}>
          <div style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: "0.08em", color: "#0C3557", marginBottom: 4 }}>TERMS AND CONDITIONS OF SALE</div>
          {quoteTerms(term, incoterm).map((t, i) => (
            <div key={i} style={{ fontSize: 9.5, color: "#5A6B78", lineHeight: 1.45, marginBottom: 2 }}>{t}</div>
          ))}
          {approvedBy.length > 0 && (
            <div style={{ fontSize: 9.5, color: "#5A6B78", marginTop: 5 }}><strong>Authorised:</strong> {approvedBy.map((x) => `${x.byName} (${x.role}, ${x.date})`).join(" · ")}</div>
          )}
        </div>
        <div style={{ background: "#F4F6F8", borderTop: "1px solid #E4E9EE", padding: "9px 18px", fontSize: 10, color: "#5A6B78", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
          <span>Banner Aircraft International · www.banner.aero · ASA member · ISO 9001</span>
          <span>{q.number} · Page 1 of 1</span>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, gap: 8, flexWrap: "wrap" }}>
        <div style={{ fontSize: 11, color: C.faint }}>Final document — approved quotes are issued as PDF only. Internal commission figures are excluded.</div>
        <Btn onClick={downloadPdf}><Download size={14} /> Download PDF</Btn>
      </div>
    </Modal>
  );
}

/* ----------------------------- Products ---------------------------- */

function Products({ catalog, users, isAdmin, canEditPriceList, onQuickPrice, onAdd, onEdit, onDelete }) {
  /* v66: inline price editing, price-list owner only. Click the price,
     type, Enter saves / Esc cancels. Everyone else sees read-only. */
  const [priceEdit, setPriceEdit] = useState(null); // { id, value }
  /* v65: the catalog outgrew a flat page — 130+ items after the Oshino
     harvest meant a wall of stacked tables. Product lines are now a
     collapsible accordion: every line renders as a compact header bar
     (name, item count, PM, price coverage) and expands on click.
     Design decisions, deliberately:
      - All lines COLLAPSED by default: the whole portfolio is visible
        in one screenful before anything is opened — orientation first.
      - Multi-open (not single-open): comparing two lines side by side
        is a real workflow when cross-selling.
      - A global search across pn / name / x-refs / fits / notes sits
        on top. Typing auto-expands only the lines with matches and
        filters their rows — search beats scrolling at this size, and
        a hit inside a collapsed section would otherwise be invisible.
      - Chevron + row count on every header so "closed but not empty"
        is unambiguous. */
  const [openLines, setOpenLines] = useState({});
  const [q, setQ] = useState("");
  const searching = q.trim().length > 0;

  const matchItem = (p) => {
    if (!searching) return true;
    const hay = `${p.pn || ""} ${p.name || ""} ${p.alts || ""} ${p.fits || ""} ${p.notes || ""} ${p.hts || ""}`.toLowerCase();
    return q.toLowerCase().split(" ").every((w) => hay.includes(w));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <div style={{ fontSize: 13, color: C.sub, flex: "1 1 380px" }}>Real Banner portfolio from official materials and banner.aero. Novega ULBs carry published USD pricing; other lines are POA — the live stock catalogue sits behind the customer portal (store.banner.aero), so enter quoted prices per line. Tooling & Calibration commission rate is TBC with BAI. <strong style={{ color: C.ink }}>List prices are maintained by {(users || []).find((u) => u.id === PRICE_LIST_OWNER_ID)?.name || "the price-list owner"} only</strong>{canEditPriceList ? " — click any price to edit it inline (Enter saves)." : "; all price changes are logged."}</div>
        {isAdmin && <Btn onClick={onAdd}><Plus size={14} /> New item</Btn>}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <Search size={14} color={C.sub} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search all lines — part number, description, cross-ref (e.g. GE327), aircraft (e.g. Q400)…" style={{ ...inputStyle, maxWidth: 520, fontSize: 13 }} />
        {searching && <button onClick={() => setQ("")} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Clear</button>}
      </div>

      {Object.keys(PRODUCTS).map((line) => {
        const items = catalog.filter((p) => p.productLine === line);
        if (items.length === 0) return null;
        const visible = items.filter(matchItem);
        if (searching && visible.length === 0) return null;
        const isOpen = searching ? true : !!openLines[line];
        const pmId = PRODUCT_LINE_MANAGERS[line];
        const pm = pmId ? (users || []).find((u) => u.id === pmId) : null;
        const spec = PRODUCT_LINE_SPEC[line];
        const priced = items.filter((p) => p.listPrice > 0).length;
        return (
          <div key={line} style={{ marginBottom: 10 }}>
            <div
              onClick={() => !searching && setOpenLines({ ...openLines, [line]: !openLines[line] })}
              style={{
                display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap",
                padding: "12px 14px", background: isOpen ? C.blueDeep : C.surface,
                border: `1px solid ${isOpen ? C.blueDeep : C.line}`, borderRadius: isOpen ? "6px 6px 0 0" : 6,
                cursor: searching ? "default" : "pointer", userSelect: "none", transition: "background .15s",
              }}
            >
              {isOpen ? <ChevronUp size={15} color={isOpen ? "#fff" : C.sub} /> : <ChevronDown size={15} color={C.sub} />}
              <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase", color: isOpen ? "#fff" : C.ink }}>
                {line}
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, background: isOpen ? "rgba(255,255,255,0.18)" : C.bg, color: isOpen ? "#fff" : C.sub, borderRadius: 10, padding: "2px 9px" }}>
                {searching ? `${visible.length} match${visible.length === 1 ? "" : "es"}` : `${items.length} item${items.length === 1 ? "" : "s"}`}
              </span>
              <span style={{ fontSize: 11, color: isOpen ? "rgba(255,255,255,0.75)" : C.faint }}>
                {priced > 0 ? `${priced} priced · ${items.length - priced} POA` : "POA — quoted per RFQ"}
              </span>
              <div style={{ marginLeft: "auto", fontSize: 11, color: isOpen ? "rgba(255,255,255,0.75)" : C.sub }}>
                {pm ? <>PM: <strong style={{ color: isOpen ? "#fff" : C.ink }}>{pm.name}</strong></> : <span style={{ color: isOpen ? "rgba(255,255,255,0.55)" : C.faint }}>No PM assigned</span>}
              </div>
            </div>

            {isOpen && (
              <div style={{ border: `1px solid ${C.line}`, borderTop: "none", borderRadius: "0 0 6px 6px", overflow: "hidden" }}>
                {pm?.email && (
                  <div style={{ fontSize: 11, color: C.sub, padding: "7px 14px", borderBottom: `1px solid ${C.bg}` }}>
                    Product Manager: <strong>{pm.name}</strong> · <a href={`mailto:${pm.email}?subject=${encodeURIComponent(line + " — question")}`} style={{ color: C.blue, textDecoration: "none" }}>{pm.email}</a>
                  </div>
                )}
                {spec && (
                  <div style={{ fontSize: 12, color: C.sub, lineHeight: 1.55, padding: "8px 14px", background: C.bg, borderLeft: `3px solid ${C.teal}` }}>
                    <div><span style={{ color: C.faint, fontWeight: 600 }}>Fits:</span> {spec.aircraft}</div>
                    <div><span style={{ color: C.faint, fontWeight: 600 }}>Cert / approval:</span> {spec.certs}</div>
                  </div>
                )}
                <div style={{ overflowX: "auto" }}>
                  <table>
                    <thead><tr><th>Mfr Part No.</th><th>Description</th><th>Cross-reference PNs</th><th>Fits aircraft</th><th>UOM</th><th>MOQ</th><th>Lead time</th><th>List price</th>{isAdmin && <th></th>}</tr></thead>
                    <tbody>
                      {visible.map((p) => {
                        const altList = (p.alts || "").split(";").map((a) => a.trim()).filter(Boolean);
                        return (
                        <tr key={p.id}>
                          <td style={{ fontWeight: 700, fontFamily: "ui-monospace, monospace", fontSize: 13, whiteSpace: "nowrap" }}>{p.pn || "—"}</td>
                          <td style={{ fontWeight: 600 }}>
                            {p.name}
                            {p.notes && <div style={{ fontSize: 10.5, color: C.amber, fontWeight: 400, marginTop: 2 }}>{p.notes}</div>}
                          </td>
                          <td style={{ fontSize: 11.5, color: C.sub, maxWidth: 260 }} title={altList.join(", ")}>
                            {altList.length === 0 ? <span style={{ color: C.faint }}>—</span> : (
                              <span style={{ fontFamily: "ui-monospace, monospace" }}>
                                {altList.slice(0, 5).join(", ")}{altList.length > 5 && <span style={{ color: C.faint }}> +{altList.length - 5} more</span>}
                              </span>
                            )}
                          </td>
                          <td style={{ fontSize: 11.5, color: C.teal, maxWidth: 200 }}>{p.fits || <span style={{ color: C.faint }}>—</span>}</td>
                          <td style={{ fontSize: 13, color: C.sub }}>{p.unit}</td>
                          <td style={{ fontSize: 13, color: C.sub, fontVariantNumeric: "tabular-nums" }}>{p.moq || "—"}</td>
                          <td style={{ fontSize: 13, color: C.sub }}>{p.lead || "—"}</td>
                          <td style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                            {priceEdit?.id === p.id ? (
                              <input
                                type="number" step="0.01" autoFocus
                                value={priceEdit.value}
                                onChange={(e) => setPriceEdit({ id: p.id, value: e.target.value })}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") { onQuickPrice(p.id, Number(priceEdit.value) || 0); setPriceEdit(null); }
                                  if (e.key === "Escape") setPriceEdit(null);
                                }}
                                onBlur={() => setPriceEdit(null)}
                                style={{ ...inputStyle, width: 90, fontSize: 12, padding: "4px 6px" }}
                              />
                            ) : (
                              <span
                                onClick={() => canEditPriceList && setPriceEdit({ id: p.id, value: p.listPrice || 0 })}
                                title={canEditPriceList ? "Click to edit price (Enter saves, Esc cancels)" : undefined}
                                style={canEditPriceList ? { cursor: "pointer", borderBottom: `1px dashed ${C.blue}` } : undefined}
                              >
                                {p.listPrice > 0 ? fmt2(p.listPrice) : <span style={{ color: C.faint }}>POA — quoted per RFQ</span>}
                              </span>
                            )}
                          </td>
                          {isAdmin && (
                            <td style={{ whiteSpace: "nowrap" }}>
                              <IconBtn onClick={() => onEdit(p)}><Pencil size={14} /></IconBtn>
                            </td>
                          )}
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------ Leads ------------------------------ */

function Leads({ leads, acct, canEdit, setStatus, setRank, convert, onAdd, onEdit, onDelete }) {
  const sorted = [...leads].sort((a, b) => LEAD_STATUSES.indexOf(a.status) - LEAD_STATUSES.indexOf(b.status));
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <div style={{ fontSize: 13, color: C.sub }}>Oracle lead progression: Unqualified → Qualified → Convert (creates account, contact & opportunity). Dead leads are Retired. Rank by heat: Hot / Warm / Cool.</div>
        {canEdit && <Btn onClick={onAdd}><Plus size={14} /> New lead</Btn>}
      </div>
      <Card style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Company</th><th>Contact</th><th>Source</th><th>Region</th><th>Product interest</th><th>Est. value</th><th>Rank</th><th>Status</th>{canEdit && <th></th>}</tr></thead>
          <tbody>
            {sorted.length === 0 && <tr><td colSpan={9} style={{ color: C.faint, textAlign: "center", padding: 24 }}>No leads in view.</td></tr>}
            {sorted.map((l) => (
              <tr key={l.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{acct(l.accountId)?.name || l.company || "—"}</div>
                  {l.notes && <div style={{ fontSize: 12, color: C.faint, marginTop: 2 }}>{l.notes}</div>}
                </td>
                <td style={{ fontSize: 13 }}>{l.contactName || "—"}{l.title ? <div style={{ fontSize: 11, color: C.faint }}>{l.title}</div> : null}</td>
                <td style={{ fontSize: 12, color: C.sub }}>{l.source}</td>
                <td style={{ fontSize: 12, color: C.sub }}>{acct(l.accountId)?.region || l.region || "—"}</td>
                <td style={{ fontSize: 12, color: C.sub }}>{PRODUCTS[l.product]?.short || l.product}</td>
                <td style={{ fontVariantNumeric: "tabular-nums" }}>{l.est ? fmt(l.est) : "—"}</td>
                <td>
                  {canEdit ? (
                    <select value={l.rank || "Warm"} onChange={(e) => setRank(l.id, e.target.value)} style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "4px 6px", borderColor: rankColor[l.rank || "Warm"], color: rankColor[l.rank || "Warm"], fontWeight: 600 }}>
                      {LEAD_RANKS.map((r) => <option key={r}>{r}</option>)}
                    </select>
                  ) : <Tag color={rankColor[l.rank || "Warm"]}>{l.rank || "Warm"}</Tag>}
                </td>
                <td>
                  {canEdit ? (
                    <select value={l.status} onChange={(e) => setStatus(l.id, e.target.value)} disabled={l.status === "Converted"} style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "4px 6px", borderColor: leadColor[l.status], color: leadColor[l.status], fontWeight: 600 }}>
                      {LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  ) : <Tag color={leadColor[l.status]}>{l.status}</Tag>}
                </td>
                {canEdit && (
                  <td style={{ whiteSpace: "nowrap" }}>
                    {l.status === "Qualified" && <Btn small kind="green" onClick={() => convert(l)}>Convert <ArrowRight size={12} /></Btn>}
                    <IconBtn onClick={() => onEdit(l)}><Pencil size={14} /></IconBtn>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* --------------------------- Opportunities ------------------------- */

function Pipeline({ deals, quotes, acct, userById, canEdit, isAdmin, canProcessPayouts, me, toggleCollected, setCollectionStatus, onAgreement, setStage, onAdd, onEdit, onVoid, onReactivateDeal, onQuote }) {
  const [stageFilter, setStageFilter] = useState("All");
  const [fcatFilter, setFcatFilter] = useState("All");
  const [q, setQ] = useState("");
  /* v62: opportunities are voided, not deleted — hidden from the working
     view by default, revealed here on demand. */
  const [showVoided, setShowVoided] = useState(false);

  const list = deals
    .filter((d) => (showVoided ? !!d.voidedAt : !d.voidedAt))
    .filter((d) => (stageFilter === "All" ? true : d.stage === stageFilter))
    .filter((d) => (fcatFilter === "All" ? true : d.forecastCat === fcatFilter))
    .filter((d) => {
      /* v49: search by opportunity number, name, or account name — the
         same three things a BD would actually have in hand when looking
         for a deal (a phone number reference, a deal name, an airline). */
      if (!q.trim()) return true;
      const hay = `${d.oppNumber || ""} ${d.name || ""} ${acct(d.accountId)?.name || ""}`.toLowerCase();
      return q.toLowerCase().split(" ").every((w) => hay.includes(w));
    })
    .sort((a, b) => STAGES.indexOf(a.stage) - STAGES.indexOf(b.stage));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <Filter size={14} color={C.sub} />
          <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)} style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "6px 8px" }}>
            <option>All</option>{STAGES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={fcatFilter} onChange={(e) => setFcatFilter(e.target.value)} style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "6px 8px" }}>
            <option>All</option>{FORECAST_CATS.map((f) => <option key={f}>{f}</option>)}
          </select>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search opp #, name, account…" style={{ ...inputStyle, width: 220, fontSize: 12, padding: "6px 8px" }} />
          <label style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.sub, cursor: "pointer" }}>
            <input type="checkbox" checked={showVoided} onChange={(e) => setShowVoided(e.target.checked)} />
            Show voided
          </label>
        </div>
        {canEdit && !showVoided && <Btn onClick={onAdd}><Plus size={14} /> New opportunity</Btn>}
      </div>

      <Card style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Opp #</th><th>Opportunity</th><th>Account</th><th>Revenue lines</th><th>Value</th><th>Win %</th><th>Stage</th><th>Forecast</th><th>Close</th>{canEdit && <th></th>}</tr></thead>
          <tbody>
            {list.length === 0 && <tr><td colSpan={10} style={{ color: C.faint, textAlign: "center", padding: 24 }}>{showVoided ? "No voided opportunities." : "No opportunities in view."}</td></tr>}
            {list.map((d) => (
              <tr key={d.id} style={d.voidedAt ? { opacity: 0.6 } : undefined}>
                <td style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700, color: C.teal, whiteSpace: "nowrap" }}>{d.oppNumber || "—"}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: C.faint, marginTop: 2 }}>{userById(d.ownerId)?.name || "Unassigned"}</div>
                  {d.voidedAt && (
                    <div style={{ fontSize: 10, color: C.red, fontWeight: 700, marginTop: 3 }}>
                      Voided {d.voidedAt} by {d.voidedByName} — {d.voidReason}
                    </div>
                  )}
                  {!d.voidedAt && d.stage !== "Won" && d.stage !== "Lost" && d.lastTouch && daysBetween(d.lastTouch, today()) > STALE_DAYS && (
                    <div style={{ fontSize: 10, color: C.red, fontWeight: 700, marginTop: 3, display: "flex", alignItems: "center", gap: 3 }}><AlertTriangle size={10} /> Stale — {daysBetween(d.lastTouch, today())}d since last touch</div>
                  )}
                  {d.stage === "Lost" && d.lossReason && (
                    <div style={{ fontSize: 10, color: C.faint, marginTop: 3 }}>Lost: {d.lossReason}</div>
                  )}
                  {d.stage === "Won" && (() => {
                    const status = effectiveCollectionStatus(d);
                    const linkedQ = quotes.find((q) => q.oppId === d.id && q.status === "Accepted");
                    const expected = expectedCollectionDate(d, linkedQ);
                    const myRole = me?.role || "";
                    /* BD can set Invoiced; Finance/AD can set anything */
                    const availableStatuses = COLLECTION_STATUSES.filter((s) => canSetCollectionStatus(s, myRole));
                    const ageDays = status !== "Collected" && expected ? daysBetween(expected, today()) : null;
                    return (
                      <div style={{ marginTop: 3 }}>
                        <select
                          value={status}
                          onChange={(e) => setCollectionStatus(d.id, e.target.value)}
                          disabled={availableStatuses.length === 0}
                          style={{ fontSize: 10, fontWeight: 700, color: collectionStatusColor[status] || C.sub, background: "transparent", border: `1px solid ${collectionStatusColor[status] || C.line}`, borderRadius: 3, padding: "1px 5px", fontFamily: "inherit", cursor: availableStatuses.length ? "pointer" : "default" }}
                        >
                          {COLLECTION_STATUSES.map((s) => (
                            <option key={s} value={s} disabled={!availableStatuses.includes(s) && s !== status}>
                              {s}{s === status && expected && s !== "Collected" ? ` (due ${expected})` : ""}
                            </option>
                          ))}
                        </select>
                        {ageDays !== null && ageDays > 0 && status !== "Collected" && (
                          <span style={{ fontSize: 10, color: C.red, fontWeight: 700, marginLeft: 5 }}>{ageDays}d overdue</span>
                        )}
                        {status === "Collected" && d.collectedAt && (
                          <span style={{ fontSize: 10, color: C.green, marginLeft: 5 }}>✓ {d.collectedAt}</span>
                        )}
                      </div>
                    );
                  })()}
                  {d.agreement?.assistBDId && (
                    <div style={{ fontSize: 10, color: C.blue, marginTop: 3 }}><Handshake size={10} style={{ verticalAlign: "-1px" }} /> Split {d.agreement.splitPct}% with {userById(d.agreement.assistBDId)?.name}</div>
                  )}
                  {quotes.filter((q) => q.oppId === d.id).map((q) => (
                    <div key={q.id} style={{ fontSize: 10, marginTop: 3 }}>
                      <span style={{ background: C.bg, border: `1px solid ${C.line}`, borderRadius: 3, padding: "1px 5px", color: quoteStatusColor[q.status], fontWeight: 700 }}>{q.number} · {q.status}</span>
                    </div>
                  ))}
                </td>
                <td>{acct(d.accountId)?.name || "—"}</td>
                <td>
                  {(d.lines || []).map((l, i) => (
                    <div key={i} style={{ fontSize: 12, color: C.sub, whiteSpace: "nowrap" }}>{PRODUCTS[l.product]?.short || l.product} · {fmt(l.value)}</div>
                  ))}
                </td>
                <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{fmt(dealValue(d))}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", fontSize: 13 }}>{d.prob ?? STAGE_PROB[d.stage]}%</td>
                <td>
                  <select value={d.stage} onChange={(e) => setStage(d.id, e.target.value)} disabled={!canEdit} style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "4px 6px", borderColor: stageColor[d.stage], color: stageColor[d.stage], fontWeight: 600 }}>
                    {STAGES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td><Tag color={fcatColor[d.forecastCat]}>{d.forecastCat}</Tag></td>
                <td style={{ fontSize: 12, color: C.sub }}>{d.closeDate || "—"}</td>
                {canEdit && (
                  <td style={{ whiteSpace: "nowrap" }}>
                    {d.voidedAt ? (
                      isAdmin ? <Btn small kind="ghost" onClick={() => onReactivateDeal(d.id)}>Reactivate</Btn> : <span style={{ fontSize: 11, color: C.faint }}>Voided</span>
                    ) : (
                      <>
                        {d.stage !== "Won" && d.stage !== "Lost" && <IconBtn title="Create quote (CPQ)" onClick={() => onQuote(d)} color={C.blue}><FileText size={14} /></IconBtn>}
                        {isAdmin && <IconBtn title="Cross-territory agreement" onClick={() => onAgreement(d)} color={C.blue}><Handshake size={14} /></IconBtn>}
                        <IconBtn onClick={() => onEdit(d)}><Pencil size={14} /></IconBtn>
                        <IconBtn title="Void — not a delete, reason required" onClick={() => onVoid(d)} color={C.red}><X size={14} /></IconBtn>
                      </>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ----------------------------- Accounts ---------------------------- */

function Accounts({ accounts, deals, quotes = [], catalog = [], interactions, userById, users = [], canEdit, isAdmin, onAdd, onEdit, onLog, onReg, onApproval, onChangeOwner }) {
  /* v67: accounts as a tier accordion (one disclosure language with
     Products, v65). v68 formatting pass:
      - True columns via a shared CSS grid template — every row and the
        sticky-feeling header line up exactly; no more flex-wrap drift.
      - "Customer" is a dedicated column: green CUSTOMER when Banner has
        actually invoiced this account (revenue on file) or it's a
        store.banner.aero web customer; PROSPECT otherwise. The basis is
        in the tooltip — flag is derived, never hand-set.
      - "Install base" is a dedicated column: total value of Accepted
        quote lines for this account (v61's definition), with units in
        the tooltip. "—" until real orders exist; never fabricated.
      - Expanded detail is columnized: four labeled blocks (Commercial /
        Fleet / Registration / Install base) in a responsive grid, then
        notes, recent touches, and actions. */
  const [openTiers, setOpenTiers] = useState({ "Tier 1": true });
  const [openAcct, setOpenAcct] = useState(null);
  const [q, setQ] = useState("");
  const searching = q.trim().length > 0;
  const iconFor = { Call: Phone, Email: Mail, Meeting: CalendarDays, WhatsApp: MessageSquare, Note: Pencil };
  /* grid template shared by header + rows so columns genuinely align */
  const GRID = "16px minmax(160px, 2.1fr) minmax(100px, 1.1fr) 88px 96px 96px 112px 132px 96px";
  const cellR = { fontSize: 11.5, textAlign: "right", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };

  const matches = (a) => {
    if (!searching) return true;
    const hay = `${a.name} ${a.country || ""} ${a.region || ""} ${userById(a.ownerId)?.name || ""} ${a.notes || ""}`.toLowerCase();
    return q.toLowerCase().split(" ").every((w) => hay.includes(w));
  };

  /* v68: install base per account — Accepted quote lines only. */
  const installOf = (a) => {
    let units = 0, value = 0;
    const byLine = {};
    quotes.filter((x) => x.accountId === a.id && x.status === "Accepted").forEach((x) => {
      (x.lines || []).forEach((l) => {
        const item = catalog.find((p) => p.id === l.itemId);
        const amt = (Number(l.qty) || 0) * (Number(l.unitPrice) || 0);
        units += Number(l.qty) || 0; value += amt;
        const key = item ? (PRODUCTS[item.productLine]?.short || item.productLine) : "Other";
        byLine[key] = (byLine[key] || 0) + amt;
      });
    });
    return { units, value, byLine };
  };
  const isCustomer = (a) => (a.revenue?.total || 0) > 0 || !!a.webCustomer;
  const customerBasis = (a) => {
    const r = [];
    if ((a.revenue?.total || 0) > 0) r.push(`invoiced ${fmt(a.revenue.total)}`);
    if (a.webCustomer) r.push("store.banner.aero web customer");
    return r.join(" · ");
  };

  const byTier = TIERS.map((t) => {
    const all = accounts.filter((a) => a.tier === t);
    return [t, all, all.filter(matches)];
  });

  const InfoBlock = ({ label, children }) => (
    <div style={{ flex: "1 1 170px", minWidth: 150 }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 12, color: C.ink, lineHeight: 1.6 }}>{children}</div>
    </div>
  );
  const kv = (k, v, color) => (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
      <span style={{ color: C.sub }}>{k}</span>
      <span style={{ fontVariantNumeric: "tabular-nums", color: color || C.ink, fontWeight: 600, textAlign: "right" }}>{v}</span>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <div style={{ fontSize: 12, color: C.faint }}>{!isAdmin && "New accounts and territory (re)assignment are Area Director-only. You can edit details on accounts you own."}</div>
        {isAdmin && <Btn onClick={onAdd}><Plus size={14} /> New account</Btn>}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <Search size={14} color={C.sub} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search accounts — name, country, owner, notes…" style={{ ...inputStyle, maxWidth: 480, fontSize: 13 }} />
        {searching && <button onClick={() => setQ("")} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Clear</button>}
      </div>

      {byTier.map(([tier, all, visible]) => {
        if (all.length === 0) return null;
        if (searching && visible.length === 0) return null;
        const isOpen = searching ? true : !!openTiers[tier];
        const tierPipeline = all.reduce((s, a) => s + deals.filter((d) => d.accountId === a.id && d.stage !== "Lost" && d.stage !== "Won" && !d.voidedAt).reduce((x, d) => x + dealValue(d), 0), 0);
        const tierInvoiced = all.reduce((s, a) => s + (a.revenue?.total || 0), 0);
        const tierCustomers = all.filter(isCustomer).length;
        return (
          <div key={tier} style={{ marginBottom: 10 }}>
            <div
              onClick={() => !searching && setOpenTiers({ ...openTiers, [tier]: !openTiers[tier] })}
              style={{
                display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap",
                padding: "12px 14px", background: isOpen ? C.blueDeep : C.surface,
                border: `1px solid ${isOpen ? C.blueDeep : C.line}`, borderLeft: `4px solid ${tierColor[tier]}`,
                borderRadius: isOpen ? "6px 6px 0 0" : 6,
                cursor: searching ? "default" : "pointer", userSelect: "none",
              }}
            >
              {isOpen ? <ChevronUp size={15} color="#fff" /> : <ChevronDown size={15} color={C.sub} />}
              <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase", color: isOpen ? "#fff" : C.ink }}>{tier}</div>
              <span style={{ fontSize: 11, fontWeight: 700, background: isOpen ? "rgba(255,255,255,0.18)" : C.bg, color: isOpen ? "#fff" : C.sub, borderRadius: 10, padding: "2px 9px" }}>
                {searching ? `${visible.length} match${visible.length === 1 ? "" : "es"}` : `${all.length} account${all.length === 1 ? "" : "s"}`}
              </span>
              <span style={{ fontSize: 11, color: isOpen ? "rgba(255,255,255,0.75)" : C.faint }}>{tierCustomers} customer{tierCustomers === 1 ? "" : "s"}</span>
              <div style={{ marginLeft: "auto", display: "flex", gap: 16, fontSize: 11, color: isOpen ? "rgba(255,255,255,0.8)" : C.sub }}>
                <span>Open pipeline: <strong style={{ color: isOpen ? "#fff" : C.ink }}>{fmt(tierPipeline)}</strong></span>
                <span>Invoiced: <strong style={{ color: isOpen ? "#fff" : C.green }}>{fmt(tierInvoiced)}</strong></span>
              </div>
            </div>

            {isOpen && (
              <div style={{ border: `1px solid ${C.line}`, borderTop: "none", borderRadius: "0 0 6px 6px", overflow: "hidden" }}>
                {/* v68: column header — same grid template as every row */}
                <div style={{ display: "grid", gridTemplateColumns: GRID, gap: 10, alignItems: "center", padding: "7px 14px", background: C.bg, borderBottom: `1px solid ${C.line}`, fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint }}>
                  <span></span>
                  <span>Account</span>
                  <span>Owner</span>
                  <span style={{ textAlign: "right" }}>Pipeline</span>
                  <span style={{ textAlign: "right" }}>Invoiced</span>
                  <span style={{ textAlign: "right" }}>Install base</span>
                  <span style={{ textAlign: "right" }}>Registration</span>
                  <span style={{ textAlign: "right" }}>Banner approval</span>
                  <span style={{ textAlign: "right" }}>Customer</span>
                </div>
                {visible.map((a, idx) => {
                  const aDeals = deals.filter((d) => d.accountId === a.id && d.stage !== "Lost" && !d.voidedAt);
                  const openDeals = aDeals.filter((d) => d.stage !== "Won");
                  const aVal = openDeals.reduce((s, d) => s + dealValue(d), 0);
                  const aInts = interactions.filter((i) => i.accountId === a.id).sort((x, y) => (y.date || "").localeCompare(x.date || ""));
                  const expanded = openAcct === a.id;
                  const fleetCount = (a.fleet || []).reduce((s, f) => s + (Number(f.count) || 0), 0);
                  const inst = installOf(a);
                  return (
                    <div key={a.id} style={{ borderTop: idx > 0 ? `1px solid ${C.bg}` : "none" }}>
                      <div
                        onClick={() => setOpenAcct(expanded ? null : a.id)}
                        style={{ display: "grid", gridTemplateColumns: GRID, gap: 10, alignItems: "center", padding: "9px 14px", cursor: "pointer", background: expanded ? C.bg : "transparent" }}
                      >
                        {expanded ? <ChevronUp size={13} color={C.faint} /> : <ChevronDown size={13} color={C.faint} />}
                        <div style={{ minWidth: 0 }}>
                          <span style={{ fontWeight: 700, fontSize: 13.5 }}>{a.name}</span>
                          <span style={{ fontSize: 11.5, color: C.faint, marginLeft: 8 }}>{a.country}</span>
                        </div>
                        {/* v79: Area Director can reassign account ownership inline —
                            same click-to-change pattern as the approval dropdown,
                            stopped from bubbling so it doesn't toggle the row open. */}
                        <div style={{ fontSize: 11.5, overflow: "hidden" }} onClick={(e) => e.stopPropagation()}>
                          {isAdmin ? (
                            <select
                              value={a.ownerId || "r0"}
                              onChange={(e) => onChangeOwner(a.id, e.target.value)}
                              style={{ ...inputStyle, width: "100%", fontSize: 11, padding: "3px 5px", color: a.ownerId ? C.ink : C.amber, fontWeight: a.ownerId ? 400 : 700 }}
                            >
                              {users.filter((u) => u.active !== false && ["Area Director","Territory Manager (BD)"].includes(u.role))
                                .map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                              <option value="r0">Unassigned (r0)</option>
                            </select>
                          ) : (
                            <span style={{ color: C.sub, textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden", display: "block" }}>
                              {userById(a.ownerId)?.name || <span style={{ color: C.amber, fontWeight: 700 }}>Unassigned</span>}
                            </span>
                          )}
                        </div>
                        <div style={cellR}>{aVal > 0 ? fmt(aVal) : <span style={{ color: C.faint }}>—</span>}</div>
                        <div style={{ ...cellR, color: C.green, fontWeight: 700 }}>{a.revenue?.total > 0 ? fmt(a.revenue.total) : <span style={{ color: C.faint, fontWeight: 400 }}>—</span>}</div>
                        <div style={{ ...cellR, color: C.teal, fontWeight: 700 }} title={inst.units > 0 ? `${inst.units} unit${inst.units === 1 ? "" : "s"} across Accepted quotes` : "No accepted orders on record yet"}>
                          {inst.value > 0 ? fmt(inst.value) : <span style={{ color: C.faint, fontWeight: 400 }}>—</span>}
                        </div>
                        <div style={{ textAlign: "right" }}>
                          {a.reg && a.reg.status !== "Not started" ? <Tag color={regColor[a.reg.status]}>{a.reg.status}</Tag> : <span style={{ fontSize: 11, color: C.faint }}>No reg</span>}
                        </div>
                        {/* v69: Banner approval lifecycle — AD sets it inline
                            (change is audit-logged); everyone else reads it.
                            Non-approved accounts cannot receive quotes. */}
                        <div style={{ textAlign: "right" }} onClick={(e) => e.stopPropagation()}>
                          {isAdmin ? (
                            <select
                              value={a.approvalStatus || "Not submitted"}
                              onChange={(e) => onApproval(a.id, e.target.value)}
                              style={{ ...inputStyle, width: "auto", fontSize: 10.5, padding: "3px 5px", fontWeight: 700, color: approvalColor[a.approvalStatus || "Not submitted"], borderColor: approvalColor[a.approvalStatus || "Not submitted"] }}
                            >
                              {APPROVAL_STATUSES.map((s) => <option key={s}>{s}</option>)}
                            </select>
                          ) : (
                            <Tag color={approvalColor[a.approvalStatus || "Not submitted"]}>{a.approvalStatus || "Not submitted"}</Tag>
                          )}
                        </div>
                        <div style={{ textAlign: "right" }} title={isCustomer(a) ? customerBasis(a) : "No invoiced revenue or web-store history yet"}>
                          {isCustomer(a) ? <Tag color={C.green}>Customer</Tag> : <Tag color={C.faint}>Prospect</Tag>}
                        </div>
                      </div>

                      {expanded && (
                        <div style={{ padding: "12px 14px 14px 37px", background: C.bg }}>
                          {/* v68: columnized detail — four labeled blocks */}
                          <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: 10 }}>
                            <InfoBlock label="Commercial">
                              {kv("Open opportunities", openDeals.length || "—")}
                              {kv("Open pipeline", aVal > 0 ? fmt(aVal) : "—")}
                              {kv("Invoiced (19 mo)", a.revenue?.total > 0 ? fmt(a.revenue.total) : "—", C.green)}
                              {kv("Last invoiced", a.revenue?.lastActive ? formatMonth(a.revenue.lastActive) : "—")}
                            </InfoBlock>
                            <InfoBlock label="Fleet">
                              {fleetCount > 0 ? (
                                <>
                                  {kv("Aircraft", fleetCount)}
                                  <div style={{ color: C.sub, marginTop: 2 }}>{(a.fleet || []).map((f) => `${f.type} ×${f.count}`).join(", ")}</div>
                                </>
                              ) : <span style={{ color: C.faint }}>No fleet on record.</span>}
                            </InfoBlock>
                            <InfoBlock label="Registration">
                              {a.reg && a.reg.status !== "Not started" ? (
                                <>
                                  {kv("Status", a.reg.status, regColor[a.reg.status])}
                                  {a.reg.expected && a.reg.status !== "PVL awarded" && kv("Expected award", a.reg.expected, C.amber)}
                                  {a.reg.notes && <div style={{ color: C.sub, marginTop: 2 }}>{a.reg.notes}</div>}
                                </>
                              ) : <span style={{ color: C.faint }}>Not started.</span>}
                            </InfoBlock>
                            <InfoBlock label="Install base">
                              {inst.value > 0 ? (
                                <>
                                  {kv("Total", `${fmt(inst.value)} · ${inst.units}u`, C.teal)}
                                  {Object.entries(inst.byLine).map(([line, v]) => kv(line, fmt(v)))}
                                </>
                              ) : <span style={{ color: C.faint }}>Builds as quotes are Accepted.</span>}
                            </InfoBlock>
                          </div>

                          {a.notes && <div style={{ fontSize: 12, color: C.sub, marginBottom: 10, lineHeight: 1.55, borderLeft: `3px solid ${C.line}`, paddingLeft: 10 }}>{a.notes}</div>}

                          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginBottom: 4 }}>Recent touches</div>
                          {aInts.length === 0 && <div style={{ fontSize: 12, color: C.faint, marginBottom: 8 }}>No interactions logged yet.</div>}
                          {aInts.slice(0, 6).map((i) => {
                            const Ic = iconFor[i.type] || Pencil;
                            return (
                              <div key={i.id} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
                                <Ic size={13} color={C.teal} style={{ marginTop: 2, flexShrink: 0 }} />
                                <div>
                                  <div style={{ fontSize: 12 }}>{i.summary}</div>
                                  <div style={{ fontSize: 10, color: C.faint }}>{i.type} · {i.date}</div>
                                </div>
                              </div>
                            );
                          })}

                          <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
                            {canEdit && <button onClick={(e) => { e.stopPropagation(); onEdit(a); }} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, cursor: "pointer", padding: 0, fontFamily: "inherit", fontWeight: 600 }}><Pencil size={11} style={{ verticalAlign: "-1px" }} /> Edit account</button>}
                            {canEdit && <button onClick={(e) => { e.stopPropagation(); onReg(a); }} style={{ background: "none", border: "none", color: C.amber, fontSize: 12, cursor: "pointer", padding: 0, fontFamily: "inherit", fontWeight: 600 }}>Registration</button>}
                            {canEdit && <button onClick={(e) => { e.stopPropagation(); onLog(a); }} style={{ background: "none", border: "none", color: C.teal, fontSize: 12, cursor: "pointer", padding: 0, fontFamily: "inherit", fontWeight: 600 }}>+ Log touch</button>}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------- Contacts ---------------------------- */

function Contacts({ contacts, acct, canEdit, onAdd, onEdit, onDelete }) {
  return (
    <div>
      {canEdit && (
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
          <Btn onClick={onAdd}><Plus size={14} /> New contact</Btn>
        </div>
      )}
      <Card style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Name</th><th>Title</th><th>Account</th><th>Email</th><th>Phone</th><th>Notes</th>{canEdit && <th></th>}</tr></thead>
          <tbody>
            {contacts.length === 0 && <tr><td colSpan={7} style={{ color: C.faint, textAlign: "center", padding: 24 }}>No contacts in view.</td></tr>}
            {contacts.map((c) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td style={{ fontSize: 13, color: C.sub }}>{c.title}</td>
                <td>{acct(c.accountId)?.name || "—"}</td>
                <td style={{ fontSize: 13 }}>{c.email || "—"}</td>
                <td style={{ fontSize: 13 }}>{c.phone || "—"}</td>
                <td style={{ fontSize: 12, color: C.faint, maxWidth: 220 }}>{c.notes}</td>
                {canEdit && (
                  <td style={{ whiteSpace: "nowrap" }}>
                    <IconBtn onClick={() => onEdit(c)}><Pencil size={14} /></IconBtn>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ------------------------------ Actions ---------------------------- */

function Actions({ activities, acct, canEdit, toggle, onAdd, onDelete }) {
  const sorted = [...activities].sort((a, b) => (a.done - b.done) || (a.due || "9999").localeCompare(b.due || "9999"));
  return (
    <div>
      {canEdit && (
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
          <Btn onClick={onAdd}><Plus size={14} /> New action</Btn>
        </div>
      )}
      <Card style={{ padding: 8 }}>
        {sorted.length === 0 && <div style={{ color: C.faint, textAlign: "center", padding: 24, fontSize: 13 }}>Nothing here.</div>}
        {sorted.map((t) => (
          <div key={t.id} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 8px", borderBottom: `1px solid ${C.bg}` }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} disabled={!canEdit} style={{ marginTop: 3, width: 16, height: 16, accentColor: C.green, cursor: canEdit ? "pointer" : "not-allowed" }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, textDecoration: t.done ? "line-through" : "none", color: t.done ? C.faint : C.ink }}>{t.text}</div>
              <div style={{ fontSize: 11, color: !t.done && t.due && t.due < today() ? C.red : C.faint, marginTop: 2 }}>
                {t.due ? `Due ${t.due}` : "No date"}{t.accountId && acct(t.accountId) ? ` · ${acct(t.accountId).name}` : ""}
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ------------------------------ Forecast --------------------------- */

function Forecast({ deals, accounts, settings, isAdmin, onQuota, onStageProb, onQuotaPlan, userById, users, isBD, me }) {
  const stageProb = settings.stageProb || STAGE_PROB;
  const [showStageProb, setShowStageProb] = useState(false);
  const [stageProbDraft, setStageProbDraft] = useState(stageProb);
  /* Quarter list draws from three sources so past quarters show up too:
     deal target-close dates, deal actual-close dates, and every month with
     real invoiced history on any account in view. */
  const quarterSortKey = (q) => { const [ql, y] = q.split(" "); return Number(y) * 4 + Number(ql.replace("Q", "")); };
  const historicalQuarters = [...new Set((accounts || []).flatMap((a) => Object.keys(a.revenue?.monthly || {}))).values()].map(monthToQuarter);
  const quarters = [...new Set([
    ...deals.map((d) => quarterOf(d.closeDate)),
    ...deals.map((d) => quarterOf(d.closedAt)),
    ...historicalQuarters,
  ])].filter((q) => q !== "No date").sort((a, b) => quarterSortKey(a) - quarterSortKey(b));
  const currentQuarter = quarterOf(today());
  const [quarter, setQuarter] = useState(quarters.includes(currentQuarter) ? currentQuarter : (quarters[quarters.length - 1] || ""));
  const [quotaDraft, setQuotaDraft] = useState(settings.monthlyQuota);

  /* Real historical revenue for the selected quarter — actual invoiced dollars,
     independent of whatever deal records do or don't exist for that period. */
  const qActualMonths = monthsInQuarter(quarter);
  const actualInvoiced = (accounts || []).reduce((s, a) => s + qActualMonths.reduce((s2, m) => s2 + (a.revenue?.monthly?.[m] || 0), 0), 0);
  const isPastQuarter = quarterSortKey(quarter) < quarterSortKey(currentQuarter);

  const qDeals = deals.filter((d) => quarterOf(d.closeDate) === quarter);
  const byCat = FORECAST_CATS.map((cat) => {
    const list = qDeals.filter((d) => d.forecastCat === cat);
    return { cat, count: list.length, value: list.reduce((s, d) => s + dealValue(d), 0), comm: list.reduce((s, d) => s + dealCommission(d, userById(d.ownerId)?.role), 0) };
  });
  const qMonths = monthsInQuarter(quarter);
  const byMonth = qMonths.map((m) => {
    const list = qDeals.filter((d) => d.closeDate && d.closeDate.slice(5, 7) + "-" + d.closeDate.slice(0, 4) === m);
    const catBreak = FORECAST_CATS.map((cat) => {
      const catList = list.filter((d) => d.forecastCat === cat);
      return { cat, count: catList.length, value: catList.reduce((s, d) => s + dealValue(d), 0) };
    });
    const actual = (accounts || []).reduce((s, a) => s + (a.revenue?.monthly?.[m] || 0), 0);
    return { month: m, count: list.length, value: list.reduce((s, d) => s + dealValue(d), 0), weighted: list.reduce((s, d) => s + dealWeighted(d, stageProb), 0), catBreak, actual };
  });

  const allReps = (users || []).filter((u) => OWNER_ROLES.includes(u.role));
  const reps = allReps.filter((u) => !isBD || u.id === me.id);
  const annualTarget = Number(settings.annualTarget) || 3500000;
  const repQuotaOverrides = settings.repQuotas || {};

  /* Default annual quota per rep = 25% over their historic invoiced achievement
     (real billed revenue on accounts they own). Reps with no invoice history yet
     fall back to an even split of the annual target, so a brand-new rep still
     has something sensible to be measured against. */
  const historicAchievement = (rep) => (accounts || []).filter((a) => a.ownerId === rep.id).reduce((s, a) => s + (a.revenue?.total || 0), 0);
  const isAreaDirector = (rep) => rep.role === "Area Director";

  /* Finishing the year: 30% over the trailing two quarters' actual achievement
     (the two quarters immediately before whichever is "current" today), used
     as an alternative planning basis to the full-history +25% figure. This is
     a combined target for the two remaining quarters, so per-quarter it's /2. */
  const trailingTwoQuarters = () => {
    const [ql, y] = currentQuarter.split(" ");
    const qn = Number(ql.replace("Q", ""));
    const prev1 = qn === 1 ? `Q4 ${Number(y) - 1}` : `Q${qn - 1} ${y}`;
    const [pl2, py2] = prev1.split(" ");
    const qn2 = Number(pl2.replace("Q", ""));
    const prev2 = qn2 === 1 ? `Q4 ${Number(py2) - 1}` : `Q${qn2 - 1} ${py2}`;
    return [prev2, prev1];
  };
  const trailingTwoQMonths = trailingTwoQuarters().flatMap(monthsInQuarter);
  const trailingTwoQAchievement = (rep) => (accounts || []).filter((a) => a.ownerId === rep.id)
    .reduce((s, a) => s + trailingTwoQMonths.reduce((s2, m) => s2 + (a.revenue?.monthly?.[m] || 0), 0), 0);
  const finishYearTarget = (rep) => trailingTwoQAchievement(rep) * 1.30;

  /* The Area Director carries no personal growth-inflated target — his line is
     simply whatever his unassigned-accounts book has actually achieved, carried
     forward flat. His real accountability is the grand total across the team. */
  const defaultAnnualQuota = (rep) => {
    if (isAreaDirector(rep)) return historicAchievement(rep);
    const hist = historicAchievement(rep);
    return hist > 0 ? hist * 1.25 : (allReps.length ? annualTarget / allReps.length : 0);
  };
  const annualQuotaFor = (rep) => Number(repQuotaOverrides[rep.id]) || defaultAnnualQuota(rep);
  const repQuarterlyQuota = (rep) => annualQuotaFor(rep) / 4;

  const [showQuotaPlan, setShowQuotaPlan] = useState(false);
  const [targetDraft, setTargetDraft] = useState(annualTarget);
  const [quotaOverrideDraft, setQuotaOverrideDraft] = useState(() => {
    const d = {}; allReps.forEach((r) => { d[r.id] = repQuotaOverrides[r.id] ?? Math.round(defaultAnnualQuota(r)); });
    return d;
  });

  const quarterQuota = reps.reduce((s, r) => s + repQuarterlyQuota(r), 0);
  const evenRepQuota = reps.length ? quarterQuota / reps.length : 0; // still used as a display fallback where no rep is selected

  const byRep = reps.map((r) => {
    const mine = qDeals.filter((d) => d.ownerId === r.id);
    const won = mine.filter((d) => d.forecastCat === "Closed");
    const forecastCat = mine.filter((d) => d.forecastCat === "Forecast");
    const upsideCat = mine.filter((d) => d.forecastCat === "Upside");
    const pipelineCat = mine.filter((d) => d.forecastCat === "Pipeline");
    const value = mine.reduce((s, d) => s + dealValue(d), 0);
    const weighted = mine.reduce((s, d) => s + dealWeighted(d, stageProb), 0);
    const closedVal = won.reduce((s, d) => s + dealValue(d), 0);
    const forecastVal_ = forecastCat.reduce((s, d) => s + dealValue(d), 0);
    const upsideVal = upsideCat.reduce((s, d) => s + dealValue(d), 0);
    const repQQuota = repQuarterlyQuota(r);
    // Real invoiced revenue for accounts this rep owns, for the selected quarter —
    // independent of deal records, so historical quarters still populate even
    // when there's no CRM deal history reaching that far back.
    const myAccounts = (accounts || []).filter((a) => a.ownerId === r.id);
    const actualInvoiced = myAccounts.reduce((s, a) => s + qActualMonths.reduce((s2, m) => s2 + (a.revenue?.monthly?.[m] || 0), 0), 0);
    const variance = actualInvoiced - closedVal;
    // Coverage computed two ways: forecast-basis (what the pipeline says) and
    // actual-basis (real billed revenue) — for a historical quarter the forecast
    // basis is usually 0 (no deal records reach that far back), so relying on it
    // alone would show 0% coverage even when the rep actually hit their number.
    const covForecast = repQQuota > 0 ? ((closedVal + forecastVal_) / repQQuota) * 100 : 0;
    const covActual = repQQuota > 0 ? (actualInvoiced / repQQuota) * 100 : 0;
    const cov = covForecast; // kept for any other code still reading the old field name
    return { r, count: mine.length, value, weighted, closedVal, forecastVal: forecastVal_, upsideVal, pipelineCount: pipelineCat.length, cov, covForecast, covActual, actualInvoiced, variance, repQQuota };
  }).sort((a, b) => (b.value || b.actualInvoiced) - (a.value || a.actualInvoiced));
  /* v79: BD-level view. When isBD, every aggregation narrows to the BD's
     own deals and accounts — the team totals become their personal totals.
     A personal quota bar replaces the team bar. The category and monthly
     breakdowns, the rep row, and the actual-invoiced figure all scope down
     to their book only. Nothing new is computed — just different filtering. */
  const myRepRow = isBD ? byRep.find((x) => x.r.id === me.id) : null;
  const displayDeals = isBD ? qDeals.filter((d) => d.ownerId === me.id) : qDeals;
  const displayAccounts = isBD ? (accounts || []).filter((a) => a.ownerId === me.id) : (accounts || []);
  const displayQuarterQuota = isBD && myRepRow ? myRepRow.repQQuota : quarterQuota;
  const displayActualInvoiced = isBD && myRepRow ? myRepRow.actualInvoiced : actualInvoiced;
  const displayByCat = FORECAST_CATS.map((cat) => {
    const list = displayDeals.filter((d) => d.forecastCat === cat);
    return { cat, count: list.length, value: list.reduce((s, d) => s + dealValue(d), 0), comm: list.reduce((s, d) => s + dealCommission(d, userById(d.ownerId)?.role), 0) };
  });
  const displayForecastVal = displayByCat.find((c) => c.cat === "Forecast")?.value || 0;
  const displayClosed = displayByCat.find((c) => c.cat === "Closed")?.value || 0;
  const displayUpside = displayByCat.find((c) => c.cat === "Upside")?.value || 0;
  const displayCoverage = displayQuarterQuota > 0 ? ((displayForecastVal + displayClosed) / displayQuarterQuota) * 100 : 0;
  const displayCoverageBest = displayQuarterQuota > 0 ? ((displayForecastVal + displayClosed + displayUpside) / displayQuarterQuota) * 100 : 0;
  const displayByMonth = qMonths.map((m) => {
    const list = displayDeals.filter((d) => d.closeDate && d.closeDate.slice(5, 7) + "-" + d.closeDate.slice(0, 4) === m);
    const catBreak = FORECAST_CATS.map((cat) => {
      const catList = list.filter((d) => d.forecastCat === cat);
      return { cat, count: catList.length, value: catList.reduce((s, d) => s + dealValue(d), 0) };
    });
    const actual = displayAccounts.reduce((s, a) => s + (a.revenue?.monthly?.[m] || 0), 0);
    return { month: m, count: list.length, value: list.reduce((s, d) => s + dealValue(d), 0), weighted: list.reduce((s, d) => s + dealWeighted(d, stageProb), 0), catBreak, actual };
  });

  return (
    <div>
      {isBD && myRepRow && (
        <Card style={{ padding: "14px 16px", marginBottom: 16, background: C.bg, borderLeft: `3px solid ${C.blue}` }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.sub, marginBottom: 4 }}>
            My forecast — {quarter || "select a period"}
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 10 }}>
            <div><div style={{ fontSize: 22, fontWeight: 800 }}>{fmt(myRepRow.closedVal + myRepRow.forecastVal)}</div><div style={{ fontSize: 11, color: C.faint }}>Closed + Forecast</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: C.green }}>{fmt(myRepRow.actualInvoiced)}</div><div style={{ fontSize: 11, color: C.faint }}>Actual invoiced</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: C.amber }}>{fmt(myRepRow.repQQuota)}</div><div style={{ fontSize: 11, color: C.faint }}>Quarterly quota</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 800, color: myRepRow.covActual >= 100 ? C.green : C.blue }}>{myRepRow.covActual.toFixed(0)}%</div><div style={{ fontSize: 11, color: C.faint }}>Quota attainment (actual)</div></div>
          </div>
          <div style={{ background: C.line, borderRadius: 4, height: 20, position: "relative", overflow: "hidden" }}>
            <div style={{ width: `${Math.min(displayCoverageBest, 100)}%`, height: "100%", background: "#BFD3E4", position: "absolute" }} />
            <div style={{ width: `${Math.min(displayCoverage, 100)}%`, height: "100%", background: displayCoverage >= 100 ? C.green : C.blue, position: "absolute", transition: "width .3s" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.sub, marginTop: 4 }}>
            <span>Closed + Forecast: <strong>{fmt(displayClosed + displayForecastVal)}</strong> ({displayCoverage.toFixed(0)}% of quota)</span>
            <span>incl. Upside: {fmt(displayClosed + displayForecastVal + displayUpside)} ({displayCoverageBest.toFixed(0)}%)</span>
          </div>
        </Card>
      )}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16, alignItems: "flex-end" }}>
        <Field label="Forecast period">
          <select style={{ ...inputStyle, width: "auto" }} value={quarter} onChange={(e) => setQuarter(e.target.value)}>
            {quarters.length === 0 && <option value="">No dated opportunities</option>}
            {quarters.map((q) => (
              <option key={q} value={q}>{q}{q === currentQuarter ? " — current" : quarterSortKey(q) < quarterSortKey(currentQuarter) ? " — historical" : ""}</option>
            ))}
          </select>
        </Field>
        <Field label="Annual company target">
          <div style={{ ...inputStyle, background: C.bg, width: 140 }}>{fmt(annualTarget)}</div>
        </Field>
        {isAdmin && (
          <Btn small kind="ghost" onClick={() => { setTargetDraft(annualTarget); const d = {}; allReps.forEach((r) => { d[r.id] = repQuotaOverrides[r.id] ?? Math.round(defaultAnnualQuota(r)); }); setQuotaOverrideDraft(d); setShowQuotaPlan(!showQuotaPlan); }}>
            {showQuotaPlan ? "Hide" : "Edit"} quota plan
          </Btn>
        )}
        {isAdmin && (
          <Btn small kind="ghost" onClick={() => { setStageProbDraft(stageProb); setShowStageProb(!showStageProb); }}>
            {showStageProb ? "Hide" : "Edit"} stage probabilities
          </Btn>
        )}
      </div>

      {isAdmin && showQuotaPlan && (
        <Card style={{ padding: 16, marginBottom: 16, borderLeft: `3px solid ${C.green}` }}>
          <SectionTitle>Annual quota plan</SectionTitle>
          <div style={{ fontSize: 12, color: C.sub, marginBottom: 10 }}>
            Default per-rep quota is 25% over their historic invoiced achievement (real billed revenue on accounts they own). Override any rep's number directly — it's saved as an explicit figure and won't drift if their historic achievement changes later.
          </div>
          <Field label="Annual company target (USD)">
            <input type="number" style={{ ...inputStyle, width: 160 }} value={targetDraft} onChange={(e) => setTargetDraft(e.target.value)} />
          </Field>
          <div style={{ fontSize: 11, color: C.faint, marginBottom: 8 }}>
            "Finish-year" is an alternative basis: 30% over the trailing two quarters ({trailingTwoQuarters().join(" + ")}) actual achievement, as a combined target for the two quarters remaining this year — use it instead of the full-history +25% figure if that's the more realistic planning basis right now.
          </div>
          <Card style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Rep</th><th>Historic achievement</th><th>Default (+25% all-time)</th><th>Finish-year (+30%, trailing 2Q)</th><th>Quota override (annual)</th><th>Quarterly</th></tr></thead>
              <tbody>
                {allReps.filter((r) => !isAreaDirector(r)).map((r) => {
                  const hist = historicAchievement(r);
                  const def = defaultAnnualQuota(r);
                  const fy = finishYearTarget(r);
                  return (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 600 }}>{r.name}</td>
                      <td style={{ fontVariantNumeric: "tabular-nums" }}>{hist ? fmt(hist) : "—"}</td>
                      <td style={{ fontVariantNumeric: "tabular-nums", color: C.sub }}>{fmt(def)}</td>
                      <td style={{ fontVariantNumeric: "tabular-nums", color: C.teal }}>{fy ? fmt(fy) + " (combined)" : "—"}</td>
                      <td><input type="number" style={{ ...inputStyle, width: 130 }} value={quotaOverrideDraft[r.id] ?? Math.round(def)} onChange={(e) => setQuotaOverrideDraft({ ...quotaOverrideDraft, [r.id]: e.target.value })} /></td>
                      <td style={{ fontVariantNumeric: "tabular-nums", color: C.faint }}>{fmt((Number(quotaOverrideDraft[r.id]) || def) / 4)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          {allReps.filter(isAreaDirector).map((r) => (
            <Card key={r.id} style={{ padding: "10px 14px", marginTop: 10, background: C.bg, border: `1px dashed ${C.faint}` }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.sub }}>Area Director — not a personal target</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                <div style={{ fontSize: 13 }}>
                  <strong>{r.name}</strong> — unassigned accounts (interim coverage), carried forward flat, no growth applied
                </div>
                <div style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{fmt(historicAchievement(r))}</div>
              </div>
            </Card>
          ))}

          <Card style={{ padding: "12px 16px", marginTop: 10, background: C.blueDeep, color: "#fff" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", opacity: 0.8 }}>Total — the Area Director's number</div>
            <div style={{ display: "flex", gap: 24, marginTop: 6, flexWrap: "wrap" }}>
              <div><div style={{ fontSize: 20, fontWeight: 800 }}>{fmt(allReps.reduce((s, r) => s + (Number(quotaOverrideDraft[r.id]) || defaultAnnualQuota(r)), 0))}</div><div style={{ fontSize: 10.5, opacity: 0.75 }}>Team quota total (annual)</div></div>
              <div><div style={{ fontSize: 20, fontWeight: 800 }}>{fmt(annualTarget)}</div><div style={{ fontSize: 10.5, opacity: 0.75 }}>Company target</div></div>
            </div>
          </Card>
          {(() => {
            const totalQuota = allReps.reduce((s, r) => s + (Number(quotaOverrideDraft[r.id]) || defaultAnnualQuota(r)), 0);
            const gap = (Number(targetDraft) || 0) - totalQuota;
            return Math.abs(gap) > 1 ? (
              <div style={{ fontSize: 12, color: C.amber, marginTop: 8 }}>Sum of rep quotas ({fmt(totalQuota)}) is {gap > 0 ? fmt(gap) + " below" : fmt(-gap) + " above"} the annual target ({fmt(Number(targetDraft) || 0)}) — that's expected when growth is calculated bottom-up per rep rather than divided top-down; adjust individual overrides if you want the two to match exactly.</div>
            ) : (
              <div style={{ fontSize: 12, color: C.green, marginTop: 8 }}>Sum of rep quotas matches the annual target.</div>
            );
          })()}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <Btn small onClick={() => { onQuotaPlan(Number(targetDraft) || 0, quotaOverrideDraft); setShowQuotaPlan(false); }}>Save quota plan</Btn>
          </div>
        </Card>
      )}

      {isAdmin && showStageProb && (
        <Card style={{ padding: 16, marginBottom: 16, borderLeft: `3px solid ${C.blue}` }}>
          <SectionTitle>Stage win-probabilities</SectionTitle>
          <div style={{ fontSize: 12, color: C.sub, marginBottom: 10 }}>
            Used to compute every deal's Weighted pipeline figure — set here once, applied automatically the next time a deal moves stage (existing deals keep whatever probability they were already assigned).
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {STAGES.filter((s) => s !== "Won" && s !== "Lost").map((s) => (
              <Field key={s} label={s}>
                <input type="number" min="0" max="100" style={{ ...inputStyle, width: 80 }} value={stageProbDraft[s]} onChange={(e) => setStageProbDraft({ ...stageProbDraft, [s]: Number(e.target.value) || 0 })} />
              </Field>
            ))}
            <div style={{ marginBottom: 12 }}>
              <Btn small onClick={() => { onStageProb(stageProbDraft); setShowStageProb(false); }}>Save probabilities</Btn>
            </div>
          </div>
          <div style={{ fontSize: 11, color: C.faint }}>Won is always 100%, Lost is always 0% — not editable, since those are certainties by definition.</div>
        </Card>
      )}

      <Card style={{ padding: 16, marginBottom: 16 }}>
        <SectionTitle>Quota coverage — {quarter || "select a period"} {isBD ? "(your book)" : `(quarterly quota ${fmt(displayQuarterQuota)})`}</SectionTitle>
        <div style={{ background: C.bg, borderRadius: 4, height: 26, position: "relative", overflow: "hidden" }}>
          <div style={{ width: `${Math.min(displayCoverageBest, 100)}%`, height: "100%", background: "#BFD3E4", position: "absolute" }} />
          <div style={{ width: `${Math.min(displayCoverage, 100)}%`, height: "100%", background: displayCoverage >= 100 ? C.green : C.blue, position: "absolute", transition: "width .3s" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.sub, marginTop: 6 }}>
          <span>Closed + Forecast: <strong style={{ color: C.ink }}>{fmt(displayClosed + displayForecastVal)}</strong> ({displayCoverage.toFixed(0)}%)</span>
          <span>incl. Upside: {fmt(displayClosed + displayForecastVal + displayUpside)} ({displayCoverageBest.toFixed(0)}%)</span>
        </div>
      </Card>

      <Card style={{ padding: 16, marginBottom: 16, borderLeft: `3px solid ${C.green}` }}>
        <SectionTitle>Actual invoiced (real) — {quarter || "select a period"}{isBD ? " (your accounts)" : ""}</SectionTitle>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.green }}>{fmt(displayActualInvoiced)}</div>
        <div style={{ fontSize: 12, color: C.faint, marginTop: 4 }}>
          {isPastQuarter
            ? "This is billed revenue from the invoice history, not a projection — the authoritative figure for a closed quarter."
            : displayActualInvoiced > 0
            ? "Billed so far this quarter, from the invoice history. Will keep updating as invoices land."
            : "No invoiced revenue recorded yet for this quarter."}
        </div>
      </Card>

      <Card style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Forecast category</th><th>Opportunities</th><th>Revenue</th></tr></thead>
          <tbody>
            {displayByCat.map((c) => (
              <tr key={c.cat}>
                <td><Tag color={fcatColor[c.cat]}>{c.cat}</Tag></td>
                <td>{c.count || "—"}</td>
                <td style={{ fontVariantNumeric: "tabular-nums" }}>{c.count ? fmt(c.value) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div style={{ marginTop: 20, marginBottom: 8, fontSize: 13, fontWeight: 700, color: C.ink }}>Monthly breakdown within {quarter || "select a period"}</div>
      <div style={{ fontSize: 11, color: C.faint, marginBottom: 10 }}>Splits the quarter's opportunities by the month of their expected close date, so you can see which month is carrying the quarter.</div>
      <Card style={{ overflowX: "auto", marginBottom: 20 }}>
        <table>
          <thead><tr><th>Month</th><th>Opportunities</th><th>Pipeline</th><th>Upside</th><th>Forecast</th><th>Closed</th><th>Total</th><th>Weighted</th><th>Actual invoiced</th></tr></thead>
          <tbody>
            {displayByMonth.length === 0 && <tr><td colSpan={9} style={{ color: C.faint, textAlign: "center", padding: 20 }}>Select a quarter to see its monthly split.</td></tr>}
            {displayByMonth.map((m) => (
              <tr key={m.month}>
                <td style={{ fontWeight: 600 }}>{formatMonth(m.month)}</td>
                <td>{m.count || "—"}</td>
                {["Pipeline", "Upside", "Forecast", "Closed"].map((cat) => {
                  const c = m.catBreak.find((x) => x.cat === cat);
                  return <td key={cat} style={{ fontVariantNumeric: "tabular-nums", color: fcatColor[cat] }}>{c && c.count ? fmt(c.value) : "—"}</td>;
                })}
                <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{m.count ? fmt(m.value) : "—"}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.sub }}>{m.count ? fmt(m.weighted) : "—"}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.green, fontWeight: m.actual ? 700 : 400 }}>{m.actual ? fmt(m.actual) : "—"}</td>
              </tr>
            ))}
            {displayByMonth.length > 0 && (
              <tr style={{ borderTop: `2px solid ${C.blueDeep}`, fontWeight: 700 }}>
                <td>Quarter total</td>
                <td>{displayByMonth.reduce((s, m) => s + m.count, 0)}</td>
                {["Pipeline", "Upside", "Forecast", "Closed"].map((cat) => (
                  <td key={cat} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(displayByMonth.reduce((s, m) => s + (m.catBreak.find((x) => x.cat === cat)?.value || 0), 0))}</td>
                ))}
                <td style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(displayByMonth.reduce((s, m) => s + m.value, 0))}</td>
                <td style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(displayByMonth.reduce((s, m) => s + m.weighted, 0))}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.green }}>{fmt(displayByMonth.reduce((s, m) => s + m.actual, 0))}</td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>

      <div style={{ marginTop: 20, marginBottom: 8, fontSize: 13, fontWeight: 700, color: C.ink }}>Forecast by rep — {quarter || "select a period"}</div>
      <div style={{ fontSize: 11, color: C.faint, marginBottom: 10 }}>
        Quota coverage per rep is measured against their individual annual quota (25% over historic invoiced achievement by default, or an admin override), divided by 4 for the quarter — shown two ways: Coverage (forecast) uses the CRM's deal records (Closed + Forecast category), which reads low or zero for historical quarters with no matching deal history; Coverage (actual) uses real invoiced revenue instead, so it stays meaningful even for periods before any deal existed. "Closed (deals)" is what the CRM's deal records show as Won; "Actual invoiced" is real billed revenue from the invoice history for accounts this rep owns — the two should reconcile, and "Match" flags it when they don't (e.g. a deal marked Won that hasn't actually been invoiced yet, or invoiced revenue with no matching deal record).
      </div>
      <Card style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Rep</th><th>Open deals</th><th>Pipeline (unweighted)</th><th>Weighted</th><th>Upside</th><th>Forecast</th><th>Closed (deals)</th><th>Actual invoiced</th><th>Match</th><th>Coverage (forecast)</th><th>Coverage (actual)</th></tr></thead>
          <tbody>
            {byRep.length === 0 && <tr><td colSpan={11} style={{ color: C.faint, textAlign: "center", padding: 20 }}>No reps in view.</td></tr>}
            {byRep.map(({ r, count, value, weighted, closedVal, forecastVal, upsideVal, covForecast, covActual, actualInvoiced, variance }) => (
              <tr key={r.id} style={isAreaDirector(r) ? { background: C.bg } : undefined}>
                <td>
                  <div style={{ fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: C.faint }}>{isAreaDirector(r) ? "Unassigned accounts (interim) — not a personal target" : (r.region || "All territories")}</div>
                </td>
                <td>{count}</td>
                <td style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(value)}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{fmt(weighted)}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.amber }}>{upsideVal ? fmt(upsideVal) : "—"}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.blue, fontWeight: 600 }}>{forecastVal ? fmt(forecastVal) : "—"}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.green, fontWeight: 700 }}>{closedVal ? fmt(closedVal) : "—"}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.green, fontWeight: 700 }}>{actualInvoiced ? fmt(actualInvoiced) : "—"}</td>
                <td>
                  {!closedVal && !actualInvoiced ? (
                    <span style={{ color: C.faint }}>—</span>
                  ) : Math.abs(variance) < 1 ? (
                    <Tag color={C.green}>Matches</Tag>
                  ) : (
                    <Tag color={C.amber}>{variance > 0 ? "+" : ""}{fmt(variance)}</Tag>
                  )}
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 60, height: 8, background: C.bg, borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ width: `${Math.min(covForecast, 100)}%`, height: "100%", background: covForecast >= 100 ? C.green : C.blue }} />
                    </div>
                    <span style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", color: covForecast >= 100 ? C.green : C.sub, fontWeight: 600 }}>{covForecast.toFixed(0)}%</span>
                  </div>
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 60, height: 8, background: C.bg, borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ width: `${Math.min(covActual, 100)}%`, height: "100%", background: covActual >= 100 ? C.green : C.teal }} />
                    </div>
                    <span style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", color: covActual >= 100 ? C.green : C.sub, fontWeight: 600 }}>{covActual.toFixed(0)}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ------------------------------ Insights --------------------------- */

function Insights({ deals, accounts, quotes, catalog, acct, userById, users, me, isBD, isAdmin, roleOf, payouts }) {
  const [iview, setIview] = useState("overview");
  const [openKpi, setOpenKpi] = useState(null);
  const [openMonth, setOpenMonth] = useState(null);
  const MONTH_ORDER = ["01","02","03","04","05","06","07","08","09","10","11","12"];
  const allMonths = [...new Set(accounts.flatMap((a) => Object.keys(a.revenue?.monthly || {})))]
    .sort((a, b) => { const [ma, ya] = a.split("-"); const [mb, yb] = b.split("-"); return ya === yb ? MONTH_ORDER.indexOf(ma) - MONTH_ORDER.indexOf(mb) : Number(ya) - Number(yb); });
  const monthlyTotals = allMonths.map((m) => ({ month: m, value: accounts.reduce((s, a) => s + (a.revenue?.monthly?.[m] || 0), 0) }));
  const topAccountsByRevenue = accounts.filter((a) => a.revenue?.total > 0).sort((a, b) => b.revenue.total - a.revenue.total).slice(0, 8);
  const totalInvoiced = accounts.reduce((s, a) => s + (a.revenue?.total || 0), 0);
  const closedDeals = deals.filter((d) => d.stage === "Won" || d.stage === "Lost");
  const won = deals.filter((d) => d.stage === "Won");
  const lost = deals.filter((d) => d.stage === "Lost");
  const open = deals.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
  const winRate = closedDeals.length ? (won.length / closedDeals.length) * 100 : null;
  const avgSize = won.length ? won.reduce((s, d) => s + dealValue(d), 0) / won.length : null;
  const cycles = won.filter((d) => d.createdAt && d.closedAt).map((d) => ({ d, days: (new Date(d.closedAt) - new Date(d.createdAt)) / 86400000 }));
  const avgCycle = cycles.length ? cycles.reduce((a, b) => a + b.days, 0) / cycles.length : null;
  const rfqTimesDetailed = (quotes || []).filter((q) => q.rfqDate && q.sentAt).map((q) => ({ q, days: daysBetween(q.rfqDate, q.sentAt) }));
  const avgRfq = rfqTimesDetailed.length ? rfqTimesDetailed.reduce((a, b) => a + b.days, 0) / rfqTimesDetailed.length : null;
  const lossAgg = {};
  deals.filter((d) => d.stage === "Lost" && d.lossReason).forEach((d) => { lossAgg[d.lossReason] = (lossAgg[d.lossReason] || 0) + dealValue(d); });
  const byLoss = Object.entries(lossAgg).map(([label, value]) => ({
    label, value, count: deals.filter((d) => d.stage === "Lost" && d.lossReason === label).length,
    items: deals.filter((d) => d.stage === "Lost" && d.lossReason === label),
  }));

  const byRegion = REGIONS.map((r) => {
    const list = open.filter((d) => acct(d.accountId)?.region === r);
    return { label: r, value: list.reduce((s, d) => s + dealValue(d), 0), count: list.length, items: list };
  }).filter((x) => x.count > 0);

  const byProduct = Object.keys(PRODUCTS).map((p) => {
    let value = 0, count = 0; const items = [];
    open.forEach((d) => (d.lines || []).forEach((l) => { if (l.product === p) { value += Number(l.value) || 0; count++; items.push({ deal: d, lineValue: Number(l.value) || 0 }); } }));
    return { label: PRODUCTS[p].short, value, count, items };
  }).filter((x) => x.count > 0);

  const ownersAgg = {};
  open.forEach((d) => {
    const name = userById(d.ownerId)?.name || "Unassigned";
    if (!ownersAgg[name]) ownersAgg[name] = { value: 0, items: [] };
    ownersAgg[name].value += dealValue(d);
    ownersAgg[name].items.push(d);
  });
  const byOwner = Object.entries(ownersAgg).map(([label, v]) => ({ label, value: v.value, count: v.items.length, items: v.items }));

  /* v52: commission — computed here in the background from won deals
     (same dealCommission() the rest of the app already uses), surfaced
     ONLY in Insights and Reports rather than on the working Pipeline
     view. Matured = collected; Pending = won but not yet collected. */
  const commByRep = {};
  won.forEach((d) => {
    const name = userById(d.ownerId)?.name || "Unassigned";
    const c = dealCommission(d, userById(d.ownerId)?.role);
    if (!commByRep[name]) commByRep[name] = { value: 0, matured: 0, pending: 0, items: [] };
    commByRep[name].value += c;
    if (d.collectedAt) commByRep[name].matured += c; else commByRep[name].pending += c;
    commByRep[name].items.push({ deal: d, commission: c });
  });
  const byCommission = Object.entries(commByRep).map(([label, v]) => ({ label, value: v.value, count: v.items.length, items: v.items, matured: v.matured, pending: v.pending }));
  const totalMatured = won.filter((d) => d.collectedAt).reduce((s, d) => s + dealCommission(d, userById(d.ownerId)?.role), 0);
  const totalPending = won.filter((d) => !d.collectedAt).reduce((s, d) => s + dealCommission(d, userById(d.ownerId)?.role), 0);

  /* v53: Sales Velocity — the standard formula: (# opportunities in
     pipeline × win rate × avg deal size) ÷ sales cycle length. Answers
     "how many dollars of revenue is moving through the pipeline per
     day", a single number that rises if any of open count, win rate, or
     deal size rises, or if cycle time shortens — and falls if the
     reverse. All four inputs are already computed above; this just
     combines them. Null-safe: any missing input yields null, not a
     misleading number. */
  const velocityInputs = { openCount: open.length, winRate, avgSize, avgCycle };
  const salesVelocity = (open.length > 0 && winRate !== null && avgSize !== null && avgCycle && avgCycle > 0)
    ? (open.length * (winRate / 100) * avgSize) / avgCycle
    : null;

  /* v53: Forecast Accuracy — this CRM doesn't snapshot forecasts at a
     point in time (that would need a periodic-snapshot feature), so a
     classic "forecasted-for-March vs actually-closed-in-March" report
     isn't available yet. What IS honest and available today: for every
     CLOSED deal, look at stageHistory to find the last Oracle forecast
     category (Pipeline / Upside / Forecast) it carried before closing,
     then measure how often deals that reached each category actually
     converted to Won. This is a real, standard metric — "forecast
     category hit rate" — just a different cut than period accuracy. */
  const lastPreCloseCat = (d) => {
    const hist = (d.stageHistory || []).filter((h) => h.stage !== "Won" && h.stage !== "Lost");
    const stage = hist.length ? hist[hist.length - 1].stage : d.stage;
    return STAGE_FCAT[stage] || "Pipeline";
  };
  const FCAT_TRACKED = ["Pipeline", "Upside", "Forecast"];
  const forecastAccuracy = FCAT_TRACKED.map((cat) => {
    const items = closedDeals.filter((d) => lastPreCloseCat(d) === cat);
    const wonItems = items.filter((d) => d.stage === "Won");
    const totalValue = items.reduce((s, d) => s + dealValue(d), 0);
    const wonValue = wonItems.reduce((s, d) => s + dealValue(d), 0);
    return { label: cat, count: items.length, wonCount: wonItems.length, hitRate: items.length ? (wonItems.length / items.length) * 100 : null, totalValue, wonValue, items };
  }).filter((x) => x.count > 0);

  /* v52: DrillBarBlock — every bar is now clickable. Clicking a row
     expands an inline detail panel showing the underlying records, via
     the caller-supplied renderDetail(row). This is the "every insight
     drills down" requirement applied uniformly across the module. */
  const DrillBarBlock = ({ title, rows, color, renderDetail, note }) => {
    const [open, setOpenRow] = useState(null);
    const max = Math.max(...rows.map((r) => r.value), 1);
    return (
      <Card style={{ padding: 16, flex: "1 1 300px" }}>
        <SectionTitle>{title}</SectionTitle>
        {note && <div style={{ fontSize: 10.5, color: C.faint, marginBottom: 8 }}>{note}</div>}
        {rows.length === 0 && <div style={{ fontSize: 13, color: C.faint }}>No data in view.</div>}
        {rows.map((r) => (
          <div key={r.label}>
            <div onClick={() => setOpenRow(open === r.label ? null : r.label)} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, cursor: "pointer" }}>
              <div style={{ width: 118, fontSize: 12, color: C.sub, flexShrink: 0, display: "flex", alignItems: "center", gap: 3 }}>
                {open === r.label ? <ChevronUp size={11} color={C.faint} /> : <ChevronDown size={11} color={C.faint} />}
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.label}</span>
              </div>
              <div style={{ flex: 1, background: C.bg, borderRadius: 3, height: 18 }}>
                <div style={{ width: `${(r.value / max) * 100}%`, minWidth: 4, height: "100%", background: color, borderRadius: 3 }} />
              </div>
              <div style={{ width: 90, fontSize: 12, textAlign: "right", fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>{fmt(r.value)}</div>
            </div>
            {open === r.label && (
              <div style={{ marginLeft: 21, marginBottom: 10, paddingLeft: 10, borderLeft: `2px solid ${C.line}` }}>
                {renderDetail ? renderDetail(r) : <div style={{ fontSize: 11, color: C.faint }}>No detail available.</div>}
              </div>
            )}
          </div>
        ))}
      </Card>
    );
  };

  const detailRow = (label, sub, value, valueColor) => (
    <div key={label + sub} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 12, padding: "4px 0", borderBottom: `1px solid ${C.bg}` }}>
      <div><strong>{label}</strong>{sub && <span style={{ color: C.faint }}> — {sub}</span>}</div>
      <div style={{ fontVariantNumeric: "tabular-nums", color: valueColor || C.ink, flexShrink: 0, whiteSpace: "nowrap" }}>{value}</div>
    </div>
  );

  const kpi = (label, value, note, id) => (
    <Card style={{ padding: "14px 16px", flex: "1 1 180px", cursor: id ? "pointer" : "default", outline: openKpi === id ? `2px solid ${C.teal}` : "none" }} onClick={() => id && setOpenKpi(openKpi === id ? null : id)}>
      <div style={{ fontSize: 11, letterSpacing: "0.07em", textTransform: "uppercase", color: C.sub, marginBottom: 6, display: "flex", alignItems: "center", gap: 4 }}>
        {label}{id && (openKpi === id ? <ChevronUp size={11} /> : <ChevronDown size={11} />)}
      </div>
      <div style={{ fontSize: 23, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{value}</div>
      {note && <div style={{ fontSize: 12, color: C.faint, marginTop: 2 }}>{note}</div>}
    </Card>
  );

  const IPill = ({ id, label }) => (
    <button onClick={() => setIview(id)} style={{ background: iview === id ? C.blueDeep : C.surface, color: iview === id ? "#fff" : C.sub, border: `1px solid ${iview === id ? C.blueDeep : C.line}`, borderRadius: 20, padding: "6px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>{label}</button>
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        <IPill id="overview" label="Overview" />
        <IPill id="report" label="Generate Report" />
      </div>

      {iview === "report" && (
        <ReportBuilder
          data={{ deals, accounts, quotes, catalog, acct, userById, allMonths, monthlyTotals, topAccountsByRevenue, totalInvoiced, byRegion, byProduct, byOwner, byLoss, winRate, avgSize, avgCycle, avgRfq, closedDeals, won }}
          users={users} me={me} isBD={isBD} isAdmin={isAdmin} roleOf={roleOf} payouts={payouts}
        />
      )}

      {iview === "overview" && <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
        {kpi("Win rate", winRate === null ? "—" : `${winRate.toFixed(0)}%`, `${won.length} won / ${closedDeals.length} closed`, "winrate")}
        {kpi("Avg deal size (won)", avgSize === null ? "—" : fmt(avgSize), "Closed-won only", "avgsize")}
        {kpi("Avg sales cycle", avgCycle === null ? "—" : `${Math.round(avgCycle)} days`, "Created → closed", "cycle")}
        {kpi("RFQ → quote", avgRfq === null ? "—" : `${avgRfq.toFixed(1)} days`, `${rfqTimesDetailed.length} quotes measured`, "rfq")}
        {kpi("Accounts in view", accounts.length, "Current scope", null)}
      </div>

      {openKpi && (
        <Card style={{ padding: 16, marginBottom: 16 }}>
          {openKpi === "winrate" && (
            <div>
              <SectionTitle>Closed deals — {won.length} won, {lost.length} lost</SectionTitle>
              {closedDeals.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No closed deals in view yet.</div>}
              {[...closedDeals].sort((a, b) => (b.closedAt || "").localeCompare(a.closedAt || "")).map((d) =>
                detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.closedAt || "no close date"}`, `${d.stage} · ${fmt(dealValue(d))}`, d.stage === "Won" ? C.green : C.red)
              )}
            </div>
          )}
          {openKpi === "avgsize" && (
            <div>
              <SectionTitle>Won deals, largest first</SectionTitle>
              {won.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No won deals in view yet.</div>}
              {[...won].sort((a, b) => dealValue(b) - dealValue(a)).map((d) =>
                detailRow(d.name, acct(d.accountId)?.name || "—", fmt(dealValue(d)), C.green)
              )}
            </div>
          )}
          {openKpi === "cycle" && (
            <div>
              <SectionTitle>Sales cycle — created to closed, per deal</SectionTitle>
              {cycles.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No won deals with both dates recorded.</div>}
              {[...cycles].sort((a, b) => b.days - a.days).map((c) =>
                detailRow(c.d.name, `${c.d.createdAt} → ${c.d.closedAt}`, `${Math.round(c.days)}d`, c.days > (avgCycle || 0) ? C.amber : C.green)
              )}
            </div>
          )}
          {openKpi === "rfq" && (
            <div>
              <SectionTitle>RFQ received → quote sent, per quote</SectionTitle>
              {rfqTimesDetailed.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No quotes with both dates recorded.</div>}
              {[...rfqTimesDetailed].sort((a, b) => b.days - a.days).map((r) =>
                detailRow(r.q.number, acct(r.q.accountId)?.name || "—", `${r.days}d`, r.days > 3 ? C.red : C.green)
              )}
            </div>
          )}
        </Card>
      )}

      {/* v53: Sales Velocity — shown as its own card with the formula
          spelled out, not folded into the KPI row, since the whole point
          is showing HOW the number is built, not just what it is. */}
      <Card style={{ padding: 16, marginBottom: 16 }}>
        <SectionTitle right={
          <button onClick={() => setOpenKpi(openKpi === "velocity" ? null : "velocity")} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 3 }}>
            {openKpi === "velocity" ? "Hide inputs" : "Show inputs"} {openKpi === "velocity" ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        }>Sales velocity</SectionTitle>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
          <div style={{ fontSize: 30, fontWeight: 800, color: C.ink, fontVariantNumeric: "tabular-nums" }}>
            {salesVelocity === null ? "—" : fmt(salesVelocity)}
          </div>
          {salesVelocity !== null && <div style={{ fontSize: 13, color: C.faint }}>per day of pipeline movement</div>}
        </div>
        <div style={{ fontSize: 11.5, color: C.sub, marginTop: 8, lineHeight: 1.5 }}>
          (Open opportunities × win rate × avg deal size) ÷ avg sales cycle — rises when any of those three grow, or the cycle shortens.
        </div>
        {salesVelocity === null && (
          <div style={{ fontSize: 11.5, color: C.amber, marginTop: 6 }}>
            Not enough history yet — needs at least one open opportunity and one closed-won deal with both a created and close date.
          </div>
        )}
        {openKpi === "velocity" && (
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.line}`, display: "flex", gap: 20, flexWrap: "wrap" }}>
            <div><div style={{ fontSize: 18, fontWeight: 700 }}>{velocityInputs.openCount}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Open opportunities</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 700 }}>{velocityInputs.winRate === null ? "—" : `${velocityInputs.winRate.toFixed(0)}%`}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Win rate</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 700 }}>{velocityInputs.avgSize === null ? "—" : fmt(velocityInputs.avgSize)}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Avg deal size</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 700 }}>{velocityInputs.avgCycle === null ? "—" : `${Math.round(velocityInputs.avgCycle)}d`}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Avg sales cycle</div></div>
            <div style={{ fontSize: 11, color: C.faint, alignSelf: "center" }}>Click the KPI cards above for the deal-level detail behind each input.</div>
          </div>
        )}
      </Card>

      {allMonths.length > 0 && (() => {
        const max = Math.max(...monthlyTotals.map((m) => m.value), 1);
        const selected = monthlyTotals.find((m) => m.month === openMonth);
        /* v55: which accounts actually invoiced in the selected month —
           this is the chart's drill-down target. */
        const monthAccounts = selected
          ? accounts.filter((a) => (a.revenue?.monthly?.[selected.month] || 0) > 0)
              .map((a) => ({ a, value: a.revenue.monthly[selected.month] }))
              .sort((x, y) => y.value - x.value)
          : [];
        return (
          <Card style={{ padding: 16, marginBottom: 16 }}>
            <SectionTitle>Historic invoiced revenue — {fmt(totalInvoiced)} total, {formatMonth(allMonths[0])} to {formatMonth(allMonths[allMonths.length - 1])}</SectionTitle>
            <div style={{ fontSize: 11, color: C.faint, marginBottom: 14 }}>From Banner's actual invoicing history, reconciled into account records — this is billed revenue, not pipeline estimate. Click any month for the accounts behind it.</div>
            {/* v55: reformatted for legibility — wider bars, horizontal
                (not rotated) labels, a value ceiling line, and the year
                only printed at the boundary where it changes instead of
                on every single bar. */}
            <div style={{ position: "relative", overflowX: "auto", paddingBottom: 4 }}>
              <div style={{ fontSize: 10, color: C.faint, marginBottom: 4 }}>{fmt(max)}</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 130, borderBottom: `1px solid ${C.line}`, minWidth: monthlyTotals.length * 42 }}>
                {monthlyTotals.map((m, i) => {
                  const prevYear = i > 0 ? monthlyTotals[i - 1].month.split("-")[1] : null;
                  const thisYear = m.month.split("-")[1];
                  const yearBoundary = i === 0 || thisYear !== prevYear;
                  const isOpen = openMonth === m.month;
                  return (
                    <div key={m.month} onClick={() => setOpenMonth(isOpen ? null : m.month)} title={`${formatMonth(m.month)}: ${fmt(m.value)}`}
                      style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: "0 0 34px", cursor: "pointer" }}>
                      <div style={{
                        width: 24, height: Math.max((m.value / max) * 108, m.value > 0 ? 4 : 0),
                        background: isOpen ? C.blueDeep : m.value > 0 ? C.teal : C.bg,
                        borderRadius: "3px 3px 0 0", transition: "background .15s",
                      }} />
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 8, minWidth: monthlyTotals.length * 42 }}>
                {monthlyTotals.map((m, i) => {
                  const prevYear = i > 0 ? monthlyTotals[i - 1].month.split("-")[1] : null;
                  const thisYear = m.month.split("-")[1];
                  const yearBoundary = i === 0 || thisYear !== prevYear;
                  const [mm] = m.month.split("-");
                  const shortLabel = MONTH_NAMES[Number(mm) - 1];
                  return (
                    <div key={m.month} style={{ flex: "0 0 34px", textAlign: "center", cursor: "pointer" }} onClick={() => setOpenMonth(openMonth === m.month ? null : m.month)}>
                      <div style={{ fontSize: 10, color: openMonth === m.month ? C.blueDeep : C.sub, fontWeight: openMonth === m.month ? 700 : 400 }}>{shortLabel}</div>
                      <div style={{ fontSize: 9, color: C.faint, fontWeight: yearBoundary ? 700 : 400 }}>{yearBoundary ? `'${thisYear.slice(-2)}` : ""}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            {openMonth && (
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.line}` }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, marginBottom: 8 }}>
                  {formatMonth(openMonth)} — {fmt(selected?.value || 0)} across {monthAccounts.length} account{monthAccounts.length === 1 ? "" : "s"}
                </div>
                {monthAccounts.length === 0 && <div style={{ fontSize: 12, color: C.faint }}>No invoicing recorded for this month.</div>}
                {monthAccounts.map(({ a, value }) => detailRow(a.name, a.region || "", fmt(value), C.teal))}
              </div>
            )}
          </Card>
        );
      })()}

      {/* v52: Commission — computed in the background from every won deal,
          surfaced here (and in Generate Report) rather than on the daily
          Pipeline working view. Matures on collection, same rule as the
          Commissions tab and Dashboard. */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
        {kpi("Matured commission", fmt(totalMatured), "Collected — paid out", null)}
        {kpi("Pending commission", fmt(totalPending), "Won, awaiting collection", null)}
        {kpi("Total commission (won)", fmt(totalMatured + totalPending), `${won.length} won deals`, null)}
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <DrillBarBlock title="Open pipeline by region" rows={byRegion} color={C.blue}
          renderDetail={(r) => r.items.map((d) => detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.stage}`, fmt(dealValue(d))))} />
        <DrillBarBlock title="Open pipeline by product line" rows={byProduct} color={C.teal}
          renderDetail={(r) => r.items.map((it, i) => detailRow(it.deal.name, `${acct(it.deal.accountId)?.name || "—"} · ${it.deal.stage}`, fmt(it.lineValue)))} />
        <DrillBarBlock title="Open pipeline by owner" rows={byOwner} color={C.amber}
          renderDetail={(r) => r.items.map((d) => detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.stage}`, fmt(dealValue(d))))} />
        <DrillBarBlock title="Lost revenue by reason" rows={byLoss} color={C.red}
          renderDetail={(r) => r.items.map((d) => detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.closedAt || ""}`, fmt(dealValue(d)), C.red))} />
        {topAccountsByRevenue.length > 0 && (
          <DrillBarBlock title="Top accounts by invoiced revenue (all-time)" rows={topAccountsByRevenue.map((a) => ({ label: a.name, value: a.revenue.total, account: a }))} color={C.green}
            renderDetail={(r) => {
              /* v55: months shown oldest -> newest (incremental), matching
                 how the main revenue chart reads left to right, instead
                 of most-recent-first. */
              const months = Object.entries(r.account.revenue?.monthly || {}).sort((a, b) => monthKey(a[0]) - monthKey(b[0]));
              return months.length ? months.map(([m, v]) => detailRow(formatMonth(m), "", fmt(v), C.green)) : <div style={{ fontSize: 11, color: C.faint }}>No monthly breakdown on file.</div>;
            }} />
        )}
        <DrillBarBlock title="Commission by rep (won deals)" rows={byCommission} color={C.blueDeep}
          note="Matures on collection — see the Commissions tab for the authoritative payout ledger."
          renderDetail={(r) => (
            <div>
              <div style={{ fontSize: 11, color: C.sub, marginBottom: 6 }}>
                <span style={{ color: C.green, fontWeight: 700 }}>{fmt(r.matured)} matured</span> · <span style={{ color: C.amber, fontWeight: 700 }}>{fmt(r.pending)} pending</span>
              </div>
              {r.items.map((it) => detailRow(it.deal.name, `${acct(it.deal.accountId)?.name || "—"} · ${it.deal.collectedAt ? "collected " + it.deal.collectedAt : "awaiting collection"}`, fmt(it.commission), it.deal.collectedAt ? C.green : C.amber))}
            </div>
          )} />
      </div>

      {/* v53: Forecast Accuracy — "category hit rate": of deals that
          reached each Oracle forecast category before closing, how many
          actually converted to Won. Not a period-snapshot comparison
          (this CRM doesn't snapshot forecasts over time yet) — see the
          note in the card. */}
      {forecastAccuracy.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <DrillBarBlock
            title="Forecast accuracy — category hit rate"
            color={C.amber}
            note="Of closed deals that reached each forecast category before closing, the share that converted to Won. This measures category hygiene, not a forecasted-vs-actual snapshot over time — this CRM doesn't yet snapshot forecasts at a point in time to compare against."
            rows={forecastAccuracy.map((f) => ({ ...f, label: `${f.label} — ${f.hitRate === null ? "—" : f.hitRate.toFixed(0) + "% won"}` }))}
            renderDetail={(r) => r.items.map((d) => detailRow(d.name, `${acct(d.accountId)?.name || "—"} · ${d.closedAt || ""}`, `${d.stage} · ${fmt(dealValue(d))}`, d.stage === "Won" ? C.green : C.red))}
          />
        </div>
      )}
      </div>}
    </div>
  );
}

/* ---------------------------- Report Builder ------------------------ */

function ReportBuilder({ data, users, me, isBD, isAdmin, roleOf, payouts }) {
  const myCeiling = maxClassFor(me.role);
  const availableSections = REPORT_SECTIONS.filter((s) => {
    if (classRank(s.minClass) > classRank(myCeiling)) return false;
    if (s.roles && !s.roles.includes(me.role)) return false;
    return true;
  });
  const [selected, setSelected] = useState(new Set(availableSections.filter((s) => s.minClass === "Public" || s.id === "kpis").map((s) => s.id)));
  const [classification, setClassification] = useState(isBD ? "Internal" : "Internal");
  const [distribution, setDistribution] = useState(new Set(me.id ? [me.id] : []));
  const [title, setTitle] = useState("Africa Business Development Report");
  const [preview, setPreview] = useState(false);

  // Date range for time-series sections (revenue trend, funnel, monthly tracking).
  const allAvailableMonths = [...new Set([...data.allMonths, ...FUNNEL_SEED.months])].sort((a, b) => monthKey(a) - monthKey(b));
  const [dateFrom, setDateFrom] = useState(allAvailableMonths[0] || "");
  const [dateTo, setDateTo] = useState(allAvailableMonths[allAvailableMonths.length - 1] || "");

  const toggleSection = (id) => setSelected((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleDist = (id) => setDistribution((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  // Distribution list is itself access-controlled: you can't distribute a
  // report to someone whose role ceiling is below the chosen classification.
  const eligibleRecipients = users.filter((u) => classRank(maxClassFor(u.role)) >= classRank(classification));

  const setClass = (c) => {
    if (classRank(c) > classRank(myCeiling)) return; // can't exceed your own ceiling
    setClassification(c);
    // drop any selected sections that now exceed the new (lower) classification, and any ineligible recipients
    setSelected((prev) => new Set([...prev].filter((id) => {
      const s = REPORT_SECTIONS.find((x) => x.id === id);
      return s && classRank(s.minClass) <= classRank(c);
    })));
    setDistribution((prev) => new Set([...prev].filter((id) => classRank(maxClassFor(users.find((u) => u.id === id)?.role)) >= classRank(c))));
  };

  const canGenerate = selected.size > 0 && distribution.size > 0;

  return (
    <div>
      <div style={{ fontSize: 13, color: C.sub, marginBottom: 16 }}>
        Build a distributable report from live CRM data. Available sections and the maximum classification level are capped by your role ({me.role} → up to <strong>{myCeiling}</strong>).
      </div>

      <Card style={{ padding: 16, marginBottom: 16 }}>
        <SectionTitle>Report title</SectionTitle>
        <input style={inputStyle} value={title} onChange={(e) => setTitle(e.target.value)} />
      </Card>

      <Card style={{ padding: 16, marginBottom: 16 }}>
        <SectionTitle>Reporting period</SectionTitle>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <Field label="From" flex>
            <select style={inputStyle} value={dateFrom} onChange={(e) => setDateFrom(e.target.value)}>
              {allAvailableMonths.map((m) => <option key={m} value={m} disabled={monthKey(m) > monthKey(dateTo)}>{formatMonth(m)}</option>)}
            </select>
          </Field>
          <Field label="To" flex>
            <select style={inputStyle} value={dateTo} onChange={(e) => setDateTo(e.target.value)}>
              {allAvailableMonths.map((m) => <option key={m} value={m} disabled={monthKey(m) < monthKey(dateFrom)}>{formatMonth(m)}</option>)}
            </select>
          </Field>
          <Btn small kind="ghost" onClick={() => { setDateFrom(allAvailableMonths[0] || ""); setDateTo(allAvailableMonths[allAvailableMonths.length - 1] || ""); }}>Full range</Btn>
        </div>
        <div style={{ fontSize: 11, color: C.faint, marginTop: 6 }}>Applies to the revenue trend, BD funnel, and monthly tracking sections. KPI, pipeline and loss-reason sections reflect the CRM's current live state regardless of this range.</div>
      </Card>

      <Card style={{ padding: 16, marginBottom: 16 }}>
        <SectionTitle>Classification</SectionTitle>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CLASSIFICATIONS.map((c) => {
            const allowed = classRank(c) <= classRank(myCeiling);
            return (
              <button key={c} disabled={!allowed} onClick={() => setClass(c)}
                style={{
                  background: classification === c ? CLASS_COLOR[c] : "#fff", color: classification === c ? "#fff" : allowed ? CLASS_COLOR[c] : C.faint,
                  border: `1.5px solid ${allowed ? CLASS_COLOR[c] : C.line}`, borderRadius: 5, padding: "7px 14px", fontSize: 12.5, fontWeight: 700,
                  cursor: allowed ? "pointer" : "not-allowed", fontFamily: "inherit", opacity: allowed ? 1 : 0.5,
                }}>
                {c}{!allowed && " 🔒"}
              </button>
            );
          })}
        </div>
        <div style={{ fontSize: 11, color: C.faint, marginTop: 8 }}>
          Higher classifications unlock more sensitive sections (named commission figures, individual rep performance) but also restrict who the report may be distributed to below.
        </div>
      </Card>

      <Card style={{ padding: 16, marginBottom: 16 }}>
        <SectionTitle>Sections to include</SectionTitle>
        {REPORT_SECTIONS.map((s) => {
          const unlocked = availableSections.some((a) => a.id === s.id) && classRank(s.minClass) <= classRank(classification);
          return (
            <label key={s.id} style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 0", fontSize: 13, color: unlocked ? C.ink : C.faint, cursor: unlocked ? "pointer" : "not-allowed" }}>
              <input type="checkbox" disabled={!unlocked} checked={selected.has(s.id)} onChange={() => toggleSection(s.id)} />
              {s.label}
              <Tag color={CLASS_COLOR[s.minClass]}>{s.minClass}+</Tag>
              {!unlocked && <span style={{ fontSize: 11 }}>— raise classification{s.roles ? " / role-restricted" : ""} to include</span>}
            </label>
          );
        })}
      </Card>

      <Card style={{ padding: 16, marginBottom: 16 }}>
        <SectionTitle>Distribution list</SectionTitle>
        <div style={{ fontSize: 11, color: C.faint, marginBottom: 8 }}>Only people whose role ceiling meets or exceeds "{classification}" are eligible recipients.</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {eligibleRecipients.map((u) => (
            <label key={u.id} style={{ display: "flex", alignItems: "center", gap: 6, border: `1px solid ${distribution.has(u.id) ? C.blue : C.line}`, background: distribution.has(u.id) ? C.bg : "#fff", borderRadius: 5, padding: "5px 10px", fontSize: 12.5, cursor: "pointer" }}>
              <input type="checkbox" checked={distribution.has(u.id)} onChange={() => toggleDist(u.id)} />
              {u.name} <span style={{ color: C.faint }}>({u.role})</span>
            </label>
          ))}
        </div>
        {eligibleRecipients.length < users.length && (
          <div style={{ fontSize: 11, color: C.amber, marginTop: 8 }}>{users.length - eligibleRecipients.length} user(s) hidden — their role ceiling is below "{classification}".</div>
        )}
      </Card>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Btn onClick={() => canGenerate && setPreview(true)} disabled={!canGenerate}>Generate report</Btn>
      </div>

      {preview && (
        <ReportDocModal
          title={title} classification={classification} sections={[...selected]}
          distribution={[...distribution].map((id) => users.find((u) => u.id === id)).filter(Boolean)}
          preparedBy={me} data={data} users={users} roleOf={roleOf} payouts={payouts}
          dateFrom={dateFrom} dateTo={dateTo}
          onClose={() => setPreview(false)}
        />
      )}
    </div>
  );
}


function computeCommissionSummary(data, users, roleOf, payouts) {
  const owners = users.filter((u) => OWNER_ROLES.includes(u.role));
  const q = quarterOf(today());
  return owners.map((o) => {
    const relevant = data.deals.filter((d) => d.ownerId === o.id || (d.agreement && d.agreement.assistBDId === o.id));
    const won = relevant.filter((d) => d.stage === "Won");
    const collected = won.filter((d) => d.collectedAt);
    const shareOf = (d) => commissionShare(d, o.id, roleOf);
    const maturedAll = collected.reduce((s, d) => s + shareOf(d), 0);
    const paid = payouts.filter((p) => p.ownerId === o.id).reduce((s, p) => s + (Number(p.amount) || 0), 0);
    return { name: o.name, maturedAll, payable: Math.max(0, maturedAll - paid) };
  }).filter((r) => r.maturedAll > 0);
}

function ReportDocModal({ title, classification, sections, distribution, preparedBy, data, users, roleOf, payouts, dateFrom, dateTo, onClose }) {
  const genDate = today();
  const period = dateFrom && dateTo ? `${formatMonth(dateFrom)} to ${formatMonth(dateTo)}` : (data.allMonths.length ? `${formatMonth(data.allMonths[0])} to ${formatMonth(data.allMonths[data.allMonths.length - 1])}` : "Current pipeline snapshot");
  const commissionRows = sections.includes("commission") ? computeCommissionSummary(data, users, roleOf, payouts) : [];

  // Filter time-series sections down to the chosen range without touching the parent's full-range data.
  const rangedMonths = data.allMonths.filter((m) => monthInRange(m, dateFrom, dateTo));
  const rangedMonthlyTotals = data.monthlyTotals.filter((m) => monthInRange(m.month, dateFrom, dateTo));
  const rangedRevenueTotal = rangedMonthlyTotals.reduce((s, m) => s + m.value, 0);
  const rangedFunnel = filterFunnel(dateFrom, dateTo);
  const monthlyTableMonths = [...new Set([...rangedMonths, ...rangedFunnel.months])].sort((a, b) => monthKey(a) - monthKey(b));
  const stageTracking = sections.includes("stageTracking") ? buildStageTracking(data.deals, dateFrom, dateTo) : null;
  const invoiceAging = sections.includes("invoiceAging") ? buildInvoiceAging(data.deals, data.quotes) : null;
  const repDetail = sections.includes("repDetail") ? buildRepDetail(data.deals, data.quotes, users, roleOf, payouts) : null;
  const productDetail = sections.includes("productDetail") ? buildProductDetail(data.deals, data.quotes, data.catalog) : null;
  const accountDetail = sections.includes("accountDetail") ? buildAccountDetail(data.accounts, data.deals, data.userById) : null;
  const aircraftDetail = sections.includes("aircraftDetail") ? buildAircraftDetail(data.accounts, data.deals) : null;
  const rawMatrix = sections.includes("rawMatrix") ? buildRawMatrix(data.accounts, dateFrom, dateTo) : null;

  const downloadPdf = () => {
    try {
      const pdf = buildReportPdf({ title, classification, sections, distribution, preparedBy, data, genDate, period, dateFrom, dateTo, commissionRows, stageTracking, invoiceAging, repDetail, productDetail, accountDetail, aircraftDetail, rawMatrix });
      const bytes = new Uint8Array(pdf.length);
      for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const el = document.createElement("a");
      el.href = url;
      el.download = `${title.replace(/[^a-z0-9]+/gi, "_")}_${genDate}.pdf`;
      document.body.appendChild(el);
      el.click();
      document.body.removeChild(el);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch (e) { console.error("Report PDF generation failed", e); }
  };

  const SecTitle = ({ children }) => <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: "#0C3557", margin: "16px 0 8px" }}>{children}</div>;
  const barRow = (label, value, max, color) => (
    <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
      <div style={{ width: 130, fontSize: 11.5, color: "#5A6B78", flexShrink: 0 }}>{label}</div>
      <div style={{ flex: 1, background: "#F4F6F8", borderRadius: 3, height: 14 }}><div style={{ width: `${max ? (value / max) * 100 : 0}%`, minWidth: value > 0 ? 3 : 0, height: "100%", background: color, borderRadius: 3 }} /></div>
      <div style={{ width: 80, fontSize: 11.5, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmt(value)}</div>
    </div>
  );

  return (
    <Modal title={`Report preview — ${title}`} onClose={onClose} wide>
      <div style={{ border: "1px solid #DDE3E9", borderRadius: 6, overflow: "hidden", background: "#fff" }}>
        <div style={{ background: "#0C3557", color: "#fff", padding: "16px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Plane size={22} style={{ transform: "rotate(-45deg)", color: "#3EC9B0" }} />
            <div>
              <div style={{ fontSize: 15, fontWeight: 800 }}>BANNER AIRCRAFT INTERNATIONAL</div>
              <div style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "#3EC9B0" }}>Africa Business Development</div>
            </div>
          </div>
          <div style={{ fontSize: 19, fontWeight: 800, marginTop: 12 }}>{title}</div>
        </div>
        <div style={{ background: CLASS_COLOR[classification], color: "#fff", padding: "6px 20px", fontSize: 12, fontWeight: 800, letterSpacing: "0.08em", textAlign: "center" }}>
          {classification.toUpperCase()} — NOT FOR DISTRIBUTION OUTSIDE THE LIST BELOW
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px,1fr))", gap: 10, padding: "14px 20px", borderBottom: "1px solid #E4E9EE" }}>
          <div><div style={{ fontSize: 9, color: "#5A6B78", textTransform: "uppercase" }}>Prepared by</div><div style={{ fontWeight: 600 }}>{preparedBy.name}</div></div>
          <div><div style={{ fontSize: 9, color: "#5A6B78", textTransform: "uppercase" }}>Generated</div><div style={{ fontWeight: 600 }}>{genDate}</div></div>
          <div><div style={{ fontSize: 9, color: "#5A6B78", textTransform: "uppercase" }}>Period</div><div style={{ fontWeight: 600 }}>{period}</div></div>
          <div><div style={{ fontSize: 9, color: "#5A6B78", textTransform: "uppercase" }}>Distribution</div><div style={{ fontWeight: 600 }}>{distribution.map((u) => u.name).join(", ") || "—"}</div></div>
        </div>

        <div style={{ padding: "4px 20px 16px" }}>
          {sections.includes("kpis") && (
            <>
              <SecTitle>Executive KPIs</SecTitle>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                {[["Win rate", data.winRate === null ? "—" : `${data.winRate.toFixed(0)}%`], ["Avg deal size", data.avgSize === null ? "—" : fmt(data.avgSize)], ["Avg cycle", data.avgCycle === null ? "—" : `${Math.round(data.avgCycle)}d`], ["RFQ→quote", data.avgRfq === null ? "—" : `${data.avgRfq.toFixed(1)}d`]].map(([l, v]) => (
                  <div key={l} style={{ minWidth: 100 }}><div style={{ fontSize: 18, fontWeight: 800 }}>{v}</div><div style={{ fontSize: 10, color: "#5A6B78", textTransform: "uppercase" }}>{l}</div></div>
                ))}
              </div>
            </>
          )}

          {sections.includes("revenue") && rangedMonthlyTotals.length > 0 && (
            <>
              <SecTitle>Historic invoiced revenue — {fmt(rangedRevenueTotal)} in range ({period})</SecTitle>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 60 }}>
                {(() => { const max = Math.max(...rangedMonthlyTotals.map((m) => m.value), 1); return rangedMonthlyTotals.map((m) => (
                  <div key={m.month} title={`${formatMonth(m.month)}: ${fmt(m.value)}`} style={{ width: 10, height: Math.max((m.value / max) * 50, m.value > 0 ? 2 : 0), background: "#0E6E6E", borderRadius: "1px 1px 0 0" }} />
                )); })()}
              </div>
            </>
          )}

          {sections.includes("funnel") && (
            <>
              <SecTitle>BD funnel — RFQ → Quote → Sales Order → Invoice</SecTitle>
              <div style={{ fontSize: 10.5, color: "#B8720F", marginBottom: 6 }}>Scope note: this funnel export's invoiced total matches a single account's invoice history — confirm whether it represents one account or the full territory before presenting externally.</div>
              {(() => {
                const rfq = rangedFunnel.rfqUniquePN.reduce((a, b) => a + b, 0);
                const quoted = rangedFunnel.quotedUniquePN.reduce((a, b) => a + b, 0);
                const so = rangedFunnel.totalSOCount.reduce((a, b) => a + b, 0);
                const soVal = rangedFunnel.totalSOValue.reduce((a, b) => a + b, 0);
                const quotedVal = rangedFunnel.totalQuotesValue.reduce((a, b) => a + b, 0);
                return (
                  <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                    <div><div style={{ fontSize: 16, fontWeight: 800 }}>{rfq}</div><div style={{ fontSize: 10, color: "#5A6B78" }}>RFQ lines (unique PN)</div></div>
                    <div><div style={{ fontSize: 16, fontWeight: 800 }}>{quoted}</div><div style={{ fontSize: 10, color: "#5A6B78" }}>Quoted ({rfq ? ((quoted / rfq) * 100).toFixed(0) : 0}% of RFQ)</div></div>
                    <div><div style={{ fontSize: 16, fontWeight: 800 }}>{fmt(quotedVal)}</div><div style={{ fontSize: 10, color: "#5A6B78" }}>Total quoted value</div></div>
                    <div><div style={{ fontSize: 16, fontWeight: 800 }}>{so}</div><div style={{ fontSize: 10, color: "#5A6B78" }}>Sales orders raised</div></div>
                    <div><div style={{ fontSize: 16, fontWeight: 800 }}>{fmt(soVal)}</div><div style={{ fontSize: 10, color: "#5A6B78" }}>SO value ({quotedVal ? ((soVal / quotedVal) * 100).toFixed(1) : 0}% of quoted)</div></div>
                  </div>
                );
              })()}
            </>
          )}

          {sections.includes("monthlyDetail") && monthlyTableMonths.length > 0 && (
            <>
              <SecTitle>Monthly tracking — {period}</SecTitle>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #0C3557" }}>
                    {["Month", "Invoiced", "RFQ lines", "Quoted", "Quoted value", "SO count", "SO value"].map((h) => (
                      <th key={h} style={{ textAlign: h === "Month" ? "left" : "right", padding: "4px 6px", fontSize: 9.5, textTransform: "uppercase", color: "#5A6B78" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {monthlyTableMonths.map((m) => {
                    const rev = rangedMonthlyTotals.find((x) => x.month === m)?.value || 0;
                    const fi = rangedFunnel.months.indexOf(m);
                    const row = fi === -1 ? { rfq: 0, quoted: 0, quotedVal: 0, so: 0, soVal: 0 } : {
                      rfq: rangedFunnel.rfqUniquePN[fi], quoted: rangedFunnel.quotedUniquePN[fi],
                      quotedVal: rangedFunnel.totalQuotesValue[fi], so: rangedFunnel.totalSOCount[fi], soVal: rangedFunnel.totalSOValue[fi],
                    };
                    return (
                      <tr key={m} style={{ borderBottom: "1px solid #E4E9EE" }}>
                        <td style={{ padding: "3px 6px", fontWeight: 600 }}>{formatMonth(m)}</td>
                        <td style={{ padding: "3px 6px", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{rev ? fmt(rev) : "—"}</td>
                        <td style={{ padding: "3px 6px", textAlign: "right" }}>{row.rfq || "—"}</td>
                        <td style={{ padding: "3px 6px", textAlign: "right" }}>{row.quoted || "—"}</td>
                        <td style={{ padding: "3px 6px", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{row.quotedVal ? fmt(row.quotedVal) : "—"}</td>
                        <td style={{ padding: "3px 6px", textAlign: "right" }}>{row.so || "—"}</td>
                        <td style={{ padding: "3px 6px", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{row.soVal ? fmt(row.soVal) : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}

          {sections.includes("stageTracking") && stageTracking && stageTracking.months.length > 0 && (
            <>
              <SecTitle>Sales stage tracking by month</SecTitle>
              <div style={{ fontSize: 10, color: "#8CA0AE", marginBottom: 6 }}>Deals predating this feature carry a single baseline entry rather than a full transition history.</div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10.5 }}>
                <thead><tr style={{ borderBottom: "2px solid #0C3557" }}>
                  <th style={{ textAlign: "left", padding: "3px 5px", fontSize: 9, color: "#5A6B78" }}>Month</th>
                  {STAGES.map((st) => <th key={st} style={{ textAlign: "right", padding: "3px 5px", fontSize: 8.5, color: "#5A6B78" }}>{st}</th>)}
                </tr></thead>
                <tbody>
                  {stageTracking.months.map((m) => (
                    <tr key={m} style={{ borderBottom: "1px solid #E4E9EE" }}>
                      <td style={{ padding: "3px 5px", fontWeight: 600 }}>{formatMonth(m)}</td>
                      {STAGES.map((st) => {
                        const cell = stageTracking.rows[m]?.[st];
                        return <td key={st} style={{ padding: "3px 5px", textAlign: "right" }}>{cell ? `${cell.count} · ${fmt(cell.value)}` : "—"}</td>;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {sections.includes("invoiceAging") && invoiceAging && (
            <>
              <SecTitle>Invoice collection & aging — {fmt(invoiceAging.totalOutstanding)} outstanding</SecTitle>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 8 }}>
                {AGING_BUCKETS.map((b) => (
                  <div key={b} style={{ minWidth: 90 }}>
                    <div style={{ fontSize: 15, fontWeight: 800, color: b === "Current" ? "#256E4E" : b === "90+ days" ? "#A63A3A" : "#B8720F" }}>{fmt(invoiceAging.buckets[b].value)}</div>
                    <div style={{ fontSize: 9.5, color: "#5A6B78" }}>{b} ({invoiceAging.buckets[b].count})</div>
                  </div>
                ))}
              </div>
              {invoiceAging.lines.length > 0 && (
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10.5 }}>
                  <thead><tr style={{ borderBottom: "2px solid #0C3557" }}>
                    <th style={{ textAlign: "left", padding: "3px 5px", fontSize: 9, color: "#5A6B78" }}>Deal</th>
                    <th style={{ textAlign: "right", padding: "3px 5px", fontSize: 9, color: "#5A6B78" }}>Value</th>
                    <th style={{ textAlign: "left", padding: "3px 5px", fontSize: 9, color: "#5A6B78" }}>Terms</th>
                    <th style={{ textAlign: "right", padding: "3px 5px", fontSize: 9, color: "#5A6B78" }}>Aging</th>
                  </tr></thead>
                  <tbody>
                    {invoiceAging.lines.slice(0, 12).map((l, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #E4E9EE" }}>
                        <td style={{ padding: "3px 5px" }}>{l.name}</td>
                        <td style={{ padding: "3px 5px", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmt(l.value)}</td>
                        <td style={{ padding: "3px 5px", fontSize: 10 }}>{l.terms}</td>
                        <td style={{ padding: "3px 5px", textAlign: "right", fontWeight: 700, color: l.daysOverdue > 0 ? "#A63A3A" : "#256E4E" }}>{l.bucket}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}

          {sections.includes("repDetail") && repDetail && repDetail.length > 0 && (
            <>
              <SecTitle>Detailed breakdown — per rep</SecTitle>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10.5 }}>
                <thead><tr style={{ borderBottom: "2px solid #0C3557" }}>
                  {["Rep", "Region", "Open (#/$)", "Weighted", "Quotes (#/$)", "Won (#/$)", "Comm. matured", "Comm. payable"].map((h) => (
                    <th key={h} style={{ textAlign: h === "Rep" || h === "Region" ? "left" : "right", padding: "4px 5px", fontSize: 9, color: "#5A6B78" }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {repDetail.map((r) => (
                    <tr key={r.name} style={{ borderBottom: "1px solid #E4E9EE" }}>
                      <td style={{ padding: "3px 5px", fontWeight: 600 }}>{r.name}</td>
                      <td style={{ padding: "3px 5px", fontSize: 10, color: "#5A6B78" }}>{r.region}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.openCount} / {fmt(r.openValue)}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{fmt(r.weighted)}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.quotesCount} / {fmt(r.quotesValue)}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.wonCount} / {fmt(r.wonValue)}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right", color: "#256E4E" }}>{fmt(r.maturedComm)}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right", color: "#B8720F" }}>{fmt(r.payableComm)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {sections.includes("productDetail") && productDetail && productDetail.length > 0 && (
            <>
              <SecTitle>Detailed breakdown — per product line</SecTitle>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10.5 }}>
                <thead><tr style={{ borderBottom: "2px solid #0C3557" }}>
                  {["Product line", "Catalog items", "Open pipeline (#/$)", "Quoted (#/$)", "Won (#/$)"].map((h) => (
                    <th key={h} style={{ textAlign: h === "Product line" ? "left" : "right", padding: "4px 5px", fontSize: 9, color: "#5A6B78" }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {productDetail.map((r) => (
                    <tr key={r.label} style={{ borderBottom: "1px solid #E4E9EE" }}>
                      <td style={{ padding: "3px 5px", fontWeight: 600 }}>{r.label}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.catalogItems}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.openCount} / {fmt(r.openValue)}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.quotesCount} / {fmt(r.quotesValue)}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.wonCount} / {fmt(r.wonValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {sections.includes("accountDetail") && accountDetail && accountDetail.length > 0 && (
            <>
              <SecTitle>Detailed breakdown — per airline / account ({accountDetail.length} accounts)</SecTitle>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10 }}>
                <thead><tr style={{ borderBottom: "2px solid #0C3557" }}>
                  {["Account", "Region", "Tier", "Owner", "Fleet", "Invoiced", "Last active", "Open pipeline", "Won", "Registration"].map((h) => (
                    <th key={h} style={{ textAlign: ["Account", "Region", "Owner", "Registration"].includes(h) ? "left" : "right", padding: "3px 4px", fontSize: 8.5, color: "#5A6B78" }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {accountDetail.map((a) => (
                    <tr key={a.name} style={{ borderBottom: "1px solid #E4E9EE" }}>
                      <td style={{ padding: "3px 4px", fontWeight: 600 }}>{a.name}</td>
                      <td style={{ padding: "3px 4px", fontSize: 9.5, color: "#5A6B78" }}>{a.region}</td>
                      <td style={{ padding: "3px 4px" }}><Tag color={tierColor[a.tier]}>{a.tier}</Tag></td>
                      <td style={{ padding: "3px 4px", fontSize: 9.5 }}>{a.owner}</td>
                      <td style={{ padding: "3px 4px", textAlign: "right" }}>{a.fleetSize || "—"}</td>
                      <td style={{ padding: "3px 4px", textAlign: "right", fontWeight: a.invoiced ? 700 : 400 }}>{a.invoiced ? fmt(a.invoiced) : "—"}</td>
                      <td style={{ padding: "3px 4px", fontSize: 9.5 }}>{formatMonth(a.lastActive)}</td>
                      <td style={{ padding: "3px 4px", textAlign: "right" }}>{a.openValue ? fmt(a.openValue) : "—"}</td>
                      <td style={{ padding: "3px 4px", textAlign: "right" }}>{a.wonCount || "—"}</td>
                      <td style={{ padding: "3px 4px", fontSize: 9.5 }}>{a.regStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {sections.includes("aircraftDetail") && aircraftDetail && aircraftDetail.length > 0 && (
            <>
              <SecTitle>Detailed breakdown — per aircraft model</SecTitle>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10.5 }}>
                <thead><tr style={{ borderBottom: "2px solid #0C3557" }}>
                  {["Model", "OEM", "Tails in territory", "Operators", "Open pipeline on operators", "Engaged"].map((h) => (
                    <th key={h} style={{ textAlign: h === "Model" || h === "OEM" ? "left" : "right", padding: "4px 5px", fontSize: 9, color: "#5A6B78" }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {aircraftDetail.map((r) => (
                    <tr key={r.label} style={{ borderBottom: "1px solid #E4E9EE" }}>
                      <td style={{ padding: "3px 5px", fontWeight: 600 }}>{r.label}</td>
                      <td style={{ padding: "3px 5px", fontSize: 10, color: "#5A6B78" }}>{r.oem}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right", fontWeight: 700 }}>{r.tails}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.operators}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.openPipeline ? fmt(r.openPipeline) : "—"}</td>
                      <td style={{ padding: "3px 5px", textAlign: "right" }}>{r.engagedCount}/{r.operators}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {sections.includes("rawMatrix") && rawMatrix && rawMatrix.rows.length > 0 && (
            <>
              <SecTitle>Raw invoice data — account × month — {fmt(rawMatrix.grandTotal)} total, {rawMatrix.rows.length} accounts</SecTitle>
              <div style={{ fontSize: 10.5, color: "#5A6B78", marginBottom: 6 }}>Exact figures from the invoice export — no rounding to a top-N list, no aggregation. Scroll horizontally for the full month range.</div>
              <div style={{ overflowX: "auto", border: "1px solid #E4E9EE", borderRadius: 4 }}>
                <table style={{ width: "max-content", minWidth: "100%", borderCollapse: "collapse", fontSize: 10 }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #0C3557" }}>
                      <th style={{ position: "sticky", left: 0, background: "#fff", textAlign: "left", padding: "4px 8px", fontSize: 9, color: "#5A6B78", whiteSpace: "nowrap" }}>Account</th>
                      <th style={{ textAlign: "right", padding: "4px 6px", fontSize: 9, color: "#5A6B78", whiteSpace: "nowrap" }}>Total</th>
                      {rawMatrix.months.map((m) => <th key={m} style={{ textAlign: "right", padding: "4px 6px", fontSize: 9, color: "#5A6B78", whiteSpace: "nowrap" }}>{formatMonth(m)}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {rawMatrix.rows.map((r) => (
                      <tr key={r.name} style={{ borderBottom: "1px solid #E4E9EE" }}>
                        <td style={{ position: "sticky", left: 0, background: "#fff", padding: "3px 8px", fontWeight: 600, whiteSpace: "nowrap" }}>{r.name}</td>
                        <td style={{ padding: "3px 6px", textAlign: "right", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{fmt(r.total)}</td>
                        {r.values.map((v, i) => <td key={i} style={{ padding: "3px 6px", textAlign: "right", fontVariantNumeric: "tabular-nums", color: v ? "#15242F" : "#C7D0D8" }}>{v ? fmt(v).replace("$", "") : "·"}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {sections.includes("topAccounts") && data.topAccountsByRevenue.length > 0 && (
            <>
              <SecTitle>Top accounts by invoiced revenue</SecTitle>
              {(() => { const max = Math.max(...data.topAccountsByRevenue.map((a) => a.revenue.total)); return data.topAccountsByRevenue.map((a) => barRow(a.name, a.revenue.total, max, "#256E4E")); })()}
            </>
          )}

          {sections.includes("region") && data.byRegion.length > 0 && (
            <>
              <SecTitle>Open pipeline by region</SecTitle>
              {(() => { const max = Math.max(...data.byRegion.map((r) => r.value)); return data.byRegion.map((r) => barRow(r.label, r.value, max, "#14538C")); })()}
            </>
          )}

          {sections.includes("product") && data.byProduct.length > 0 && (
            <>
              <SecTitle>Open pipeline by product line</SecTitle>
              {(() => { const max = Math.max(...data.byProduct.map((r) => r.value)); return data.byProduct.map((r) => barRow(r.label, r.value, max, "#0E6E6E")); })()}
            </>
          )}

          {sections.includes("owner") && data.byOwner.length > 0 && (
            <>
              <SecTitle>Open pipeline by owner</SecTitle>
              {(() => { const max = Math.max(...data.byOwner.map((r) => r.value)); return data.byOwner.map((r) => barRow(r.label, r.value, max, "#B8720F")); })()}
            </>
          )}

          {sections.includes("loss") && data.byLoss.length > 0 && (
            <>
              <SecTitle>Lost deal reasons</SecTitle>
              {(() => { const max = Math.max(...data.byLoss.map((r) => r.value)); return data.byLoss.map((r) => barRow(r.label, r.value, max, "#A63A3A")); })()}
            </>
          )}

          {sections.includes("commission") && (
            <>
              <SecTitle>Commission summary — matured, by rep</SecTitle>
              {commissionRows.length === 0 ? (
                <div style={{ fontSize: 11.5, color: "#5A6B78" }}>No matured commission recorded yet.</div>
              ) : (() => { const max = Math.max(...commissionRows.map((r) => r.maturedAll)); return commissionRows.map((r) => barRow(`${r.name} (payable ${fmt(r.payable)})`, r.maturedAll, max, "#0C3557")); })()}
            </>
          )}
        </div>

        <div style={{ background: CLASS_COLOR[classification], color: "#fff", padding: "6px 20px", fontSize: 10.5, fontWeight: 700, textAlign: "center" }}>
          {classification.toUpperCase()} · Banner Aircraft International — Africa Area · Generated {genDate}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
        <div style={{ fontSize: 11, color: C.faint }}>Distribution list and classification are recorded on the document itself.</div>
        <Btn onClick={downloadPdf}><Download size={14} /> Download PDF</Btn>
      </div>
    </Modal>
  );
}


/* ---------------------------- Aircraft 360 -------------------------- */

function Aircraft360({ accounts, allAccounts, aircraft, aogCases, catalog, deals, quotes = [], contacts = [], acct, userById, canEdit, isAdmin, isBD, industryContacts, sub, setSub, onAddAircraft, onEditAircraft, onDeleteAircraft, onAddAog, onEditAog, onDeleteAog, setAogStatus, onCreateQuoteFromAog, onAddIndustry, onEditIndustry, onDeleteIndustry }) {
  const [q, setQ] = useState("");
  const [ataOpen, setAtaOpen] = useState(null);
  const openDeals = deals.filter((d) => d.stage !== "Won" && d.stage !== "Lost");

  const [selModel, setSelModel] = useState("737NG");
  const [openFleetAcct, setOpenFleetAcct] = useState(null);
  const subs = [
    ["fleet", "Fleet Intelligence"], ["model", "Model 360"], ["registry", "Aircraft Registry"], ["ata", "ATA Browser"],
    ["parts", "Parts Intelligence"], ["pma", "PMA Directory"], ["oem", "OEM Directory"],
    ["mro", "MRO Directory"], ["suppliers", "Suppliers"], ["aog", "AOG Desk"], ["heat", "Sales Heat Map"],
    ...(!isBD ? [["industry", "Industry Network"]] : []),
  ];
  const relColor = { "Personal Contact": C.teal, "Personal — Family Friend": C.amber, "Business Contact": C.blue, "Competitive Intel": C.red };

  const Pill = ({ id, label }) => (
    <button onClick={() => setSub(id)} style={{ background: sub === id ? C.blueDeep : C.surface, color: sub === id ? "#fff" : C.sub, border: `1px solid ${sub === id ? C.blueDeep : C.line}`, borderRadius: 20, padding: "6px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>{label}</button>
  );

  /* per-account fleet intel */
  const fleetRows = accounts.filter((a) => (a.fleet || []).length > 0).map((a) => {
    const size = a.fleet.reduce((s, f) => s + (Number(f.count) || 0), 0);
    const suggested = [...new Set(a.fleet.flatMap((f) => fleetSuggest(f.type)))];
    const activeLines = new Set();
    deals.filter((d) => d.accountId === a.id && d.stage !== "Lost").forEach((d) => (d.lines || []).forEach((l) => activeLines.add(l.product)));
    const gaps = suggested.filter((s) => !activeLines.has(s));
    return { a, size, suggested, activeLines: [...activeLines], gaps };
  }).sort((x, y) => y.size - x.size);

  const partsFiltered = catalog.filter((p) => {
    if (!q.trim()) return true;
    /* v63: alts + fits joined into the haystack — the whole point of the
       Oshino cross-reference DB is that a BD can type the customer's
       CURRENT part number (GE327, WL1665, 998502-7…) or an aircraft type
       (Q400, B737NG) and land on the Oshino equivalent. */
    const hay = `${p.pn} ${p.name} ${p.productLine} ATA${p.ata || ""} ${p.pma ? "PMA" : ""} ${p.alts || ""} ${p.fits || ""}`.toLowerCase();
    return q.toLowerCase().split(" ").every((w) => hay.includes(w));
  });

  return (
    <div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {subs.map(([id, label]) => <Pill key={id} id={id} label={label} />)}
      </div>

      {sub === "fleet" && (
        <div>
          <div style={{ fontSize: 12, color: C.amber, background: C.amberBg, borderRadius: 4, padding: "8px 12px", marginBottom: 12, fontWeight: 600 }}>
            African Fleet Database — indicative compositions from public sources (2025). Verify counts with the operator before customer-facing use; refine via the Registry.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 12 }}>
            {fleetRows.map(({ a, size, suggested, activeLines, gaps }) => {
              /* v57: Fleet Intelligence drill-down — every card now expands
                 into the account's actual record: open opportunities,
                 registry-level tails, AOG history, and invoiced revenue
                 if on file. Previously this card was a dead end; the
                 aggregate numbers had nowhere to click through to. */
              const isOpen = openFleetAcct === a.id;
              const acctOpenDeals = deals.filter((d) => d.accountId === a.id && d.stage !== "Won" && d.stage !== "Lost");
              const acctWonDeals = deals.filter((d) => d.accountId === a.id && d.stage === "Won");
              const acctTails = aircraft.filter((x) => x.accountId === a.id);
              const acctAog = aogCases.filter((x) => x.accountId === a.id);
              const openAogCount = acctAog.filter((x) => x.status !== "Closed").length;
              return (
                <Card key={a.id} style={{ padding: 14, cursor: "pointer" }} onClick={() => setOpenFleetAcct(isOpen ? null : a.id)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div style={{ fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 5 }}>
                      {isOpen ? <ChevronUp size={13} color={C.faint} /> : <ChevronDown size={13} color={C.faint} />}
                      {a.name}
                    </div>
                    <div style={{ fontSize: 12, color: C.sub }}><strong style={{ color: C.ink, fontSize: 16 }}>{size}</strong> a/c</div>
                  </div>
                  <div style={{ fontSize: 11, color: C.faint, marginBottom: 8 }}>{a.country} · {a.fleet.length} families · Owner: {userById(a.ownerId)?.name || "—"}</div>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
                    {a.fleet.map((f, i) => (
                      <span key={i} style={{ fontSize: 11, background: C.bg, border: `1px solid ${C.line}`, borderRadius: 3, padding: "2px 6px" }}>
                        <strong>{f.type}</strong> ×{f.count}{f.engine ? <span style={{ color: C.faint }}> · {f.engine}</span> : null}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: C.sub }}>
                    Banner coverage: <strong style={{ color: activeLines.length ? C.green : C.faint }}>{activeLines.length}</strong>/{suggested.length} suggested lines active
                  </div>
                  {gaps.length > 0 && (
                    <div style={{ fontSize: 11, color: C.teal, marginTop: 4 }}>
                      <strong>Opportunity:</strong> {gaps.map((g) => PRODUCTS[g]?.short || g).join(", ")}
                    </div>
                  )}
                  {openAogCount > 0 && (
                    <div style={{ fontSize: 11, color: C.red, fontWeight: 700, marginTop: 4, display: "flex", alignItems: "center", gap: 3 }}>
                      <Flame size={11} /> {openAogCount} open AOG case{openAogCount > 1 ? "s" : ""}
                    </div>
                  )}

                  {isOpen && (
                    <div onClick={(e) => e.stopPropagation()} style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.line}`, cursor: "default" }}>
                      {a.revenue?.total > 0 && (
                        <div style={{ fontSize: 11, color: C.sub, marginBottom: 8 }}>
                          <strong style={{ color: C.green }}>{fmt(a.revenue.total)}</strong> invoiced all-time
                        </div>
                      )}

                      {(() => {
                        /* v61: facts & figures. Three honest data sources:
                           (1) a.revenue.monthly — real invoiced revenue from
                               Banner's invoice export, aggregated to quarters;
                           (2) Accepted quotes — PN-level parts acquired (qty,
                               condition, unit price, date). Aircraft type is
                               attributed from the linked AOG case where one
                               exists; otherwise shown as catalog fit against
                               this account's fleet (labelled, not asserted);
                           (3) Won deals — product-line level history.
                           Nothing here is fabricated: quarters with no invoice
                           data show $0, and accounts with no accepted quotes
                           show an empty install base rather than a guess. */
                        const acceptedQuotes = quotes.filter((q) => q.accountId === a.id && q.status === "Accepted");
                        /* Aircraft-type fit per product line, from this account's
                           actual fleet × FAMILY_DEFS targeting. */
                        const fitTypesFor = (productLine) => {
                          const types = [];
                          (a.fleet || []).forEach((f) => {
                            const def = FAMILY_DEFS.find((d) => new RegExp(d.re, "i").test(f.type));
                            if (def && def.targetLines.includes(productLine) && !types.includes(f.type)) types.push(f.type);
                          });
                          return types;
                        };
                        /* Last 8 calendar quarters, ending current. */
                        const [ty, tm] = today().split("-").map(Number);
                        let qy = ty, qq = Math.floor((tm - 1) / 3) + 1;
                        const quarters = [];
                        for (let i = 0; i < 8; i++) {
                          const months = [1, 2, 3].map((k) => String((qq - 1) * 3 + k).padStart(2, "0") + "-" + qy);
                          quarters.unshift({ label: `Q${qq} ${qy}`, months });
                          qq -= 1; if (qq === 0) { qq = 4; qy -= 1; }
                        }
                        const inQuarter = (dateStr, qtr) => {
                          if (!dateStr) return false;
                          const [yy, mm] = dateStr.split("-");
                          return qtr.months.includes(`${mm}-${yy}`);
                        };
                        const qRows = quarters.map((qtr) => ({
                          label: qtr.label,
                          invoiced: qtr.months.reduce((s, m) => s + (a.revenue?.monthly?.[m] || 0), 0),
                          orders: acceptedQuotes.filter((q) => inQuarter(q.sentAt || q.createdAt, qtr)).reduce((s, q) => s + quoteNet(q), 0),
                        }));
                        const hasQData = qRows.some((r) => r.invoiced > 0 || r.orders > 0);
                        /* Install base: accepted quote lines aggregated by line. */
                        const installAgg = {};
                        const partRows = [];
                        acceptedQuotes.forEach((q) => {
                          const aog = q.aogCaseId ? aogCases.find((c) => c.id === q.aogCaseId) : null;
                          (q.lines || []).forEach((l) => {
                            const item = catalog.find((p) => p.id === l.itemId);
                            if (!item) return;
                            const amount = (Number(l.qty) || 0) * (Number(l.unitPrice) || 0);
                            if (!installAgg[item.productLine]) installAgg[item.productLine] = { units: 0, value: 0 };
                            installAgg[item.productLine].units += Number(l.qty) || 0;
                            installAgg[item.productLine].value += amount;
                            partRows.push({
                              pn: item.pn, name: item.name, qty: l.qty, cond: l.cond || "NE",
                              unitPrice: l.unitPrice, amount,
                              date: q.sentAt || q.createdAt || "",
                              quoteNo: q.number,
                              acType: aog?.acType || null,
                              productLine: item.productLine,
                            });
                          });
                        });
                        partRows.sort((x, y) => (y.date || "").localeCompare(x.date || ""));
                        const installLines = Object.entries(installAgg);
                        return (
                          <div style={{ marginBottom: 8 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginBottom: 4 }}>
                              Quarterly history — last 8 quarters
                            </div>
                            {!hasQData && <div style={{ fontSize: 11.5, color: C.faint, marginBottom: 8 }}>No invoiced revenue or accepted orders recorded in the last 8 quarters.</div>}
                            {hasQData && (
                              <div style={{ marginBottom: 8 }}>
                                <div style={{ display: "flex", fontSize: 10, color: C.faint, fontWeight: 700, padding: "2px 0", borderBottom: `1px solid ${C.line}` }}>
                                  <div style={{ width: 70 }}>Quarter</div>
                                  <div style={{ flex: 1, textAlign: "right" }}>Invoiced</div>
                                  <div style={{ flex: 1, textAlign: "right" }}>Orders won</div>
                                </div>
                                {qRows.map((r) => (
                                  <div key={r.label} style={{ display: "flex", fontSize: 11.5, padding: "2px 0", borderBottom: `1px solid ${C.bg}` }}>
                                    <div style={{ width: 70, color: C.sub }}>{r.label}</div>
                                    <div style={{ flex: 1, textAlign: "right", fontVariantNumeric: "tabular-nums", color: r.invoiced > 0 ? C.green : C.faint }}>{r.invoiced > 0 ? fmt(r.invoiced) : "—"}</div>
                                    <div style={{ flex: 1, textAlign: "right", fontVariantNumeric: "tabular-nums", color: r.orders > 0 ? C.teal : C.faint }}>{r.orders > 0 ? fmt(r.orders) : "—"}</div>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginBottom: 4 }}>
                              Banner install base ({installLines.length ? installLines.length + " line" + (installLines.length > 1 ? "s" : "") : "none yet"})
                            </div>
                            {installLines.length === 0 && <div style={{ fontSize: 11.5, color: C.faint, marginBottom: 8 }}>No accepted orders on record — install base builds as quotes are Accepted.</div>}
                            {installLines.map(([line, agg]) => {
                              const fits = fitTypesFor(line);
                              return (
                                <div key={line} style={{ fontSize: 11.5, marginBottom: 4 }}>
                                  <strong>{PRODUCTS[line]?.short || line}</strong> — {agg.units} unit{agg.units !== 1 ? "s" : ""} · {fmt(agg.value)}
                                  {fits.length > 0 && <div style={{ fontSize: 10.5, color: C.faint }}>Fits this fleet: {fits.join(", ")}</div>}
                                </div>
                              );
                            })}

                            {partRows.length > 0 && (
                              <>
                                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginTop: 6, marginBottom: 4 }}>
                                  Parts acquired ({partRows.length})
                                </div>
                                {partRows.map((p, i) => (
                                  <div key={i} style={{ fontSize: 11.5, marginBottom: 5 }}>
                                    <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700 }}>{p.pn}</span> ×{p.qty} <Tag color={C.blue}>{p.cond}</Tag> — {fmt(p.amount)}
                                    <div style={{ fontSize: 10.5, color: C.faint }}>
                                      {p.date || "no date"} · {p.quoteNo}{p.acType ? ` · for ${p.acType} (AOG-linked)` : ""} · {PRODUCTS[p.productLine]?.short || p.productLine}
                                    </div>
                                  </div>
                                ))}
                              </>
                            )}
                          </div>
                        );
                      })()}

                      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginBottom: 4 }}>
                        Open opportunities ({acctOpenDeals.length})
                      </div>
                      {acctOpenDeals.length === 0 && <div style={{ fontSize: 11.5, color: C.faint, marginBottom: 8 }}>None open.</div>}
                      {acctOpenDeals.map((d) => (
                        <div key={d.id} style={{ fontSize: 11.5, marginBottom: 4 }}>
                          <span style={{ fontFamily: "ui-monospace, monospace", color: C.teal, fontWeight: 700 }}>{d.oppNumber || ""}</span> {d.name} — <span style={{ color: C.sub }}>{d.stage} · {fmt(dealValue(d))}</span>
                        </div>
                      ))}

                      {acctWonDeals.length > 0 && (
                        <div style={{ fontSize: 11.5, color: C.green, marginTop: 4, marginBottom: 8 }}>{acctWonDeals.length} won deal{acctWonDeals.length > 1 ? "s" : ""} · {fmt(acctWonDeals.reduce((s, d) => s + dealValue(d), 0))} total</div>
                      )}

                      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginTop: 6, marginBottom: 4 }}>
                        Registry tails ({acctTails.length})
                      </div>
                      {acctTails.length === 0 && <div style={{ fontSize: 11.5, color: C.faint, marginBottom: 8 }}>No tail-level records yet — add via Aircraft Registry.</div>}
                      {acctTails.map((x) => (
                        <div key={x.id} style={{ fontSize: 11.5, marginBottom: 4 }}>
                          <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700 }}>{x.reg || "—"}</span> {x.type}{x.msn ? ` · MSN ${x.msn}` : ""} — <Tag color={x.status === "Active" ? C.green : x.status === "Stored" ? C.faint : C.amber}>{x.status || "Active"}</Tag>
                        </div>
                      ))}

                      {acctAog.length > 0 && (
                        <>
                          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint, marginTop: 6, marginBottom: 4 }}>
                            AOG history ({acctAog.length})
                          </div>
                          {acctAog.map((c) => (
                            <div key={c.id} style={{ fontSize: 11.5, marginBottom: 4 }}>
                              <strong>{c.number}</strong> {c.acType} — {c.need} · <Tag color={aogColor[c.status]}>{c.status}</Tag>
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}
            {fleetRows.length === 0 && <div style={{ fontSize: 13, color: C.faint }}>No fleet data in view — add aircraft in the Registry or fleet mixes on accounts.</div>}
          </div>
        </div>
      )}

      {sub === "model" && (() => {
        const def = FAMILY_DEFS.find((d) => d.id === selModel) || FAMILY_DEFS[0];
        const re = new RegExp(def.re, "i");
        const ops = accounts.map((a) => ({
          a,
          tails: (a.fleet || []).filter((f) => re.test(f.type)).reduce((s, f) => s + (Number(f.count) || 0), 0),
          types: (a.fleet || []).filter((f) => re.test(f.type)),
        })).filter((x) => x.tails > 0).sort((x, y) => y.tails - x.tails);
        const totalTails = ops.reduce((s, o) => s + o.tails, 0);
        const regTails = aircraft.filter((x) => re.test(x.type || ""));
        /* v48: targetLines is now the single source of truth for fit — no
           more inline ternary. See FAMILY_DEFS comment for the reasoning
           per line. */
        const lines = def.targetLines;
        const fitItems = catalog.filter((p) => lines.includes(p.productLine));
        const opIds = new Set(ops.map((o) => o.a.id));
        const openOnOps = openDeals.filter((d) => opIds.has(d.accountId));
        const engaged = new Set([...openOnOps.map((d) => d.accountId), ...deals.filter((d) => d.stage === "Won" && opIds.has(d.accountId)).map((d) => d.accountId)]);
        const uncovered = ops.filter((o) => !engaged.has(o.a.id));
        /* v48: Market Potential — indicative $ estimate of the addressable
           white space on THIS airframe family: uncovered operators' tails
           × average list price across applicable catalog lines. Priced
           items only (POA lines excluded from the average, not the tail
           count) — deliberately conservative and labelled indicative. */
        const pricedFit = fitItems.filter((p) => Number(p.listPrice) > 0);
        const avgUnitPrice = pricedFit.length ? pricedFit.reduce((s, p) => s + Number(p.listPrice), 0) / pricedFit.length : 0;
        const uncoveredTails = uncovered.reduce((s, o) => s + o.tails, 0);
        const marketPotential = uncoveredTails * avgUnitPrice;
        /* v48: AOG demand signal — AOG cases raised on THIS airframe type
           are evidence of real, urgent need. Cross-referenced by acType
           text match against the family regex (best-effort — AOG cases
           are logged in free text, not against FAMILY_DEFS ids). */
        const familyAogCases = aogCases.filter((c) => re.test(c.acType || ""));
        const openFamilyAog = familyAogCases.filter((c) => c.status !== "Closed");
        const aogQuotedValue = familyAogCases.filter((c) => c.quoteId).length;
        return (
          <div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 14 }}>
              {FAMILY_DEFS.map((d) => (
                <button key={d.id} onClick={() => setSelModel(d.id)} style={{ background: selModel === d.id ? C.teal : C.surface, color: selModel === d.id ? "#fff" : C.sub, border: `1px solid ${selModel === d.id ? C.teal : C.line}`, borderRadius: 4, padding: "5px 9px", fontSize: 11.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>{d.label}</button>
              ))}
            </div>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 14 }}>
              <Card style={{ padding: 16, flex: "2 1 340px" }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{def.label} <span style={{ fontSize: 12, fontWeight: 600, color: C.faint }}>· {def.oem}</span></div>
                <div style={{ fontSize: 12.5, color: C.sub, marginTop: 4 }}><strong>Engines:</strong> {def.engines}</div>
                <div style={{ fontSize: 12.5, color: C.sub, marginTop: 3 }}><strong>Banner fit:</strong> {lines.map((l) => PRODUCTS[l]?.short).join(" · ")}</div>
                <div style={{ display: "flex", gap: 22, marginTop: 12, flexWrap: "wrap" }}>
                  <div><div style={{ fontSize: 22, fontWeight: 800, color: C.blue }}>{totalTails}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Tails in territory*</div></div>
                  <div><div style={{ fontSize: 22, fontWeight: 800 }}>{ops.length}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Operators in book</div></div>
                  <div><div style={{ fontSize: 22, fontWeight: 800, color: C.teal }}>{fmt(openOnOps.reduce((s, d) => s + dealValue(d), 0))}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Open pipeline on operators</div></div>
                  <div><div style={{ fontSize: 22, fontWeight: 800 }}>{regTails.length}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Registry tails</div></div>
                  <div><div style={{ fontSize: 22, fontWeight: 800, color: C.amber }}>{marketPotential > 0 ? fmt(marketPotential) : "—"}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase", letterSpacing: "0.05em" }}>Market potential*</div></div>
                </div>
                <div style={{ fontSize: 10, color: C.faint, marginTop: 8 }}>*Indicative fleet counts — verify with operators; refine tail-by-tail in the Registry. Market potential = uncovered tails × average catalog price across applicable lines — a directional estimate, not a quote.</div>
              </Card>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: "1 1 240px" }}>
                {uncovered.length > 0 && (
                  <Card style={{ padding: 16 }}>
                    <SectionTitle>Campaign hint</SectionTitle>
                    <div style={{ fontSize: 12.5, color: C.sub }}>
                      {uncovered.length} {def.label} operator{uncovered.length > 1 ? "s" : ""} with <strong>no Banner engagement yet</strong>:
                    </div>
                    {uncovered.slice(0, 5).map((o) => (
                      <div key={o.a.id} style={{ fontSize: 12, marginTop: 5 }}><strong>{o.a.name}</strong> — {o.tails} tails · {userById(o.a.ownerId)?.name || "unassigned"}</div>
                    ))}
                  </Card>
                )}
                {familyAogCases.length > 0 && (
                  <Card style={{ padding: 16 }}>
                    <SectionTitle right={openFamilyAog.length > 0 && <span style={{ fontSize: 12, color: C.red, fontWeight: 700 }}>{openFamilyAog.length} open</span>}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Flame size={13} color="#F0A050" /> AOG demand signal</span>
                    </SectionTitle>
                    <div style={{ fontSize: 12.5, color: C.sub }}>
                      <strong style={{ color: C.ink }}>{familyAogCases.length}</strong> AOG case{familyAogCases.length > 1 ? "s" : ""} logged on this type
                      {aogQuotedValue > 0 && <> · <strong style={{ color: C.teal }}>{aogQuotedValue}</strong> converted to quote</>}
                    </div>
                    <div style={{ fontSize: 11, color: C.faint, marginTop: 4 }}>Urgent need is real demand — cross-reference before the next campaign push.</div>
                  </Card>
                )}
              </div>
            </div>

            <Card style={{ overflowX: "auto", marginBottom: 14 }}>
              <table>
                <thead><tr><th>Operator</th><th>Tails</th><th>Variants / engines</th><th>Owner</th><th>Open pipeline</th><th>Status</th></tr></thead>
                <tbody>
                  {ops.length === 0 && <tr><td colSpan={6} style={{ color: C.faint, textAlign: "center", padding: 20 }}>No {def.label} operators in view.</td></tr>}
                  {ops.map(({ a, tails, types }) => {
                    const openV = openDeals.filter((d) => d.accountId === a.id).reduce((s, d) => s + dealValue(d), 0);
                    return (
                      <tr key={a.id}>
                        <td style={{ fontWeight: 600 }}>{a.name}<div style={{ fontSize: 10.5, color: C.faint }}>{a.country}</div></td>
                        <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{tails}</td>
                        <td style={{ fontSize: 12, color: C.sub }}>{types.map((t) => `${t.type}${t.engine ? ` (${t.engine})` : ""}`).join(", ")}</td>
                        <td style={{ fontSize: 13 }}>{userById(a.ownerId)?.name || "—"}</td>
                        <td style={{ fontVariantNumeric: "tabular-nums" }}>{openV ? fmt(openV) : <span style={{ color: C.faint }}>—</span>}</td>
                        <td>{engaged.has(a.id) ? <Tag color={C.green}>Engaged</Tag> : <Tag color={C.amber}>Opportunity</Tag>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>

            <Card style={{ overflowX: "auto" }}>
              <div style={{ padding: "12px 14px 0", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub }}>Applicable Banner catalogue — {def.label}</div>
              <table>
                <thead><tr><th>Part No.</th><th>Description</th><th>Line</th><th>ATA</th><th>PMA</th><th>List</th></tr></thead>
                <tbody>
                  {fitItems.map((p) => (
                    <tr key={p.id}>
                      <td style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700, whiteSpace: "nowrap" }}>{p.pn}</td>
                      <td>{p.name}</td>
                      <td style={{ fontSize: 12, color: C.sub, whiteSpace: "nowrap" }}>{PRODUCTS[p.productLine]?.short}</td>
                      <td style={{ fontVariantNumeric: "tabular-nums" }}>{p.ata ? p.ata : "Multi"}</td>
                      <td>{p.pma ? <Tag color={C.teal}>PMA</Tag> : <span style={{ color: C.faint }}>—</span>}</td>
                      <td style={{ fontVariantNumeric: "tabular-nums" }}>{p.listPrice > 0 ? fmt2(p.listPrice) : <span style={{ color: C.faint }}>POA</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        );
      })()}

      {sub === "registry" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <div style={{ fontSize: 13, color: C.sub }}>Tail-level registry — build it as BDs confirm registrations, MSNs and configurations.</div>
            {canEdit && <Btn onClick={() => onAddAircraft()}><Plus size={14} /> Add aircraft</Btn>}
          </div>
          <Card style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Operator</th><th>Type</th><th>Registration</th><th>MSN</th><th>Delivery</th><th>Engine</th><th>Status</th><th>Notes</th>{canEdit && <th></th>}</tr></thead>
              <tbody>
                {aircraft.length === 0 && <tr><td colSpan={9} style={{ color: C.faint, textAlign: "center", padding: 24 }}>Registry is empty in this view.</td></tr>}
                {aircraft.map((x) => (
                  <tr key={x.id}>
                    <td style={{ fontWeight: 600 }}>{acct(x.accountId)?.name || "—"}</td>
                    <td>{x.type}</td>
                    <td style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700 }}>{x.reg || "—"}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{x.msn || "—"}</td>
                    <td>{x.deliveryYear || "—"}</td>
                    <td style={{ fontSize: 13, color: C.sub }}>{x.engine || "—"}</td>
                    <td><Tag color={x.status === "Active" ? C.green : x.status === "Stored" ? C.faint : C.amber}>{x.status || "Active"}</Tag></td>
                    <td style={{ fontSize: 12, color: C.faint, maxWidth: 200 }}>{x.notes}</td>
                    {canEdit && (
                      <td style={{ whiteSpace: "nowrap" }}>
                        <IconBtn onClick={() => onEditAircraft(x)}><Pencil size={14} /></IconBtn>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {sub === "ata" && (
        <div>
          <div style={{ fontSize: 13, color: C.sub, marginBottom: 12 }}>ATA chapter reference mapped to Banner's portfolio. Repair Management covers components across chapters via the 400+ shop network.</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
            {ATA_CHAPTERS.map((c) => {
              const items = catalog.filter((p) => p.ata === c.ch);
              const covered = (c.banner || []).length > 0;
              const isOpen = ataOpen === c.ch;
              return (
                <div key={c.ch} style={{ background: C.surface, border: `1px solid ${C.line}`, borderLeft: `3px solid ${covered ? C.teal : C.line}`, borderRadius: 6, padding: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div><span style={{ fontWeight: 800, color: covered ? C.teal : C.faint, fontVariantNumeric: "tabular-nums" }}>ATA {c.ch}</span> <span style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</span></div>
                    {items.length > 0 && <button onClick={() => setAtaOpen(isOpen ? null : c.ch)} style={{ background: "none", border: "none", color: C.blue, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>{items.length} items {isOpen ? "▴" : "▾"}</button>}
                  </div>
                  <div style={{ fontSize: 11, color: covered ? C.sub : C.faint, marginTop: 3 }}>
                    {covered ? `Banner: ${c.banner.map((b) => PRODUCTS[b]?.short || b).join(", ")}` : "No dedicated line — Repair Mgmt on request"}
                  </div>
                  {isOpen && items.map((p) => (
                    <div key={p.id} style={{ fontSize: 11, marginTop: 5, paddingTop: 5, borderTop: `1px solid ${C.bg}` }}>
                      <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700 }}>{p.pn}</span> {p.name}{p.pma && <Tag color={C.teal}>PMA</Tag>}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {(sub === "parts" || sub === "pma") && (
        <div>
          {sub === "parts" && (
            <div style={{ position: "relative", marginBottom: 12, maxWidth: 420 }}>
              <Search size={14} style={{ position: "absolute", left: 10, top: 11, color: C.faint }} />
              <input style={{ ...inputStyle, paddingLeft: 32 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search PN, description, line, ATA, PMA…" />
            </div>
          )}
          {sub === "pma" && (
            <div style={{ fontSize: 13, color: C.sub, marginBottom: 12 }}>FAA-PMA / STC approved alternatives distributed by Banner — the lessor-friendly cost story. Vogt Aero: 130+ PMA/STC/OOP parts (full list on request from Vogt).</div>
          )}
          <Card style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Part No.</th><th>Description</th><th>Line</th><th>ATA</th><th>UOM</th><th>Lead</th><th>PMA</th><th>List</th></tr></thead>
              <tbody>
                {(sub === "pma" ? catalog.filter((p) => p.pma) : partsFiltered).map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700, whiteSpace: "nowrap" }}>{p.pn}</td>
                    <td>
                      {p.name}
                      {/* v63: Oshino harvest — surface the cross-reference and
                          applicability data right where a BD is searching. */}
                      {p.fits && <div style={{ fontSize: 10.5, color: C.teal, marginTop: 2 }}>Fits: {p.fits}</div>}
                      {p.alts && <div style={{ fontSize: 10.5, color: C.faint, marginTop: 2 }}>X-ref: {p.alts.split(";").slice(0, 6).map((a) => a.trim()).join(", ")}{p.alts.split(";").length > 6 ? ` +${p.alts.split(";").length - 6} more` : ""}</div>}
                      {p.moq ? <div style={{ fontSize: 10.5, color: C.faint, marginTop: 2 }}>MOQ {p.moq}{p.hts ? ` · HTS ${p.hts}` : ""}</div> : null}
                      {p.notes && <div style={{ fontSize: 10.5, color: C.amber, marginTop: 2 }}>{p.notes}</div>}
                    </td>
                    <td style={{ fontSize: 12, color: C.sub, whiteSpace: "nowrap" }}>{PRODUCTS[p.productLine]?.short}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{p.ata ? p.ata : "Multi"}</td>
                    <td style={{ fontSize: 12 }}>{p.unit}</td>
                    <td style={{ fontSize: 12, color: C.sub }}>{p.lead || "—"}</td>
                    <td>{p.pma ? <Tag color={C.teal}>PMA</Tag> : <span style={{ color: C.faint }}>—</span>}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{p.listPrice > 0 ? fmt2(p.listPrice) : <span style={{ color: C.faint }}>POA</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {sub === "oem" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
          {OEM_DIRECTORY.map((o) => (
            <Card key={o.name} style={{ padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Factory size={15} color={C.blue} />
                <div style={{ fontWeight: 700 }}>{o.name}</div>
              </div>
              <div style={{ fontSize: 11, color: C.teal, fontWeight: 700, marginTop: 3 }}>{o.role}</div>
              <div style={{ fontSize: 12, color: C.sub, marginTop: 4 }}>{o.scope}</div>
            </Card>
          ))}
        </div>
      )}

      {sub === "mro" && (
        <Card style={{ overflowX: "auto" }}>
          <table>
            <thead><tr><th>MRO</th><th>Base</th><th>Notes</th><th>CRM account</th><th>Owner</th></tr></thead>
            <tbody>
              {MRO_DIRECTORY.map((m) => {
                const a = m.accountId ? allAccounts.find((x) => x.id === m.accountId) : null;
                return (
                  <tr key={m.name}>
                    <td style={{ fontWeight: 600 }}><Wrench size={13} style={{ verticalAlign: "-2px", marginRight: 5, color: C.teal }} />{m.name}</td>
                    <td style={{ fontSize: 13 }}>{m.base}</td>
                    <td style={{ fontSize: 12, color: C.sub }}>{m.note}</td>
                    <td>{a ? <Tag color={tierColor[a.tier]}>{a.tier}</Tag> : <span style={{ color: C.faint, fontSize: 12 }}>Not in book</span>}</td>
                    <td style={{ fontSize: 13 }}>{a ? (userById(a.ownerId)?.name || "—") : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      {sub === "suppliers" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
          {SUPPLIER_CONTACTS.map((s, i) => (
            <Card key={i} style={{ padding: 14 }}>
              <div style={{ fontSize: 11, color: C.teal, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>{s.company}</div>
              <div style={{ fontWeight: 700, marginTop: 2 }}>{s.name}</div>
              <div style={{ fontSize: 12, color: C.sub }}>{s.title}</div>
              <div style={{ fontSize: 12, marginTop: 6 }}>{s.email && <div>{s.email}</div>}{s.phone && <div style={{ color: C.sub }}>{s.phone}</div>}</div>
            </Card>
          ))}
        </div>
      )}

      {sub === "industry" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
            <div style={{ fontSize: 12, color: C.faint, maxWidth: 560 }}>
              Relationships that don't belong to any customer account — OEM/industry executives, advisors, and competitive intelligence. Visible to the Area Director and executives only.
            </div>
            {isAdmin && <Btn onClick={onAddIndustry}><Plus size={14} /> Add contact</Btn>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 10 }}>
            {industryContacts.length === 0 && <div style={{ fontSize: 13, color: C.faint }}>No industry contacts recorded yet.</div>}
            {industryContacts.map((c) => (
              <Card key={c.id} style={{ padding: 14, borderLeft: `3px solid ${relColor[c.relationship] || C.faint}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: C.sub }}>{c.title}</div>
                    <div style={{ fontSize: 11.5, color: C.faint, marginTop: 1 }}>{c.company}</div>
                  </div>
                  <Tag color={relColor[c.relationship] || C.faint}>{c.relationship}</Tag>
                </div>
                {c.notes && <div style={{ fontSize: 12, color: C.sub, marginTop: 8, lineHeight: 1.5 }}>{c.notes}</div>}
                {isAdmin && (
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <IconBtn onClick={() => onEditIndustry(c)}><Pencil size={14} /></IconBtn>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {sub === "aog" && (
        <div>
          <div style={{ background: C.blueDeep, color: "#fff", borderRadius: 6, padding: "12px 16px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ fontWeight: 800, display: "flex", alignItems: "center", gap: 6 }}><Flame size={15} color="#F0A050" /> Banner AOG Desk — 24/7/365</div>
              <div style={{ fontSize: 12, color: "#BFD3E4", marginTop: 2 }}>sales@banner.aero · +1 (855) 822-6637 · Response commitment: immediate</div>
            </div>
            {canEdit && <Btn kind="amber" onClick={onAddAog}><Plus size={14} /> Log AOG case</Btn>}
          </div>
          <div style={{ fontSize: 12, color: C.sub, marginBottom: 10 }}>
            An AOG case can go straight to a quote — same CPQ, same Product Manager and discount approval chain, same PDF as every other quote. No separate path.
          </div>
          <Card style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Case</th><th>Operator</th><th>Aircraft</th><th>Part / need</th><th>Opened</th><th>Status</th><th>Opportunity</th><th>Quote</th>{canEdit && <th></th>}</tr></thead>
              <tbody>
                {aogCases.length === 0 && <tr><td colSpan={9} style={{ color: C.faint, textAlign: "center", padding: 24 }}>No AOG cases logged. May it stay that way — but when the call comes, log it here so response time is on record.</td></tr>}
                {[...aogCases].sort((x, y) => (x.status === "Closed") - (y.status === "Closed")).map((cse) => {
                  /* v49: once an AOG case has spawned an opportunity, show its
                     number + stage right here — AOG-linked deals are urgent
                     by definition, so a stale one (no touch in STALE_DAYS)
                     gets flagged for critical follow-up instead of quietly
                     aging in the Pipeline tab where nobody's looking. */
                  const opp = cse.oppId ? deals.find((d) => d.id === cse.oppId) : null;
                  const oppStale = opp && opp.stage !== "Won" && opp.stage !== "Lost" && opp.lastTouch && daysBetween(opp.lastTouch, today()) > STALE_DAYS;
                  return (
                  <tr key={cse.id} style={cse.status === "Open" ? { background: C.redBg } : undefined}>
                    <td style={{ fontWeight: 700 }}>{cse.number}<div style={{ fontSize: 10, color: C.faint }}>{cse.status !== "Closed" ? `${daysBetween(cse.openedAt, today())}d open` : `closed ${cse.closedAt}`}</div></td>
                    <td>{acct(cse.accountId)?.name || "—"}</td>
                    <td style={{ fontSize: 13 }}>{cse.acType}{cse.reg ? ` · ${cse.reg}` : ""}</td>
                    <td style={{ fontSize: 13 }}>{cse.need}</td>
                    <td style={{ fontSize: 12, color: C.sub }}>{cse.openedAt}</td>
                    <td>
                      {canEdit ? (
                        <select value={cse.status} onChange={(e) => setAogStatus(cse.id, e.target.value)} style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "4px 6px", borderColor: aogColor[cse.status], color: aogColor[cse.status], fontWeight: 700 }}>
                          {AOG_STATUSES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      ) : <Tag color={aogColor[cse.status]}>{cse.status}</Tag>}
                    </td>
                    <td>
                      {opp ? (
                        <div>
                          <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 11.5, fontWeight: 700, color: C.teal }}>{opp.oppNumber}</div>
                          <div style={{ fontSize: 10.5, color: C.sub }}>{opp.stage}</div>
                          {oppStale && (
                            <div style={{ fontSize: 10, color: C.red, fontWeight: 700, display: "flex", alignItems: "center", gap: 3, marginTop: 1 }}><AlertTriangle size={10} /> Follow up — {daysBetween(opp.lastTouch, today())}d idle</div>
                          )}
                        </div>
                      ) : <span style={{ color: C.faint, fontSize: 11 }}>—</span>}
                    </td>
                    <td>
                      {cse.quoteId ? (
                        <Tag color={C.teal}>Quote linked</Tag>
                      ) : canEdit ? (
                        <button onClick={() => onCreateQuoteFromAog(cse)} style={{ background: "none", border: `1px solid ${C.blue}`, color: C.blue, borderRadius: 4, padding: "3px 8px", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
                          Create quote
                        </button>
                      ) : <span style={{ color: C.faint, fontSize: 11 }}>—</span>}
                    </td>
                    {canEdit && (
                      <td style={{ whiteSpace: "nowrap" }}>
                        <IconBtn onClick={() => onEditAog(cse)}><Pencil size={14} /></IconBtn>
                      </td>
                    )}
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {sub === "heat" && (() => {
        const regions = [...new Set(accounts.map((a) => a.region))].filter(Boolean);
        const lines = Object.keys(PRODUCTS);
        const cell = {};
        let max = 1;
        openDeals.forEach((d) => {
          const r = acct(d.accountId)?.region;
          if (!r) return;
          (d.lines || []).forEach((l) => {
            const k = r + "|" + l.product;
            cell[k] = (cell[k] || 0) + (Number(l.value) || 0);
            if (cell[k] > max) max = cell[k];
          });
        });
        return (
          <div>
            <div style={{ fontSize: 13, color: C.sub, marginBottom: 12 }}>Open pipeline heat by territory × product line — where the money is, and where the white space is.</div>
            <Card style={{ overflowX: "auto", padding: 8 }}>
              <table>
                <thead><tr><th><Grid3X3 size={13} /></th>{lines.map((l) => <th key={l} style={{ textAlign: "center" }}>{PRODUCTS[l].short}</th>)}</tr></thead>
                <tbody>
                  {regions.map((r) => (
                    <tr key={r}>
                      <td style={{ fontWeight: 600, fontSize: 13, whiteSpace: "nowrap" }}>{r}</td>
                      {lines.map((l) => {
                        const v = cell[r + "|" + l] || 0;
                        const alpha = v ? 0.15 + 0.75 * (v / max) : 0;
                        return (
                          <td key={l} style={{ textAlign: "center", background: v ? `rgba(20,83,140,${alpha})` : C.bg, color: alpha > 0.5 ? "#fff" : C.ink, fontVariantNumeric: "tabular-nums", fontSize: 12, fontWeight: v ? 700 : 400, minWidth: 78 }}>
                            {v ? "$" + (v >= 1000 ? Math.round(v / 1000) + "k" : v) : "·"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <div style={{ fontSize: 11, color: C.faint, marginTop: 8 }}>Empty cells are white space — cross-reference with Fleet Intelligence gaps to pick the next campaign.</div>
          </div>
        );
      })()}
    </div>
  );
}

function AircraftForm({ item, preset, accounts, onSave, onClose }) {
  const [f, setF] = useState(item || { id: uid(), accountId: preset?.accountId || accounts[0]?.id || "", type: "", reg: "", msn: "", deliveryYear: "", engine: "", status: "Active", notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={item ? "Edit aircraft" : "Add aircraft"} onClose={onClose}>
      <Field label="Operator"><select style={inputStyle} value={f.accountId} onChange={set("accountId")}>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Type" flex><input style={inputStyle} value={f.type} onChange={set("type")} placeholder="e.g. B737-800" /></Field>
        <Field label="Registration" flex><input style={inputStyle} value={f.reg} onChange={set("reg")} placeholder="e.g. 5Y-KZA" /></Field>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="MSN" flex><input style={inputStyle} value={f.msn} onChange={set("msn")} /></Field>
        <Field label="Delivery year" flex><input style={inputStyle} value={f.deliveryYear} onChange={set("deliveryYear")} /></Field>
        <Field label="Engine" flex><input style={inputStyle} value={f.engine} onChange={set("engine")} placeholder="CFM56-7B" /></Field>
      </div>
      <Field label="Status"><select style={inputStyle} value={f.status} onChange={set("status")}><option>Active</option><option>Stored</option><option>On order</option><option>Retired</option></select></Field>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 50 }} value={f.notes} onChange={set("notes")} /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.type.trim() && onSave(f)}>Save aircraft</Btn>
      </div>
    </Modal>
  );
}

function IndustryContactForm({ item, onSave, onClose }) {
  const [f, setF] = useState(item || { id: uid(), name: "", title: "", company: "", relationship: "Business Contact", notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={item ? "Edit industry contact" : "Add industry contact"} onClose={onClose}>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Name" flex><input style={inputStyle} value={f.name} onChange={set("name")} /></Field>
        <Field label="Title" flex><input style={inputStyle} value={f.title} onChange={set("title")} /></Field>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Company" flex><input style={inputStyle} value={f.company} onChange={set("company")} placeholder="e.g. The Boeing Company" /></Field>
        <Field label="Relationship" flex>
          <select style={inputStyle} value={f.relationship} onChange={set("relationship")}>
            <option>Personal Contact</option>
            <option>Personal — Family Friend</option>
            <option>Business Contact</option>
            <option>Competitive Intel</option>
          </select>
        </Field>
      </div>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 80 }} value={f.notes} onChange={set("notes")} placeholder="Background, BD relevance, entry angle…" /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.name.trim() && onSave(f)}>Save contact</Btn>
      </div>
    </Modal>
  );
}

function AogForm({ item, accounts, me, onSave, onClose }) {
  const [f, setF] = useState(item || { id: uid(), number: `AOG-${today().replace(/-/g, "").slice(2)}-${Math.floor(Math.random() * 90 + 10)}`, accountId: accounts[0]?.id || "", acType: "", reg: "", need: "", status: "Open", openedAt: today(), closedAt: "", notes: "", quoteId: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={item ? `Edit ${f.number}` : `Log AOG case ${f.number}`} onClose={onClose}>
      <Field label="Operator"><select style={inputStyle} value={f.accountId} onChange={set("accountId")}>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Aircraft type" flex><input style={inputStyle} value={f.acType} onChange={set("acType")} placeholder="B737-800" /></Field>
        <Field label="Registration" flex><input style={inputStyle} value={f.reg} onChange={set("reg")} /></Field>
      </div>
      <Field label="Part / need"><input style={inputStyle} value={f.need} onChange={set("need")} placeholder="e.g. Sealed beam landing light — 2 off, ship NBO" /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.need.trim() && onSave(f)}>Save case</Btn>
      </div>
    </Modal>
  );
}

/* ---------------------------- Commissions -------------------------- */

function Commissions({ deals, users, me, isBD, isAdmin, canProcessPayouts, payouts, roleOf, onRecordPayout }) {
  const owners = users.filter((u) => OWNER_ROLES.includes(u.role) && (!isBD || u.id === me.id));
  const q = quarterOf(today());

  const rows = owners.map((o) => {
    const relevant = deals.filter((d) => d.ownerId === o.id || (d.agreement && d.agreement.assistBDId === o.id));
    const open = relevant.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
    const won = relevant.filter((d) => d.stage === "Won");
    const collected = won.filter((d) => d.collectedAt);
    const shareOf = (d) => commissionShare(d, o.id, roleOf);
    const maturedAll = collected.reduce((s, d) => s + shareOf(d), 0);
    const paid = payouts.filter((p) => p.ownerId === o.id).reduce((s, p) => s + (Number(p.amount) || 0), 0);
    return {
      o,
      pipeComm: open.reduce((s, d) => s + shareOf(d) * ((d.prob ?? STAGE_PROB[d.stage] ?? 0) / 100), 0),
      fcatComm: open.filter((d) => d.forecastCat === "Forecast").reduce((s, d) => s + shareOf(d), 0),
      pendingColl: won.filter((d) => !d.collectedAt).reduce((s, d) => s + shareOf(d), 0),
      maturedQ: collected.filter((d) => quarterOf(d.collectedAt) === q).reduce((s, d) => s + shareOf(d), 0),
      maturedAll, paid, payable: Math.max(0, maturedAll - paid),
      openCount: open.length, wonCount: won.length, collCount: collected.length,
    };
  }).sort((a, b) => b.pipeComm - a.pipeComm);

  /* Area Director's 1% territory override — every deal, whole territory. Not visible to BDs (compensation privacy). */
  const overrideRows = !isBD && (() => {
    const openAll = deals.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
    const wonAll = deals.filter((d) => d.stage === "Won");
    const collectedAll = wonAll.filter((d) => d.collectedAt);
    return {
      weighted: openAll.reduce((s, d) => s + dealOverrideCommission(d) * ((d.prob ?? STAGE_PROB[d.stage] ?? 0) / 100), 0),
      pending: wonAll.filter((d) => !d.collectedAt).reduce((s, d) => s + dealOverrideCommission(d), 0),
      maturedQ: collectedAll.filter((d) => quarterOf(d.collectedAt) === q).reduce((s, d) => s + dealOverrideCommission(d), 0),
      maturedAll: collectedAll.reduce((s, d) => s + dealOverrideCommission(d), 0),
    };
  })();

  return (
    <div>
      <div style={{ fontSize: 13, color: C.sub, marginBottom: 14 }}>
        <strong>Owner-based commission:</strong> Territory Managers earn {(BDM_RATE * 100).toFixed(0)}% of gross deal value on deals they own. The Area Director earns {(AD_DIRECT_RATE * 100).toFixed(0)}% direct on deals they personally register, plus a {(AD_OVERRIDE_RATE * 100).toFixed(0)}% override on every deal across the whole territory. <strong>Commission matures upon collection</strong> — accrued on Won, payable once the Area Director or Finance confirms the customer's payment was received. {isBD ? "You see your own statement only." : "Visible to Area Director and executives."}
      </div>

      {overrideRows && (
        <Card style={{ padding: 14, marginBottom: 16, borderLeft: `3px solid ${C.amber}` }}>
          <SectionTitle>Area Director territory override — {(AD_OVERRIDE_RATE * 100).toFixed(0)}% of every deal</SectionTitle>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginTop: 6 }}>
            <div><div style={{ fontSize: 18, fontWeight: 800 }}>{fmt(overrideRows.weighted)}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase" }}>Weighted pipeline</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 800, color: C.amber }}>{fmt(overrideRows.pending)}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase" }}>Accrued, awaiting collection</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 800, color: C.green }}>{fmt(overrideRows.maturedQ)}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase" }}>Matured — {q}</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 800, color: C.green }}>{fmt(overrideRows.maturedAll)}</div><div style={{ fontSize: 10.5, color: C.faint, textTransform: "uppercase" }}>Matured — all time</div></div>
          </div>
        </Card>
      )}

      <Card style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Owner</th><th>Open deals</th><th>Weighted pipeline</th><th>Forecast-category</th><th>Accrued — awaiting collection</th><th>Matured — {q}</th><th>Matured — all time</th><th>Paid to date</th><th>Payable now</th>{canProcessPayouts && <th></th>}</tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={10} style={{ color: C.faint, textAlign: "center", padding: 24 }}>No owners in view.</td></tr>}
            {rows.map((r) => (
              <tr key={r.o.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{r.o.name}</div>
                  <div style={{ fontSize: 11, color: C.faint }}>{r.o.role === "Area Director" ? "Direct only — override shown above" : (r.o.region || "All territories")}</div>
                </td>
                <td>{r.openCount}</td>
                <td style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(r.pipeComm)}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{fmt(r.fcatComm)}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.amber, fontWeight: 700 }}>{fmt(r.pendingColl)} <span style={{ color: C.faint, fontSize: 11, fontWeight: 400 }}>({r.wonCount - r.collCount} deals)</span></td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.green, fontWeight: 700 }}>{fmt(r.maturedQ)}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: C.green }}>{fmt(r.maturedAll)} <span style={{ color: C.faint, fontSize: 11 }}>({r.collCount} collected)</span></td>
                <td style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(r.paid)}</td>
                <td style={{ fontVariantNumeric: "tabular-nums", color: r.payable > 0 ? C.amber : C.faint, fontWeight: r.payable > 0 ? 700 : 400 }}>{fmt(r.payable)}</td>
                {canProcessPayouts && (
                  <td>{r.payable > 0 && <Btn small onClick={() => onRecordPayout(r.o, r.payable)}>Record payout</Btn>}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{ fontSize: 11, color: C.faint, marginTop: 10 }}>
        Weighted pipeline applies win probability; Forecast-category is the unweighted value of deals you would defend in a forecast call. Accrued commission becomes Matured on the date collection is confirmed. Cross-territory agreements split a deal's direct commission between the owning and assisting BD automatically. Payable = Matured minus payouts already recorded by Finance. All figures are indicative — the payroll calculation on actual collections remains authoritative.
      </div>
    </div>
  );
}

function MeetingNoteForm({ onSave, onClose }) {
  const [f, setF] = useState({ date: today(), venue: "", attendees: "", orgResponsibility: "", issues: "", leadershipNeeded: false, leadershipNote: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title="Meeting brief" onClose={onClose}>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 12 }}>Stage moved to Meeting Held — capture the brief while it's fresh.</div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Date" flex><input type="date" style={inputStyle} value={f.date} onChange={set("date")} /></Field>
        <Field label="Venue" flex><input style={inputStyle} value={f.venue} onChange={set("venue")} placeholder="e.g. KQ HQ, Nairobi" /></Field>
      </div>
      <Field label="Who was in attendance"><textarea style={{ ...inputStyle, minHeight: 45 }} value={f.attendees} onChange={set("attendees")} placeholder="Names & titles, both sides" /></Field>
      <Field label="Responsibility within our org"><input style={inputStyle} value={f.orgResponsibility} onChange={set("orgResponsibility")} placeholder="Who owns the follow-up" /></Field>
      <Field label="Issue(s) for discussion"><textarea style={{ ...inputStyle, minHeight: 55 }} value={f.issues} onChange={set("issues")} /></Field>
      <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "8px 0" }}>
        <input type="checkbox" checked={f.leadershipNeeded} onChange={(e) => setF({ ...f, leadershipNeeded: e.target.checked })} id="ldr" />
        <label htmlFor="ldr" style={{ fontSize: 13, fontWeight: 600 }}>Leadership involvement needed?</label>
      </div>
      {f.leadershipNeeded && <Field label="Detail"><input style={inputStyle} value={f.leadershipNote} onChange={set("leadershipNote")} placeholder="What's needed from leadership" /></Field>}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Skip</Btn>
        <Btn onClick={() => onSave(f)}>Save brief</Btn>
      </div>
    </Modal>
  );
}

function AgreementForm({ deal, bds, onSave, onClose }) {
  const otherBDs = bds.filter((b) => b.id !== deal?.ownerId);
  const [f, setF] = useState(deal?.agreement || { assistBDId: otherBDs[0]?.id || "", splitPct: 20, notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={`Cross-territory agreement — ${deal?.name || ""}`} onClose={onClose}>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 12 }}>Arranges a split of the deal owner's direct commission with an assisting BD from another territory. The Area Director's override is unaffected.</div>
      <Field label="Assisting BD">
        <select style={inputStyle} value={f.assistBDId} onChange={set("assistBDId")}>{otherBDs.map((b) => <option key={b.id} value={b.id}>{b.name}{b.region ? ` — ${b.region}` : ""}</option>)}</select>
      </Field>
      <Field label="Split to assisting BD (% of owner's direct commission)"><input type="number" min="0" max="100" style={inputStyle} value={f.splitPct} onChange={set("splitPct")} /></Field>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 50 }} value={f.notes} onChange={set("notes")} placeholder="e.g. Air Peace introduction sourced by Isaac, account owned by Zelealem" /></Field>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        {deal?.agreement && <Btn kind="danger" onClick={() => onSave(null)}>Remove agreement</Btn>}
        <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
          <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
          <Btn onClick={() => onSave({ assistBDId: f.assistBDId, splitPct: Number(f.splitPct) || 0, notes: f.notes, createdAt: today() })}>Save agreement</Btn>
        </div>
      </div>
    </Modal>
  );
}

function PayoutForm({ owner, defaultAmount, onSave, onClose }) {
  const [f, setF] = useState({ ownerId: owner.id, amount: Math.round(defaultAmount || 0), date: today(), note: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={`Record payout — ${owner.name}`} onClose={onClose}>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 12 }}>Logs commission paid out to staff. Reduces their outstanding payable in the statement.</div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Amount (USD)" flex><input type="number" style={inputStyle} value={f.amount} onChange={set("amount")} /></Field>
        <Field label="Date" flex><input type="date" style={inputStyle} value={f.date} onChange={set("date")} /></Field>
      </div>
      <Field label="Note"><input style={inputStyle} value={f.note} onChange={set("note")} placeholder="e.g. July payroll run" /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => onSave({ ...f, amount: Number(f.amount) || 0 })}>Save payout</Btn>
      </div>
    </Modal>
  );
}

function LostReasonForm({ onSave, onClose }) {
  const [reason, setReason] = useState("Price");
  const [note, setNote] = useState("");
  return (
    <Modal title="Why was this deal lost?" onClose={onClose}>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 12 }}>Capturing the reason feeds the win/loss analysis in Insights — thirty seconds now buys strategy later.</div>
      <Field label="Primary reason">
        <select style={inputStyle} value={reason} onChange={(e) => setReason(e.target.value)}>{LOSS_REASONS.map((r) => <option key={r}>{r}</option>)}</select>
      </Field>
      <Field label="Detail (optional)"><textarea style={{ ...inputStyle, minHeight: 50 }} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. OEM matched our price with 60-day terms" /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Skip</Btn>
        <Btn onClick={() => onSave(reason, note)}>Save reason</Btn>
      </div>
    </Modal>
  );
}

function RegForm({ account, onSave, onClose }) {
  const [f, setF] = useState(account.reg || { status: "Not started", submitted: "", expected: "", expiry: "", notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={`Vendor registration — ${account.name}`} onClose={onClose}>
      <Field label="Status">
        <select style={inputStyle} value={f.status} onChange={set("status")}>{REG_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Docs submitted" flex><input type="date" style={inputStyle} value={f.submitted} onChange={set("submitted")} /></Field>
        <Field label="Expected award" flex><input type="date" style={inputStyle} value={f.expected} onChange={set("expected")} /></Field>
      </div>
      <Field label="Approval expiry (if awarded)"><input type="date" style={inputStyle} value={f.expiry} onChange={set("expiry")} /></Field>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 55 }} value={f.notes} onChange={set("notes")} placeholder="e.g. Register Vogt PMA and Oshino under separate procurement committees" /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => onSave(f)}>Save registration</Btn>
      </div>
    </Modal>
  );
}

/* ------------------------------- Forms ----------------------------- */

function QuoteForm({ item, preset, accounts, deals, contacts, quotes, catalog, me, thresholds, termsMatrix, quoteCount, onSave, onClose }) {
  const year = new Date().getFullYear();
  const [f, setF] = useState(item || {
    id: uid(), number: `Q-${year}-${String(quoteCount + 1).padStart(3, "0")}`, accountId: preset?.accountId || accounts[0]?.id || "", oppId: preset?.oppId || "", ownerId: me.id,
    lines: [{ itemId: catalog[0]?.id || "", qty: 1, unitPrice: catalog[0]?.listPrice || 0, cond: "NE", leadTime: catalog[0]?.lead || "" }],
    /* v48: AOG-originated quotes prefill customerRef/notes from the AOG
       case and default the RFQ date to today — AOG doesn't sit in an
       inbox, the RFQ IS the phone call. aogCaseId travels through so
       upsert() can link the saved quote back to its originating case. */
    discountPct: 0, paymentTerms: "Cash on Order", incoterm: "EXW Hollywood, FL", attention: "", customerRef: preset?.customerRef || "", status: "Draft", chain: [], approvals: [], createdAt: today(), rfqDate: preset?.aogCaseId ? today() : "", sentAt: "", notes: preset?.notes || "", aogCaseId: preset?.aogCaseId || "",
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const itemById = (id) => catalog.find((p) => p.id === id);

  const tierPrice = (it, qty) => (it?.bulkQty && Number(qty) >= it.bulkQty && it.bulkPrice) ? it.bulkPrice : (it?.listPrice ?? 0);
  const setLine = (i, k, v) => {
    setF({
      ...f,
      lines: f.lines.map((l, idx) => {
        if (idx !== i) return l;
        const next = { ...l, [k]: v };
        if (k === "itemId") {
          const it = itemById(v);
          next.unitPrice = tierPrice(it, next.qty);
          next.leadTime = it?.lead || next.leadTime || "";
        }
        if (k === "qty") {
          const it = itemById(next.itemId);
          // pricing engine: snap to the correct tier unless the rep typed a custom price
          const standard = [it?.listPrice, it?.bulkPrice].filter((x) => x !== undefined);
          if (it && (standard.includes(Number(l.unitPrice)) || Number(l.unitPrice) === 0)) {
            next.unitPrice = tierPrice(it, v);
          }
        }
        return next;
      }),
    });
  };
  const addLine = () => setF({ ...f, lines: [...f.lines, { itemId: catalog[0]?.id || "", qty: 1, unitPrice: catalog[0]?.listPrice || 0, cond: "NE", leadTime: catalog[0]?.lead || "" }] });
  const delLine = (i) => setF({ ...f, lines: f.lines.filter((_, idx) => idx !== i) });

  const sub = quoteSubtotal(f);
  const pct = Number(f.discountPct) || 0;
  const net = sub * (1 - pct / 100);
  const term = f.paymentTerms || "Cash on Order";
  const chain = fullChainForQuote(f.lines || [], catalog, pct, term, thresholds, termsMatrix);
  const dD = discountDepth(pct, thresholds);
  const tD = termsDepth(term, termsMatrix);
  const accountDeals = deals.filter((d) => d.accountId === f.accountId && d.stage !== "Won" && d.stage !== "Lost");
  const pastOrders = (quotes || []).filter((q) => q.accountId === f.accountId && q.status === "Accepted" && q.id !== f.id).sort((a, b) => (b.sentAt || b.createdAt).localeCompare(a.sentAt || a.createdAt));
  const useAsTemplate = (pq) => setF({ ...f, lines: pq.lines.map((l) => ({ ...l })), notes: f.notes ? f.notes : `Repeat order — referencing ${pq.number}.` });

  return (
    <Modal title={item ? `Edit quote ${f.number}` : `New quote ${f.number}`} onClose={onClose} wide>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Account" flex>
          <select style={inputStyle} value={f.accountId} onChange={(e) => setF({ ...f, accountId: e.target.value, oppId: "" })}>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
        </Field>
        <Field label="Opportunity *" flex>
          {/* v39 discipline: a quote must be tied to an opportunity. Opportunities
              come from a converted Qualified lead OR are created fresh in Pipeline.
              This selector is required — the empty option is deliberately labelled
              so the BDM sees the enforcement explicitly. */}
          <select style={{ ...inputStyle, borderColor: f.oppId ? C.line : C.red }} value={f.oppId} onChange={set("oppId")}>
            <option value="">— Select opportunity (required) —</option>
            {accountDeals.map((d) => <option key={d.id} value={d.id}>{d.name}{d.stage ? ` · ${d.stage}` : ""}</option>)}
          </select>
          {accountDeals.length === 0 && (
            <div style={{ fontSize: 10.5, color: C.red, marginTop: 3, lineHeight: 1.45 }}>
              No opportunities on this account. Create one in <strong>Pipeline → New opportunity</strong>, or convert a <strong>Qualified lead</strong> from the Leads tab.
            </div>
          )}
          {accountDeals.length > 0 && !f.oppId && (
            <div style={{ fontSize: 10.5, color: C.red, marginTop: 3 }}>Every quote must be tied to an opportunity.</div>
          )}
        </Field>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Attention (contact)" flex>
          <select style={inputStyle} value={f.attention || ""} onChange={set("attention")}>
            <option value="">—</option>
            {(contacts || []).filter((c) => c.accountId === f.accountId).map((c) => <option key={c.id} value={c.name}>{c.name}{c.title ? ` — ${c.title}` : ""}</option>)}
          </select>
        </Field>
        <Field label="Customer ref / RFQ no." flex><input style={inputStyle} value={f.customerRef || ""} onChange={set("customerRef")} placeholder="e.g. KQ-RFQ-2026-0412" /></Field>
        <Field label="Delivery (Incoterms 2020)" flex>
          <select style={inputStyle} value={f.incoterm || INCOTERMS[0]} onChange={set("incoterm")}>{INCOTERMS.map((t) => <option key={t}>{t}</option>)}</select>
        </Field>
      </div>

      {pastOrders.length > 0 && (
        <div style={{ background: C.bg, border: `1px solid ${C.line}`, borderRadius: 4, padding: "10px 12px", marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 6 }}>Past orders for this account — reference for repeat business</div>
          {pastOrders.slice(0, 4).map((pq) => (
            <div key={pq.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, padding: "4px 0", borderBottom: `1px solid ${C.surface}` }}>
              <div>
                <strong>{pq.number}</strong> · {pq.sentAt || pq.createdAt} · {pq.lines.length} line{pq.lines.length > 1 ? "s" : ""} · {fmt(quoteNet(pq))}
                <span style={{ color: C.faint }}> — {pq.lines.map((l) => catalog.find((p) => p.id === l.itemId)?.name).filter(Boolean).slice(0, 2).join(", ")}{pq.lines.length > 2 ? "…" : ""}</span>
              </div>
              <button onClick={() => useAsTemplate(pq)} style={{ background: "none", border: `1px solid ${C.teal}`, color: C.teal, borderRadius: 4, padding: "3px 8px", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Use as template</button>
            </div>
          ))}
        </div>
      )}

      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 6 }}>Line items (from catalog)</div>
      {f.lines.map((l, i) => {
        const it = itemById(l.itemId);
        return (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center", flexWrap: "wrap" }}>
            <select style={{ ...inputStyle, flex: "3 1 220px" }} value={l.itemId} onChange={(e) => setLine(i, "itemId", e.target.value)}>
              {Object.keys(PRODUCTS).map((line) => (
                <optgroup key={line} label={line}>
                  {catalog.filter((p) => p.productLine === line).map((p) => <option key={p.id} value={p.id}>{p.pn ? `[${p.pn}] ` : ""}{p.name} — {p.listPrice > 0 ? fmt2(p.listPrice) : "POA"}</option>)}
                </optgroup>
              ))}
            </select>
            <select style={{ ...inputStyle, flex: "0 1 70px" }} value={l.cond || "NE"} onChange={(e) => setLine(i, "cond", e.target.value)} title="Condition code">
              {COND_CODES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input type="number" min="1" style={{ ...inputStyle, flex: "1 1 60px" }} value={l.qty} onChange={(e) => setLine(i, "qty", e.target.value)} placeholder="Qty" />
            <input style={{ ...inputStyle, flex: "1 1 85px" }} value={l.leadTime || ""} onChange={(e) => setLine(i, "leadTime", e.target.value)} placeholder="Lead time" title="Lead time" />
            <input type="number" step="0.01" style={{ ...inputStyle, flex: "1 1 95px" }} value={l.unitPrice} onChange={(e) => setLine(i, "unitPrice", e.target.value)} placeholder="Unit $" />
            <div style={{ width: 85, fontSize: 13, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmt((Number(l.qty) || 0) * (Number(l.unitPrice) || 0))}</div>
            {f.lines.length > 1 && <IconBtn onClick={() => delLine(i)} color={C.red}><Trash2 size={14} /></IconBtn>}
            {it?.bulkQty && (
              <div style={{ width: "100%", fontSize: 11, color: Number(l.qty) >= it.bulkQty ? C.green : C.sub, fontWeight: Number(l.qty) >= it.bulkQty ? 600 : 400 }}>
                Volume tier: {fmt2(it.bulkPrice)} at {it.bulkQty}+ units{Number(l.qty) >= it.bulkQty ? " — applied automatically" : ""}
              </div>
            )}
            {it && it.listPrice > 0 && Number(l.unitPrice) !== it.listPrice && Number(l.unitPrice) !== it.bulkPrice && <div style={{ width: "100%", fontSize: 11, color: C.amber }}>Unit price differs from list ({fmt2(it.listPrice)}{it.bulkQty ? ` / ${fmt2(it.bulkPrice)} @${it.bulkQty}+` : ""}). Use the discount field for approved discounting; line price changes bypass the workflow.</div>}
          </div>
        );
      })}
      <button onClick={addLine} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", padding: 0, fontFamily: "inherit", marginBottom: 12 }}>+ Add line</button>

      {[...new Set(f.lines.map((l) => itemById(l.itemId)?.productLine).filter(Boolean))].map((pl) => GUIDANCE[pl] && (
        <div key={pl} style={{ background: C.greenBg, borderRadius: 4, padding: "8px 10px", fontSize: 12, color: C.ink, marginBottom: 8 }}>
          <strong style={{ color: C.green }}>Guided selling — {pl}:</strong> {GUIDANCE[pl]}
        </div>
      ))}

      <div style={{ display: "flex", gap: 10, alignItems: "flex-end", flexWrap: "wrap" }}>
        <Field label="Discount (%)">
          <input type="number" min="0" max="60" style={{ ...inputStyle, width: 100 }} value={f.discountPct} onChange={set("discountPct")} />
        </Field>
        <Field label="Payment terms">
          <select style={{ ...inputStyle, width: 170 }} value={term} onChange={set("paymentTerms")}>
            {PAYMENT_TERMS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="RFQ received (mandatory)">
          <input type="date" required style={{ ...inputStyle, width: 150, borderColor: f.rfqDate ? C.line : C.red }} value={f.rfqDate || ""} onChange={set("rfqDate")} />
          {!f.rfqDate && <div style={{ fontSize: 10.5, color: C.red, marginTop: 3 }}>Required before this quote can be submitted for approval.</div>}
        </Field>
        <div style={{ marginBottom: 12, fontSize: 13 }}>
          Subtotal <strong>{fmt(sub)}</strong> · Discount −{fmt(sub - net)} · Net <strong style={{ fontSize: 15 }}>{fmt(net)}</strong>
        </div>
      </div>

      <div style={{ background: C.bg, borderRadius: 4, padding: "10px 12px", marginBottom: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 6 }}>Approval required</div>
        <div style={{ fontSize: 12, color: C.sub, marginBottom: 6 }}>
          Discount {pct}%: {dD === 0 ? "no approval" : `through ${APPROVAL_LEVELS[dD - 1].role}`} · Terms "{term}": {tD === 0 ? "no approval" : `through ${APPROVAL_LEVELS[tD - 1].role}`} — deepest requirement sets the chain.
        </div>
        {chain.length === 0 ? (
          <div style={{ fontSize: 13, color: C.green, fontWeight: 600 }}><Check size={13} style={{ verticalAlign: "-2px" }} /> Within standard discretion — auto-approves on submit.</div>
        ) : (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            {chain.map((role, i) => (
              <span key={role} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                {i > 0 && <span style={{ color: C.faint }}>→</span>}
                <Tag color={roleColorMap[role]}>{role}</Tag>
              </span>
            ))}
          </div>
        )}
      </div>

      <Field label="Notes / justification for approvers"><textarea style={{ ...inputStyle, minHeight: 55 }} value={f.notes} onChange={set("notes")} placeholder="e.g. Volume commitment; matches competitor offer at Ethiopian MRO" /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => {
          if (!f.oppId) { alert("A quote must be tied to an opportunity. Pick one from the Opportunity dropdown, or create one first in Pipeline (from a Qualified lead or fresh)."); return; }
          if (!f.rfqDate) { alert("RFQ received date is mandatory."); return; }
          if (f.lines.length) onSave({ ...f, discountPct: pct, lines: f.lines.map((l) => ({ ...l, qty: Number(l.qty) || 0, unitPrice: Number(l.unitPrice) || 0 })) });
        }}>Save draft</Btn>
      </div>
      <div style={{ fontSize: 11, color: C.faint, marginTop: 8 }}>Saved as Draft — submit it from the Quotes table to start the approval chain.</div>
    </Modal>
  );
}

function ProductForm({ item, canEditPriceList, priceOwnerName, onSave, onClose }) {
  const [f, setF] = useState(item || { id: uid(), productLine: "Oshino Lamps", pn: "", name: "", unit: "EA", listPrice: 0, lead: "", alts: "", fits: "", moq: "", hts: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={item ? "Edit catalog item" : "New catalog item"} onClose={onClose}>
      <Field label="Product line"><select style={inputStyle} value={f.productLine} onChange={set("productLine")}>{Object.keys(PRODUCTS).map((p) => <option key={p}>{p}</option>)}</select></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Manufacturer part number" flex><input style={inputStyle} value={f.pn || ""} onChange={set("pn")} placeholder="e.g. VA-2540-T01" /></Field>
        <Field label="UOM" flex><input style={inputStyle} value={f.unit} onChange={set("unit")} placeholder="EA / KIT / EVT" /></Field>
      </div>
      <Field label="Description"><input style={inputStyle} value={f.name} onChange={set("name")} placeholder="e.g. Hot Water Tank Assy (OEM 8921110G5)" /></Field>
      {/* v64: cross-reference + applicability, first-class fields matching
          the Oshino master DB structure. Semicolon-separated, both feed
          the Parts Finder search haystack. */}
      <Field label="Cross-reference PNs (semicolon-separated)"><textarea style={{ ...inputStyle, minHeight: 52 }} value={f.alts || ""} onChange={set("alts")} placeholder="e.g. GE327; WL-327; AML327; SYL327" /></Field>
      <Field label="Fits aircraft (semicolon-separated)"><input style={inputStyle} value={f.fits || ""} onChange={set("fits")} placeholder="e.g. A320 Series; B737NG; Q400" /></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="MOQ" flex><input type="number" style={inputStyle} value={f.moq || ""} onChange={set("moq")} placeholder="e.g. 10" /></Field>
        <Field label="HTS code" flex><input style={inputStyle} value={f.hts || ""} onChange={set("hts")} placeholder="e.g. 8539.29.30.60" /></Field>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Standard lead time" flex><input style={inputStyle} value={f.lead || ""} onChange={set("lead")} placeholder="Stock / 2-3 wks / Per T/A" /></Field>
        <Field label="List price (USD)" flex>
          <input type="number" step="0.01" style={{ ...inputStyle, opacity: canEditPriceList ? 1 : 0.55 }} value={f.listPrice} onChange={set("listPrice")} disabled={!canEditPriceList} />
          {!canEditPriceList && <div style={{ fontSize: 10.5, color: C.amber, marginTop: 3 }}>Prices are maintained by {priceOwnerName} only — this field is locked and any submitted value is ignored on save.</div>}
        </Field>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.name.trim() && onSave({ ...f, listPrice: Number(f.listPrice) || 0, moq: f.moq ? Number(f.moq) || "" : "" })}>Save item</Btn>
      </div>
    </Modal>
  );
}

/* v62: void an opportunity — the replacement for deleting one. Requires
   a non-empty reason; the record stays forever, just marked and logged. */
function VoidDealModal({ deal, acct, onVoid, onClose }) {
  const [reason, setReason] = useState("");
  return (
    <Modal title="Void opportunity" onClose={onClose}>
      <div style={{ fontSize: 13, marginBottom: 10 }}>
        <strong>{deal.oppNumber}</strong> — {deal.name}
        <div style={{ fontSize: 12, color: C.faint, marginTop: 2 }}>{acct(deal.accountId)?.name || "—"}</div>
      </div>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 8 }}>
        This does not delete anything — the opportunity stays in the record, just marked voided and hidden from the working Pipeline view. A reason is required and this action is logged.
      </div>
      <Field label="Reason (required)">
        <textarea style={{ ...inputStyle, minHeight: 70 }} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Duplicate entry, created in error, customer never actually inquired…" autoFocus />
      </Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn kind="danger" onClick={() => onVoid(deal.id, reason)} disabled={!reason.trim()}>Void opportunity</Btn>
      </div>
    </Modal>
  );
}

function DealForm({ item, deals, accounts, owners, me, lockOwner, roleOf, stageProb, onSave, onClose }) {
  const [f, setF] = useState(item || {
    id: uid(), oppNumber: genOppNumber(deals), name: "", accountId: accounts[0]?.id || "", ownerId: me.id,
    lines: [{ product: "Oshino Lamps", value: 0 }],
    stage: "Prospect", prob: 10, forecastCat: "Pipeline", closeDate: "", notes: "", createdAt: today(), closedAt: "",
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setStageLocal = (e) => {
    const stage = e.target.value;
    setF({ ...f, stage, prob: stageProb?.[stage] ?? STAGE_PROB[stage] ?? f.prob, forecastCat: STAGE_FCAT[stage] || f.forecastCat, closedAt: (stage === "Won" || stage === "Lost") ? (f.closedAt || today()) : "" });
  };
  const setLine = (i, k, v) => setF({ ...f, lines: f.lines.map((l, idx) => (idx === i ? { ...l, [k]: v } : l)) });
  const addLine = () => setF({ ...f, lines: [...f.lines, { product: "Oshino Lamps", value: 0 }] });
  const delLine = (i) => setF({ ...f, lines: f.lines.filter((_, idx) => idx !== i) });
  const total = f.lines.reduce((s, l) => s + (Number(l.value) || 0), 0);
  const ownerRole = (roleOf && roleOf(f.ownerId)) || "Territory Manager (BD)";
  const directRate = ownerRole === "Area Director" ? AD_DIRECT_RATE : BDM_RATE;
  const comm = total * directRate;
  const override = total * AD_OVERRIDE_RATE;

  return (
    <Modal title={item ? `Edit opportunity — ${f.oppNumber || ""}` : `New opportunity — ${f.oppNumber}`} onClose={onClose} wide>
      <Field label="Opportunity name"><input style={inputStyle} value={f.name} onChange={set("name")} placeholder="e.g. PMA parts evaluation" /></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Account" flex>
          <select style={inputStyle} value={f.accountId} onChange={set("accountId")}>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
        </Field>
        <Field label="Owner" flex>
          <select style={inputStyle} value={f.ownerId} onChange={set("ownerId")} disabled={lockOwner}>{owners.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
        </Field>
      </div>

      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 6 }}>Revenue lines</div>
      {f.lines.map((l, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
          <select style={{ ...inputStyle, flex: 2 }} value={l.product} onChange={(e) => setLine(i, "product", e.target.value)}>
            {Object.keys(PRODUCTS).map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <input type="number" style={{ ...inputStyle, flex: 1 }} value={l.value} onChange={(e) => setLine(i, "value", e.target.value)} placeholder="USD" />
          {f.lines.length > 1 && <IconBtn onClick={() => delLine(i)} color={C.red}><Trash2 size={14} /></IconBtn>}
        </div>
      ))}
      <button onClick={addLine} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", padding: 0, fontFamily: "inherit", marginBottom: 10 }}>+ Add product line</button>
      <div style={{ fontSize: 12, color: C.teal, marginBottom: 12 }}>
        Total {fmt(total)} · {ownerRole} direct commission ({(directRate * 100).toFixed(0)}%) <strong>{fmt(comm)}</strong>
        {ownerRole !== "Area Director" && <span style={{ color: C.faint }}> · +1% Area Director territory override {fmt(override)}</span>}
        {f.agreement?.assistBDId && <span style={{ color: C.amber }}> · Cross-territory split active — see Pipeline</span>}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Stage" flex>
          <select style={inputStyle} value={f.stage} onChange={setStageLocal}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select>
        </Field>
        <Field label="Win %" flex><input type="number" min="0" max="100" style={inputStyle} value={f.prob} onChange={(e) => setF({ ...f, prob: Number(e.target.value) })} /></Field>
        <Field label="Forecast category" flex>
          <select style={inputStyle} value={f.forecastCat} onChange={set("forecastCat")}>{FORECAST_CATS.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Target close" flex><input type="date" style={inputStyle} value={f.closeDate} onChange={set("closeDate")} /></Field>
        <Field label="Created" flex><input type="date" style={inputStyle} value={f.createdAt} onChange={set("createdAt")} /></Field>
      </div>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 60 }} value={f.notes} onChange={set("notes")} /></Field>
      {(f.meetingNotes || []).length > 0 && (
        <div style={{ marginTop: 4, marginBottom: 4 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginBottom: 6 }}>Meeting brief history</div>
          {f.meetingNotes.map((n, i) => (
            <div key={i} style={{ fontSize: 12, background: C.bg, borderRadius: 4, padding: "8px 10px", marginBottom: 6 }}>
              <strong>{n.date}</strong> · {n.venue} — Attendees: {n.attendees} · Owner: {n.orgResponsibility}
              <div style={{ color: C.sub, marginTop: 2 }}>Issue: {n.issues}</div>
              {n.leadershipNeeded && <div style={{ color: C.amber, fontWeight: 700, marginTop: 2 }}>⚠ Leadership involvement requested</div>}
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.name.trim() && onSave({ ...f, lines: f.lines.map((l) => ({ ...l, value: Number(l.value) || 0 })) })}>Save opportunity</Btn>
      </div>
    </Modal>
  );
}

function LeadForm({ item, accounts, contacts, onSave, onClose }) {
  const [f, setF] = useState(item || { id: uid(), accountId: accounts[0]?.id || "", contactId: "", contactName: "", title: "", source: "Referral", product: "Oshino Lamps", est: 0, status: "Unqualified", rank: "Warm", notes: "", createdAt: today() });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const acctContacts = contacts.filter((c) => c.accountId === f.accountId);
  const selectedAccount = accounts.find((a) => a.id === f.accountId);
  return (
    <Modal title={item ? "Edit lead" : "New lead"} onClose={onClose}>
      <Field label="Airline / company">
        <select style={inputStyle} value={f.accountId} onChange={(e) => setF({ ...f, accountId: e.target.value, contactId: "" })}>
          {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
      </Field>
      <div style={{ fontSize: 11, color: C.faint, marginTop: -8, marginBottom: 10 }}>
        Don't see the airline? Only the Area Director can add a new account — ask them to create it first, then log this lead against it.{selectedAccount ? ` Region: ${selectedAccount.region}.` : ""}
      </div>
      <Field label="Contact">
        <select style={inputStyle} value={f.contactId} onChange={set("contactId")}>
          <option value="">— New / not listed (type below) —</option>
          {acctContacts.map((c) => <option key={c.id} value={c.id}>{c.name}{c.title ? ` — ${c.title}` : ""}</option>)}
        </select>
      </Field>
      {!f.contactId && (
        <div style={{ display: "flex", gap: 10 }}>
          <Field label="New contact name" flex><input style={inputStyle} value={f.contactName} onChange={set("contactName")} /></Field>
          <Field label="Title" flex><input style={inputStyle} value={f.title} onChange={set("title")} /></Field>
        </div>
      )}
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Source" flex><select style={inputStyle} value={f.source} onChange={set("source")}>{LEAD_SOURCES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Rank" flex><select style={inputStyle} value={f.rank || "Warm"} onChange={set("rank")}>{LEAD_RANKS.map((r) => <option key={r}>{r}</option>)}</select></Field>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Product interest" flex><select style={inputStyle} value={f.product} onChange={set("product")}>{Object.keys(PRODUCTS).map((p) => <option key={p}>{p}</option>)}</select></Field>
        <Field label="Est. value (USD)" flex><input type="number" style={inputStyle} value={f.est} onChange={set("est")} /></Field>
      </div>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 50 }} value={f.notes} onChange={set("notes")} /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.accountId && onSave({ ...f, est: Number(f.est) || 0 })}>Save lead</Btn>
      </div>
    </Modal>
  );
}

function AccountForm({ item, owners, me, lockOwner, onSave, onClose }) {
  const [f, setF] = useState(item || { id: uid(), name: "", tier: "Tier 2", region: "East Africa", country: "", ownerId: me.id, notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={item ? "Edit account" : "New account"} onClose={onClose}>
      <Field label="Airline / organisation"><input style={inputStyle} value={f.name} onChange={set("name")} /></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Tier" flex><select style={inputStyle} value={f.tier} onChange={set("tier")}>{TIERS.map((t) => <option key={t}>{t}</option>)}</select></Field>
        <Field label="Region" flex>
          <select style={inputStyle} value={f.region} onChange={set("region")}>{REGIONS.map((r) => <option key={r}>{r}</option>)}</select>
        </Field>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Country" flex><input style={inputStyle} value={f.country} onChange={set("country")} /></Field>
        <Field label="Owner" flex><select style={inputStyle} value={f.ownerId} onChange={set("ownerId")} disabled={lockOwner}>{owners.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></Field>
      </div>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 60 }} value={f.notes} onChange={set("notes")} /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.name.trim() && onSave(f)}>Save account</Btn>
      </div>
    </Modal>
  );
}

function ContactForm({ item, accounts, onSave, onClose }) {
  const [f, setF] = useState(item || { id: uid(), name: "", title: "", accountId: accounts[0]?.id || "", email: "", phone: "", notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={item ? "Edit contact" : "New contact"} onClose={onClose}>
      <Field label="Name"><input style={inputStyle} value={f.name} onChange={set("name")} /></Field>
      <Field label="Title"><input style={inputStyle} value={f.title} onChange={set("title")} /></Field>
      <Field label="Account"><select style={inputStyle} value={f.accountId} onChange={set("accountId")}>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Email" flex><input style={inputStyle} value={f.email} onChange={set("email")} /></Field>
        <Field label="Phone" flex><input style={inputStyle} value={f.phone} onChange={set("phone")} /></Field>
      </div>
      <Field label="Notes"><textarea style={{ ...inputStyle, minHeight: 50 }} value={f.notes} onChange={set("notes")} /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.name.trim() && onSave(f)}>Save contact</Btn>
      </div>
    </Modal>
  );
}

function ActivityForm({ accounts, onSave, onClose }) {
  const [f, setF] = useState({ id: uid(), text: "", accountId: "", due: "", done: false });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title="New action" onClose={onClose}>
      <Field label="What needs doing"><input style={inputStyle} value={f.text} onChange={set("text")} placeholder="e.g. Follow up on RFQ with Jambojet" /></Field>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Linked account (optional)" flex>
          <select style={inputStyle} value={f.accountId} onChange={set("accountId")}>
            <option value="">None</option>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </Field>
        <Field label="Due date" flex><input type="date" style={inputStyle} value={f.due} onChange={set("due")} /></Field>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.text.trim() && onSave(f)}>Save action</Btn>
      </div>
    </Modal>
  );
}

function InteractionForm({ account, onSave, onClose }) {
  const [f, setF] = useState({ id: uid(), accountId: account.id, type: "Call", date: today(), summary: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal title={`Log touch — ${account.name}`} onClose={onClose}>
      <div style={{ display: "flex", gap: 10 }}>
        <Field label="Type" flex><select style={inputStyle} value={f.type} onChange={set("type")}>{INTERACTION_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
        <Field label="Date" flex><input type="date" style={inputStyle} value={f.date} onChange={set("date")} /></Field>
      </div>
      <Field label="Summary"><textarea style={{ ...inputStyle, minHeight: 60 }} value={f.summary} onChange={set("summary")} placeholder="e.g. Call with CTO — asked for Oshino cross-reference list" /></Field>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn kind="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => f.summary.trim() && onSave(f)}>Log it</Btn>
      </div>
    </Modal>
  );
}

function UsersForm({ users, me, isAdmin, canManageUsers, auditLog = [], onSave, onClose }) {
  const [list, setList] = useState(users);
  /* v62: pendingAudit accumulates deactivate/reactivate entries made
     during this session, saved alongside the user list in one commit. */
  const [pendingAudit, setPendingAudit] = useState([]);
  const [reasonFor, setReasonFor] = useState(null); // userId currently showing a deactivate-reason box
  const [reasonText, setReasonText] = useState("");
  const [showLog, setShowLog] = useState(false);
  const blank = { name: "", email: "", role: "Territory Manager (BD)", region: "East Africa", reportsTo: list.find((u) => u.role === "Area Director")?.id || "" };
  const [draft, setDraft] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const admin = list.find((u) => u.role === "Area Director");
  /* HR Admin can create users and deactivate/reactivate them, but role,
     region, and reporting-line changes on an EXISTING user are an
     org-design decision reserved for the Area Director. HR can still
     set the initial role when onboarding someone new. */
  const hrOnly = canManageUsers && !isAdmin;
  const lockRoleFields = hrOnly && !!editingId;

  const startEdit = (u) => { setEditingId(u.id); setDraft({ name: u.name, email: u.email || "", role: u.role, region: u.region || "", reportsTo: u.reportsTo || "", pin: u.pin || "1234" }); };
  const cancelEdit = () => { setEditingId(null); setDraft(blank); };

  const save = () => {
    if (!draft.name.trim()) return;
    const email = draft.email.trim() || emailOf(draft.name);
    const region = draft.role === "Territory Manager (BD)" ? draft.region : "";
    const pin = /^\d{4}$/.test(draft.pin) ? draft.pin : "1234";
    if (editingId) {
      setList(list.map((u) => (u.id === editingId ? { ...u, name: draft.name.trim(), email, role: draft.role, region, reportsTo: draft.role === "Area Director" ? "" : draft.reportsTo, pin } : u)));
    } else {
      setList([...list, { id: uid(), name: draft.name.trim(), email, role: draft.role, region, reportsTo: draft.role === "Area Director" ? "" : draft.reportsTo, pin, active: true }]);
    }
    cancelEdit();
  };

  /* v62: users are DEACTIVATED, never deleted — no data they own is
     touched. A reason is required and every action is logged. */
  const confirmDeactivate = (u) => {
    if (!reasonText.trim()) return;
    setList(list.map((x) => (x.id === u.id ? { ...x, active: false } : x)));
    setPendingAudit([...pendingAudit, { id: uid(), at: new Date().toISOString(), action: "deactivate", targetType: "user", targetId: u.id, targetLabel: u.name, reason: reasonText.trim(), actorId: me.id, actorName: me.name }]);
    setReasonFor(null); setReasonText("");
  };
  const reactivate = (u) => {
    setList(list.map((x) => (x.id === u.id ? { ...x, active: true } : x)));
    setPendingAudit([...pendingAudit, { id: uid(), at: new Date().toISOString(), action: "reactivate", targetType: "user", targetId: u.id, targetLabel: u.name, reason: "", actorId: me.id, actorName: me.name }]);
  };

  const nameOf = (id) => list.find((u) => u.id === id)?.name || "—";
  const sortedLog = [...auditLog, ...pendingAudit].sort((a, b) => (b.at || "").localeCompare(a.at || ""));

  return (
    <Modal title="Users, roles & reporting lines" onClose={onClose} wide>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 12 }}>
        Role determines access automatically: BDs are locked to their territory's accounts; VP of BD/CEO/President see everything read-only and approve quotes at their matrix level; Analyst &amp; Operations can update the catalog; Finance processes payouts; HR Admin creates and deactivates user accounts only, view-only elsewhere.
        {hrOnly && <div style={{ marginTop: 6, color: C.amber, fontWeight: 600 }}>Signed in as HR Admin — you can create users and deactivate/reactivate existing ones. Role and reporting-line changes on existing users are reserved for the Area Director.</div>}
      </div>
      {list.map((u) => {
        const isInactive = u.active === false;
        return (
        <div key={u.id} style={{ padding: "8px 0", borderBottom: `1px solid ${C.bg}`, opacity: isInactive ? 0.55 : 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</span>
              {isInactive && <span style={{ fontSize: 11, color: C.red, fontWeight: 700, marginLeft: 6 }}>(Inactive)</span>}
              {u.region && <span style={{ fontSize: 12, color: C.faint, marginLeft: 8 }}>{u.region}</span>}
              <div style={{ fontSize: 11, color: C.faint }}>
                {u.email || emailOf(u.name)}{u.reportsTo ? <> · reports to <strong>{nameOf(u.reportsTo)}</strong></> : u.role === "Area Director" ? " · top of reporting line" : ""}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              <Tag color={roleColorMap[u.role] || C.faint}>{u.role}</Tag>
              <IconBtn onClick={() => startEdit(u)}><Pencil size={14} /></IconBtn>
              {canManageUsers && u.role !== "Area Director" && u.id !== me.id && (
                isInactive
                  ? <Btn small kind="ghost" onClick={() => reactivate(u)}>Reactivate</Btn>
                  : <Btn small kind="danger" onClick={() => { setReasonFor(u.id); setReasonText(""); }}>Deactivate</Btn>
              )}
            </div>
          </div>
          {reasonFor === u.id && (
            <div style={{ marginTop: 8, padding: 10, background: C.bg, borderRadius: 4 }}>
              <div style={{ fontSize: 11, color: C.sub, marginBottom: 4 }}>Reason for deactivating {u.name} (required — logged):</div>
              <div style={{ display: "flex", gap: 6 }}>
                <input style={{ ...inputStyle, flex: 1 }} value={reasonText} onChange={(e) => setReasonText(e.target.value)} placeholder="e.g. Left the company, role consolidated…" autoFocus />
                <Btn small kind="danger" onClick={() => confirmDeactivate(u)} disabled={!reasonText.trim()}>Confirm</Btn>
                <Btn small kind="ghost" onClick={() => { setReasonFor(null); setReasonText(""); }}>Cancel</Btn>
              </div>
            </div>
          )}
        </div>
        );
      })}

      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: C.sub, marginTop: 16, marginBottom: 8 }}>
        {editingId ? "Edit user" : "Create user"}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input style={{ ...inputStyle, flex: "2 1 160px" }} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Full name" />
        <input style={{ ...inputStyle, flex: "2 1 200px" }} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} placeholder={draft.name ? emailOf(draft.name) : "email@banner.aero (auto if blank)"} />
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
        <select style={{ ...inputStyle, flex: "1 1 170px" }} value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} disabled={editingId === admin?.id || lockRoleFields}>
          {ROLE_NAMES.filter((r) => r !== "Area Director" || editingId === admin?.id).map((r) => <option key={r}>{r}</option>)}
        </select>
        {draft.role === "Territory Manager (BD)" && (
          <select style={{ ...inputStyle, flex: "1 1 140px" }} value={draft.region} onChange={(e) => setDraft({ ...draft, region: e.target.value })} disabled={lockRoleFields}>{REGIONS.map((r) => <option key={r}>{r}</option>)}</select>
        )}
        {draft.role !== "Area Director" && (
          <select style={{ ...inputStyle, flex: "1 1 160px" }} value={draft.reportsTo} onChange={(e) => setDraft({ ...draft, reportsTo: e.target.value })} disabled={lockRoleFields}>
            <option value="">Reports to…</option>
            {list.filter((u) => u.id !== editingId).map((u) => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
          </select>
        )}
        <input type="password" inputMode="numeric" maxLength={4} style={{ ...inputStyle, flex: "0 1 80px" }} placeholder="PIN" value={draft.pin} onChange={(e) => setDraft({ ...draft, pin: e.target.value.replace(/\D/g, "") })} />
        <Btn small onClick={save}>{editingId ? "Save changes" : "Create user"}</Btn>
        {editingId && <Btn small kind="ghost" onClick={cancelEdit}>Cancel edit</Btn>}
      </div>
      <div style={{ fontSize: 11, color: C.faint, marginTop: 4 }}>PIN gates sign-in on the landing page (4 digits, defaults to 1234 if left blank/invalid).{lockRoleFields && " Role/region/reporting-line locked while editing an existing user as HR Admin."}</div>

      {canManageUsers && (
        <div style={{ marginTop: 16 }}>
          <button onClick={() => setShowLog(!showLog)} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", padding: 0, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4 }}>
            {showLog ? <ChevronUp size={12} /> : <ChevronDown size={12} />} Audit log ({sortedLog.length})
          </button>
          {showLog && (
            <div style={{ marginTop: 8, maxHeight: 220, overflowY: "auto", border: `1px solid ${C.line}`, borderRadius: 4 }}>
              {sortedLog.length === 0 && <div style={{ fontSize: 12, color: C.faint, padding: 10 }}>No logged actions yet.</div>}
              {sortedLog.map((e) => (
                <div key={e.id} style={{ fontSize: 11.5, padding: "6px 10px", borderBottom: `1px solid ${C.bg}` }}>
                  <strong>{e.action}</strong> {e.targetType} — {e.targetLabel} <span style={{ color: C.faint }}>by {e.actorName}, {(e.at || "").slice(0, 16).replace("T", " ")}</span>
                  {e.reason && <div style={{ color: C.sub }}>{e.reason}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
        <Btn kind="ghost" onClick={onClose}>Close without saving</Btn>
        <Btn onClick={() => onSave(list, pendingAudit)}>Save all changes</Btn>
      </div>
    </Modal>
  );
}
