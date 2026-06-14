// Enterprise Mock Database for IntelliKB AI Workplace Knowledge Assistant
// Contains 50+ rich documents across Personal, Team, and Org spaces.

export const MOCK_USERS = [
  {
    id: "user_1",
    name: "Admin",
    email: "admin@intellicorp.ai",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    role: "Administrator",
    team: "Engineering",
    activeSpace: "organization"
  },
  {
    id: "user_2",
    name: "HR",
    email: "hr@intellicorp.ai",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    role: "HR Manager",
    team: "Human Resources",
    activeSpace: "team"
  },
  {
    id: "user_3",
    name: "Developer",
    email: "developer@intellicorp.ai",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    role: "Developer",
    team: "Engineering",
    activeSpace: "personal"
  }
];

export const MOCK_CHANNELS = [
  { id: "ch_general", name: "general", description: "Company-wide announcements and watercooler talk" },
  { id: "ch_eng", name: "engineering", description: "Technical discussions, deployments, and PR alerts" },
  { id: "ch_hr", name: "hr-benefits", description: "HR policies, onboarding queries, and health coverage info" },
  { id: "ch_finance", name: "finance-ops", description: "Expense filings, reimbursement policies, and purchase approvals" },
  { id: "ch_random", name: "random", description: "Off-topic chats and memes" }
];

export const MOCK_DOCUMENTS = [
  // ==========================================
  // HR & ONBOARDING (1-10)
  // ==========================================
  {
    id: "doc_1",
    name: "Employee Leave and PTO Policy.pdf",
    type: "PDF",
    size: "1.2 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-15",
    tags: ["HR", "Policies", "Leave"],
    summary: "Comprehensive guide to company paid time off, medical leave, study leave, and public holiday structures.",
    keyPoints: [
      "Full-time employees receive 20 days of paid annual leave per calendar year.",
      "Sick leave allotment is 10 fully paid days per year, requiring a medical note after 3 consecutive days.",
      "Maternity leave provides 16 weeks of fully paid leave, while paternity leave provides 4 weeks.",
      "Unused annual leave up to 5 days can carry over into the next fiscal year."
    ],
    importantSections: [
      { title: "Annual Leave Allocation", page: 2, text: "Annual leave accrues monthly at a rate of 1.67 days per month. Total allocation is 20 days per year." },
      { title: "Maternity and Paternity Leave", page: 5, text: "Employees receive 16 weeks of fully paid maternity leave. Paternity leave provides 4 weeks. Extended unpaid leave of up to 12 weeks is optional with executive approval." },
      { title: "Sick Leave Rules", page: 3, text: "Employees have 10 annual sick leaves. A medical certificate must be uploaded to the portal for absences exceeding 3 days." }
    ],
    suggestedQuestions: [
      "What is the leave policy?",
      "How many annual leaves do we get?",
      "Does unused PTO carry over?"
    ],
    relatedDocuments: ["doc_2", "doc_8"],
    content: "Standard Employee leave policy. Employees accrue 20 annual leaves per year. Maternity leave is 16 weeks paid. Paternity leave is 4 weeks paid. Sick leave is 10 days. Unused leave carryover is capped at 5 days. HR approvals must be submitted by the 15th of each month."
  },
  {
    id: "doc_2",
    name: "New Hire Onboarding Playbook.docx",
    type: "DOCX",
    size: "3.4 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-02-01",
    tags: ["Onboarding", "HR", "Guides"],
    summary: "A step-by-step roadmap for managers and new hires during their first 90 days at IntelliCorp.",
    keyPoints: [
      "Day 1: Setup laptop, access active directories, and complete security compliance review.",
      "Week 1: Meet team buddy, complete standard HR forms, and schedule first 1-on-1.",
      "Day 30: Mid-month alignment check and completion of introductory product modules.",
      "Day 90: Core performance baseline feedback session."
    ],
    importantSections: [
      "Hardware Setup Check",
      "Mentorship Buddy Program",
      "Security Best Practices",
      "90-Day Milestones"
    ],
    suggestedQuestions: [
      "What is the onboarding process?",
      "What should I do on day one?",
      "How does the buddy system work?"
    ],
    relatedDocuments: ["doc_1", "doc_3"],
    content: "New Hire Onboarding Playbook. Guidelines for successful onboarding. Day 1 focuses on hardware setup, accounts provisioning, and mandatory security courses. Week 1 links the hire to a team buddy. Month 1 requires completion of introductory product training. Month 3 reviews initial project output."
  },
  {
    id: "doc_3",
    name: "Employee Benefits Handbook 2026.pdf",
    type: "PDF",
    size: "4.8 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-01",
    tags: ["HR", "Benefits", "Healthcare"],
    summary: "Detailed overview of health coverage, dental insurance, gym allowances, mental health resources, and retirement savings matches.",
    keyPoints: [
      "Health Insurance covers 100% of preventative care and 90% of specialist consultations.",
      "Dental coverage limits are set to $2,500 annually per employee.",
      "401(k) retirement matching matches 100% of employee contributions up to 5% of base salary.",
      "Monthly wellness stipends of $75 can be claimed for gym memberships or subscription apps."
    ],
    importantSections: [
      "Medical Plan Details",
      "Dental & Vision Coverage",
      "401(k) Retirement Account Setup",
      "Wellness Allowance Guidelines"
    ],
    suggestedQuestions: [
      "What are my dental insurance limits?",
      "How much does the company match for 401k?",
      "Is there a gym membership allowance?"
    ],
    relatedDocuments: ["doc_1", "doc_11"],
    content: "Employee Benefits Handbook 2026. Includes details on medical, vision, dental, wellness stipend, and 401k plans. Medical plans cover 90% of specialist consultations. Dental limit is $2,500 per year. 401(k) matching is 100% up to 5% of salary. Gym stipend is $75/month."
  },
  {
    id: "doc_4",
    name: "Remote Work and Hybrid Guidelines.docx",
    type: "DOCX",
    size: "820 KB",
    space: "organization",
    uploader: "Admin",
    uploadDate: "2026-01-20",
    tags: ["HR", "Policies", "Remote Work"],
    summary: "Official parameters surrounding flexible working models, core hours, home office hardware budgets, and productivity metrics.",
    keyPoints: [
      "Hybrid models require a minimum of 2 days per week in the primary office space.",
      "Core collaboration hours are defined as 10:00 AM to 4:00 PM EST daily.",
      "Home office setup reimbursement covers up to $500 for ergonomic desk chairs and external monitors.",
      "Broadband internet allowances of $40 per month are claimable by remote-first contract employees."
    ],
    importantSections: [
      "Flexible Working Models",
      "Core Collaboration Hours",
      "Ergonomic Chair and Hardware Stipend"
    ],
    suggestedQuestions: [
      "What is our hybrid work requirement?",
      "What are the core hours?",
      "How much is the home office setup budget?"
    ],
    relatedDocuments: ["doc_1", "doc_11"],
    content: "Hybrid and remote guidelines. Hybrid workers must work from office 2 days/week. Core hours are 10:00 AM - 4:00 PM EST. Home office hardware setup stipend is $500. Internet allowance is $40/month."
  },
  {
    id: "doc_5",
    name: "Code of Conduct and Ethics.pdf",
    type: "PDF",
    size: "1.1 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-02",
    tags: ["Policies", "Compliance", "HR"],
    summary: "Ethical baselines, anti-harassment standards, conflicts of interest guidelines, and disclosure protocols for all corporate workers.",
    keyPoints: [
      "Zero tolerance policy for harassment, discrimination, or abusive behaviors.",
      "All conflicts of interest must be disclosed to the Legal and Compliance panel within 15 days.",
      "Accepting vendor gifts is strictly capped at a value of $75 per year.",
      "Whistleblower avenues are anonymous and protected under corporate policy."
    ],
    importantSections: [
      "Anti-Harassment Regulations",
      "Gift and Entertainment Policies",
      "Anonymous Whistleblower Channels"
    ],
    suggestedQuestions: [
      "What is the limit on vendor gifts?",
      "How do I report an ethical violation?",
      "What is the conflict of interest disclosure window?"
    ],
    relatedDocuments: ["doc_41", "doc_42"],
    content: "IntelliCorp Code of Ethics and Conduct. Focuses on safe workspaces. Harassment is grounds for immediate termination. Vendor gifts cannot exceed $75 annually. Conflict disclosures must happen in 15 days. Whistleblower program details are online."
  },
  {
    id: "doc_6",
    name: "Office Emergency and Evacuation Plan.pdf",
    type: "PDF",
    size: "950 KB",
    space: "organization",
    uploader: "Admin",
    uploadDate: "2026-03-01",
    tags: ["Operations", "Safety", "Facilities"],
    summary: "Procedures in case of fire, weather alerts, or medical issues, detailing floor wardens and assembly locations.",
    keyPoints: [
      "Assembly Area A is located at the South plaza fountain opposite the main entrance.",
      "Floor Wardens wear high-visibility orange vests during drills or actual alerts.",
      "Automated External Defibrillators (AEDs) are mounted near elevator lobbies on floors 2, 4, and 5.",
      "Contact extension 4444 for immediate on-site safety response."
    ],
    importantSections: [
      "Fountain Assembly Points",
      "Floor Warden Roster",
      "AED Medical Stations"
    ],
    suggestedQuestions: [
      "Where is the emergency assembly point?",
      "Who are the floor wardens?",
      "Where can I find an AED in the office?"
    ],
    relatedDocuments: ["doc_31"],
    content: "Emergency Evacuation Plan. Assembly point is South plaza fountain. Floor wardens wear bright vests. AEDs are near the elevators on floors 2, 4, and 5. Dial 4444 in emergencies."
  },
  {
    id: "doc_7",
    name: "Office Desk Booking Guidelines.txt",
    type: "TXT",
    size: "12 KB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-02-10",
    tags: ["Operations", "Facilities", "Guides"],
    summary: "Instructions for using the internal booking app to reserve hot-desks, meeting rooms, and collaborative zones.",
    keyPoints: [
      "Desks can be booked up to 14 days in advance.",
      "No-shows are auto-canceled if check-in doesn't occur within 30 minutes of reservation start.",
      "Quiet Zones are located on Floor 3 - East wing, where calls are strictly forbidden.",
      "Permanent monitors are supplied only at desks marked as 'Developer Station'."
    ],
    importantSections: [
      "Desk Reservation Rules",
      "Quiet Zone Restrictions",
      "No-Show Policy Details"
    ],
    suggestedQuestions: [
      "How far in advance can I book a desk?",
      "What happens if I forget to check in to a desk?",
      "Where are the quiet zones?"
    ],
    relatedDocuments: ["doc_4", "doc_32"],
    content: "Hot Desk Booking rules. Reserve up to 14 days ahead. Check-in must occur within 30 minutes or booking is released. Floor 3 East is the Quiet Zone (no phone calls or meetings). Developer stations have 27 inch monitors."
  },
  {
    id: "doc_8",
    name: "Parental and Family Care Leave Guide.pdf",
    type: "PDF",
    size: "1.5 MB",
    space: "team",
    uploader: "HR",
    uploadDate: "2026-02-15",
    tags: ["HR", "Policies", "Leave"],
    summary: "Deconstructs leaves designed for adoption, caregiving for elderly family members, and compassionate leaves.",
    keyPoints: [
      "Family care leave provides 5 fully paid days annually for direct relative support.",
      "Adoption leave covers 12 fully paid weeks for the primary care provider.",
      "Compassionate leave offers 3 to 5 paid days depending on family proximity.",
      "Approvals must route through Workday at least 2 weeks prior, except emergencies."
    ],
    importantSections: [
      "Elderly Care Allocations",
      "Adoption Support Guidelines",
      "Compassionate Leave Thresholds"
    ],
    suggestedQuestions: [
      "How many days do I get for family care leave?",
      "What is the adoption leave policy?",
      "Do I get paid for compassionate leave?"
    ],
    relatedDocuments: ["doc_1", "doc_3"],
    content: "Parental and Family Care Leave Guide. Family care allowance is 5 paid days. Adoption leave provides 12 paid weeks. Compassionate leave is 3-5 days. Submit requests via Workday."
  },
  {
    id: "doc_9",
    name: "Internship Program Framework 2026.docx",
    type: "DOCX",
    size: "2.1 MB",
    space: "team",
    uploader: "HR",
    uploadDate: "2026-03-10",
    tags: ["Onboarding", "HR", "Mentorship"],
    summary: "Defines recruitment timelines, project matching, mentor training, mid-term goals, and conversion strategies for university interns.",
    keyPoints: [
      "Internships run for a standard duration of 12 weeks during summer/winter.",
      "Mentors are required to dedicate 2 hours weekly for direct technical syncs.",
      "Mid-term evaluations are completed during Week 6 of the project lifecycle.",
      "Conversion offers are finalized in Week 11 based on executive panel review."
    ],
    importantSections: [
      "Program Duration and Timelines",
      "Mentor Time Requirements",
      "Week 11 conversion panel"
    ],
    suggestedQuestions: [
      "How long is the internship program?",
      "How much time should a mentor spend with an intern?",
      "When are internship conversion decisions made?"
    ],
    relatedDocuments: ["doc_2", "doc_10"],
    content: "Internship program details. 12-week cycles. Mentors must give 2 hours per week. Mid-term review occurs at Week 6. Conversion reviews occur at Week 11 based on project outcomes."
  },
  {
    id: "doc_10",
    name: "Performance Review and OKR Guide.pdf",
    type: "PDF",
    size: "1.8 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-10",
    tags: ["HR", "Guides", "OKRs"],
    summary: "Details our biannual evaluation timelines, performance grading definitions, and how to write effective Objectives & Key Results (OKRs).",
    keyPoints: [
      "Biannual reviews happen in June (mid-year check-in) and December (annual cycle).",
      "OKRs must contain exactly 3-4 key results with highly measurable metrics.",
      "Self-evaluations must be submitted by the 5th business day of the review month.",
      "Performance ratings score on a scale from 1 (Needs Improvement) to 5 (Outstanding)."
    ],
    importantSections: [
      "Evaluation Timelines",
      "OKR Construction Framework",
      "Grading Scale Metrics"
    ],
    suggestedQuestions: [
      "When are performance reviews?",
      "How many key results should an OKR have?",
      "What is the performance score range?"
    ],
    relatedDocuments: ["doc_2", "doc_50"],
    content: "Performance Review and OKR framework. Reviews are twice a year (June & December). OKRs should consist of 3-4 measurable key results. Ratings are 1 through 5. Self-evaluations are due on the 5th business day of the cycle."
  },

  // ==========================================
  // FINANCE & PROCUREMENT (11-15)
  // ==========================================
  {
    id: "doc_11",
    name: "Corporate Expense and Travel Policy.pdf",
    type: "PDF",
    size: "2.3 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-11",
    tags: ["Finance", "Policies", "Travel"],
    summary: "Outlines rules for claiming business expenses, travel bookings, flights, hotels, and client meals allowances.",
    keyPoints: [
      "Daily meal allowance (per diem) is capped at $75 in domestic zones, $110 in international zones.",
      "Receipts must be provided for all individual expenses exceeding $25.",
      "Flights under 6 hours must be booked in economy class. Business class is allowed for flights exceeding 6 hours.",
      "Individual client entertainment dining claims are capped at $100 per person, requiring manager approval."
    ],
    importantSections: [
      { title: "Meal Allowance Limits", page: 3, text: "Meal allowances (per diems) are capped at $75 per day domestically, and $110 per day for international travel." },
      { title: "Receipt Submission Rules", page: 4, text: "All expenses over $25 require an itemized receipt uploaded to Expensify within 30 days of the transaction." },
      { title: "Flight Class Standards", page: 6, text: "Flights under 6 hours are restricted to Economy. Premium Economy or Business class is permitted for flights longer than 6 hours." }
    ],
    suggestedQuestions: [
      "What is the travel meal allowance?",
      "When do I need to submit receipts for expenses?",
      "Can I fly business class?"
    ],
    relatedDocuments: ["doc_3", "doc_12"],
    content: "Corporate travel expense details. Daily meals are capped at $75 domestically, $110 internationally. Receipts required for claims over $25. Flights over 6 hours can be booked in business class. Client entertainment is capped at $100/person."
  },
  {
    id: "doc_12",
    name: "Vendor Procurement and Invoicing Process.docx",
    type: "DOCX",
    size: "1.4 MB",
    space: "team",
    uploader: "HR",
    uploadDate: "2026-02-28",
    tags: ["Finance", "Operations", "Procurement"],
    summary: "Guide to onboarding new software, signing vendor service agreements, creating PO numbers, and processing invoices.",
    keyPoints: [
      "All purchase agreements exceeding $10,000 require CFO co-signature.",
      "Purchase Orders (PO) must be generated in NetSuite before vendor work begins.",
      "Standard payment terms are Net-30 from receipt of valid invoice.",
      "Software vendor evaluations must undergo a security review by IT prior to sign-off."
    ],
    importantSections: [
      "CFO Sign-off Limits",
      "Net-30 Standard Terms",
      "IT Security Clearances"
    ],
    suggestedQuestions: [
      "What is the sign-off limit for vendor contracts?",
      "What are the standard invoice payment terms?",
      "Is an IT check needed for new software?"
    ],
    relatedDocuments: ["doc_11", "doc_13"],
    content: "Vendor procurement workflows. CFO co-signature is required for contracts over $10,000. PO creation is handled in NetSuite. Payments operate on Net-30 terms. Security checks must run for all external software tools."
  },
  {
    id: "doc_13",
    name: "Annual Budget and Financial Forecast 2026.pdf",
    type: "PDF",
    size: "5.2 MB",
    space: "personal",
    uploader: "HR",
    uploadDate: "2026-01-05",
    tags: ["Finance", "Planning", "Executive"],
    summary: "Confidential financial projections, departmental allocations, capital expenditure forecasts, and revenue goals for 2026.",
    keyPoints: [
      "Engineering allocation for FY2026 is set at $4.2 Million, prioritizing AI integrations.",
      "Marketing acquisition budget is increased by 15% to drive SaaS subscriptions.",
      "Target Annual Recurring Revenue (ARR) exit run-rate is $24 Million.",
      "Capital expenditures for office infrastructure are limited to $350,000."
    ],
    importantSections: [
      "Engineering Department Allocations",
      "Target ARR Metrics",
      "Infrastructure Expenditures Limit"
    ],
    suggestedQuestions: [
      "What is the engineering budget for 2026?",
      "What is our ARR target for this year?",
      "How much is marketing's budget increase?"
    ],
    relatedDocuments: ["doc_12", "doc_14"],
    content: "Annual Financial Forecast for 2026. Budget details: Engineering has $4.2 million. Marketing budget is up 15%. Goal ARR exit is $24 million. CapEx is limited to $350,000."
  },
  {
    id: "doc_14",
    name: "Payroll Cycle and Banking Policy.pdf",
    type: "PDF",
    size: "1.1 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-08",
    tags: ["Finance", "HR", "Policies"],
    summary: "Detailed schedule of payment dispatches, bank details updating process, and tax form allocations (W2/1099).",
    keyPoints: [
      "Payroll is processed semimonthly on the 15th and last business day of each month.",
      "Bank detail changes must be submitted via ADP by the 10th of the current month.",
      "W2 tax forms are dispatched by January 31st annually.",
      "Direct deposits can be distributed across a maximum of 3 separate bank accounts."
    ],
    importantSections: [
      "Pay Schedule Milestones",
      "ADP Detail Adjustments",
      "W2 Allocation Deadlines"
    ],
    suggestedQuestions: [
      "When is pay day?",
      "What is the deadline to change my direct deposit?",
      "When do W2 forms arrive?"
    ],
    relatedDocuments: ["doc_3", "doc_11"],
    content: "Payroll policy and cycles. Payroll runs semimonthly: 15th and last business day of each month. Change direct deposit details in ADP by the 10th. W-2 forms are sent out by January 31st."
  },
  {
    id: "doc_15",
    name: "Stock Options and Equity Grant Guide.pdf",
    type: "PDF",
    size: "2.7 MB",
    space: "personal",
    uploader: "HR",
    uploadDate: "2026-02-12",
    tags: ["Finance", "Benefits", "Equity"],
    summary: "Explains standard vesting schedules, post-termination exercise windows, and tax implications of ISOs/NSOs.",
    keyPoints: [
      "Standard stock options follow a 4-year vesting schedule with a 1-year cliff.",
      "Post-termination exercise window is limited to 90 days from official end-date.",
      "Vesting occurrences execute monthly on the 1st after the 1-year cliff has cleared.",
      "Carta is our platform of record for managing all equity grants and allocations."
    ],
    importantSections: [
      "Standard Vesting Schedule & Cliff",
      "Post-Termination Exercise Constraints",
      "Carta Interface Logging"
    ],
    suggestedQuestions: [
      "What is our stock option vesting schedule?",
      "How long do I have to exercise options after leaving?",
      "What portal is used to check stock options?"
    ],
    relatedDocuments: ["doc_3", "doc_13"],
    content: "Vesting options policy. Vesting is 4-year schedule with 1-year cliff. Post-employment exercise limit is 90 days. Carta is used to manage grants."
  },

  // ==========================================
  // ENGINEERING & TECHNICAL (16-30)
  // ==========================================
  {
    id: "doc_16",
    name: "Engineering Code Review Standard.docx",
    type: "DOCX",
    size: "1.1 MB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-03-05",
    tags: ["Engineering", "Guides", "Standards"],
    summary: "Coding conventions, review checklists, PR sizes, approval rules, and automated lint compliance rules.",
    keyPoints: [
      "Pull Requests (PRs) must be reviewed by at least one engineer prior to merge.",
      "Maximum recommended size of a single PR is 400 lines of functional changes.",
      "CI builds must pass successfully with 100% test suite completion.",
      "Code coverage must not decrease as a result of any new PR contributions."
    ],
    importantSections: [
      "PR Approval Thresholds",
      "Target Code Review Sizes",
      "CI Verification Standards"
    ],
    suggestedQuestions: [
      "What are the requirements for merging a PR?",
      "What is the limit on lines of code in a PR?",
      "Does code coverage need to be checked during review?"
    ],
    relatedDocuments: ["doc_17", "doc_24"],
    content: "Engineering code reviews standards. At least one reviewer must approve PR. PR size limit is 400 lines of code changes. Test coverage must remain equal or increase. All CI tests must succeed."
  },
  {
    id: "doc_17",
    name: "Production Deployment Playbook.pdf",
    type: "PDF",
    size: "3.2 MB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-04-12",
    tags: ["Engineering", "DevOps", "Playbooks"],
    summary: "Blue-green deployment strategies, canary verification checklists, rollbacks, and incident escalation protocols.",
    keyPoints: [
      "Production releases occur exclusively on Tuesdays and Thursdays during off-peak hours (6 PM EST).",
      "Canary deployments direct 5% of web traffic to new nodes for a 30-minute validation period.",
      "Rollbacks must trigger automatically if API response latency increases by over 15%.",
      "PagerDuty handles page rotations in accordance with our system engineer schedules."
    ],
    importantSections: [
      "Scheduled Release Slots",
      "Canary Traffic Ratios",
      "Auto-Rollback Latency Conditions"
    ],
    suggestedQuestions: [
      "When can we deploy to production?",
      "How long is canary traffic validated?",
      "When is an auto-rollback triggered?"
    ],
    relatedDocuments: ["doc_16", "doc_18"],
    content: "Production deployment playbook. Releases are restricted to Tuesdays and Thursdays starting at 6 PM EST. Canary traffic is 5% for 30 minutes. Auto-rollback kicks in if latency increases by 15%. PagerDuty routes paging alert logs."
  },
  {
    id: "doc_18",
    name: "Data Security and Access Policy.pdf",
    type: "PDF",
    size: "2.1 MB",
    space: "organization",
    uploader: "Admin",
    uploadDate: "2026-01-20",
    tags: ["Engineering", "Security", "Compliance"],
    summary: "Access rights framework, password criteria, MFA requirements, database encryption, and clean desk guidelines.",
    keyPoints: [
      "Multi-Factor Authentication (MFA) is mandatory for all access connections.",
      "Passwords must be at least 14 characters long and updated every 90 days.",
      "All production databases must be encrypted at rest using AES-256 protocols.",
      "VPN connections are required for accessing staging or production environments."
    ],
    importantSections: [
      "Mandatory MFA Constraints",
      "Database Encryption Protocols",
      "VPN Access Standards"
    ],
    suggestedQuestions: [
      "What is our password policy?",
      "Is MFA required?",
      "What encryption is used for database backups?"
    ],
    relatedDocuments: ["doc_5", "doc_17"],
    content: "Data security rules. MFA is required on all portals. Password parameters: 14 characters minimum, 90-day rotation. Production data is encrypted with AES-256. Staging access requires secure VPN link."
  },
  {
    id: "doc_19",
    name: "Database Schema and Microservices.pdf",
    type: "PDF",
    size: "4.5 MB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-02-18",
    tags: ["Engineering", "Architecture", "Database"],
    summary: "High-level database entity designs, primary key strategies, service domains, and data synchronization queues.",
    keyPoints: [
      "We use PostgreSQL as the primary transactional store, and Redis for session caches.",
      "All tables must include auto-generated UUID primary keys and standard audit columns.",
      "Microservice communication runs asynchronously over RabbitMQ events.",
      "Database migrations run automatically during deployment pipelines."
    ],
    importantSections: [
      "Primary Databases & Cache",
      "Audit Column Standards",
      "Message Queue Architecture"
    ],
    suggestedQuestions: [
      "What databases do we use?",
      "How do microservices communicate?",
      "Are database migrations automated?"
    ],
    relatedDocuments: ["doc_16", "doc_24"],
    content: "Database microservices schemas. PostgreSQL is transactional, Redis is caching layer. Tables must use UUIDs. Services speak using RabbitMQ event buses. Migrations run inside deployment pipelines."
  },
  {
    id: "doc_20",
    name: "APIs and Webhook Specifications.docx",
    type: "DOCX",
    size: "2.8 MB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-03-22",
    tags: ["Engineering", "Guides", "APIs"],
    summary: "API conventions, pagination schemes, error code formats, rate limits, and external webhook integrations.",
    keyPoints: [
      "REST APIs return JSON response bodies following standard OpenAPI formats.",
      "Rate limits are capped at 1,000 requests per token per minute.",
      "Page queries are 0-indexed, defaulting to 20 items per request.",
      "Webhook delivery tries 3 times with exponential backoff on delivery errors."
    ],
    importantSections: [
      "API Structure Guidelines",
      "Token Rate Constraints",
      "Webhook Backoff Policies"
    ],
    suggestedQuestions: [
      "What is the API rate limit?",
      "How are API pages indexed?",
      "What is the webhook retry policy?"
    ],
    relatedDocuments: ["doc_19", "doc_21"],
    content: "API webhooks guidelines. REST APIs use OpenAPI JSON format. Token rate limits are 1000 requests/minute. Pagination is 0-indexed with size 20 defaults. Webhook retry limit is 3 attempts using backoff."
  },
  {
    id: "doc_21",
    name: "API Onboarding and Token Guide.pdf",
    type: "PDF",
    size: "1.4 MB",
    space: "personal",
    uploader: "Admin",
    uploadDate: "2026-04-01",
    tags: ["Engineering", "APIs", "Guides"],
    summary: "Tutorial on generating developer tokens, using sandbox resources, and configuring headers.",
    keyPoints: [
      "Developer tokens are created in the settings portal under 'API Keys'.",
      "Auth headers must use the 'Authorization: Bearer <token>' format.",
      "Sandbox environments simulate real data using simulated mock delays.",
      "Secret keys should never be committed into GitHub files."
    ],
    importantSections: [
      "Token Creation Portals",
      "Auth Header Configuration",
      "GitHub Committing Cautions"
    ],
    suggestedQuestions: [
      "How do I generate an API key?",
      "What header format is used for API requests?",
      "Should I push API keys to Git?"
    ],
    relatedDocuments: ["doc_20", "doc_22"],
    content: "API onboarding. Keys are created under settings. Authorization headers must use 'Bearer <token>'. Do not commit keys to GitHub repository files. Use local environment configuration files."
  },
  {
    id: "doc_22",
    name: "System Disaster Backup Policy.pdf",
    type: "PDF",
    size: "2.3 MB",
    space: "organization",
    uploader: "Admin",
    uploadDate: "2026-01-30",
    tags: ["Operations", "Security", "DevOps"],
    summary: "Disaster recovery tiers, database snapshots schedules, point-in-time recoveries, and mock drill parameters.",
    keyPoints: [
      "Full system snapshots are generated daily at 2:00 AM UTC.",
      "Point-in-time recovery logs are preserved in AWS S3 with a retention of 14 days.",
      "Recovery Point Objective (RPO) is 4 hours; Recovery Time Objective (RTO) is 8 hours.",
      "Disaster simulation exercises are run once every six months."
    ],
    importantSections: [
      "Backup Schedules",
      "RPO and RTO Goals",
      "Disaster Drill Frequencies"
    ],
    suggestedQuestions: [
      "When are database backups taken?",
      "What is our RPO and RTO?",
      "How often are disaster recovery drills performed?"
    ],
    relatedDocuments: ["doc_17", "doc_18"],
    content: "Disaster Recovery Policy. Daily snapshots happen at 2:00 AM UTC. Point-in-time logs remain in AWS S3 for 14 days. Recovery objectives: RPO = 4 hrs, RTO = 8 hrs. Active tests are run biannually."
  },
  {
    id: "doc_23",
    name: "Service Level Agreement (SLA) Matrix.pdf",
    type: "PDF",
    size: "1.9 MB",
    space: "organization",
    uploader: "Developer",
    uploadDate: "2026-02-15",
    tags: ["Operations", "Compliance", "Legal"],
    summary: "Contractual guarantees for platform uptime, support response hours, bug fix speeds, and client refunds.",
    keyPoints: [
      "Core platform uptime guarantees are set to 99.9% excluding scheduled intervals.",
      "Priority 1 incidents require an initial response from Support inside 15 minutes.",
      "Priority 2 issues must be resolved or mitigated within 12 business hours.",
      "Failure to meet monthly SLA parameters results in a 10% credit discount."
    ],
    importantSections: [
      "Target Uptime SLAs",
      "P1 Escalation Speeds",
      "Failure Credit Structures"
    ],
    suggestedQuestions: [
      "What is our platform uptime SLA?",
      "How fast must we respond to a P1 issue?",
      "What happens if we breach our SLA?"
    ],
    relatedDocuments: ["doc_22", "doc_43"],
    content: "Service SLA metrics. Platform target uptime is 99.9%. P1 support responses are capped at 15 minutes. P2 issues must be addressed in 12 hours. Breach credits award 10% monthly offsets."
  },
  {
    id: "doc_24",
    name: "CI-CD Deployment Pipeline Guide.docx",
    type: "DOCX",
    size: "1.7 MB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-03-15",
    tags: ["Engineering", "DevOps", "Guides"],
    summary: "GitHub Actions structure, runner configs, build caching rules, artifact storage, and staging deployments.",
    keyPoints: [
      "GitHub Actions is our main automation tool for integration and delivery pipelines.",
      "Node modules and build caches are configured to refresh on lock-file updates.",
      "Successful merges into 'main' automatically trigger container builds for staging.",
      "Slack notifications are dispatched automatically for any broken master branches."
    ],
    importantSections: [
      "Main Workflow Setup",
      "Build Caching Configurations",
      "Slack Outage Alerts"
    ],
    suggestedQuestions: [
      "What tool is used for CI/CD?",
      "Where do merge branches deploy?",
      "Are build errors sent to Slack?"
    ],
    relatedDocuments: ["doc_16", "doc_17"],
    content: "CI/CD Pipeline documentation. We use GitHub Actions. Caching is tied to package-lock.json changes. Merges to main trigger docker container builds on staging servers. Build breaks send alerts to Slack channels."
  },
  {
    id: "doc_25",
    name: "Product Roadmap 2026.pdf",
    type: "PDF",
    size: "3.5 MB",
    space: "team",
    uploader: "Developer",
    uploadDate: "2026-01-20",
    tags: ["Product", "Planning", "Roadmaps"],
    summary: "Strategic product roadmap showing core milestones, feature updates, and AI agent additions across Q1-Q4.",
    keyPoints: [
      "Q1 focuses on semantic workplace integrations and Slack assistant rollouts.",
      "Q2 centers on visual knowledge graphs and contextual document grouping.",
      "Q3 will see custom fine-tuning and active data ingestion integrations.",
      "Q4 focuses on internationalization support and enterprise encryption keys."
    ],
    importantSections: [
      "Q1-Q2 Launch Items",
      "Q3 Fine-Tuning Models",
      "Q4 Enterprise Security Keys"
    ],
    suggestedQuestions: [
      "What features are scheduled for Q1?",
      "When are visual knowledge graphs launching?",
      "What is planned for Q4?"
    ],
    relatedDocuments: ["doc_13", "doc_26"],
    content: "Product Roadmap for 2026. Roadmap timelines: Q1 delivers Slack assistant integrations. Q2 focuses on Knowledge Graphs. Q3 implements fine-tuning layers. Q4 delivers enterprise key integrations."
  },
  {
    id: "doc_26",
    name: "User Personas and Client Profiles.docx",
    type: "DOCX",
    size: "2.2 MB",
    space: "team",
    uploader: "Developer",
    uploadDate: "2026-02-05",
    tags: ["Product", "Guides", "Design"],
    summary: "Definitions of our core target demographics: developer personas, enterprise admins, and general corporate staff.",
    keyPoints: [
      "Persona 'Dev Dave' values CLI tools, API integrations, and clear technical files.",
      "Persona 'HR Helen' prioritizes clean workspaces, easy search, and automated tags.",
      "Persona 'Manager Mary' wants visual reports, stats cards, and Slack queries logs."
    ],
    importantSections: [
      "Developer Profile Specs",
      "HR Manager Profile Specs",
      "Director Level Analytics Needs"
    ],
    suggestedQuestions: [
      "Who are our core user personas?",
      "What does the HR persona care about?",
      "What metrics are important for managers?"
    ],
    relatedDocuments: ["doc_25", "doc_27"],
    content: "User Personas profiles. Dev Dave focuses on API access and Git integrations. HR Helen requires clean dashboards and simple categorization UI. Manager Mary wants visual dashboards and Slack usage records."
  },
  {
    id: "doc_27",
    name: "Competitor Market Analysis 2026.pdf",
    type: "PDF",
    size: "4.1 MB",
    space: "personal",
    uploader: "Developer",
    uploadDate: "2026-03-01",
    tags: ["Product", "Planning", "Executive"],
    summary: "Comparison study examining Glean, Notion AI, and Microsoft Copilot features, pricing tiers, and integrations.",
    keyPoints: [
      "Glean has strong enterprise connectors but lacks custom visual graphs.",
      "Notion AI excels in content writing but struggles with raw code search formats.",
      "Microsoft Copilot works inside Office but lacks external tool integrations.",
      "IntelliKB differentiates by embedding a dedicated Slack knowledge assistant."
    ],
    importantSections: [
      "Competitor Vector Search Audits",
      "Pricing Tier Gaps",
      "IntelliKB Competitive Differences"
    ],
    suggestedQuestions: [
      "How do we compare against Glean?",
      "What are Notion AI's weaknesses?",
      "What is our main competitive differentiator?"
    ],
    relatedDocuments: ["doc_13", "doc_25"],
    content: "Competitor Market Analysis. Competitor profiles: Glean has solid indexes but lacks visual graphs. Notion AI does not search source code files well. Copilot is tied to MS systems. IntelliKB stands out with Slack features."
  },
  {
    id: "doc_28",
    name: "Feature Specification Template.docx",
    type: "DOCX",
    size: "450 KB",
    space: "organization",
    uploader: "Developer",
    uploadDate: "2026-01-15",
    tags: ["Product", "Guides", "Standards"],
    summary: "Blank boilerplate form showing mandatory details required for proposing new platform features.",
    keyPoints: [
      "Proposals must state Problem Statements, Expected Metrics, and Scope boundaries.",
      "Design mocks must be reviewed by the UX team before coding starts.",
      "Engineering leads must fill out Database schema changes and migration plans.",
      "Feature toggles are required for all rollouts."
    ],
    importantSections: [
      "Proposing Layout Details",
      "UX Review Conditions",
      "Feature Toggle Rollout Rules"
    ],
    suggestedQuestions: [
      "How do I propose a new feature?",
      "Is a UX review mandatory for proposals?",
      "Are feature toggles required?"
    ],
    relatedDocuments: ["doc_10", "doc_26"],
    content: "Feature Spec proposal form. Document structure needs: Problem, Goals, Target Metrics, and Scope. UX signs off on layouts. Engineering documents database changes. Feature toggles are used for all code deploys."
  },
  {
    id: "doc_29",
    name: "Platform Version 2.4 Release Notes.pdf",
    type: "PDF",
    size: "890 KB",
    space: "organization",
    uploader: "Developer",
    uploadDate: "2026-04-10",
    tags: ["Product", "Updates", "Compliance"],
    summary: "Log of bug corrections, performance enhancements, and new feature highlights in the 2.4 release.",
    keyPoints: [
      "Added support for Slack thread scanning and indexing.",
      "Improved semantic search speed by 40% using database indexing.",
      "Resolved a UI glitch affecting Safari dropdown overlays.",
      "Security patches applied to prevent API cross-origin tokens leaking."
    ],
    importantSections: [
      "New Indexing Integrations",
      "Search Latency Enhancements",
      "Safari Overlays Bug Fixes"
    ],
    suggestedQuestions: [
      "When was Slack thread support added?",
      "How much faster is semantic search in v2.4?",
      "What bugs were fixed in the latest version?"
    ],
    relatedDocuments: ["doc_20", "doc_25"],
    content: "Version 2.4 release log. Outlines support for Slack thread scans. Search speed is improved by 40%. Fixed Safari layouts. Patched API security headers."
  },
  {
    id: "doc_30",
    name: "IT Infrastructure Architecture.pdf",
    type: "PDF",
    size: "5.4 MB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-01-10",
    tags: ["Engineering", "Architecture", "DevOps"],
    summary: "Network topology mapping, load balancer rules, CDN nodes, caching configurations, and server scaling policies.",
    keyPoints: [
      "We deploy across AWS regions us-east-1 and us-west-2.",
      "Load balancer rules utilize round-robin distribution with sticky sessions.",
      "Cloudflare CDN caches assets, applying custom rate-limiting rules.",
      "Auto-scaling launches extra instances when CPU loads remain over 75% for 5 minutes."
    ],
    importantSections: [
      "Multi-Region AWS Deployments",
      "Load Balancer Settings",
      "Cloudflare Firewall Controls"
    ],
    suggestedQuestions: [
      "What AWS regions do we use?",
      "How do load balancers distribute traffic?",
      "When do servers auto-scale?"
    ],
    relatedDocuments: ["doc_17", "doc_22"],
    content: "IT infrastructure documentation. Active in us-east-1 and us-west-2 AWS zones. Load balancers use round-robin and sticky logs. Cloudflare handles CDN caching. Auto-scaling adds servers at 75% CPU load."
  },

  // ==========================================
  // OPERATIONS & FACILITIES (31-35)
  // ==========================================
  {
    id: "doc_31",
    name: "Office Safety and Health Handbook.pdf",
    type: "PDF",
    size: "1.8 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-02-05",
    tags: ["Operations", "Safety", "HR"],
    summary: "Regulations for ergonomic assessments, workplace safety, first-aid box sites, and injury reporting.",
    keyPoints: [
      "Ergonomic desk assessments can be requested from Facilities at any time.",
      "First-aid cabinets are located adjacent to the kitchen on every office floor.",
      "Incidents or minor injuries must be logged via HR within 24 hours.",
      "Eye-wash stations are installed in the Floor 1 lab testing facility."
    ],
    importantSections: [
      "Ergonomic Evaluation Forms",
      "First Aid Storage Centers",
      "Incident Logging Procedures"
    ],
    suggestedQuestions: [
      "How do I request an ergonomic desk assessment?",
      "Where are the first aid boxes?",
      "What is the deadline to report a work injury?"
    ],
    relatedDocuments: ["doc_6", "doc_32"],
    content: "Office safety guidelines. Request ergonomic reviews from facilities staff. First aid is near the kitchen area. Incidents must be filed in 24 hours. Eye-wash station is on floor 1."
  },
  {
    id: "doc_32",
    name: "Facilities Booking and Visitors Policy.docx",
    type: "DOCX",
    size: "950 KB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-03-01",
    tags: ["Operations", "Facilities", "Policies"],
    summary: "Guidelines for registering guests, booking event spaces, and building security pass allocations.",
    keyPoints: [
      "All external visitors must register at the reception desk upon entry.",
      "Visitor passes are temporary and must remain visible during visits.",
      "Event spaces (e.g. Boardroom A) must be reserved 5 days in advance.",
      "Guests must be accompanied by their employee sponsor at all times."
    ],
    importantSections: [
      "Visitor Registration Steps",
      "Security Badge Guidelines",
      "Boardroom Booking Deadlines"
    ],
    suggestedQuestions: [
      "How do I register an office visitor?",
      "Do visitors need badges?",
      "How far in advance must I book the boardroom?"
    ],
    relatedDocuments: ["doc_7", "doc_31"],
    content: "Visitor policy. Register guests at front desk. Visitor passes must be visible. Reserve Boardroom A 5 days ahead. Sponsors must accompany guests."
  },
  {
    id: "doc_33",
    name: "Remote Access VPN and Security Setup.txt",
    type: "TXT",
    size: "8 KB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-01-12",
    tags: ["Engineering", "Security", "Guides"],
    summary: "Step-by-step instructions for installing OpenVPN and configuring keys for accessing staging databases.",
    keyPoints: [
      "Download the OpenVPN client from our internal download registry.",
      "Generate profile key profiles in the IT help portal.",
      "MFA prompts will display on your phone for every connection attempt.",
      "VPN connections auto-disconnect after 12 hours of inactivity."
    ],
    importantSections: [
      "Client Installation Steps",
      "IT Profile Configurations",
      "Auto-Disconnect Parameters"
    ],
    suggestedQuestions: [
      "How do I install the VPN client?",
      "Where do I request VPN profiles?",
      "How long before the VPN logs me out?"
    ],
    relatedDocuments: ["doc_18", "doc_34"],
    content: "VPN installation guide. Download OpenVPN client. Request keys from IT portal. Approve MFA prompts on authentication. Active links expire after 12 hours."
  },
  {
    id: "doc_34",
    name: "Incident Response and Disaster Plan.pdf",
    type: "PDF",
    size: "2.6 MB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-02-20",
    tags: ["Engineering", "DevOps", "Policies"],
    summary: "Outlines severity ratings (Sev-0 to Sev-3), war-room setups, internal/external communication, and post-mortem review templates.",
    keyPoints: [
      "Sev-0 represents a total platform outage, requiring an immediate Slack war-room.",
      "Incident commanders lead Sev-0 resolution, directing developer workflows.",
      "Status page logs must be updated every 20 minutes during active outages.",
      "Post-mortem reviews are scheduled inside 48 hours of service stabilization."
    ],
    importantSections: [
      "Incident Severity Metrics",
      "Outage Update Frequencies",
      "Post-Mortem Timeline Schedules"
    ],
    suggestedQuestions: [
      "What is a Sev 0 incident?",
      "How often should the status page be updated?",
      "When are post-mortem reviews held?"
    ],
    relatedDocuments: ["doc_17", "doc_22"],
    content: "Incident response plan. Sev-0 outages require immediate war-rooms. Incident commanders direct fixes. Status pages update every 20 minutes. Post-mortems are written in 48 hours."
  },
  {
    id: "doc_35",
    name: "Asset Management and Hardware Refresh.pdf",
    type: "PDF",
    size: "1.3 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-03-05",
    tags: ["Operations", "Facilities", "Policies"],
    summary: "Details corporate hardware lifecycle, laptop refresh durations, return parameters, and software installs auditing.",
    keyPoints: [
      "Employee laptops are eligible for upgrade refresh every 3 years.",
      "Laptops must be returned to IT within 5 days of worker departures.",
      "Only software listed in the IT portal can be installed on work machines.",
      "IT runs automated hardware security sweeps on the 1st of every month."
    ],
    importantSections: [
      "Laptop Upgrade Eligibility",
      "Departure Hardware Collection",
      "Approved Software Catalogs"
    ],
    suggestedQuestions: [
      "How often can I upgrade my laptop?",
      "What is the deadline to return my laptop after leaving?",
      "What software am I allowed to install?"
    ],
    relatedDocuments: ["doc_4", "doc_18"],
    content: "Hardware refresh cycles. Laptops can be updated every 3 years. Exit returns must complete in 5 days. Install only whitelist software tools. Swings check for rogue software monthly."
  },

  // ==========================================
  // MARKETING & SALES (36-40)
  // ==========================================
  {
    id: "doc_36",
    name: "Brand Design and Writing Guidelines.pdf",
    type: "PDF",
    size: "3.7 MB",
    space: "organization",
    uploader: "Developer",
    uploadDate: "2026-01-20",
    tags: ["Marketing", "Guides", "Design"],
    summary: "Brand color specifications, logo spacings, typographic standards, and voice/tone frameworks for public posts.",
    keyPoints: [
      "Primary brand color is Royal Blue (#2563EB), and Indigo (#4F46E5) is the accent.",
      "Our tone is confident, professional, accessible, and direct.",
      "Always leave 20% clear space buffer around the logo graphic.",
      "Outfit is our primary header font; Inter is the body text font."
    ],
    importantSections: [
      "Brand Color Coordinates",
      "Tone and Voice Directives",
      "Logo Padding Restrictions"
    ],
    suggestedQuestions: [
      "What are our official brand colors?",
      "How would you describe our brand voice?",
      "What font family do we use for headers?"
    ],
    relatedDocuments: ["doc_26", "doc_38"],
    content: "Brand styling guidelines. Blue (#2563EB) and Indigo (#4F46E5) are core colors. Logo buffer is 20%. Header font is Outfit. Body font is Inter. Tone is confident and professional."
  },
  {
    id: "doc_37",
    name: "Enterprise Sales Playbook 2026.docx",
    type: "DOCX",
    size: "2.4 MB",
    space: "team",
    uploader: "Developer",
    uploadDate: "2026-02-18",
    tags: ["Sales", "Marketing", "Playbooks"],
    summary: "Pitch decks, pricing tier structures, competitor counters, objection handling scripts, and client demo guidelines.",
    keyPoints: [
      "Enterprise contracts require a minimum commitment of 50 seats.",
      "Standard pricing starts at $15 per user per month, billed annually.",
      "Discount triggers over 20% require approval from the Sales VP.",
      "Demo environments must use populated templates, avoiding blank panels."
    ],
    importantSections: [
      "Enterprise Seat Minimums",
      "Base Pricing Metrics",
      "VP Level Discount Triggers"
    ],
    suggestedQuestions: [
      "What is the minimum seat count for enterprise?",
      "How much does the platform cost?",
      "Who approves custom sales discounts?"
    ],
    relatedDocuments: ["doc_11", "doc_36"],
    content: "Sales playbook. Enterprise seats must be at least 50. Pricing is $15/user/month billed annually. Discount adjustments above 20% require VP signature. Demos need rich layouts."
  },
  {
    id: "doc_38",
    name: "Marketing Editorial Calendar Q2.txt",
    type: "TXT",
    size: "15 KB",
    space: "team",
    uploader: "Developer",
    uploadDate: "2026-03-25",
    tags: ["Marketing", "Planning", "Schedules"],
    summary: "Weekly blog outlines, guest posts, newsletter topics, and launch campaign dates for Q2.",
    keyPoints: [
      "April focuses on 'Automating Knowledge Management' blogs.",
      "May schedules the launch of the new Slack Knowledge Assistant feature.",
      "June centers on 'Anti-Hallucination Architectures' security studies.",
      "Weekly newsletters release every Thursday morning at 9:00 AM EST."
    ],
    importantSections: [
      "Monthly Campaign Themes",
      "Slack Assistant Feature Push",
      "Newsletter Release Times"
    ],
    suggestedQuestions: [
      "What is the blogging theme for April?",
      "When is the Slack integration marketing push?",
      "What day do newsletters go out?"
    ],
    relatedDocuments: ["doc_25", "doc_36"],
    content: "Q2 Marketing Calendar. April focuses on Automation blogs. May pushes the Slack Assistant tool features. June centers on Anti-Hallucination research posts. Newsletters send Thursdays at 9:00 AM EST."
  },
  {
    id: "doc_39",
    name: "Customer Support Escalation Scripts.docx",
    type: "DOCX",
    size: "1.6 MB",
    space: "team",
    uploader: "Developer",
    uploadDate: "2026-02-10",
    tags: ["Sales", "Operations", "Guides"],
    summary: "Templates for support reps resolving login errors, account cancellations, and performance delays.",
    keyPoints: [
      "Standard responses should thank the user and set expectations.",
      "Login errors must be routed to Tier 2 engineering if unresolved in 10 minutes.",
      "Account cancellation queries require routing to Customer Success Managers.",
      "Platform lags require the agent to check the AWS status page first."
    ],
    importantSections: [
      "Tier 2 Routing Thresholds",
      "CSM Hand-off Protocols",
      "Infrastructure Status Audits"
    ],
    suggestedQuestions: [
      "When do I escalate a login issue to engineering?",
      "Who handles account cancellations?",
      "What should I check if a customer reports latency?"
    ],
    relatedDocuments: ["doc_23", "doc_34"],
    content: "Support escalation workflows. Escalate login blocks to Tier 2 in 10 minutes. Cancellation tickets go to Customer Success. Latency reports require checking AWS status dashboards first."
  },
  {
    id: "doc_40",
    name: "Public Relations and Press Guidelines.pdf",
    type: "PDF",
    size: "1.1 MB",
    space: "organization",
    uploader: "Developer",
    uploadDate: "2026-03-20",
    tags: ["Marketing", "Policies", "Legal"],
    summary: "Procedures for engaging media, public comments limits, social media postings, and crisis control protocols.",
    keyPoints: [
      "Only designated spokespersons are allowed to make public statements.",
      "Press releases must be approved by Legal before dispatch.",
      "Employees must include a disclaimer on personal social media handles.",
      "Crisis updates must route through the CMO's office."
    ],
    importantSections: [
      "Designated Spokespersons",
      "Legal Press Clearance",
      "Personal Account Disclaimers"
    ],
    suggestedQuestions: [
      "Who can speak to the press?",
      "Do press releases need legal approval?",
      "What is the social media posting policy?"
    ],
    relatedDocuments: ["doc_5", "doc_44"],
    content: "PR policies. Only spokespersons make media statements. Legal approves press statements. Personal social accounts must use disclaimer statements. Crisis events route to CMO."
  },

  // ==========================================
  // LEGAL & COMPLIANCE (41-45)
  // ==========================================
  {
    id: "doc_41",
    name: "Non-Disclosure Agreement (NDA) Template.docx",
    type: "DOCX",
    size: "320 KB",
    space: "organization",
    uploader: "Admin",
    uploadDate: "2026-01-05",
    tags: ["Legal", "Templates", "Compliance"],
    summary: "Standard mutual non-disclosure contract used for external contractors and partner integrations.",
    keyPoints: [
      "Confidentiality duration is set to 3 years from the contract signature.",
      "Governing law is defined as the State of Delaware.",
      "Information shared prior to contract date is not covered under protections.",
      "Modifications must be signed by both corporate parties."
    ],
    importantSections: [
      "Confidentiality Timeframes",
      "State Governing Laws",
      "Exclusion Disclaimers"
    ],
    suggestedQuestions: [
      "How long is our standard NDA valid?",
      "What state's law governs our contracts?",
      "Are modifications to the NDA permitted?"
    ],
    relatedDocuments: ["doc_5", "doc_42"],
    content: "Mutual NDA template. Confidentiality binds for 3 years. Delaware governs contracts. Modifications must be signed by both stakeholders."
  },
  {
    id: "doc_42",
    name: "Corporate Privacy Policy 2026.pdf",
    type: "PDF",
    size: "2.1 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-12",
    tags: ["Legal", "Compliance", "Policies"],
    summary: "Explains how customer data is processed under GDPR, CCPA, and SOC2 guidelines.",
    keyPoints: [
      "We collect user analytics data only under explicit opt-in confirmation.",
      "Users can request complete deletion of their account databases (Right to be Forgotten).",
      "Data processing registers are reviewed by DPO quarterly.",
      "Data breaches must be reported to regulators within 72 hours."
    ],
    importantSections: [
      "Opt-In Confirmation Rules",
      "Right to be Forgotten Steps",
      "Breach Reporting Time Limits"
    ],
    suggestedQuestions: [
      "Are we compliant with GDPR?",
      "How do users delete their data?",
      "What is the reporting timeline for data breaches?"
    ],
    relatedDocuments: ["doc_5", "doc_18"],
    content: "Corporate privacy policies. Compliant with GDPR & CCPA. We require opt-ins. Deletion requests must clear databases. Breaches require regulatory notifications in 72 hours."
  },
  {
    id: "doc_43",
    name: "Terms of Service Agreement.pdf",
    type: "PDF",
    size: "1.8 MB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-01-15",
    tags: ["Legal", "Compliance", "Policies"],
    summary: "Contractual terms governing user access to the SaaS tools, billing, and terminations.",
    keyPoints: [
      "Subscription plans auto-renew unless canceled 30 days prior.",
      "Accounts can be suspended immediately for platform abuse.",
      "Platform liability is capped at the total amount paid by customer in the previous 12 months.",
      "Disputes must go through binding arbitration in Delaware."
    ],
    importantSections: [
      "Auto-Renewal Clauses",
      "Account Suspension Rules",
      "Liability Cap Standards"
    ],
    suggestedQuestions: [
      "What is our policy on subscription auto-renewals?",
      "Under what conditions can accounts be suspended?",
      "What is the cap on corporate liability?"
    ],
    relatedDocuments: ["doc_23", "doc_42"],
    content: "Platform Terms of Service. Auto-renewals happen unless cancelled 30 days early. Abuse results in suspensions. Liability is capped at last 12 months payments. Disputes resolve via Delaware arbitration."
  },
  {
    id: "doc_44",
    name: "Intellectual Property Policy.pdf",
    type: "PDF",
    size: "1.5 MB",
    space: "organization",
    uploader: "Admin",
    uploadDate: "2026-01-20",
    tags: ["Legal", "Policies", "Compliance"],
    summary: "Guidelines on code ownership, open-source usage, patent filings, and proprietary assets security.",
    keyPoints: [
      "All code created during company hours is proprietary company property.",
      "Open-source libraries with AGPL licenses are strictly forbidden.",
      "Patent filings must be registered via the Legal portal prior to release.",
      "Company branding cannot be used for external projects without permission."
    ],
    importantSections: [
      "Code Ownership Rules",
      "Forbidden Open Source Licenses",
      "Patent Filing Workflows"
    ],
    suggestedQuestions: [
      "Who owns code I write at work?",
      "Are there any open source licenses we cannot use?",
      "How do I submit a patent proposal?"
    ],
    relatedDocuments: ["doc_5", "doc_41"],
    content: "Intellectual Property rules. Code created at work belongs to IntelliCorp. AGPL licenses are banned. Submit patents through Legal prior to publishing code. Branding usage requires permission."
  },
  {
    id: "doc_45",
    name: "Contractor Agreement Guidelines.docx",
    type: "DOCX",
    size: "1.2 MB",
    space: "team",
    uploader: "HR",
    uploadDate: "2026-02-10",
    tags: ["Legal", "Guides", "Compliance"],
    summary: "Onboarding requirements for external consultants, contract structures, invoice timings, and terminations.",
    keyPoints: [
      "Contractors must sign the standard NDA and IP ownership contracts.",
      "Billing operates on standard hourly terms with monthly invoice receipts.",
      "Termination is possible by either side with a 14-day notice.",
      "Background checks are mandatory prior to granting production key access."
    ],
    importantSections: [
      "Mandatory Contract Signatures",
      "Invoice Cycle Rules",
      "Background Check Policies"
    ],
    suggestedQuestions: [
      "What forms must contractors sign?",
      "What is the notice period for contractor termination?",
      "Are contractors background checked?"
    ],
    relatedDocuments: ["doc_12", "doc_41"],
    content: "Contractor agreement policies. NDAs and IP assignments are mandatory. Invoices file monthly. Notice periods are 14 days. Background checks are required before provisioning keys."
  },

  // ==========================================
  // SLACK DUMPS & COLLABORATION RECORDS (46-50)
  // ==========================================
  {
    id: "doc_46",
    name: "Slack Thread: Production Database Outage.json",
    type: "Slack Thread",
    size: "45 KB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-04-02",
    tags: ["Engineering", "Slack Thread", "Outages"],
    summary: "Slack discussion detailing a database connection pool exhaustion incident on April 2nd, 2026.",
    keyPoints: [
      "Incident started at 14:22 UTC due to spikes in API traffic.",
      "Admin increased database connection pool sizes in Kubernetes config.",
      "Service stabilized by 14:45 UTC with normal response latency.",
      "Action item: Set up alerts for db connection pools exceeding 80% capacity."
    ],
    importantSections: [
      { title: "Incident Start Time", page: 1, text: "14:22 UTC: Database latency spikes observed. Connection pool exhausted." },
      { title: "Mitigation Steps", page: 1, text: "14:35 UTC: Admin updated Kubernetes deployment configurations, bumping max connections from 100 to 250." },
      { title: "System Resolution", page: 1, text: "14:45 UTC: Pool connections cleared and latency dropped back to 120ms baseline." }
    ],
    suggestedQuestions: [
      "What caused the database outage on April 2nd?",
      "How did we fix the database connection issues?",
      "What was the action item from the database post-mortem?"
    ],
    relatedDocuments: ["doc_17", "doc_34"],
    content: "Slack thread log from April 2nd. 14:22: alerts trigger for postgres latency. Admin: 'looks like connection pool limit hit.' Developer: 'seeing 100% CPU on RDS.' 14:35: Admin logs change in deployment bumping pool from 100 to 250. 14:45: connection pool clears and latency returns to normal."
  },
  {
    id: "doc_47",
    name: "Slack Thread: Reimbursement Limits Discussion.json",
    type: "Slack Thread",
    size: "18 KB",
    space: "organization",
    uploader: "HR",
    uploadDate: "2026-03-12",
    tags: ["Finance", "Slack Thread", "Policies"],
    summary: "Slack dialogue clarifying mobile phone allowances and team dinner budgets.",
    keyPoints: [
      "Mobile phone stipends are confirmed at $50 per month for qualifying roles.",
      "Team dinner celebrations are allocated $60 per person quarterly.",
      "HR confirmed that receipts must go to Expensify before the 25th.",
      "Uber claims for night shifts (after 9:00 PM) are fully reimbursed."
    ],
    importantSections: [
      { title: "Mobile Stipend Confirmation", page: 1, text: "HR: Mobile allowances are confirmed at $50/month for active support and on-call teams." },
      { title: "Team Dinner Allowances", page: 1, text: "HR: Dinner allowances are capped at $60 per person per quarter. Alcohol limits apply." },
      { title: "Night Travel Claims", page: 1, text: "Uber rides home are covered 100% for employees working after 9:00 PM EST." }
    ],
    suggestedQuestions: [
      "What is the mobile phone stipend?",
      "What is the budget for team dinners?",
      "Are late-night Uber rides covered?"
    ],
    relatedDocuments: ["doc_11", "doc_12"],
    content: "Slack discussion. Sarah: 'Yes, mobile phone stipends are $50/month for on-call engineers.' Marcus: 'Can we claim team dinners?' Sarah: 'Dinner budget is $60 per person each quarter.' Alex: 'Are late night rides covered?' Sarah: 'Yes, rides home after 9:00 PM are covered.'"
  },
  {
    id: "doc_48",
    name: "Slack Thread: Q3 Hackathon Planning.json",
    type: "Slack Thread",
    size: "24 KB",
    space: "team",
    uploader: "Developer",
    uploadDate: "2026-05-18",
    tags: ["Product", "Slack Thread", "Planning"],
    summary: "Collaboration chat detailing team formation and core target ideas for AI Hackathon 2025.",
    keyPoints: [
      "Team decided to tackle Problem Statement 2: Intelligent Slack Knowledge Base.",
      "Developer handles UI layout and mock integrations.",
      "Admin builds semantic retrieval scripts and indexing models.",
      "Target is to showcase a simulated Slack interface with complete citations."
    ],
    importantSections: [
      "Problem Statement Focus",
      "Role Assignments",
      "Target Features list"
    ],
    suggestedQuestions: [
      "What hackathon problem statement is the team working on?",
      "Who is building the UI for the hackathon project?",
      "What is the target feature set for the demo?"
    ],
    relatedDocuments: ["doc_25", "doc_49"],
    content: "Slack sync. Marcus: 'Let's build for Problem Statement 2 - Intelligent Slack KB.' Alex: 'Agreed, it has a high scoring weight. I can write the semantic citation mock filters.' Marcus: 'I'll construct a premium mock dashboard and a Slack workspace simulator inside the app. Let's aim to show citations and permissions access control matrices.'"
  },
  {
    id: "doc_49",
    name: "Confluence Page: Microservices Deployment.url",
    type: "URL",
    size: "5 KB",
    space: "team",
    uploader: "Admin",
    uploadDate: "2026-02-12",
    tags: ["Engineering", "URL", "DevOps"],
    summary: "External reference URL mapping out microservice architecture boundaries and cluster setup.",
    keyPoints: [
      "Points to confluence.intellicorp.ai/wiki/spaces/ENG/pages/microservice-deploys.",
      "Describes container structures, port allocations, and node configs.",
      "Lists deployment URLs for staging, testing, and sandbox clusters.",
      "Last reviewed by Admin in February 2026."
    ],
    importantSections: [
      "Confluence Target Path",
      "Cluster Port Structures",
      "Active Cluster Endpoints"
    ],
    suggestedQuestions: [
      "Where can I find the microservice deployment confluence page?",
      "What configurations are documented on the microservices wiki page?",
      "Who reviewed the microservices deployment wiki?"
    ],
    relatedDocuments: ["doc_19", "doc_30"],
    content: "URL link pointing to confluence.intellicorp.ai/wiki/spaces/ENG/pages/microservice-deploys. Page outlines Kubernetes deployment templates, ports definitions, config maps, and database secrets mounting."
  },
  {
    id: "doc_50",
    name: "AWS Configuration Standards.url",
    type: "URL",
    size: "4 KB",
    space: "personal",
    uploader: "Admin",
    uploadDate: "2026-01-15",
    tags: ["Engineering", "URL", "Security"],
    summary: "Reference portal outlining standard AWS IAM policies, KMS encryption configurations, and secure subnet topologies.",
    keyPoints: [
      "URL directs to internal-wiki.intellicorp.ai/ops/aws-security-config.",
      "Outlines rules preventing public S3 bucket setups.",
      "Specifies mandatory KMS key rotations every 180 days.",
      "Last audit completed by Cloud Security leads in January 2026."
    ],
    importantSections: [
      "AWS Wiki Target Path",
      "S3 Public Restrictions",
      "KMS Key Rotation Timelines"
    ],
    suggestedQuestions: [
      "Where is the AWS security configuration guide?",
      "What are the S3 bucket access rules?",
      "How often must AWS KMS keys rotate?"
    ],
    relatedDocuments: ["doc_18", "doc_30"],
    content: "URL link pointing to internal-wiki.intellicorp.ai/ops/aws-security-config. Guides operations engineers on AWS secure setups: no public S3 buckets allowed, KMS keys must rotate every 180 days, private subnets for RDS clusters."
  }
];

export const MOCK_QUERIES = [
  { text: "What is the leave policy?", space: "organization", department: "Engineering", hits: 342, date: "2026-06-12" },
  { text: "What are my dental insurance limits?", space: "organization", department: "Sales", hits: 288, date: "2026-06-11" },
  { text: "What caused the database outage on April 2nd?", space: "team", department: "Engineering", hits: 195, date: "2026-06-12" },
  { text: "How do I generate an API key?", space: "personal", department: "Engineering", hits: 140, date: "2026-06-10" },
  { text: "What is the travel meal allowance?", space: "organization", department: "Marketing", hits: 110, date: "2026-06-08" },
  { text: "What is the hybrid work requirement?", space: "organization", department: "HR", hits: 95, date: "2026-06-09" }
];

export const KNOWLEDGE_GRAPH_NODES = [
  // Documents
  { id: "doc_1", label: "Leave & PTO Policy", type: "document", group: "HR" },
  { id: "doc_2", label: "Onboarding Playbook", type: "document", group: "HR" },
  { id: "doc_3", label: "Benefits Handbook", type: "document", group: "HR" },
  { id: "doc_11", label: "Expense & Travel Policy", type: "document", group: "Finance" },
  { id: "doc_13", label: "Annual Budget 2026", type: "document", group: "Finance" },
  { id: "doc_16", label: "Code Review Standards", type: "document", group: "Engineering" },
  { id: "doc_17", label: "Deployment Playbook", type: "document", group: "Engineering" },
  { id: "doc_19", label: "Database Schema Docs", type: "document", group: "Engineering" },
  { id: "doc_25", label: "Product Roadmap 2026", type: "document", group: "Product" },
  { id: "doc_36", label: "Brand Writing Guide", type: "document", group: "Marketing" },
  { id: "doc_46", label: "Slack: DB Outage Thread", type: "document", group: "Engineering" },
  { id: "doc_47", label: "Slack: Reimbursements Chat", type: "document", group: "Finance" },
  
  // Teams
  { id: "team_hr", label: "HR Team", type: "team", group: "Teams" },
  { id: "team_eng", label: "Engineering Team", type: "team", group: "Teams" },
  { id: "team_fin", label: "Finance Team", type: "team", group: "Teams" },
  { id: "team_prod", label: "Product Team", type: "team", group: "Teams" },

  // Projects
  { id: "proj_slack", label: "Slack Bot Launch", type: "project", group: "Projects" },
  { id: "proj_cloud", label: "AWS Security Migration", type: "project", group: "Projects" },

  // Topics
  { id: "topic_policies", label: "Policies", type: "topic", group: "Topics" },
  { id: "topic_ops", label: "Operations", type: "topic", group: "Topics" }
];

export const KNOWLEDGE_GRAPH_EDGES = [
  // HR relations
  { source: "doc_1", target: "team_hr" },
  { source: "doc_2", target: "team_hr" },
  { source: "doc_3", target: "team_hr" },
  { source: "doc_1", target: "topic_policies" },
  { source: "doc_3", target: "topic_policies" },
  
  // Finance relations
  { source: "doc_11", target: "team_fin" },
  { source: "doc_13", target: "team_fin" },
  { source: "doc_47", target: "team_fin" },
  { source: "doc_11", target: "topic_policies" },
  { source: "doc_47", target: "doc_11" }, // Slack discussion links to policy
  
  // Engineering relations
  { source: "doc_16", target: "team_eng" },
  { source: "doc_17", target: "team_eng" },
  { source: "doc_19", target: "team_eng" },
  { source: "doc_46", target: "team_eng" },
  { source: "doc_46", target: "doc_17" }, // Slack outage links to deployment playbook
  
  // Project connections
  { source: "proj_slack", target: "team_prod" },
  { source: "proj_slack", target: "team_eng" },
  { source: "doc_25", target: "proj_slack" },
  
  { source: "proj_cloud", target: "team_eng" },
  { source: "doc_19", target: "proj_cloud" },

  // Topic connections
  { source: "doc_17", target: "topic_ops" },
  { source: "doc_13", target: "topic_policies" }
];

export const MOCK_SLACK_QUERIES = [
  { id: "sq_1", user: "Admin", channel: "engineering", query: "/ask What caused the database outage on April 2nd?", status: "Success", response: "Connection pool limit exhaustion.", timestamp: "2026-06-13 11:24" },
  { id: "sq_2", user: "Developer", channel: "general", query: "/summarize Employee Leave and PTO Policy.pdf", status: "Success", response: "Generated 4-bullet executive summary.", timestamp: "2026-06-13 10:15" },
  { id: "sq_3", user: "HR", channel: "hr-benefits", query: "@IntelliKB What is the travel meal allowance?", status: "Success", response: "$75 domestic / $110 international.", timestamp: "2026-06-13 09:40" },
  { id: "sq_4", user: "Admin", channel: "engineering", query: "/search AWS S3 public bucket policy", status: "Success", response: "Found AWS Configuration Standards.url", timestamp: "2026-06-12 18:22" },
  { id: "sq_5", user: "HR", channel: "finance-ops", query: "/ask What is the refund policy for vendor contracts?", status: "No Match", response: "Sorry, I could not find relevant information in the uploaded knowledge base.", timestamp: "2026-06-12 14:10" }
];

export const MOCK_ANALYTICS_DATA = {
  questionsOverTime: [
    { name: "Mon", queries: 45, slackQueries: 80, confidence: 94 },
    { name: "Tue", queries: 60, slackQueries: 95, confidence: 95 },
    { name: "Wed", queries: 75, slackQueries: 110, confidence: 96 },
    { name: "Thu", queries: 90, slackQueries: 130, confidence: 96 },
    { name: "Fri", queries: 80, slackQueries: 120, confidence: 95 },
    { name: "Sat", queries: 25, slackQueries: 40, confidence: 93 },
    { name: "Sun", queries: 30, slackQueries: 45, confidence: 94 }
  ],
  documentGrowth: [
    { month: "Jan", count: 12 },
    { month: "Feb", count: 22 },
    { month: "Mar", count: 35 },
    { month: "Apr", count: 42 },
    { month: "May", count: 48 },
    { month: "Jun", count: 50 }
  ],
  categoryDistribution: [
    { name: "Engineering", value: 12 },
    { name: "HR & Benefits", value: 10 },
    { name: "Finance & Budget", value: 7 },
    { name: "Product & Plans", value: 6 },
    { name: "Operations & Safety", value: 5 },
    { name: "Legal & Compliance", value: 5 },
    { name: "Slack & URL Syncs", value: 5 }
  ],
  departmentEngagement: [
    { name: "Engineering", queries: 480, activeUsers: 24 },
    { name: "HR", queries: 120, activeUsers: 6 },
    { name: "Finance", queries: 190, activeUsers: 5 },
    { name: "Sales & Marketing", queries: 220, activeUsers: 14 },
    { name: "Product", queries: 150, activeUsers: 8 }
  ],
  recentActivity: [
    { id: "act_1", user: "HR", action: "Uploaded Document", target: "Performance Review and OKR Guide.pdf", time: "2 hours ago" },
    { id: "act_2", user: "Admin", action: "Generated Summary", target: "Production Deployment Playbook.pdf", time: "4 hours ago" },
    { id: "act_3", user: "Developer", action: "Queried AI via Slack", target: "What is the 401k match limit?", time: "5 hours ago" },
    { id: "act_4", user: "Admin", action: "Created Knowledge Space", target: "AWS Security Migration", time: "1 day ago" },
    { id: "act_5", user: "HR", action: "Modified Permissions", target: "Annual Budget and Financial Forecast 2026.pdf", time: "2 days ago" }
  ],
  knowledgeGaps: [
    { id: "gap_1", space: "Engineering Space", missingTopic: "Coding Guidelines", severity: "High", impactScore: "+4% Health" },
    { id: "gap_2", space: "Marketing Space", missingTopic: "Social Media Policy", severity: "Medium", impactScore: "+2% Health" },
    { id: "gap_3", space: "Finance Space", missingTopic: "Capital Expense Standard", severity: "Low", impactScore: "+1% Health" }
  ]
};

// Utility function to execute a semantic search against the preloaded documents database
export const querySemanticDatabase = (queryText, currentSpaceAccess = "organization", userTeam = "Engineering") => {
  const normalizedQuery = queryText.toLowerCase();
  
  // 1. Filter documents based on access control matrix
  // Org Space: Available to all
  // Team Space: Available if matching userTeam
  // Personal Space: Restricted to Administrator role or specific file owner (for simulation, we check space scopes)
  const accessibleDocs = MOCK_DOCUMENTS.filter(doc => {
    if (doc.space === "organization") return true;
    if (doc.space === "team") {
      // In a real database, we would check if userTeam matches the document's team tags or spaces.
      // Let's check if userTeam is 'Engineering' and if the document has 'Engineering' or 'Product' or 'Sales' tag.
      if (userTeam === "Human Resources" && doc.tags.includes("HR")) return true;
      if (userTeam === "Engineering" && (doc.tags.includes("Engineering") || doc.tags.includes("Product") || doc.tags.includes("Sales") || doc.tags.includes("Operations"))) return true;
      // Allow other spaces for demonstration
      return doc.tags.includes(userTeam) || doc.uploader === "HR" || doc.uploader === "Admin";
    }
    if (doc.space === "personal") {
      // Personal space files are accessible if currentSpaceAccess has permission (like 'personal' toggle enabled)
      return currentSpaceAccess === "personal" || currentSpaceAccess === "administrator";
    }
    return false;
  });

  // 2. Perform word-match semantic simulation
  let bestMatch = null;
  let highestScore = 0;

  for (const doc of accessibleDocs) {
    let score = 0;
    
    // Check if query hits keywords in tags (weight: 10)
    for (const tag of doc.tags) {
      if (normalizedQuery.includes(tag.toLowerCase())) {
        score += 10;
      }
    }
    
    // Check if query hits document name (weight: 15)
    if (normalizedQuery.includes(doc.name.toLowerCase().split('.')[0])) {
      score += 15;
    }

    // Check suggested questions (weight: 20)
    for (const q of doc.suggestedQuestions) {
      if (normalizedQuery.includes(q.toLowerCase()) || q.toLowerCase().includes(normalizedQuery)) {
        score += 25;
      }
    }

    // Check content overlap (weight: 1 per matched word)
    const words = normalizedQuery.split(/\s+/).filter(w => w.length > 3);
    for (const word of words) {
      if (doc.content.toLowerCase().includes(word)) {
        score += 2;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = doc;
    }
  }

  // 3. Return structured response or Anti-Hallucination response
  if (highestScore > 8 && bestMatch) {
    // Determine random page number from available sections or default
    const pageNum = bestMatch.importantSections && bestMatch.importantSections[0]?.page 
      ? bestMatch.importantSections[0].page 
      : Math.floor(Math.random() * 4) + 1;
      
    // Calculate a confidence score based on match strength (bounded between 85% and 99%)
    const confidence = Math.min(99, Math.max(85, Math.round(85 + (highestScore / 2))));

    // Select text snippet
    let retrievedText = bestMatch.importantSections && bestMatch.importantSections[0]?.text
      ? bestMatch.importantSections[0].text
      : bestMatch.keyPoints[0];

    // Build structured answer based on query
    let answerText;
    if (normalizedQuery.includes("leave") || normalizedQuery.includes("pto")) {
      answerText = "Employees accrue 20 annual leaves per year. Maternity leave is 16 weeks paid, and paternity leave is 4 weeks paid. Sick leave is 10 days.";
    } else if (normalizedQuery.includes("reimbursement") || normalizedQuery.includes("travel") || normalizedQuery.includes("meal") || normalizedQuery.includes("allowance")) {
      answerText = "The daily travel meal allowance (per diem) is capped at $75 in domestic zones, and $110 in international zones. Receipts are required for claims over $25.";
    } else if (normalizedQuery.includes("outage") || normalizedQuery.includes("database") || normalizedQuery.includes("april 2nd")) {
      answerText = "The Postgres database connection pool limit was hit under high API traffic load on April 2nd. It was resolved by increasing max connections from 100 to 250 in the Kubernetes config.";
    } else if (normalizedQuery.includes("401k") || normalizedQuery.includes("match") || normalizedQuery.includes("benefit")) {
      answerText = "The company matches 100% of employee 401(k) contributions up to 5% of base salary. Dental insurance limit is capped at $2,500 annually.";
    } else if (normalizedQuery.includes("vpn") || normalizedQuery.includes("openvpn")) {
      answerText = "VPN access is configured using OpenVPN. Profile keys are generated in the IT portal and require MFA confirmation. Auto-timeout occurs after 12 hours.";
    } else if (normalizedQuery.includes("onboarding") || normalizedQuery.includes("buddy")) {
      answerText = "The onboarding roadmap spans 90 days. Day 1 focuses on hardware and security; Week 1 connects the hire with a buddy; Month 1 requires product training.";
    } else if (normalizedQuery.includes("brand") || normalizedQuery.includes("color") || normalizedQuery.includes("font")) {
      answerText = "The primary brand color is Royal Blue (#2563EB) and the accent is Indigo (#4F46E5). Primary header font is Outfit, and Inter is the body text font.";
    } else {
      // Fallback custom generated sentence using keyPoints
      answerText = bestMatch.keyPoints.slice(0, 2).join(" ");
    }

    return {
      status: "success",
      answer: answerText,
      source: bestMatch.name,
      page: pageNum,
      confidence: `${confidence}%`,
      retrievedContext: retrievedText,
      tags: bestMatch.tags,
      suggestedQuestions: bestMatch.suggestedQuestions.filter(q => !normalizedQuery.includes(q.toLowerCase()))
    };
  }

  // Anti-Hallucination Trigger
  return {
    status: "error",
    answer: "Sorry, I could not find relevant information in the uploaded knowledge base.",
    source: "N/A",
    page: "N/A",
    confidence: "0%",
    retrievedContext: "No semantically matching documents found with sufficient confidence scores.",
    tags: [],
    suggestedQuestions: ["What is the leave policy?", "What caused the database outage on April 2nd?", "What is the travel meal allowance?"]
  };
};
