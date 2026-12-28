export interface CategorySummary {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  accentColor: string;
  displayOrder: number;
  _count?: { articles: number };
}

export interface TagSummary {
  id: string;
  name: string;
  slug: string;
}

export interface AuthorSummary {
  id: string;
  name: string;
  designation: string | null;
  bio: string | null;
  avatarUrl: string | null;
}

export interface ArticleListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  featured: boolean;
  readingTimeMinutes: number;
  viewsCount: number;
  publishedAt: string | null;
  createdAt: string;
  category: CategorySummary;
  author: AuthorSummary;
  tags: TagSummary[];
  _count?: { likes: number; bookmarks: number };
}

export interface ArticleDetail extends ArticleListItem {
  content: string;
}

export const SAMPLE_AUTHOR: AuthorSummary = {
  id: "author-rohan-nikam",
  name: "CA Rohan Nikam",
  designation: "FCA, Managing Partner — Taxation & Assurance",
  bio: "Fellow Chartered Accountant advising mid-market enterprises, founders, and finance teams on direct tax strategy, GST litigation readiness, statutory audits, and Ind AS transition.",
  avatarUrl: null,
};

export const SAMPLE_CATEGORIES: CategorySummary[] = [
  {
    id: "cat-income-tax",
    name: "Direct Tax",
    slug: "direct-tax",
    description: "Income tax planning, corporate assessments, TDS compliance, and CBDT circulars.",
    accentColor: "#0f4c45",
    displayOrder: 1,
  },
  {
    id: "cat-gst",
    name: "GST & Indirect Tax",
    slug: "gst-indirect-tax",
    description: "Input tax credit rules, GSTR reconciliation, e-invoicing, and council updates.",
    accentColor: "#8c6528",
    displayOrder: 2,
  },
  {
    id: "cat-audit",
    name: "Audit & Assurance",
    slug: "audit-assurance",
    description: "Statutory audit playbooks, CARO 2020 reporting, ICFR controls, and ICAI standards.",
    accentColor: "#1f3a52",
    displayOrder: 3,
  },
  {
    id: "cat-corporate-law",
    name: "Corporate Law",
    slug: "corporate-law",
    description: "Companies Act 2013 governance, MCA filings, FEMA rules, and board compliance.",
    accentColor: "#3b4d3f",
    displayOrder: 4,
  },
  {
    id: "cat-financial-reporting",
    name: "Financial Reporting",
    slug: "financial-reporting",
    description: "Ind AS deep dives, Schedule III disclosures, valuation insights, and CFO commentary.",
    accentColor: "#5c4230",
    displayOrder: 5,
  },
];

export const SAMPLE_ARTICLES: ArticleDetail[] = [
  {
    id: "art-gst-itc-reconciliation",
    title: "Mastering GSTR-2B Reconciliation and Input Tax Credit Safeguards",
    slug: "mastering-gstr-2b-reconciliation-itc-safeguards",
    excerpt:
      "A practical monthly closing workflow to protect eligible Input Tax Credit, resolve vendor mismatches promptly, and stay audit-ready ahead of departmental scrutiny.",
    coverImage: "/images/gst-guide.jpg",
    status: "PUBLISHED",
    featured: true,
    readingTimeMinutes: 7,
    viewsCount: 4280,
    publishedAt: "2026-12-18T08:00:00.000Z",
    createdAt: "2026-12-18T08:00:00.000Z",
    category: SAMPLE_CATEGORIES[1],
    author: SAMPLE_AUTHOR,
    tags: [
      { id: "tag-gst", name: "GSTR-2B", slug: "gstr-2b" },
      { id: "tag-itc", name: "Input Tax Credit", slug: "input-tax-credit" },
      { id: "tag-compliance", name: "Compliance", slug: "compliance" },
    ],
    _count: { likes: 164, bookmarks: 92 },
    content: `## Why GSTR-2B Discipline Matters More Than Ever

Under the GST framework, provisional Input Tax Credit (ITC) claims have steadily tightened into a strictly invoice-matched regime. Under **Section 16(2)(aa)** of the CGST Act, businesses can only avail credit for invoices and debit notes that are actually furnished by suppliers in Form GSTR-1 or through the Invoice Furnishing Facility (IFF) and communicated in **Form GSTR-2B**.

For growing enterprises handling hundreds of vendor invoices every month, an informal quarter-end check creates both cash-flow drag and exposure to interest under **Section 50**.

### Common Causes of Credit Mismatches

Most reconciliation differences fall into four repeatable categories:

- **Timing differences:** The supplier recorded the invoice in the next tax period, shifting appearance to the following month's GSTR-2B.
- **Data-entry discrepancies:** Minor variations in invoice number prefixes, GSTIN digits, or taxable value rounding.
- **Place-of-supply errors:** A supplier reporting CGST + SGST instead of IGST on an inter-state transaction.
- **Non-filing vendors:** Vendors who collect GST on the invoice yet delay filing GSTR-1 or GSTR-3B.

> Treat GSTR-2B reconciliation as a core monthly accounts-payable control — not a last-day filing task for the tax team.

## A Four-Step Monthly Close Framework

Finance teams that consistently achieve 99%+ clean credit matching generally embed this sequence directly into their ERP close calendar:

| Close Day | Action Item | Owner |
| --- | --- | --- |
| T+10 | Lock purchase register & validate HSN/GSTIN | Accounts Payable |
| T+14 | Download GSTR-2B & run automated line-item match | Tax Analyst |
| T+16 | Trigger supplier follow-up notes for missing/wrong invoices | Procurement |
| T+19 | Approve credit ledger posting & GSTR-3B draft | Finance Controller |

### Handling Blocked Credits Under Section 17(5)

Even when an invoice appears cleanly in GSTR-2B, always run a secondary filter for ineligible or blocked credits under **Section 17(5)** — such as passenger motor vehicles (with specified exceptions), club memberships, or construction of immovable property on own account. In Table 4 of GSTR-3B, segregate **temporary reversals** cleanly from **permanent reversals** so reclaimed credit remains traceable across financial years.

## Documentation Checklist Before Departmental Audit

1. Monthly signed reconciliation summary tying Purchase Register → GSTR-2B → Table 4 of GSTR-3B.
2. Vendor payment aging report tracking the **180-day payment rule** under the second proviso to Section 16(2).
3. E-invoice IRN verification logs for suppliers above the applicable turnover threshold.
4. Written email trail for disputed or amended invoices carried forward to subsequent months.

### Key Takeaway

When procurement, accounts payable, and indirect tax teams share the same reconciliation tracker before GSTR-3B is filed, vendor disputes get resolved within weeks rather than turning into multi-year show-cause notice proceedings.`,
  },
  {
    id: "art-income-tax-regime-2026",
    title: "New vs. Old Tax Regime: A Decision Matrix for Salaried Leaders and Founders",
    slug: "new-vs-old-tax-regime-decision-matrix",
    excerpt:
      "Comparing marginal slabs, HRA exemptions, Section 80C/80D deductions, and capital-gains interactions so professionals can choose the optimal tax regime with clarity.",
    coverImage: "/images/income-tax.jpg",
    status: "PUBLISHED",
    featured: true,
    readingTimeMinutes: 6,
    viewsCount: 3895,
    publishedAt: "2026-12-12T08:00:00.000Z",
    createdAt: "2026-12-12T08:00:00.000Z",
    category: SAMPLE_CATEGORIES[0],
    author: SAMPLE_AUTHOR,
    tags: [
      { id: "tag-115bac", name: "Section 115BAC", slug: "section-115bac" },
      { id: "tag-tax-planning", name: "Tax Planning", slug: "tax-planning" },
    ],
    _count: { likes: 142, bookmarks: 118 },
    content: `## Start With Breakeven Deductions, Not Habit

With the default **New Tax Regime** under Section 115BAC offering simplified slabs, a higher standard deduction, and reduced compliance friction, defaulting to the Old Regime purely out of habit often results in higher tax outflow.

The cleanest way to evaluate both regimes is to compute your **total eligible deductions** — specifically HRA, home-loan interest under Section 24(b), Section 80C, Section 80D, and NPS contributions under Section 80CCD(1B) — and compare against the breakeven threshold for your gross total income.

### Quick Diagnostic Checklist

- **Low rent or no home loan:** The New Regime usually wins decisively due to lower base slab rates.
- **High metro HRA + Section 24(b) interest + full 80C/80D:** Run a side-by-side computation before locking employer TDS declarations in April.
- **Employer NPS contribution under Section 80CCD(2):** Available even under the New Regime, making corporate salary restructuring one of the few remaining tax-efficiency levers.

> Remember: taxpayers with business or professional income face restrictions on switching back and forth between regimes via **Form 10-IEA**. Evaluate multi-year projections carefully before opting out.

## Capital Gains and Surcharge Planning

Many senior executives overlook how equity RSUs, ESOP perquisites, and long-term capital gains interact with slab rates and marginal relief near surcharge thresholds. Staggering redemptions across financial years and verifying double-taxation relief (**Form 67**) on foreign stocks can prevent unexpected cash-flow hits in July.

### Practical Next Steps for FY Planning

1. Reconcile **AIS/TIS** and Form 26AS every quarter — not just before filing the ITR.
2. Verify advance tax instalments (15%, 45%, 75%, 100%) to eliminate Section 234B and 234C interest.
3. Document rent receipts, landlord PAN details, and medical insurance proofs digitally throughout the year.
4. Confirm whether any income qualifies for Section 89(1) relief or treaty benefits.`,
  },
  {
    id: "art-caro-2020-audit-readiness",
    title: "CARO 2020 & Statutory Audit: 10 Documentation Gaps Boards Overlook",
    slug: "caro-2020-statutory-audit-documentation-gaps",
    excerpt:
      "Prepare finance teams for smoother statutory audits by closing frequent reporting gaps across fixed-asset verification, inventory reconciliation, and related-party disclosures.",
    coverImage: "/images/audit-assurance.jpg",
    status: "PUBLISHED",
    featured: true,
    readingTimeMinutes: 8,
    viewsCount: 2740,
    publishedAt: "2026-12-05T08:00:00.000Z",
    createdAt: "2026-12-05T08:00:00.000Z",
    category: SAMPLE_CATEGORIES[2],
    author: SAMPLE_AUTHOR,
    tags: [
      { id: "tag-caro", name: "CARO 2020", slug: "caro-2020" },
      { id: "tag-audit", name: "Statutory Audit", slug: "statutory-audit" },
    ],
    _count: { likes: 98, bookmarks: 71 },
    content: `## Shifting From Year-End Scramble to Continuous Assurance

Under **CARO 2020** and expanded Schedule III requirements, auditors are required to report with far greater granularity on asset verification, working-capital bank statements, statutory dues, and whistleblower complaints. Most qualifications arise not from accounting fraud, but from **missing contemporaneous documentation**.

### High-Focus Clauses for Finance Controllers

- **Clause (i) — Property, Plant & Equipment:** Maintain digital fixed-asset registers with location codes, physical verification sign-offs, and title-deed checks for immovable properties held in the company's name.
- **Clause (ii) — Inventory & Working Capital:** Quarterly stock and book-debt statements submitted to banks must tie back cleanly to trial-balance ledgers, with every variance formally explained.
- **Clause (iii) — Loans & Advances:** Document board approvals, arm's-length interest terms, and repayment schedules for every inter-corporate loan or guarantee.
- **Clause (vii) — Statutory Dues:** Maintain a monthly challan matrix for PF, ESI, TDS, GST, and Professional Tax showing due dates versus actual deposit dates.

## Audit Trail (Edit Log) Readiness

Under **Rule 11(g)** of the Companies (Audit and Auditors) Rules, accounting software used for maintaining books of account must preserve an uneditable audit trail throughout the financial year. Before final audit fieldwork begins, confirm:

1. Edit-log functionality is enabled at both **application** and **database** levels.
2. User access controls restrict direct back-end schema modifications.
3. Archived backups retain audit logs for the full statutory retention period of eight years.

> Strong pre-audit preparation routinely trims statutory audit turnaround time by 30% while strengthening lender and investor confidence.`,
  },
  {
    id: "art-ind-as-116-leases",
    title: "Demystifying Ind AS 116 Lease Accounting for Expanding Offices & Warehouses",
    slug: "demystifying-ind-as-116-lease-accounting",
    excerpt:
      "How to identify embedded leases, determine incremental borrowing rates, and handle lease modifications without distorting EBITDA or debt-covenant ratios.",
    coverImage: "/images/financial-reporting.jpg",
    status: "PUBLISHED",
    featured: false,
    readingTimeMinutes: 7,
    viewsCount: 2130,
    publishedAt: "2026-11-28T08:00:00.000Z",
    createdAt: "2026-11-28T08:00:00.000Z",
    category: SAMPLE_CATEGORIES[4],
    author: SAMPLE_AUTHOR,
    tags: [
      { id: "tag-ind-as", name: "Ind AS 116", slug: "ind-as-116" },
      { id: "tag-reporting", name: "Financial Reporting", slug: "financial-reporting" },
    ],
    _count: { likes: 81, bookmarks: 64 },
    content: `## Balance-Sheet Impact of Operating Leases

**Ind AS 116** removes the traditional distinction between operating and finance leases for lessees. Almost every multi-year office, retail, or logistics lease must be recognized on the balance sheet as a **Right-of-Use (ROU) asset** and a corresponding **Lease Liability**.

While headline **EBITDA increases** (rent expense is replaced by depreciation and finance cost), key leverage ratios such as Debt-to-Equity and Net Debt/EBITDA also move upward — which can directly impact bank loan covenants.

### Practical Measurement Steps

1. **Assess the lease term:** Evaluate renewal and termination clauses realistically, not just the lock-in period.
2. **Determine the Incremental Borrowing Rate (IBR):** Benchmark against secured borrowing quotes of similar tenor and currency.
3. **Separate non-lease components:** Distinguish common-area maintenance (CAM) and utilities where observable.
4. **Track modifications immediately:** Rent escalations, area expansions, or early exits trigger remeasurement calculations.

### Deferred Tax Consideration

Because tax deductions typically follow cash lease payments while Ind AS 116 records depreciation plus interest, remember to compute deferred tax on the temporary difference between the carrying amounts of the ROU asset and lease liability in accordance with Ind AS 12.`,
  },
  {
    id: "art-companies-act-annual-calendar",
    title: "Annual MCA & Companies Act Compliance Calendar for Private Limited Companies",
    slug: "annual-mca-companies-act-compliance-calendar",
    excerpt:
      "A clear quarter-by-quarter reference covering ADT-1, DPT-3, DIR-3 KYC, AOC-4, MGT-7A, board meetings, and statutory register upkeep.",
    coverImage: "/images/corporate-law.jpg",
    status: "PUBLISHED",
    featured: false,
    readingTimeMinutes: 5,
    viewsCount: 3120,
    publishedAt: "2026-11-19T08:00:00.000Z",
    createdAt: "2026-11-19T08:00:00.000Z",
    category: SAMPLE_CATEGORIES[3],
    author: SAMPLE_AUTHOR,
    tags: [
      { id: "tag-mca", name: "MCA Filings", slug: "mca-filings" },
      { id: "tag-companies-act", name: "Companies Act", slug: "companies-act" },
    ],
    _count: { likes: 112, bookmarks: 147 },
    content: `## Governance Discipline Prevents Late Fees

Private limited companies face steep additional filing fees under the Companies Act, 2013 when statutory forms slip past their due dates. Maintaining a shared board and compliance calendar avoids unnecessary penalties and keeps due-diligence data rooms investor-ready at all times.

### Key Annual Milestones

| Filing / Event | Statutory Due Date | Purpose |
| --- | --- | --- |
| Form MSME-1 | 30 Apr & 31 Oct | Half-yearly overdue MSME vendor disclosure |
| Form DPT-3 | 30 June | Return of deposits & exempted borrowings |
| DIR-3 KYC | 30 September | Annual director KYC verification |
| AGM | 30 September | Approve audited financials & appoint auditor |
| Form ADT-1 | 15 days from AGM | Auditor appointment / re-appointment notice |
| Form AOC-4 | 30 days from AGM | Audited financial statements filing |
| Form MGT-7 / 7A | 60 days from AGM | Annual return of shareholding & board details |

### Four Board Meetings Every Year

Ensure at least **four board meetings** are convened during the calendar year with no more than **120 days** between two consecutive meetings (two meetings for qualifying small companies). Circulate agenda notes at least 7 days in advance and preserve signed minutes in chronological order.

### Quick Compliance Tip

Link statutory register updates (Register of Members, Directors, Related-Party Contracts in MBP-4, and Charges) to every board meeting resolution rather than deferring them until an external funding round.`,
  },
  {
    id: "art-tax-audit-form-3cd",
    title: "Preparing Cleanly for Tax Audit & Form 3CD Disclosures Under Section 44AB",
    slug: "preparing-cleanly-for-tax-audit-form-3cd",
    excerpt:
      "Key clauses in Form 3CD that trigger automated CPC adjustments — from Section 43B(h) MSME payments to TDS defaults and cash-limit reporting.",
    coverImage: "/images/hero-desk.jpg",
    status: "PUBLISHED",
    featured: false,
    readingTimeMinutes: 6,
    viewsCount: 2560,
    publishedAt: "2026-11-10T08:00:00.000Z",
    createdAt: "2026-11-10T08:00:00.000Z",
    category: SAMPLE_CATEGORIES[0],
    author: SAMPLE_AUTHOR,
    tags: [
      { id: "tag-form-3cd", name: "Form 3CD", slug: "form-3cd" },
      { id: "tag-44ab", name: "Section 44AB", slug: "section-44ab" },
    ],
    _count: { likes: 88, bookmarks: 69 },
    content: `## Accuracy in Form 3CD Directly Shapes Automated Assessments

The Centralized Processing Centre (CPC) cross-checks **Form 3CD** reporting directly against the Income Tax Return under Section 143(1). Even minor inconsistencies between audit clauses and ITR schedules routinely trigger adjustment intimations.

### Clauses Requiring Extra Attention

- **Clause 22 — Section 43B(h) MSME Overdues:** Obtain annual Udyam registration confirmations from micro and small enterprise suppliers and track payment timelines strictly against the 15-day / 45-day statutory window.
- **Clause 26 — Section 43B Statutory Dues:** Verify bonus, gratuity, GST, and PF payments cleared before the Section 139(1) filing deadline.
- **Clause 34 — TDS/TCS Compliance:** Reconcile quarterly e-TDS returns (24Q, 26Q, 27Q) with general-ledger expense heads to catch short deductions before audit sign-off.
- **Clause 21(d) — Cash Payment Limits:** Flag any single-day payment exceeding ₹10,000 in cash to a person under Section 40A(3), noting valid Rule 6DD exceptions.

### Building an Audit-Ready Workpaper Pack

Keep a clean cross-referenced binder connecting every Form 3CD clause directly to trial balance schedules, challan PDFs, and management representation letters. This discipline turns tax audit season from a high-stress crunch into a predictable review workflow.`,
  },
];
