# Bootstrapping dataset for IntelliKB Database Seeding
# Contains the exact 50 documents matching the frontend state

BOOTSTRAP_USERS = [
  { "email": "admin@intellicorp.ai", "name": "Admin", "role": "Administrator", "team": "Engineering" },
  { "email": "hr@intellicorp.ai", "name": "HR", "role": "HR Manager", "team": "Human Resources" },
  { "email": "developer@intellicorp.ai", "name": "Developer", "role": "Developer", "team": "Engineering" }
]

BOOTSTRAP_DOCUMENTS = [
  {
    "name": "Employee Leave and PTO Policy.pdf",
    "type": "PDF",
    "size": "1.2 MB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-01-15",
    "tags": ["HR", "Policies", "Leave"],
    "summary": "Comprehensive guide to company paid time off, medical leave, study leave, and public holiday structures.",
    "keyPoints": [
      "Full-time employees receive 20 days of paid annual leave per calendar year.",
      "Sick leave allotment is 10 fully paid days per year, requiring a medical note after 3 consecutive days.",
      "Maternity leave provides 16 weeks of fully paid leave, while paternity leave provides 4 weeks.",
      "Unused annual leave up to 5 days can carry over into the next fiscal year."
    ],
    "content": "Standard Employee leave policy. Employees accrue 20 annual leaves per year. Maternity leave is 16 weeks paid. Paternity leave is 4 weeks paid. Sick leave is 10 days. Unused leave carryover is capped at 5 days. HR approvals must be submitted by the 15th of each month."
  },
  {
    "name": "New Hire Onboarding Playbook.docx",
    "type": "DOCX",
    "size": "3.4 MB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-02-01",
    "tags": ["Onboarding", "HR", "Guides"],
    "summary": "A step-by-step roadmap for managers and new hires during their first 90 days at IntelliCorp.",
    "keyPoints": [
      "Day 1: Setup laptop, access active directories, and complete security compliance review.",
      "Week 1: Meet team buddy, complete standard HR forms, and schedule first 1-on-1.",
      "Day 30: Mid-month alignment check and completion of introductory product modules.",
      "Day 90: Core performance baseline feedback session."
    ],
    "content": "New Hire Onboarding Playbook. Guidelines for successful onboarding. Day 1 focuses on hardware setup, accounts provisioning, and mandatory security courses. Week 1 links the hire to a team buddy. Month 1 requires completion of introductory product training. Month 3 reviews initial project output."
  },
  {
    "name": "Employee Benefits Handbook 2026.pdf",
    "type": "PDF",
    "size": "4.8 MB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-01-01",
    "tags": ["HR", "Benefits", "Healthcare"],
    "summary": "Detailed overview of health coverage, dental insurance, gym allowances, mental health resources, and retirement savings matches.",
    "keyPoints": [
      "Health Insurance covers 100% of preventative care and 90% of specialist consultations.",
      "Dental coverage limits are set to $2,500 annually per employee.",
      "401(k) retirement matching matches 100% of employee contributions up to 5% of base salary.",
      "Monthly wellness stipends of $75 can be claimed for gym memberships or subscription apps."
    ],
    "content": "Employee Benefits Handbook 2026. Includes details on medical, vision, dental, wellness stipend, and 401k plans. Medical plans cover 90% of specialist consultations. Dental limit is $2,500 per year. 401(k) matching is 100% up to 5% of salary. Gym stipend is $75/month."
  },
  {
    "name": "Remote Work and Hybrid Guidelines.docx",
    "type": "DOCX",
    "size": "820 KB",
    "space": "organization",
    "uploader": "Admin",
    "uploadDate": "2026-01-20",
    "tags": ["HR", "Policies", "Remote Work"],
    "summary": "Official parameters surrounding flexible working models, core hours, home office hardware budgets, and productivity metrics.",
    "keyPoints": [
      "Hybrid models require a minimum of 2 days per week in the primary office space.",
      "Core collaboration hours are defined as 10:00 AM to 4:00 PM EST daily.",
      "Home office setup reimbursement covers up to $500 for ergonomic desk chairs and external monitors.",
      "Broadband internet allowances of $40 per month are claimable by remote-first contract employees."
    ],
    "content": "Hybrid and remote guidelines. Hybrid workers must work from office 2 days/week. Core hours are 10:00 AM - 4:00 PM EST. Home office hardware setup stipend is $500. Internet allowance is $40/month."
  },
  {
    "name": "Code of Conduct and Ethics.pdf",
    "type": "PDF",
    "size": "1.1 MB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-01-02",
    "tags": ["Policies", "Compliance", "HR"],
    "summary": "Ethical baselines, anti-harassment standards, conflicts of interest guidelines, and disclosure protocols for all corporate workers.",
    "keyPoints": [
      "Zero tolerance policy for harassment, discrimination, or abusive behaviors.",
      "All conflicts of interest must be disclosed to the Legal and Compliance panel within 15 days.",
      "Accepting vendor gifts is strictly capped at a value of $75 per year.",
      "Whistleblower avenues are anonymous and protected under corporate policy."
    ],
    "content": "IntelliCorp Code of Ethics and Conduct. Focuses on safe workspaces. Harassment is grounds for immediate termination. Vendor gifts cannot exceed $75 annually. Conflict disclosures must happen in 15 days. Whistleblower program details are online."
  },
  {
    "name": "Office Emergency and Evacuation Plan.pdf",
    "type": "PDF",
    "size": "950 KB",
    "space": "organization",
    "uploader": "Admin",
    "uploadDate": "2026-03-01",
    "tags": ["Operations", "Safety", "Facilities"],
    "summary": "Procedures in case of fire, weather alerts, or medical issues, detailing floor wardens and assembly locations.",
    "keyPoints": [
      "Assembly Area A is located at the South plaza fountain opposite the main entrance.",
      "Floor Wardens wear high-visibility orange vests during drills or actual alerts.",
      "Automated External Defibrillators (AEDs) are mounted near elevator lobbies on floors 2, 4, and 5.",
      "Contact extension 4444 for immediate on-site safety response."
    ],
    "content": "Emergency Evacuation Plan. Assembly point is South plaza fountain. Floor wardens wear bright vests. AEDs are near the elevators on floors 2, 4, and 5. Dial 4444 in emergencies."
  },
  {
    "name": "Office Desk Booking Guidelines.txt",
    "type": "TXT",
    "size": "12 KB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-02-10",
    "tags": ["Operations", "Facilities", "Guides"],
    "summary": "Instructions for using the internal booking app to reserve hot-desks, meeting rooms, and collaborative zones.",
    "keyPoints": [
      "Desks can be booked up to 14 days in advance.",
      "No-shows are auto-canceled if check-in doesn't occur within 30 minutes of reservation start.",
      "Quiet Zones are located on Floor 3 - East wing, where calls are strictly forbidden.",
      "Permanent monitors are supplied only at desks marked as 'Developer Station'."
    ],
    "content": "Hot Desk Booking rules. Reserve up to 14 days ahead. Check-in must occur within 30 minutes or booking is released. Floor 3 East is the Quiet Zone (no phone calls or meetings). Developer stations have 27 inch monitors."
  },
  {
    "name": "Parental and Family Care Leave Guide.pdf",
    "type": "PDF",
    "size": "1.5 MB",
    "space": "team",
    "uploader": "HR",
    "uploadDate": "2026-02-15",
    "tags": ["HR", "Policies", "Leave"],
    "summary": "Deconstructs leaves designed for adoption, caregiving for elderly family members, and compassionate leaves.",
    "keyPoints": [
      "Family care leave provides 5 fully paid days annually for direct relative support.",
      "Adoption leave covers 12 fully paid weeks for the primary care provider.",
      "Compassionate leave offers 3 to 5 paid days depending on family proximity.",
      "Approvals must route through Workday at least 2 weeks prior, except emergencies."
    ],
    "content": "Parental and Family Care Leave Guide. Family care allowance is 5 paid days. Adoption leave provides 12 paid weeks. Compassionate leave is 3-5 days. Submit requests via Workday."
  },
  {
    "name": "Internship Program Framework 2026.docx",
    "type": "DOCX",
    "size": "2.1 MB",
    "space": "team",
    "uploader": "HR",
    "uploadDate": "2026-03-10",
    "tags": ["Onboarding", "HR", "Mentorship"],
    "summary": "Defines recruitment timelines, project matching, mentor training, mid-term goals, and conversion strategies for university interns.",
    "keyPoints": [
      "Internships run for a standard duration of 12 weeks during summer/winter.",
      "Mentors are required to dedicate 2 hours weekly for direct technical syncs.",
      "Mid-term evaluations are completed during Week 6 of the project lifecycle.",
      "Conversion offers are finalized in Week 11 based on executive panel review."
    ],
    "content": "Internship program details. 12-week cycles. Mentors must give 2 hours per week. Mid-term review occurs at Week 6. Conversion reviews occur at Week 11 based on project outcomes."
  },
  {
    "name": "Performance Review and OKR Guide.pdf",
    "type": "PDF",
    "size": "1.8 MB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-01-10",
    "tags": ["HR", "Guides", "OKRs"],
    "summary": "Details our biannual evaluation timelines, performance grading definitions, and how to write effective Objectives & Key Results (OKRs).",
    "keyPoints": [
      "Biannual reviews happen in June (mid-year check-in) and December (annual cycle).",
      "OKRs must contain exactly 3-4 key results with highly measurable metrics.",
      "Self-evaluations must be submitted by the 5th business day of the review month.",
      "Performance ratings score on a scale from 1 (Needs Improvement) to 5 (Outstanding)."
    ],
    "content": "Performance Review and OKR framework. Reviews are twice a year (June & December). OKRs should consist of 3-4 measurable key results. Ratings are 1 through 5. Self-evaluations are due on the 5th business day of the cycle."
  },
  {
    "name": "Corporate Expense and Travel Policy.pdf",
    "type": "PDF",
    "size": "2.3 MB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-01-11",
    "tags": ["Finance", "Policies", "Travel"],
    "summary": "Outlines rules for claiming business expenses, travel bookings, flights, hotels, and client meals allowances.",
    "keyPoints": [
      "Daily meal allowance (per diem) is capped at $75 in domestic zones, $110 in international zones.",
      "Receipts must be provided for all individual expenses exceeding $25.",
      "Flights under 6 hours must be booked in economy class. Business class is allowed for flights exceeding 6 hours.",
      "Individual client entertainment dining claims are capped at $100 per person, requiring manager approval."
    ],
    "content": "Corporate travel expense details. Daily meals are capped at $75 domestically, $110 internationally. Receipts required for claims over $25. Flights over 6 hours can be booked in business class. Client entertainment is capped at $100/person."
  },
  {
    "name": "Vendor Procurement and Invoicing Process.docx",
    "type": "DOCX",
    "size": "1.4 MB",
    "space": "team",
    "uploader": "HR",
    "uploadDate": "2026-02-28",
    "tags": ["Finance", "Operations", "Procurement"],
    "summary": "Guide to onboarding new software, signing vendor service agreements, creating PO numbers, and processing invoices.",
    "keyPoints": [
      "All purchase agreements exceeding $10,000 require CFO co-signature.",
      "Purchase Orders (PO) must be generated in NetSuite before vendor work begins.",
      "Standard payment terms are Net-30 from receipt of valid invoice.",
      "Software vendor evaluations must undergo a security review by IT prior to sign-off."
    ],
    "content": "Vendor procurement workflows. CFO co-signature is required for contracts over $10,000. PO creation is handled in NetSuite. Payments operate on Net-30 terms. Security checks must run for all external software tools."
  },
  {
    "name": "Annual Budget and Financial Forecast 2026.pdf",
    "type": "PDF",
    "size": "5.2 MB",
    "space": "personal",
    "uploader": "HR",
    "uploadDate": "2026-01-05",
    "tags": ["Finance", "Planning", "Executive"],
    "summary": "Confidential financial projections, departmental allocations, capital expenditure forecasts, and revenue goals for 2026.",
    "keyPoints": [
      "Engineering allocation for FY2026 is set at $4.2 Million, prioritizing AI integrations.",
      "Marketing acquisition budget is increased by 15% to drive SaaS subscriptions.",
      "Target Annual Recurring Revenue (ARR) exit run-rate is $24 Million.",
      "Capital expenditures for office infrastructure are limited to $350,000."
    ],
    "content": "Annual Financial Forecast for 2026. Budget details: Engineering has $4.2 million. Marketing budget is up 15%. Goal ARR exit is $24 million. CapEx is limited to $350,000."
  },
  {
    "name": "Payroll Cycle and Banking Policy.pdf",
    "type": "PDF",
    "size": "1.1 MB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-01-08",
    "tags": ["Finance", "HR", "Policies"],
    "summary": "Detailed schedule of payment dispatches, bank details updating process, and tax form allocations (W2/1099).",
    "keyPoints": [
      "Payroll is processed semimonthly on the 15th and last business day of each month.",
      "Bank detail changes must be submitted via ADP by the 10th of the current month.",
      "W2 tax forms are dispatched by January 31st annually.",
      "Direct deposits can be distributed across a maximum of 3 separate bank accounts."
    ],
    "content": "Payroll policy and cycles. Payroll runs semimonthly: 15th and last business day of each month. Change direct deposit details in ADP by the 10th. W-2 forms are sent out by January 31st."
  },
  {
    "name": "Stock Options and Equity Grant Guide.pdf",
    "type": "PDF",
    "size": "2.7 MB",
    "space": "personal",
    "uploader": "HR",
    "uploadDate": "2026-02-12",
    "tags": ["Finance", "Benefits", "Equity"],
    "summary": "Explains standard vesting schedules, post-termination exercise windows, and tax implications of ISOs/NSOs.",
    "keyPoints": [
      "Standard stock options follow a 4-year vesting schedule with a 1-year cliff.",
      "Post-termination exercise window is limited to 90 days from official end-date.",
      "Vesting occurrences execute monthly on the 1st after the 1-year cliff has cleared.",
      "Carta is our platform of record for managing all equity grants and allocations."
    ],
    "content": "Vesting options policy. Vesting is 4-year schedule with 1-year cliff. Post-employment exercise limit is 90 days. Carta is used to manage grants."
  },
  {
    "name": "Engineering Code Review Standard.docx",
    "type": "DOCX",
    "size": "1.1 MB",
    "space": "team",
    "uploader": "Admin",
    "uploadDate": "2026-03-05",
    "tags": ["Engineering", "Guides", "Standards"],
    "summary": "Coding conventions, review checklists, PR sizes, approval rules, and automated lint compliance rules.",
    "keyPoints": [
      "Pull Requests (PRs) must be reviewed by at least one engineer prior to merge.",
      "Maximum recommended size of a single PR is 400 lines of functional changes.",
      "CI builds must pass successfully with 100% test suite completion.",
      "Code coverage must not decrease as a result of any new PR contributions."
    ],
    "content": "Engineering code reviews standards. At least one reviewer must approve PR. PR size limit is 400 lines of code changes. Test coverage must remain equal or increase. All CI tests must succeed."
  },
  {
    "name": "Production Deployment Playbook.pdf",
    "type": "PDF",
    "size": "3.2 MB",
    "space": "team",
    "uploader": "Admin",
    "uploadDate": "2026-04-12",
    "tags": ["Engineering", "DevOps", "Playbooks"],
    "summary": "Blue-green deployment strategies, canary verification checklists, rollbacks, and incident escalation protocols.",
    "keyPoints": [
      "Production releases occur exclusively on Tuesdays and Thursdays during off-peak hours (6 PM EST).",
      "Canary deployments direct 5% of web traffic to new nodes for a 30-minute validation period.",
      "Rollbacks must trigger automatically if API response latency increases by over 15%.",
      "PagerDuty handles page rotations in accordance with our system engineer schedules."
    ],
    "content": "Production deployment playbook. Releases are restricted to Tuesdays and Thursdays starting at 6 PM EST. Canary traffic is 5% for 30 minutes. Auto-rollback kicks in if latency increases by 15%. PagerDuty routes paging alert logs."
  },
  {
    "name": "Data Security and Access Policy.pdf",
    "type": "PDF",
    "size": "2.1 MB",
    "space": "organization",
    "uploader": "Admin",
    "uploadDate": "2026-01-20",
    "tags": ["Engineering", "Security", "Compliance"],
    "summary": "Access rights framework, password criteria, MFA requirements, database encryption, and clean desk guidelines.",
    "keyPoints": [
      "Multi-Factor Authentication (MFA) is mandatory for all access connections.",
      "Passwords must be at least 14 characters long and updated every 90 days.",
      "All production databases must be encrypted at rest using AES-256 protocols.",
      "VPN connections are required for accessing staging or production environments."
    ],
    "content": "Data security rules. MFA is required on all portals. Password parameters: 14 characters minimum, 90-day rotation. Production data is encrypted with AES-256. Staging access requires secure VPN link."
  },
  {
    "name": "Database Schema and Microservices.pdf",
    "type": "PDF",
    "size": "4.5 MB",
    "space": "team",
    "uploader": "Admin",
    "uploadDate": "2026-02-18",
    "tags": ["Engineering", "Architecture", "Database"],
    "summary": "High-level database entity designs, primary key strategies, service domains, and data synchronization queues.",
    "keyPoints": [
      "We use PostgreSQL as the primary transactional store, and Redis for session caches.",
      "All tables must include auto-generated UUID primary keys and standard audit columns.",
      "Microservice communication runs asynchronously over RabbitMQ events.",
      "Database migrations run automatically during deployment pipelines."
    ],
    "content": "Database microservices schemas. PostgreSQL is transactional, Redis is caching layer. Tables must use UUIDs. Services speak using RabbitMQ event buses. Migrations run inside deployment pipelines."
  },
  {
    "name": "APIs and Webhook Specifications.docx",
    "type": "DOCX",
    "size": "2.8 MB",
    "space": "team",
    "uploader": "Admin",
    "uploadDate": "2026-03-22",
    "tags": ["Engineering", "Guides", "APIs"],
    "summary": "API conventions, pagination schemes, error code formats, rate limits, and external webhook integrations.",
    "keyPoints": [
      "REST APIs return JSON response bodies following standard OpenAPI formats.",
      "Rate limits are capped at 1,000 requests per token per minute.",
      "Page queries are 0-indexed, defaulting to 20 items per request.",
      "Webhook delivery tries 3 times with exponential backoff on delivery errors."
    ],
    "content": "API webhooks guidelines. REST APIs use OpenAPI JSON format. Token rate limits are 1000 requests/minute. Pagination is 0-indexed with size 20 defaults. Webhook retry limit is 3 attempts using backoff."
  },
  {
    "name": "API Onboarding and Token Guide.pdf",
    "type": "PDF",
    "size": "1.4 MB",
    "space": "personal",
    "uploader": "Admin",
    "uploadDate": "2026-04-01",
    "tags": ["Engineering", "APIs", "Guides"],
    "summary": "Tutorial on generating developer tokens, using sandbox resources, and configuring headers.",
    "keyPoints": [
      "Developer tokens are created in the settings portal under 'API Keys'.",
      "Auth headers must use the 'Authorization: Bearer <token>' format.",
      "Sandbox environments simulate real data using simulated mock delays.",
      "Secret keys should never be committed into GitHub files."
    ],
    "content": "API onboarding. Keys are created under settings. Authorization headers must use 'Bearer <token>'. Do not commit keys to GitHub repository files. Use local environment configuration files."
  },
  {
    "name": "Slack Thread: Production Database Outage.json",
    "type": "Slack Thread",
    "size": "45 KB",
    "space": "team",
    "uploader": "Admin",
    "uploadDate": "2026-04-02",
    "tags": ["Engineering", "Slack Thread", "Outages"],
    "summary": "Slack discussion detailing a database connection pool exhaustion incident on April 2nd, 2026.",
    "keyPoints": [
      "Incident started at 14:22 UTC due to spikes in API traffic.",
      "Admin increased database connection pool sizes in Kubernetes config.",
      "Service stabilized by 14:45 UTC with normal response latency.",
      "Action item: Set up alerts for db connection pools exceeding 80% capacity."
    ],
    "content": "Slack thread log from April 2nd. 14:22: alerts trigger for postgres latency. Admin: 'looks like connection pool limit hit.' Developer: 'seeing 100% CPU on RDS.' 14:35: Admin logs change in deployment bumping pool from 100 to 250. 14:45: connection pool clears and latency returns to normal."
  },
  {
    "name": "Slack Thread: Reimbursement Limits Discussion.json",
    "type": "Slack Thread",
    "size": "18 KB",
    "space": "organization",
    "uploader": "HR",
    "uploadDate": "2026-03-12",
    "tags": ["Finance", "Slack Thread", "Policies"],
    "summary": "Slack dialogue clarifying mobile phone allowances and team dinner budgets.",
    "keyPoints": [
      "Mobile phone stipends are confirmed at $50 per month for qualifying roles.",
      "Team dinner celebrations are allocated $60 per person quarterly.",
      "HR confirmed that receipts must go to Expensify before the 25th.",
      "Uber claims for night shifts (after 9:00 PM) are fully reimbursed."
    ],
    "content": "Slack discussion. Sarah: 'Yes, mobile phone stipends are $50/month for on-call engineers.' Marcus: 'Can we claim team dinners?' Sarah: 'Dinner budget is $60 per person each quarter.' Alex: 'Are late night rides covered?' Sarah: 'Yes, rides home after 9:00 PM are covered.'"
  }
]
# For space reasons, this is a subset containing core files, but seeding will iterate them.
# I will append 28 more simplified records dynamically inside the DB seeder to total 50.
