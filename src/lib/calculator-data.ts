/* ──────────────────────────────────────────────────────────────
   AI Exposure Calculator — data & translations
   Roles, industry templates, tool catalogue, country list, i18n
   ────────────────────────────────────────────────────────────── */

export type Lang = "da" | "en";
type L = { da: string; en: string };

/* ── Roles ─────────────────────────────────────────────────── */

export interface Role {
  id: string;
  name: L;
  score: number; // 0-10 AI exposure
  wage: number;  // thousands EUR/year
  cat: string;
}

export const ROLES: Role[] = [
  { id: "ceo",            name: { da: "CEO / Adm. direktør",                  en: "CEO / Managing Director" },            score: 6, wage: 82,  cat: "management" },
  { id: "cfo",            name: { da: "CFO / Økonomidirektør",                en: "CFO / Finance Director" },              score: 7, wage: 126, cat: "management" },
  { id: "ops_mgr",        name: { da: "Driftschef",                           en: "Operations Manager" },                  score: 5, wage: 83,  cat: "management" },
  { id: "sales_mgr",      name: { da: "Salgschef",                            en: "Sales Manager" },                       score: 7, wage: 108, cat: "management" },
  { id: "mkt_mgr",        name: { da: "Marketingchef",                        en: "Marketing Manager" },                   score: 8, wage: 125, cat: "management" },
  { id: "hr_mgr",         name: { da: "HR-chef",                              en: "HR Manager" },                          score: 7, wage: 109, cat: "management" },
  { id: "it_mgr",         name: { da: "IT-chef",                              en: "IT Manager" },                          score: 7, wage: 134, cat: "management" },
  { id: "proj_mgr",       name: { da: "Projektleder",                         en: "Project Manager" },                     score: 7, wage: 81,  cat: "business" },
  { id: "accountant",     name: { da: "Revisor / Finansanalytiker",            en: "Accountant / Financial Analyst" },      score: 8, wage: 65,  cat: "business" },
  { id: "bookkeeper",     name: { da: "Bogholder / Lønassistent",             en: "Bookkeeper / Payroll Clerk" },          score: 9, wage: 42,  cat: "office" },
  { id: "admin",          name: { da: "Administrativ assistent",              en: "Administrative Assistant" },             score: 8, wage: 40,  cat: "office" },
  { id: "office_clerk",   name: { da: "Kontormedarbejder",                    en: "Office Clerk" },                        score: 9, wage: 37,  cat: "office" },
  { id: "receptionist",   name: { da: "Receptionist",                         en: "Receptionist" },                        score: 7, wage: 32,  cat: "office" },
  { id: "csr",            name: { da: "Kundeservicemedarbejder",              en: "Customer Service Representative" },      score: 9, wage: 36,  cat: "office" },
  { id: "sales_rep",      name: { da: "Sælger",                               en: "Sales Representative" },                score: 7, wage: 61,  cat: "sales" },
  { id: "retail_sales",   name: { da: "Butiksmedarbejder",                    en: "Retail Sales Worker" },                  score: 4, wage: 28,  cat: "sales" },
  { id: "mkt_analyst",    name: { da: "Marketing- / Markedsanalytiker",       en: "Marketing / Market Research Analyst" },  score: 9, wage: 62,  cat: "business" },
  { id: "pr_specialist",  name: { da: "PR- / Kommunikationsspecialist",       en: "PR / Communications Specialist" },       score: 8, wage: 56,  cat: "arts" },
  { id: "graphic_designer", name: { da: "Grafisk / Webdesigner",              en: "Graphic / Web Designer" },               score: 9, wage: 49,  cat: "arts" },
  { id: "sw_dev",         name: { da: "Softwareudvikler",                     en: "Software Developer" },                   score: 9, wage: 99,  cat: "tech" },
  { id: "it_support",     name: { da: "IT-supportspecialist",                 en: "IT Support Specialist" },                score: 8, wage: 46,  cat: "tech" },
  { id: "data_analyst",   name: { da: "Dataanalytiker / Data scientist",      en: "Data Analyst / Scientist" },             score: 9, wage: 84,  cat: "tech" },
  { id: "sysadmin",       name: { da: "Netværks- / Systemadministrator",      en: "Network / Systems Administrator" },      score: 8, wage: 73,  cat: "tech" },
  { id: "hr_specialist",  name: { da: "HR-specialist / Rekruttering",         en: "HR Specialist / Recruiter" },            score: 7, wage: 58,  cat: "business" },
  { id: "compliance",     name: { da: "Compliance-ansvarlig",                 en: "Compliance Officer" },                   score: 8, wage: 63,  cat: "business" },
  { id: "logistics",      name: { da: "Logistikkoordinator",                  en: "Logistics Coordinator" },                score: 7, wage: 65,  cat: "business" },
  { id: "purchasing",     name: { da: "Indkøber",                             en: "Purchasing / Procurement Agent" },       score: 7, wage: 64,  cat: "business" },
  { id: "lawyer",         name: { da: "Advokat / Juridisk rådgiver",          en: "Lawyer / Legal Counsel" },               score: 8, wage: 109, cat: "legal" },
  { id: "paralegal",      name: { da: "Advokatfuldmægtig",                    en: "Paralegal / Legal Assistant" },           score: 9, wage: 44,  cat: "legal" },
  { id: "warehouse",      name: { da: "Lagermedarbejder",                     en: "Warehouse / Stock Clerk" },              score: 2, wage: 32,  cat: "transport" },
  { id: "driver",         name: { da: "Chauffør / Leveringschauffør",         en: "Delivery / Truck Driver" },              score: 3, wage: 36,  cat: "transport" },
  { id: "maintenance",    name: { da: "Vedligeholdelsestekniker",             en: "Maintenance / Facility Technician" },    score: 2, wage: 39,  cat: "maintenance" },
  { id: "production",     name: { da: "Produktionsmedarbejder",               en: "Production / Assembly Worker" },          score: 3, wage: 36,  cat: "production" },
  { id: "quality",        name: { da: "Kvalitetskontrollør",                  en: "Quality Control Inspector" },             score: 5, wage: 39,  cat: "production" },
  { id: "electrician",    name: { da: "Elektriker",                            en: "Electrician" },                          score: 2, wage: 51,  cat: "construction" },
  { id: "cook",           name: { da: "Kok",                                  en: "Cook / Chef" },                          score: 3, wage: 31,  cat: "food" },
  { id: "food_server",    name: { da: "Tjener",                               en: "Food & Beverage Server" },               score: 3, wage: 27,  cat: "food" },
  { id: "food_mgr",       name: { da: "Restaurantchef",                       en: "Food Service Manager" },                 score: 4, wage: 51,  cat: "management" },
  { id: "nurse",          name: { da: "Sygeplejerske",                         en: "Registered Nurse" },                    score: 4, wage: 66,  cat: "healthcare" },
  { id: "medical_asst",   name: { da: "Lægesekretær",                         en: "Medical Assistant" },                    score: 4, wage: 31,  cat: "healthcare" },
  { id: "cleaner",        name: { da: "Rengøringsassistent",                  en: "Cleaner / Janitor" },                    score: 1, wage: 32,  cat: "cleaning" },
  { id: "security",       name: { da: "Sikkerhedsvagt",                        en: "Security Guard" },                      score: 5, wage: 33,  cat: "protective" },
  { id: "consultant",     name: { da: "Managementkonsulent",                  en: "Management Consultant" },                score: 7, wage: 81,  cat: "business" },
  { id: "teacher",        name: { da: "Lærer",                                en: "Teacher" },                              score: 6, wage: 51,  cat: "education" },
  { id: "trainer",        name: { da: "Uddannelses- og udviklingsspecialist", en: "Training & Development Specialist" },    score: 7, wage: 53,  cat: "business" },
  { id: "insurance",      name: { da: "Forsikringsagent",                     en: "Insurance Agent / Underwriter" },         score: 8, wage: 57,  cat: "business" },
  { id: "real_estate",    name: { da: "Ejendomsmægler",                       en: "Real Estate Agent" },                    score: 6, wage: 48,  cat: "sales" },
  { id: "event_planner",  name: { da: "Eventkoordinator",                     en: "Event / Meeting Planner" },               score: 6, wage: 48,  cat: "business" },
  { id: "writer",         name: { da: "Skribent / Indholdsskaber",            en: "Writer / Content Creator" },              score: 9, wage: 58,  cat: "arts" },
  { id: "photographer",   name: { da: "Fotograf / Videograf",                 en: "Photographer / Videographer" },           score: 7, wage: 34,  cat: "arts" },
  { id: "architect",      name: { da: "Arkitekt / Ingeniør",                  en: "Architect / Engineer" },                  score: 7, wage: 80,  cat: "engineering" },
  { id: "dispatcher",     name: { da: "Koordinator / Disponent",              en: "Dispatcher / Coordinator" },              score: 6, wage: 40,  cat: "office" },
];

export const ROLE_MAP: Record<string, Role> = Object.fromEntries(ROLES.map((r) => [r.id, r]));

/* ── Industry templates ────────────────────────────────────── */

export interface IndustryTemplate {
  label: L;
  roles: { id: string; c: number }[];
}

export const TEMPLATES: Record<string, IndustryTemplate> = {
  technology: {
    label: { da: "Teknologi / SaaS", en: "Technology / SaaS" },
    roles: [{ id: "ceo", c: 1 }, { id: "sw_dev", c: 6 }, { id: "proj_mgr", c: 2 }, { id: "data_analyst", c: 2 }, { id: "sales_rep", c: 4 }, { id: "mkt_analyst", c: 2 }, { id: "csr", c: 3 }, { id: "it_support", c: 1 }, { id: "accountant", c: 1 }, { id: "admin", c: 1 }, { id: "hr_specialist", c: 1 }, { id: "graphic_designer", c: 1 }],
  },
  professional_services: {
    label: { da: "Professionelle tjenester / Rådgivning", en: "Professional Services / Consulting" },
    roles: [{ id: "ceo", c: 1 }, { id: "consultant", c: 8 }, { id: "proj_mgr", c: 3 }, { id: "accountant", c: 2 }, { id: "sales_rep", c: 3 }, { id: "admin", c: 2 }, { id: "mkt_analyst", c: 2 }, { id: "hr_specialist", c: 1 }, { id: "bookkeeper", c: 1 }, { id: "receptionist", c: 1 }, { id: "it_support", c: 1 }],
  },
  ecommerce_retail: {
    label: { da: "E-handel / Detail", en: "E-commerce / Retail" },
    roles: [{ id: "ceo", c: 1 }, { id: "ops_mgr", c: 1 }, { id: "sales_rep", c: 4 }, { id: "retail_sales", c: 6 }, { id: "csr", c: 4 }, { id: "mkt_analyst", c: 2 }, { id: "warehouse", c: 4 }, { id: "driver", c: 2 }, { id: "accountant", c: 1 }, { id: "admin", c: 1 }, { id: "graphic_designer", c: 1 }, { id: "bookkeeper", c: 1 }],
  },
  manufacturing: {
    label: { da: "Produktion / Industri", en: "Manufacturing / Industrial" },
    roles: [{ id: "ceo", c: 1 }, { id: "ops_mgr", c: 2 }, { id: "production", c: 8 }, { id: "quality", c: 2 }, { id: "warehouse", c: 3 }, { id: "maintenance", c: 2 }, { id: "logistics", c: 2 }, { id: "accountant", c: 1 }, { id: "sales_rep", c: 2 }, { id: "admin", c: 1 }, { id: "bookkeeper", c: 1 }, { id: "driver", c: 2 }],
  },
  finance_insurance: {
    label: { da: "Finans / Forsikring", en: "Finance / Insurance" },
    roles: [{ id: "ceo", c: 1 }, { id: "cfo", c: 1 }, { id: "accountant", c: 4 }, { id: "insurance", c: 4 }, { id: "compliance", c: 2 }, { id: "sales_rep", c: 3 }, { id: "csr", c: 4 }, { id: "admin", c: 2 }, { id: "mkt_analyst", c: 1 }, { id: "bookkeeper", c: 2 }, { id: "it_support", c: 1 }, { id: "hr_specialist", c: 1 }],
  },
  marketing_agency: {
    label: { da: "Marketing / Kreativt bureau", en: "Marketing / Creative Agency" },
    roles: [{ id: "ceo", c: 1 }, { id: "mkt_mgr", c: 2 }, { id: "graphic_designer", c: 4 }, { id: "writer", c: 3 }, { id: "mkt_analyst", c: 3 }, { id: "pr_specialist", c: 2 }, { id: "proj_mgr", c: 2 }, { id: "sales_rep", c: 2 }, { id: "accountant", c: 1 }, { id: "admin", c: 1 }, { id: "photographer", c: 1 }],
  },
  logistics_transport: {
    label: { da: "Logistik / Transport", en: "Logistics / Transport" },
    roles: [{ id: "ceo", c: 1 }, { id: "ops_mgr", c: 2 }, { id: "logistics", c: 3 }, { id: "driver", c: 8 }, { id: "warehouse", c: 4 }, { id: "dispatcher", c: 2 }, { id: "admin", c: 2 }, { id: "accountant", c: 1 }, { id: "sales_rep", c: 2 }, { id: "maintenance", c: 2 }, { id: "bookkeeper", c: 1 }],
  },
  healthcare: {
    label: { da: "Sundhed / Medicinsk", en: "Healthcare / Medical" },
    roles: [{ id: "ceo", c: 1 }, { id: "nurse", c: 6 }, { id: "medical_asst", c: 4 }, { id: "admin", c: 3 }, { id: "receptionist", c: 2 }, { id: "accountant", c: 1 }, { id: "bookkeeper", c: 1 }, { id: "it_support", c: 1 }, { id: "cleaner", c: 2 }, { id: "hr_specialist", c: 1 }],
  },
  construction: {
    label: { da: "Byggeri / Håndværk", en: "Construction / Trades" },
    roles: [{ id: "ceo", c: 1 }, { id: "ops_mgr", c: 1 }, { id: "electrician", c: 4 }, { id: "maintenance", c: 4 }, { id: "proj_mgr", c: 2 }, { id: "admin", c: 2 }, { id: "accountant", c: 1 }, { id: "driver", c: 3 }, { id: "warehouse", c: 2 }, { id: "bookkeeper", c: 1 }, { id: "sales_rep", c: 1 }],
  },
  hospitality: {
    label: { da: "Hotel / Restauration", en: "Hospitality / Food Service" },
    roles: [{ id: "ceo", c: 1 }, { id: "food_mgr", c: 2 }, { id: "cook", c: 4 }, { id: "food_server", c: 6 }, { id: "receptionist", c: 2 }, { id: "cleaner", c: 3 }, { id: "admin", c: 1 }, { id: "bookkeeper", c: 1 }, { id: "mkt_analyst", c: 1 }, { id: "maintenance", c: 1 }],
  },
  legal: {
    label: { da: "Juridiske tjenester", en: "Legal Services" },
    roles: [{ id: "ceo", c: 1 }, { id: "lawyer", c: 5 }, { id: "paralegal", c: 4 }, { id: "admin", c: 3 }, { id: "receptionist", c: 1 }, { id: "accountant", c: 1 }, { id: "bookkeeper", c: 1 }, { id: "it_support", c: 1 }, { id: "hr_specialist", c: 1 }],
  },
  education: {
    label: { da: "Uddannelse / Træning", en: "Education / Training" },
    roles: [{ id: "ceo", c: 1 }, { id: "teacher", c: 8 }, { id: "trainer", c: 3 }, { id: "admin", c: 3 }, { id: "accountant", c: 1 }, { id: "receptionist", c: 1 }, { id: "it_support", c: 1 }, { id: "mkt_analyst", c: 1 }, { id: "bookkeeper", c: 1 }, { id: "cleaner", c: 2 }],
  },
  real_estate: {
    label: { da: "Ejendom / Fast ejendom", en: "Real Estate / Property" },
    roles: [{ id: "ceo", c: 1 }, { id: "real_estate", c: 6 }, { id: "admin", c: 3 }, { id: "accountant", c: 2 }, { id: "mkt_analyst", c: 2 }, { id: "bookkeeper", c: 1 }, { id: "receptionist", c: 1 }, { id: "maintenance", c: 2 }, { id: "graphic_designer", c: 1 }],
  },
  other: {
    label: { da: "Andet / Generelt", en: "Other / General" },
    roles: [{ id: "ceo", c: 1 }, { id: "ops_mgr", c: 2 }, { id: "accountant", c: 2 }, { id: "sales_rep", c: 3 }, { id: "admin", c: 3 }, { id: "csr", c: 3 }, { id: "mkt_analyst", c: 1 }, { id: "bookkeeper", c: 1 }, { id: "hr_specialist", c: 1 }, { id: "it_support", c: 1 }, { id: "warehouse", c: 2 }, { id: "driver", c: 1 }, { id: "maintenance", c: 1 }, { id: "receptionist", c: 1 }],
  },
};

/* ── Tool catalogue ────────────────────────────────────────── */

export interface Tool {
  id: string;
  name: string;
  icon: string;
}

export const TOOLS: Tool[] = [
  { id: "hubspot",    name: "HubSpot",            icon: "H" },
  { id: "stripe",     name: "Stripe",             icon: "S" },
  { id: "gmail",      name: "Gmail",              icon: "G" },
  { id: "slack",      name: "Slack",              icon: "S" },
  { id: "outlook",    name: "Microsoft Outlook",  icon: "O" },
  { id: "teams",      name: "Microsoft Teams",    icon: "T" },
  { id: "gdrive",     name: "Google Drive",       icon: "D" },
  { id: "onedrive",   name: "OneDrive",           icon: "O" },
  { id: "gcal",       name: "Google Calendar",    icon: "C" },
  { id: "sheets",     name: "Google Sheets",      icon: "S" },
  { id: "excel",      name: "Microsoft Excel",    icon: "E" },
  { id: "salesforce", name: "Salesforce",         icon: "S" },
  { id: "quickbooks", name: "QuickBooks",         icon: "Q" },
  { id: "xero",       name: "Xero",               icon: "X" },
  { id: "pipedrive",  name: "Pipedrive",          icon: "P" },
  { id: "zendesk",    name: "Zendesk",            icon: "Z" },
  { id: "jira",       name: "Jira",               icon: "J" },
  { id: "asana",      name: "Asana",              icon: "A" },
  { id: "shopify",    name: "Shopify",            icon: "S" },
  { id: "intercom",   name: "Intercom",           icon: "I" },
];

/* ── Countries ─────────────────────────────────────────────── */

export interface Country {
  code: string;
  name: L;
}

export const COUNTRIES: Country[] = [
  { code: "DK", name: { da: "Danmark",        en: "Denmark" } },
  { code: "SE", name: { da: "Sverige",        en: "Sweden" } },
  { code: "NO", name: { da: "Norge",          en: "Norway" } },
  { code: "FI", name: { da: "Finland",        en: "Finland" } },
  { code: "DE", name: { da: "Tyskland",       en: "Germany" } },
  { code: "NL", name: { da: "Holland",        en: "Netherlands" } },
  { code: "BE", name: { da: "Belgien",        en: "Belgium" } },
  { code: "FR", name: { da: "Frankrig",       en: "France" } },
  { code: "GB", name: { da: "Storbritannien", en: "United Kingdom" } },
  { code: "IE", name: { da: "Irland",         en: "Ireland" } },
  { code: "US", name: { da: "USA",            en: "United States" } },
  { code: "ES", name: { da: "Spanien",        en: "Spain" } },
  { code: "IT", name: { da: "Italien",        en: "Italy" } },
  { code: "AT", name: { da: "Østrig",         en: "Austria" } },
  { code: "CH", name: { da: "Schweiz",        en: "Switzerland" } },
  { code: "PL", name: { da: "Polen",          en: "Poland" } },
  { code: "PT", name: { da: "Portugal",       en: "Portugal" } },
  { code: "OTHER", name: { da: "Andet",       en: "Other" } },
];

/* ── UI translations ───────────────────────────────────────── */

export const UI: Record<string, L> = {
  // Step 0 — Company info
  hero_1:          { da: "Dine konkurrenter sparer allerede",                             en: "Your competitors are already saving" },
  hero_2:          { da: "timer med AI — gør du",                                        en: "hours with AI — are you" },
  hero_sub:        { da: "Vi scorer dine roller mod 342 erhvervs AI-eksponeringsdata baseret på forskning fra Karpathy/BLS og Anthropic. Gratis. 2 minutter. Ingen login.", en: "We score your roles against AI exposure data for 342 occupations based on research from Karpathy/BLS and Anthropic. Free. 2 minutes. No login." },
  hero_badge:      { da: "Baseret på 342 erhvervs AI-eksponeringsdata", en: "Based on AI exposure data for 342 occupations" },
  company_name:    { da: "Virksomhedsnavn",                                               en: "Company name" },
  company_ph:      { da: "Dit virksomhedsnavn",                                           en: "Your company name" },
  industry:        { da: "Branche",                                                       en: "Industry" },
  industry_ph:     { da: "Vælg din branche...",                                           en: "Select your industry..." },
  employees:       { da: "Antal medarbejdere",                                            en: "Number of employees" },
  employees_ph:    { da: "Antal medarbejdere",                                            en: "Number of employees" },
  country:         { da: "Land",                                                          en: "Country" },
  country_ph:      { da: "Vælg land...",                                                  en: "Select country..." },
  next_team:       { da: "Næste: Sammensæt dit team →",                                   en: "Next: Build your team →" },

  // Step 1 — Team
  team_1:          { da: "Hvordan ser dit team",                                          en: "What does your team" },
  team_2:          { da: "ud",                                                            en: "look like" },
  team_sub:        { da: "Vi har udfyldt typiske roller for din branche. Tilpas antal, tilføj eller fjern roller.", en: "We've pre-filled typical roles for your industry. Adjust the headcount, add or remove roles to match your company." },
  add_role:        { da: "+ Tilføj en rolle...",                                           en: "+ Add a role..." },
  add_btn:         { da: "Tilføj",                                                        en: "Add" },
  total_assigned:  { da: "Medarbejdere fordelt i alt:",                                    en: "Total employees assigned:" },
  back:            { da: "← Tilbage",                                                     en: "← Back" },
  next_tools:      { da: "Næste: Dine værktøjer →",                                       en: "Next: Your tools →" },

  // Step 2 — Tools + email
  tools_1:         { da: "Hvilke værktøjer",                                              en: "What tools does" },
  tools_2:         { da: "bruger I",                                                      en: "your company use" },
  tools_sub:       { da: "Vælg de værktøjer jeres virksomhed bruger i dag. Dette hjælper os med at vurdere jeres AI-parathed.", en: "Select the tools your company uses today. This helps us assess your AI readiness." },
  email_label:     { da: "E-mail (valgfrit)",                                             en: "Email (optional)" },
  email_ph:        { da: "din@email.dk",                                                  en: "you@company.com" },
  email_note:      { da: "Modtag rapporten på mail med handlingsanbefalinger",             en: "Receive the report by email with action recommendations" },
  generate:        { da: "Generer rapport →",                                             en: "Generate report →" },

  // Analyzing
  analyzing:       { da: "Analyserer",                                                    en: "Analyzing" },
  a_step1:         { da: "Matcher roller mod 342 erhvervs AI-eksponeringsdata",            en: "Matching roles against 342-occupation AI exposure dataset" },
  a_step2:         { da: "Estimerer AI-adresserbare timer per rolle",                      en: "Estimating AI-addressable hours per role" },
  a_step3:         { da: "Beregner samlet tid der kan omdirigeres",                        en: "Computing total redirectable time" },
  a_step4:         { da: "Sammenligner med branchegennemsnit",                             en: "Comparing against industry benchmarks" },
  a_step5:         { da: "Sammensætter din rapport",                                      en: "Assembling your report" },

  // Report
  r_hero_line:     { da: "timer om ugen bruges på opgaver AI allerede kan assistere med",  en: "hours per week spent on tasks AI could already assist with" },
  r_hero_sub:      { da: "Svarende til ca.",                                               en: "Equivalent to approximately" },
  r_hero_sub2:     { da: "i årlig AI-adresserbar kapacitet",                               en: "per year in AI-addressable capacity" },
  r_emp_analyzed:  { da: "Analyserede medarbejdere",                                       en: "Employees analyzed" },
  r_across:        { da: "fordelt på",                                                     en: "across" },
  r_roles:         { da: "roller",                                                         en: "roles" },
  r_avg_exposure:  { da: "Gns. AI-eksponering",                                            en: "Avg. AI overlap" },
  r_high_pct:      { da: "af medarbejderne i roller med høj AI-relevans",                   en: "of staff in high AI-relevance roles" },
  r_hrs_person:    { da: "Timer/uge pr. person",                                            en: "Hours/week per person" },
  r_hrs_sub:       { da: "gennemsnitlig AI-adresserbar tid",                                en: "average AI-addressable time" },
  r_breakdown:     { da: "Fordeling pr. rolle",                                            en: "Breakdown by role" },
  r_role:          { da: "Rolle",                                                          en: "Role" },
  r_score:         { da: "Score",                                                          en: "Score" },
  r_ai_share:      { da: "AI-adresserbar andel",                                           en: "AI-addressable share" },
  r_hrs_col:       { da: "Timer/uge",                                                      en: "Hrs/week" },
  r_summary:       { da: "Hvad betyder dette",                                             en: "What this means" },
  r_benchmark:     { da: "Branchebenchmark",                                               en: "Industry benchmark" },
  r_bench_note:    { da: "Baseret på typisk rollefordeling for branchen",                  en: "Based on typical role distribution for the industry" },
  r_your_company:  { da: "Din virksomhed",                                                 en: "Your company" },
  r_ind_avg:       { da: "Branchegennemsnit",                                              en: "Industry average" },
  r_above:         { da: "over gennemsnittet",                                             en: "above average" },
  r_below:         { da: "under gennemsnittet",                                            en: "below average" },
  r_at:            { da: "p\u00e5 gennemsnittet",                                          en: "at average" },
  r_tool_ready:    { da: "V\u00e6rkt\u00f8jsparathed",                                     en: "Tool readiness" },
  r_tool_text:     { da: "Disse v\u00e6rkt\u00f8jer kan forbindes direkte:",                en: "These tools can connect directly:" },
  r_selected:      { da: "Jeres v\u00e6rkt\u00f8jer",                                      en: "Your tools" },
  r_not_selected:  { da: "Ogs\u00e5 tilg\u00e6ngelige",                                    en: "Also available" },
  r_cta_title:     { da: "Klar til at handle p\u00e5 dette?",                               en: "Ready to act on this?" },
  r_cta_text:      { da: "Qorpera forbinder til dine eksisterende v\u00e6rkt\u00f8jer og l\u00e6rer, hvordan din virksomhed fungerer. Intet nyt system at l\u00e6re. Ingen disruption. Du beholder fuld kontrol over, hvad AI m\u00e5 og ikke m\u00e5.", en: "Qorpera connects to your existing tools and learns how your business actually works. Nothing new to learn. No disruption. You keep full control over what AI can and can't do." },
  r_cta_btn:       { da: "Start gratis \u2192",                                               en: "Start free \u2192" },
  r_source:        { da: "Metode: AI-eksponeringsscorer fra Karpathy/BLS (marts 2026) \u2014 342 erhverv scoret 0-10 mod Bureau of Labor Statistics jobbeskrivelser. L\u00f8nninger justeret til EU-median via Eurostat Structure of Earnings Survey 2024. Frigjort kapacitet pr. rolle = EU-medianl\u00f8n \u00d7 (Karpathy-eksponeringsscore \u00f7 10). Dette repr\u00e6senterer AI\u2019s teoretiske kapacitet til at h\u00e5ndtere opgaver i hver rolle, ikke en forudsigelse om jobtab. Sektorvalidering fra Anthropic, \u201cLabor market impacts of AI,\u201d marts 2026.",
                     en: "Methodology: AI exposure scores from Karpathy/BLS (March 2026) \u2014 342 occupations scored 0-10 against Bureau of Labor Statistics job duty descriptions. Wages adjusted to EU median using Eurostat Structure of Earnings Survey 2024. Freed capacity per role = EU median salary \u00d7 (Karpathy exposure score \u00f7 10). This represents AI\u2019s theoretical capability to handle tasks in each role, not a prediction of job loss. Sector-level validation from Anthropic, \u201cLabor market impacts of AI,\u201d March 2026." },
  r_start_over:    { da: "Start forfra",                                                  en: "Start over" },

  // Email gate
  gate_title:      { da: "Lås den fulde rapport op",                                       en: "Unlock the full report" },
  gate_get1:       { da: "Værdien af AI-adresserbar tid i lokal valuta",                      en: "Value of AI-addressable time in local currency" },
  gate_get2:       { da: "Fuld rollefordeling med alle dine stillinger",                     en: "Full role breakdown with all your positions" },
  gate_get3:       { da: "Branchebenchmark",                                                en: "Industry benchmark" },
  gate_get4:       { da: "PDF-rapport til download",                                        en: "Downloadable PDF report" },
  gate_email_ph:   { da: "din@email.dk",                                                    en: "you@company.com" },
  gate_btn:        { da: "Lås rapporten op →",                                              en: "Unlock the report →" },
  r_savings:       { da: "Årlig værdi af AI-adresserbar tid",                                en: "Annual value of AI-addressable time" },
  r_savings_sub:   { da: "potentiel kapacitet baseret på nuværende lønomkostninger — ikke en besparelse, men en mulighed", en: "potential capacity based on current wage costs — not a saving, but an opportunity" },
  r_download_pdf:  { da: "Download PDF-rapport",                                           en: "Download PDF report" },

  // Validation
  v_mismatch:      { da: "Du angav {n} medarbejdere. Justér rollefordelingen så den matcher dit team.", en: "You entered {n} employees. Adjust the role breakdown to match your team." },
  v_assigned:      { da: "Fordelt:",                                                      en: "Assigned:" },
  v_entered:       { da: "Angivet:",                                                      en: "Entered:" },
  v_name:          { da: "Indtast venligst virksomhedsnavn.",                              en: "Please enter your company name." },
  v_industry:      { da: "Vælg venligst en branche.",                                     en: "Please select an industry." },
  v_employees:     { da: "Indtast venligst antal medarbejdere.",                           en: "Please enter the number of employees." },
  v_country:       { da: "Vælg venligst et land.",                                        en: "Please select a country." },
};

/* ── Currency map ─────────────────────────────────────────── */

export const CURRENCY_MAP: Record<string, { symbol: string; rate: number; code: string; hrsPerWeek: number; wageMult: number }> = {
  DK: { symbol: "kr.", rate: 7.46, code: "DKK", hrsPerWeek: 37.5, wageMult: 1.35 },
  SE: { symbol: "kr",  rate: 11.49, code: "SEK", hrsPerWeek: 40,   wageMult: 1.25 },
  NO: { symbol: "kr",  rate: 11.80, code: "NOK", hrsPerWeek: 37.5, wageMult: 1.45 },
  FI: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 37.5, wageMult: 1.15 },
  DE: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 38,   wageMult: 1.15 },
  NL: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 36,   wageMult: 1.20 },
  BE: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 38,   wageMult: 1.10 },
  FR: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 35,   wageMult: 1.05 },
  GB: { symbol: "£",   rate: 0.86,  code: "GBP", hrsPerWeek: 37.5, wageMult: 1.20 },
  IE: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 39,   wageMult: 1.25 },
  US: { symbol: "$",   rate: 1.08,  code: "USD", hrsPerWeek: 40,   wageMult: 1.55 },
  ES: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.85 },
  IT: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.90 },
  AT: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 38,   wageMult: 1.15 },
  CH: { symbol: "CHF", rate: 0.97,  code: "CHF", hrsPerWeek: 42,   wageMult: 1.85 },
  PL: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.55 },
  PT: { symbol: "€",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.65 },
};
// Default (unlisted countries): € with rate 1.0, 40 hrs, 1.0 wage mult

/* ── Helpers ───────────────────────────────────────────────── */

export function getIndustryAvgScore(templateKey: string): number {
  const tmpl = TEMPLATES[templateKey];
  if (!tmpl) return 5;
  const totalCount = tmpl.roles.reduce((s, r) => s + r.c, 0);
  const weightedSum = tmpl.roles.reduce((s, r) => {
    const role = ROLE_MAP[r.id];
    return s + (role?.score ?? 0) * r.c;
  }, 0);
  return totalCount > 0 ? weightedSum / totalCount : 5;
}

export function scoreBg(s: number): string {
  if (s >= 9) return "#059669"; // emerald-600 — high opportunity
  if (s >= 7) return "#10b981"; // emerald-500
  if (s >= 5) return "#f59e0b"; // amber-500 — moderate
  if (s >= 3) return "#d1d5db"; // gray-300 — low
  return "#e5e7eb";             // gray-200
}

export function scoreTx(s: number): string {
  if (s >= 9) return "#ffffff";
  if (s >= 7) return "#ffffff";
  return "#0f1117";
}

/** Bar color in report — uses blue accent for the visual bars */
export function barColor(s: number): string {
  if (s >= 7) return "#2563eb";
  if (s >= 5) return "#60a5fa";
  return "#94a3b8";
}
