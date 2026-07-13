# BAI Africa CRM — Users & Access

Every user seeded in v46 has an explicit account with default demo PIN `1234`. Sign in at **crm.matheaconsulting.com** → type the name → enter PIN.

> **PIN 1234 is a demo deterrent, not real security.** Reset per-user PINs from Users & Roles before rolling out to the full team, or (better) wait for the Supabase + Google OAuth wire-up, which replaces PIN gate entirely with `@banner.aero` SSO.

---

## Roster (21 accounts)

### Executive

| ID | Name | Role | Email | Location |
|----|------|------|-------|----------|
| u4 | **Ilya Muchnik** | President | ilia.muchnick@bai-inc.eu | HQ / EU |
| u3 | **Renat Deushev** | CEO | renat.deushev@banner.aero | USA · San Francisco |
| u2 | **Mikhail Shchadrov** | VP of Business Development | mikhail.shchadrov@bai-inc.eu | HQ (2252 Hayes St, Hollywood, FL) · +1‑213‑320‑7877 x7001 |
| u7 | **Aleksandra Lapitskaya** | CFO | aleksandra.lapitskaya@banner.aero | Serbia · Niš · Dept ADMIN/FIN |

### Africa Area Field Team

| ID | Name | Role | Email | Region |
|----|------|------|-------|--------|
| r0 | **Zelealem M.J.** | Area Director | zelealem.mj@banner.aero | Africa Area |
| b1 | Ahmed Elshahawy | Territory Manager (BD) | ahmed.elshahawy@banner.aero | North Africa |
| b2 | Ahmed Youssry | Territory Manager (BD) | ahmed.youssry@banner.aero | Middle East |
| b3 | Hazem Abdelhamid | Territory Manager (BD) | hazem.abdelhamid@banner.aero | North Africa / Gulf |
| b4 | Isaac Omotayo | Territory Manager (BD) | isaac.omotayo@banner.aero | West Africa |
| b5 | Jacques Brittz | Territory Manager (BD) | jacques.brittz@banner.aero | Southern Africa |
| b6 | Mahdi Sadiq | Territory Manager (BD) | mahdi.sadiq@banner.aero | North Africa |
| b7 | Mohamed Hemissi | Territory Manager (BD) | mohamed.hemissi@banner.aero | North Africa |
| b8 | Wambui Mureithi | Territory Manager (BD) | wambui.mureithi@banner.aero | East Africa |

### BAI HQ Operations & Product

| ID | Name | Role | Email | Location |
|----|------|------|-------|----------|
| u6 | **Ilya Gromyko** | Operations *(Director of Ops/Customer Support)* | ilya.gromyko@banner.aero | HQ · BANNER/Operations/BANNER |
| pm_igor | **Igor Vynogradov** | Product Manager *(Repair Management)* | igor.vynogradov@banner.aero | Ukraine · Kiev · Work hrs 18:00–03:00 Kiev |
| u8 | **James Jacobs** | Purchasing Director | jim.jacobs@banner.aero | USA · Nashville |

### Finance (reports to Aleksandra · u7)

| ID | Name | Role · Title | Email |
|----|------|------|-------|
| u9  | Natalya Gorohova  | Finance · Accountant | natalya.gorohova@banner.aero |
| u10 | Yulia Titorenko   | Finance · Accountant | yulia.titorenko@banner.aero |
| u11 | Ana Milovanovic   | Finance · Bookkeeping Assistant | ana.milovanovic@banner.aero |
| u12 | Inga Ilmitova     | Finance · Head of Operating Activity Accounting | inga.ilmitova@banner.aero |

### Placeholders (still to be named)

| ID | Role | Notes |
|----|------|-------|
| u5 | Analyst | Generic seat — replace with a real name when you have one |

---

## Reporting chain

```
Ilya Muchnik — President (u4)
 └─ Renat Deushev — CEO (u3)
     ├─ Mikhail Shchadrov — VP of BD (u2)
     │   └─ Zelealem — Area Director (r0)
     │       └─ Territory Managers b1–b8 (Africa Area BDs)
     ├─ Ilya Gromyko — Director of Ops/CS (u6)
     ├─ Igor Vynogradov — PM, Repair Management (pm_igor)
     ├─ James Jacobs — Purchasing Director (u8)
     ├─ Aleksandra Lapitskaya — CFO (u7)
     │   ├─ Natalya Gorohova (u9)
     │   ├─ Yulia Titorenko (u10)
     │   ├─ Ana Milovanovic (u11)
     │   └─ Inga Ilmitova (u12)
     └─ Analyst (u5, unnamed)
```

---

## Access matrix — what each role can do

The CRM enforces access at runtime based on role. `scope` controls what data is visible; the booleans control which actions are permitted.

| Role | Scope | Edit records | Admin | Catalog | Finance | PM approval | Notes |
|------|-------|:-:|:-:|:-:|:-:|:-:|-------|
| **Area Director** | All | ✅ | ✅ | ✅ | ✅ | — | Full admin — Zelealem only |
| **Territory Manager (BD)** | Region *(own accounts only)* | ✅ | — | — | — | — | Field BDs |
| **Account Manager** | Region *(own accounts only)* | ✅ | — | — | — | — | Execution counterpart to BDM |
| **Product Manager** | All | — | — | ✅ | — | ✅ *(their line)* | Approves quotes for their product line |
| **VP of Business Development** | All | — | — | — | — | — | Approves discounts at VP-of-BD level |
| **CEO** | All | — | — | — | — | — | Approves discounts at CEO level |
| **President** | All | — | — | — | — | — | Approves discounts at President level |
| **CFO** | All | — | — | — | ✅ | — | Collections, commission payouts, financial reporting |
| **Finance** | All | — | — | — | ✅ | — | Handles collections & payouts (reports to CFO) |
| **Operations** | All | — | — | ✅ | — | — | Catalog / pricing maintenance; tracks orders |
| **Purchasing Director** | All | — | — | ✅ | — | — | Vendor sourcing, OEM contracts |
| **Analyst** | All | — | — | ✅ | — | — | View-all analytics; can update catalog |

### Data-visibility rules

- **Region scope** — Territory Managers and Account Managers see **only accounts they own**. Leads, deals, quotes, and commissions are all filtered by ownership. They cannot see other reps' pipelines.
- **All scope** — everyone else sees the full territory. What they can *do* is separately controlled by the booleans above.
- **Ownership override** — the Area Director can reassign account ownership, cross-sell agreements, and territory-wide splits. Scope-restricted users cannot.

### Approval routing

**Every quote goes through a chain built in two parts:**

1. **Product Manager sign-off** (technical/solution) — one slot per unique product line in the quote, in the order lines appear. Auto-computed from `PRODUCT_LINE_MANAGERS`.
2. **Discount / payment terms** (commercial) — Area Director → VP of BD → CEO → President, up to the deepest requirement of the discount % *or* the payment terms.

**Current PM assignments:**

| Product line | PM approver |
|-------------|-------------|
| Repair Management | Igor Vynogradov (pm_igor) |
| Oshino Lamps | *unassigned* |
| Anjou Seat Belts | *unassigned* |
| Vogt PMA Parts | *unassigned* |
| Novega ULBs | *unassigned* |

Quotes with unassigned lines skip the PM step and go straight to the commercial chain.

---

## Onboarding a real user (one-time steps)

For each teammate:

1. Sign in as Zelealem → **Users & Roles** tab
2. Confirm their record exists with the right role. If missing, add them.
3. Reset their PIN to something they'll actually remember (or wait for Google SSO).
4. Send them the crm.matheaconsulting.com URL, their name-as-appears, and their PIN.
5. Test they can sign in and see the right scope.

After Supabase + Google OAuth is wired in, steps 3–4 disappear — sign-in becomes their normal `@banner.aero` account, and the role gets assigned by Zelealem in Users & Roles the first time they log in (they'll see a "pending access" screen until you set their role).

---

## Security notes

- **Do not deploy PIN 1234 to a public URL without at minimum resetting the Area Director PIN first.** Anyone with the URL who can guess the sign-in flow will otherwise land as Zelealem.
- The `pin` field lives in localStorage. It's not encrypted. Anyone with browser access to the machine can read it. This is fine for the demo; not fine for production data.
- Production sign-in should go through Supabase Auth + Google OAuth (staged in `src/auth.js`, `src/supabaseClient.js`, `src/SignInScreen.jsx`), which enforces domain restriction to `@banner.aero` at the database trigger level.

---

*Generated for BAI Africa CRM v46 — 21 seeded user accounts, 12 roles, 5 product lines.*
