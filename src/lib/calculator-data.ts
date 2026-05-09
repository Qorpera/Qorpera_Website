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
  wage: number;  // thousands EUR/year (kept for data completeness)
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

  /* ── Modern business roles — Danish-first labels for common SMB
     positions. Original scores were inferred; reconcile against the
     authoritative Karpathy/BLS entries at the end of this array.
     These curated rows stay because they carry Danish wording and
     fine-grained distinctions (SDR/BDR vs Account Exec, etc.) that
     the BLS taxonomy doesn't surface. ──────────────────────── */

  // Product & engineering
  { id: "product_mgr",         name: { da: "Produktchef / Product manager",           en: "Product Manager" },                       score: 7, wage: 90,  cat: "management" },
  { id: "ux_designer",         name: { da: "UX- / UI-designer",                       en: "UX / UI Designer" },                      score: 8, wage: 62,  cat: "arts" },
  { id: "devops_eng",          name: { da: "DevOps- / SRE-ingeniør",                  en: "DevOps / SRE Engineer" },                 score: 8, wage: 92,  cat: "tech" },
  { id: "qa_engineer",         name: { da: "QA-ingeniør / testspecialist",            en: "QA Engineer" },                            score: 8, wage: 68,  cat: "tech" },
  { id: "ml_engineer",         name: { da: "ML- / AI-ingeniør",                       en: "ML / AI Engineer" },                      score: 9, wage: 115, cat: "tech" },
  { id: "scrum_master",        name: { da: "Scrum master / agile coach",              en: "Scrum Master / Agile Coach" },            score: 7, wage: 75,  cat: "business" },

  // Sales
  { id: "account_exec",        name: { da: "Account executive / salgsrådgiver",       en: "Account Executive" },                     score: 7, wage: 72,  cat: "sales" },
  { id: "account_mgr",         name: { da: "Account manager / kundeansvarlig",        en: "Account Manager" },                       score: 7, wage: 68,  cat: "sales" },
  { id: "sdr_bdr",             name: { da: "Salgsudvikler (SDR / BDR)",               en: "Sales Development Rep (SDR / BDR)" },     score: 8, wage: 52,  cat: "sales" },
  { id: "sales_engineer",      name: { da: "Salgsingeniør",                           en: "Sales Engineer" },                         score: 7, wage: 85,  cat: "sales" },
  { id: "customer_success",    name: { da: "Customer success manager",                en: "Customer Success Manager" },              score: 7, wage: 68,  cat: "business" },

  // Marketing & content
  { id: "content_mgr",         name: { da: "Indholdschef / content manager",          en: "Content Manager" },                        score: 9, wage: 62,  cat: "arts" },
  { id: "social_media_mgr",    name: { da: "Social media manager",                    en: "Social Media Manager" },                  score: 8, wage: 55,  cat: "arts" },
  { id: "seo_specialist",      name: { da: "SEO-specialist",                          en: "SEO Specialist" },                        score: 9, wage: 58,  cat: "arts" },
  { id: "growth_marketer",     name: { da: "Growth marketer",                         en: "Growth Marketer" },                        score: 8, wage: 70,  cat: "business" },
  { id: "brand_mgr",           name: { da: "Brand manager / brandchef",               en: "Brand Manager" },                         score: 7, wage: 85,  cat: "management" },
  { id: "pmm",                 name: { da: "Product marketing manager",               en: "Product Marketing Manager" },             score: 8, wage: 90,  cat: "management" },
  { id: "copywriter",          name: { da: "Copywriter / reklametekstforfatter",      en: "Copywriter" },                            score: 9, wage: 55,  cat: "arts" },
  { id: "translator",          name: { da: "Oversætter",                              en: "Translator" },                            score: 10, wage: 50, cat: "arts" },
  { id: "technical_writer",    name: { da: "Teknisk skribent",                        en: "Technical Writer" },                      score: 9, wage: 65,  cat: "arts" },

  // Analysis
  { id: "business_analyst",    name: { da: "Forretningsanalytiker",                    en: "Business Analyst" },                      score: 8, wage: 78,  cat: "business" },

  // People & ops
  { id: "recruiter",           name: { da: "Rekrutteringskonsulent",                  en: "Recruiter / Talent Acquisition" },        score: 7, wage: 58,  cat: "business" },
  { id: "hr_generalist",       name: { da: "HR-generalist / People Ops",              en: "HR Generalist / People Ops" },            score: 7, wage: 60,  cat: "business" },
  { id: "exec_assistant",      name: { da: "Direktionsassistent",                     en: "Executive Assistant" },                   score: 8, wage: 55,  cat: "office" },
  { id: "chief_of_staff",      name: { da: "Chief of staff / stabschef",              en: "Chief of Staff" },                        score: 7, wage: 110, cat: "management" },

  // Finance
  { id: "financial_controller",name: { da: "Financial controller / økonomicontroller", en: "Financial Controller" },                 score: 7, wage: 95,  cat: "management" },
  { id: "tax_accountant",      name: { da: "Skatterevisor",                           en: "Tax Accountant" },                        score: 8, wage: 70,  cat: "business" },
  { id: "internal_auditor",    name: { da: "Intern revisor",                          en: "Internal Auditor" },                      score: 8, wage: 72,  cat: "business" },
  { id: "treasury_analyst",    name: { da: "Treasury- / risikoanalytiker",            en: "Treasury / Risk Analyst" },               score: 8, wage: 75,  cat: "business" },

  // Supply chain
  { id: "supply_chain_mgr",    name: { da: "Supply chain manager / forsyningskædechef",en: "Supply Chain Manager" },                 score: 6, wage: 78,  cat: "management" },
  { id: "inventory_mgr",       name: { da: "Lagerchef",                               en: "Inventory Manager" },                     score: 6, wage: 55,  cat: "business" },

  // C-suite
  { id: "coo",                 name: { da: "COO / operationschef",                    en: "COO / Chief Operating Officer" },         score: 6, wage: 140, cat: "management" },
  { id: "cto",                 name: { da: "CTO / teknologichef",                     en: "CTO / Chief Technology Officer" },        score: 7, wage: 145, cat: "management" },
  { id: "general_counsel",     name: { da: "Chefjurist / general counsel",            en: "General Counsel" },                       score: 8, wage: 135, cat: "legal" },

  /* ── Full Karpathy/BLS 342-occupation dataset ─────────────────
     Imported from github.com/karpathy/jobs (March 2026). These entries
     complement the curated roles above with authoritative AI-exposure
     scores for every occupation in the BLS Occupational Outlook
     Handbook. IDs are prefixed "bls_" to avoid collision with the
     curated IDs; titles are the BLS official wording. Danish name is
     the English title pending a translation pass. */

  { id: "bls_accountants_and_auditors", name: { da: "Accountants and auditors", en: "Accountants and auditors" }, score: 8, wage: 82, cat: "business" },
  { id: "bls_actors", name: { da: "Actors", en: "Actors" }, score: 7, wage: 49, cat: "arts" },
  { id: "bls_actuaries", name: { da: "Actuaries", en: "Actuaries" }, score: 8, wage: 126, cat: "tech" },
  { id: "bls_administrative_services_managers", name: { da: "Administrative services and facilities managers", en: "Administrative services and facilities managers" }, score: 5, wage: 107, cat: "management" },
  { id: "bls_adult_literacy_and_ged_teachers", name: { da: "Adult basic and secondary education and ESL teachers", en: "Adult basic and secondary education and ESL teachers" }, score: 7, wage: 60, cat: "education" },
  { id: "bls_advertising_sales_agents", name: { da: "Advertising sales agents", en: "Advertising sales agents" }, score: 7, wage: 61, cat: "sales" },
  { id: "bls_advertising_promotions_and_marketing_managers", name: { da: "Advertising, promotions, and marketing managers", en: "Advertising, promotions, and marketing managers" }, score: 8, wage: 160, cat: "management" },
  { id: "bls_aerospace_engineering_and_operations_technicians", name: { da: "Aerospace engineering and operations technologists and technicians", en: "Aerospace engineering and operations technologists and technicians" }, score: 5, wage: 80, cat: "engineering" },
  { id: "bls_aerospace_engineers", name: { da: "Aerospace engineers", en: "Aerospace engineers" }, score: 7, wage: 135, cat: "engineering" },
  { id: "bls_agricultural_and_food_science_technicians", name: { da: "Agricultural and food science technicians", en: "Agricultural and food science technicians" }, score: 4, wage: 48, cat: "business" },
  { id: "bls_agricultural_and_food_scientists", name: { da: "Agricultural and food scientists", en: "Agricultural and food scientists" }, score: 6, wage: 79, cat: "business" },
  { id: "bls_agricultural_engineers", name: { da: "Agricultural engineers", en: "Agricultural engineers" }, score: 6, wage: 85, cat: "engineering" },
  { id: "bls_agricultural_workers", name: { da: "Agricultural workers", en: "Agricultural workers" }, score: 3, wage: 36, cat: "production" },
  { id: "bls_air_traffic_controllers", name: { da: "Air traffic controllers", en: "Air traffic controllers" }, score: 7, wage: 145, cat: "transport" },
  { id: "bls_aircraft_and_avionics_equipment_mechanics_and_technicians", name: { da: "Aircraft and avionics equipment mechanics and technicians", en: "Aircraft and avionics equipment mechanics and technicians" }, score: 3, wage: 79, cat: "maintenance" },
  { id: "bls_airline_and_commercial_pilots", name: { da: "Airline and commercial pilots", en: "Airline and commercial pilots" }, score: 5, wage: 198, cat: "transport" },
  { id: "bls_animal_care_and_service_workers", name: { da: "Animal care and service workers", en: "Animal care and service workers" }, score: 2, wage: 34, cat: "office" },
  { id: "bls_announcers", name: { da: "Announcers and DJs", en: "Announcers and DJs" }, score: 7, wage: 45, cat: "arts" },
  { id: "bls_anthropologists_and_archeologists", name: { da: "Anthropologists and archeologists", en: "Anthropologists and archeologists" }, score: 5, wage: 65, cat: "business" },
  { id: "bls_arbitrators_mediators_and_conciliators", name: { da: "Arbitrators, mediators, and conciliators", en: "Arbitrators, mediators, and conciliators" }, score: 7, wage: 68, cat: "legal" },
  { id: "bls_architects", name: { da: "Architects", en: "Architects" }, score: 7, wage: 97, cat: "engineering" },
  { id: "bls_architectural_and_engineering_managers", name: { da: "Architectural and engineering managers", en: "Architectural and engineering managers" }, score: 7, wage: 168, cat: "management" },
  { id: "bls_curators_museum_technicians_and_conservators", name: { da: "Archivists, curators, and museum workers", en: "Archivists, curators, and museum workers" }, score: 6, wage: 57, cat: "education" },
  { id: "bls_art_directors", name: { da: "Art directors", en: "Art directors" }, score: 8, wage: 111, cat: "arts" },
  { id: "bls_assemblers_and_fabricators", name: { da: "Assemblers and fabricators", en: "Assemblers and fabricators" }, score: 3, wage: 44, cat: "production" },
  { id: "bls_athletes_and_sports_competitors", name: { da: "Athletes and sports competitors", en: "Athletes and sports competitors" }, score: 1, wage: 62, cat: "arts" },
  { id: "bls_athletic_trainers", name: { da: "Athletic trainers", en: "Athletic trainers" }, score: 3, wage: 60, cat: "healthcare" },
  { id: "bls_atmospheric_scientists_including_meteorologists", name: { da: "Atmospheric scientists, including meteorologists", en: "Atmospheric scientists, including meteorologists" }, score: 8, wage: 97, cat: "business" },
  { id: "bls_audiologists", name: { da: "Audiologists", en: "Audiologists" }, score: 4, wage: 92, cat: "healthcare" },
  { id: "bls_automotive_body_and_glass_repairers", name: { da: "Automotive body and glass repairers", en: "Automotive body and glass repairers" }, score: 2, wage: 51, cat: "maintenance" },
  { id: "bls_automotive_service_technicians_and_mechanics", name: { da: "Automotive service technicians and mechanics", en: "Automotive service technicians and mechanics" }, score: 3, wage: 50, cat: "maintenance" },
  { id: "bls_bakers", name: { da: "Bakers", en: "Bakers" }, score: 2, wage: 37, cat: "production" },
  { id: "bls_barbers_hairstylists_and_cosmetologists", name: { da: "Barbers, hairstylists, and cosmetologists", en: "Barbers, hairstylists, and cosmetologists" }, score: 2, wage: 35, cat: "office" },
  { id: "bls_bartenders", name: { da: "Bartenders", en: "Bartenders" }, score: 2, wage: 34, cat: "food" },
  { id: "bls_bill_and_account_collectors", name: { da: "Bill and account collectors", en: "Bill and account collectors" }, score: 9, wage: 46, cat: "office" },
  { id: "bls_biochemists_and_biophysicists", name: { da: "Biochemists and biophysicists", en: "Biochemists and biophysicists" }, score: 7, wage: 104, cat: "business" },
  { id: "bls_biomedical_engineers", name: { da: "Bioengineers and biomedical engineers", en: "Bioengineers and biomedical engineers" }, score: 7, wage: 107, cat: "engineering" },
  { id: "bls_biological_technicians", name: { da: "Biological technicians", en: "Biological technicians" }, score: 5, wage: 52, cat: "business" },
  { id: "bls_boilermakers", name: { da: "Boilermakers", en: "Boilermakers" }, score: 2, wage: 73, cat: "construction" },
  { id: "bls_bookkeeping_accounting_and_auditing_clerks", name: { da: "Bookkeeping, accounting, and auditing clerks", en: "Bookkeeping, accounting, and auditing clerks" }, score: 9, wage: 49, cat: "office" },
  { id: "bls_broadcast_and_sound_engineering_technicians", name: { da: "Broadcast, sound, and video technicians", en: "Broadcast, sound, and video technicians" }, score: 6, wage: 57, cat: "arts" },
  { id: "bls_budget_analysts", name: { da: "Budget analysts", en: "Budget analysts" }, score: 8, wage: 88, cat: "business" },
  { id: "bls_bus_drivers", name: { da: "Bus drivers", en: "Bus drivers" }, score: 4, wage: 48, cat: "transport" },
  { id: "bls_butchers_and_meat_cutters", name: { da: "Butchers", en: "Butchers" }, score: 2, wage: 39, cat: "production" },
  { id: "bls_calibration_technologists_and_technicians", name: { da: "Calibration technologists and technicians", en: "Calibration technologists and technicians" }, score: 4, wage: 65, cat: "maintenance" },
  { id: "bls_cardiovascular_technologists_and_technicians", name: { da: "Cardiovascular technologists and technicians", en: "Cardiovascular technologists and technicians" }, score: 4, wage: 67, cat: "healthcare" },
  { id: "bls_career_and_technical_education_teachers", name: { da: "Career and technical education teachers", en: "Career and technical education teachers" }, score: 4, wage: 63, cat: "education" },
  { id: "bls_carpenters", name: { da: "Carpenters", en: "Carpenters" }, score: 2, wage: 59, cat: "construction" },
  { id: "bls_cartographers_and_photogrammetrists", name: { da: "Cartographers and photogrammetrists", en: "Cartographers and photogrammetrists" }, score: 8, wage: 78, cat: "engineering" },
  { id: "bls_cashiers", name: { da: "Cashiers", en: "Cashiers" }, score: 7, wage: 31, cat: "sales" },
  { id: "bls_chefs_and_head_cooks", name: { da: "Chefs and head cooks", en: "Chefs and head cooks" }, score: 3, wage: 61, cat: "food" },
  { id: "bls_chemical_engineers", name: { da: "Chemical engineers", en: "Chemical engineers" }, score: 6, wage: 122, cat: "engineering" },
  { id: "bls_chemical_technicians", name: { da: "Chemical technicians", en: "Chemical technicians" }, score: 5, wage: 58, cat: "business" },
  { id: "bls_chemists_and_materials_scientists", name: { da: "Chemists and materials scientists", en: "Chemists and materials scientists" }, score: 7, wage: 87, cat: "business" },
  { id: "bls_childcare_workers", name: { da: "Childcare workers", en: "Childcare workers" }, score: 2, wage: 32, cat: "office" },
  { id: "bls_chiropractors", name: { da: "Chiropractors", en: "Chiropractors" }, score: 3, wage: 79, cat: "healthcare" },
  { id: "bls_civil_engineering_technicians", name: { da: "Civil engineering technologists and technicians", en: "Civil engineering technologists and technicians" }, score: 6, wage: 64, cat: "engineering" },
  { id: "bls_civil_engineers", name: { da: "Civil engineers", en: "Civil engineers" }, score: 6, wage: 100, cat: "engineering" },
  { id: "bls_claims_adjusters_appraisers_examiners_and_investigators", name: { da: "Claims adjusters, appraisers, examiners, and investigators", en: "Claims adjusters, appraisers, examiners, and investigators" }, score: 7, wage: 77, cat: "business" },
  { id: "bls_clinical_laboratory_technologists_and_technicians", name: { da: "Clinical laboratory technologists and technicians", en: "Clinical laboratory technologists and technicians" }, score: 5, wage: 62, cat: "healthcare" },
  { id: "bls_coaches_and_scouts", name: { da: "Coaches and scouts", en: "Coaches and scouts" }, score: 4, wage: 46, cat: "arts" },
  { id: "bls_community_health_workers", name: { da: "Community health workers", en: "Community health workers" }, score: 3, wage: 51, cat: "business" },
  { id: "bls_compensation_and_benefits_managers", name: { da: "Compensation and benefits managers", en: "Compensation and benefits managers" }, score: 7, wage: 140, cat: "management" },
  { id: "bls_compensation_benefits_and_job_analysis_specialists", name: { da: "Compensation, benefits, and job analysis specialists", en: "Compensation, benefits, and job analysis specialists" }, score: 8, wage: 77, cat: "business" },
  { id: "bls_compliance_officers", name: { da: "Compliance officers", en: "Compliance officers" }, score: 8, wage: 78, cat: "business" },
  { id: "bls_computer_and_information_research_scientists", name: { da: "Computer and information research scientists", en: "Computer and information research scientists" }, score: 9, wage: 141, cat: "tech" },
  { id: "bls_computer_and_information_systems_managers", name: { da: "Computer and information systems managers", en: "Computer and information systems managers" }, score: 7, wage: 171, cat: "management" },
  { id: "bls_computer_hardware_engineers", name: { da: "Computer hardware engineers", en: "Computer hardware engineers" }, score: 8, wage: 155, cat: "engineering" },
  { id: "bls_computer_network_architects", name: { da: "Computer network architects", en: "Computer network architects" }, score: 8, wage: 130, cat: "tech" },
  { id: "bls_computer_programmers", name: { da: "Computer programmers", en: "Computer programmers" }, score: 9, wage: 99, cat: "tech" },
  { id: "bls_computer_support_specialists", name: { da: "Computer support specialists", en: "Computer support specialists" }, score: 8, wage: 62, cat: "tech" },
  { id: "bls_computer_systems_analysts", name: { da: "Computer systems analysts", en: "Computer systems analysts" }, score: 8, wage: 104, cat: "tech" },
  { id: "bls_concierges", name: { da: "Concierges", en: "Concierges" }, score: 5, wage: 37, cat: "office" },
  { id: "bls_conservation_scientists", name: { da: "Conservation scientists and foresters", en: "Conservation scientists and foresters" }, score: 4, wage: 69, cat: "business" },
  { id: "bls_construction_and_building_inspectors", name: { da: "Construction and building inspectors", en: "Construction and building inspectors" }, score: 5, wage: 72, cat: "construction" },
  { id: "bls_construction_equipment_operators", name: { da: "Construction equipment operators", en: "Construction equipment operators" }, score: 3, wage: 58, cat: "construction" },
  { id: "bls_construction_laborers_and_helpers", name: { da: "Construction laborers and helpers", en: "Construction laborers and helpers" }, score: 1, wage: 46, cat: "construction" },
  { id: "bls_construction_managers", name: { da: "Construction managers", en: "Construction managers" }, score: 5, wage: 107, cat: "management" },
  { id: "bls_cooks", name: { da: "Cooks", en: "Cooks" }, score: 3, wage: 36, cat: "food" },
  { id: "bls_correctional_officers", name: { da: "Correctional officers and bailiffs", en: "Correctional officers and bailiffs" }, score: 3, wage: 58, cat: "protective" },
  { id: "bls_cost_estimators", name: { da: "Cost estimators", en: "Cost estimators" }, score: 8, wage: 77, cat: "business" },
  { id: "bls_court_reporters", name: { da: "Court reporters and simultaneous captioners", en: "Court reporters and simultaneous captioners" }, score: 9, wage: 67, cat: "legal" },
  { id: "bls_craft_and_fine_artists", name: { da: "Craft and fine artists", en: "Craft and fine artists" }, score: 6, wage: 56, cat: "arts" },
  { id: "bls_credit_counselors", name: { da: "Credit counselors", en: "Credit counselors" }, score: 7, wage: 50, cat: "business" },
  { id: "bls_customer_service_representatives", name: { da: "Customer service representatives", en: "Customer service representatives" }, score: 9, wage: 43, cat: "office" },
  { id: "bls_dancers_and_choreographers", name: { da: "Dancers and choreographers", en: "Dancers and choreographers" }, score: 2, wage: 51, cat: "arts" },
  { id: "bls_data_scientists", name: { da: "Data scientists", en: "Data scientists" }, score: 9, wage: 113, cat: "tech" },
  { id: "bls_database_administrators", name: { da: "Database administrators and architects", en: "Database administrators and architects" }, score: 9, wage: 123, cat: "tech" },
  { id: "bls_delivery_truck_drivers_and_driver_sales_workers", name: { da: "Delivery truck drivers and driver/sales workers", en: "Delivery truck drivers and driver/sales workers" }, score: 3, wage: 43, cat: "transport" },
  { id: "bls_dental_and_ophthalmic_laboratory_technicians_and_medical_appliance_technicians", name: { da: "Dental and ophthalmic laboratory technicians and medical appliance technicians", en: "Dental and ophthalmic laboratory technicians and medical appliance technicians" }, score: 5, wage: 46, cat: "production" },
  { id: "bls_dental_assistants", name: { da: "Dental assistants", en: "Dental assistants" }, score: 3, wage: 47, cat: "healthcare" },
  { id: "bls_dental_hygienists", name: { da: "Dental hygienists", en: "Dental hygienists" }, score: 2, wage: 94, cat: "healthcare" },
  { id: "bls_dentists", name: { da: "Dentists", en: "Dentists" }, score: 3, wage: 179, cat: "healthcare" },
  { id: "bls_desktop_publishers", name: { da: "Desktop publishers", en: "Desktop publishers" }, score: 9, wage: 54, cat: "office" },
  { id: "bls_diagnostic_medical_sonographers", name: { da: "Diagnostic medical sonographers", en: "Diagnostic medical sonographers" }, score: 5, wage: 89, cat: "healthcare" },
  { id: "bls_diesel_service_technicians_and_mechanics", name: { da: "Diesel service technicians and mechanics", en: "Diesel service technicians and mechanics" }, score: 3, wage: 61, cat: "maintenance" },
  { id: "bls_dietitians_and_nutritionists", name: { da: "Dietitians and nutritionists", en: "Dietitians and nutritionists" }, score: 6, wage: 74, cat: "healthcare" },
  { id: "bls_drafters", name: { da: "Drafters", en: "Drafters" }, score: 9, wage: 65, cat: "engineering" },
  { id: "bls_drywall_and_ceiling_tile_installers_and_tapers", name: { da: "Drywall installers, ceiling tile installers, and tapers", en: "Drywall installers, ceiling tile installers, and tapers" }, score: 1, wage: 59, cat: "construction" },
  { id: "bls_economists", name: { da: "Economists", en: "Economists" }, score: 9, wage: 115, cat: "business" },
  { id: "bls_editors", name: { da: "Editors", en: "Editors" }, score: 9, wage: 75, cat: "arts" },
  { id: "bls_electrical_and_electronics_engineering_technicians", name: { da: "Electrical and electronic engineering technologists and technicians", en: "Electrical and electronic engineering technologists and technicians" }, score: 5, wage: 77, cat: "engineering" },
  { id: "bls_electrical_and_electronics_engineers", name: { da: "Electrical and electronics engineers", en: "Electrical and electronics engineers" }, score: 7, wage: 119, cat: "engineering" },
  { id: "bls_electrical_and_electronics_installers_and_repairers", name: { da: "Electrical and electronics installers and repairers", en: "Electrical and electronics installers and repairers" }, score: 3, wage: 71, cat: "maintenance" },
  { id: "bls_line_installers_and_repairers", name: { da: "Electrical power-line installers and repairers", en: "Electrical power-line installers and repairers" }, score: 2, wage: 93, cat: "maintenance" },
  { id: "bls_electricians", name: { da: "Electricians", en: "Electricians" }, score: 2, wage: 62, cat: "construction" },
  { id: "bls_electro_mechanical_technicians", name: { da: "Electro-mechanical and mechatronics technologists and technicians", en: "Electro-mechanical and mechatronics technologists and technicians" }, score: 4, wage: 71, cat: "engineering" },
  { id: "bls_elementary_middle_and_high_school_principals", name: { da: "Elementary, middle, and high school principals", en: "Elementary, middle, and high school principals" }, score: 6, wage: 104, cat: "management" },
  { id: "bls_elevator_installers_and_repairers", name: { da: "Elevator and escalator installers and repairers", en: "Elevator and escalator installers and repairers" }, score: 3, wage: 107, cat: "construction" },
  { id: "bls_emergency_management_directors", name: { da: "Emergency management directors", en: "Emergency management directors" }, score: 6, wage: 86, cat: "management" },
  { id: "bls_emts_and_paramedics", name: { da: "EMTs and paramedics", en: "EMTs and paramedics" }, score: 3, wage: 46, cat: "healthcare" },
  { id: "bls_entertainment_and_recreation_managers", name: { da: "Entertainment and recreation managers", en: "Entertainment and recreation managers" }, score: 5, wage: 77, cat: "management" },
  { id: "bls_environmental_engineering_technicians", name: { da: "Environmental engineering technologists and technicians", en: "Environmental engineering technologists and technicians" }, score: 5, wage: 59, cat: "engineering" },
  { id: "bls_environmental_engineers", name: { da: "Environmental engineers", en: "Environmental engineers" }, score: 6, wage: 104, cat: "engineering" },
  { id: "bls_environmental_science_and_protection_technicians", name: { da: "Environmental science and protection technicians", en: "Environmental science and protection technicians" }, score: 4, wage: 49, cat: "business" },
  { id: "bls_environmental_scientists_and_specialists", name: { da: "Environmental scientists and specialists", en: "Environmental scientists and specialists" }, score: 6, wage: 80, cat: "business" },
  { id: "bls_epidemiologists", name: { da: "Epidemiologists", en: "Epidemiologists" }, score: 7, wage: 84, cat: "business" },
  { id: "bls_exercise_physiologists", name: { da: "Exercise physiologists", en: "Exercise physiologists" }, score: 4, wage: 58, cat: "healthcare" },
  { id: "bls_farmers_ranchers_and_other_agricultural_managers", name: { da: "Farmers, ranchers, and other agricultural managers", en: "Farmers, ranchers, and other agricultural managers" }, score: 4, wage: 88, cat: "management" },
  { id: "bls_fashion_designers", name: { da: "Fashion designers", en: "Fashion designers" }, score: 7, wage: 81, cat: "arts" },
  { id: "bls_film_and_video_editors_and_camera_operators", name: { da: "Film and video editors and camera operators", en: "Film and video editors and camera operators" }, score: 7, wage: 71, cat: "arts" },
  { id: "bls_financial_analysts", name: { da: "Financial analysts", en: "Financial analysts" }, score: 9, wage: 102, cat: "business" },
  { id: "bls_financial_clerks", name: { da: "Financial clerks", en: "Financial clerks" }, score: 9, wage: 49, cat: "office" },
  { id: "bls_financial_examiners", name: { da: "Financial examiners", en: "Financial examiners" }, score: 8, wage: 90, cat: "business" },
  { id: "bls_financial_managers", name: { da: "Financial managers", en: "Financial managers" }, score: 7, wage: 162, cat: "management" },
  { id: "bls_fire_inspectors_and_investigators", name: { da: "Fire inspectors", en: "Fire inspectors" }, score: 4, wage: 75, cat: "protective" },
  { id: "bls_firefighters", name: { da: "Firefighters", en: "Firefighters" }, score: 3, wage: 60, cat: "protective" },
  { id: "bls_fishers_and_related_fishing_workers", name: { da: "Fishing and hunting workers", en: "Fishing and hunting workers" }, score: 2, wage: 0, cat: "production" },
  { id: "bls_fitness_trainers_and_instructors", name: { da: "Fitness trainers and instructors", en: "Fitness trainers and instructors" }, score: 3, wage: 46, cat: "office" },
  { id: "bls_flight_attendants", name: { da: "Flight attendants", en: "Flight attendants" }, score: 3, wage: 67, cat: "transport" },
  { id: "bls_tile_and_marble_setters", name: { da: "Flooring installers and tile and stone setters", en: "Flooring installers and tile and stone setters" }, score: 1, wage: 52, cat: "construction" },
  { id: "bls_floral_designers", name: { da: "Floral designers", en: "Floral designers" }, score: 3, wage: 36, cat: "arts" },
  { id: "bls_food_and_beverage_serving_and_related_workers", name: { da: "Food and beverage serving and related workers", en: "Food and beverage serving and related workers" }, score: 3, wage: 31, cat: "food" },
  { id: "bls_food_preparation_workers", name: { da: "Food preparation workers", en: "Food preparation workers" }, score: 2, wage: 34, cat: "food" },
  { id: "bls_food_and_tobacco_processing_workers", name: { da: "Food processing equipment workers", en: "Food processing equipment workers" }, score: 3, wage: 40, cat: "production" },
  { id: "bls_food_service_managers", name: { da: "Food service managers", en: "Food service managers" }, score: 4, wage: 65, cat: "management" },
  { id: "bls_forensic_science_technicians", name: { da: "Forensic science technicians", en: "Forensic science technicians" }, score: 5, wage: 67, cat: "business" },
  { id: "bls_forest_and_conservation_workers", name: { da: "Forest and conservation workers", en: "Forest and conservation workers" }, score: 2, wage: 44, cat: "production" },
  { id: "bls_fundraisers", name: { da: "Fundraisers", en: "Fundraisers" }, score: 7, wage: 66, cat: "business" },
  { id: "bls_funeral_service_occupations", name: { da: "Funeral service workers", en: "Funeral service workers" }, score: 3, wage: 59, cat: "office" },
  { id: "bls_gaming_services_occupations", name: { da: "Gambling services workers", en: "Gambling services workers" }, score: 4, wage: 36, cat: "office" },
  { id: "bls_general_maintenance_and_repair_workers", name: { da: "General maintenance and repair workers", en: "General maintenance and repair workers" }, score: 2, wage: 49, cat: "maintenance" },
  { id: "bls_general_office_clerks", name: { da: "General office clerks", en: "General office clerks" }, score: 9, wage: 44, cat: "office" },
  { id: "bls_genetic_counselors", name: { da: "Genetic counselors", en: "Genetic counselors" }, score: 6, wage: 99, cat: "healthcare" },
  { id: "bls_geographers", name: { da: "Geographers", en: "Geographers" }, score: 8, wage: 97, cat: "business" },
  { id: "bls_geological_and_petroleum_technicians", name: { da: "Geological and hydrologic technicians", en: "Geological and hydrologic technicians" }, score: 5, wage: 51, cat: "business" },
  { id: "bls_geoscientists", name: { da: "Geoscientists", en: "Geoscientists" }, score: 5, wage: 99, cat: "business" },
  { id: "bls_glaziers", name: { da: "Glaziers", en: "Glaziers" }, score: 2, wage: 55, cat: "construction" },
  { id: "bls_graphic_designers", name: { da: "Graphic designers", en: "Graphic designers" }, score: 9, wage: 61, cat: "arts" },
  { id: "bls_grounds_maintenance_workers", name: { da: "Grounds maintenance workers", en: "Grounds maintenance workers" }, score: 1, wage: 38, cat: "cleaning" },
  { id: "bls_hand_laborers_and_material_movers", name: { da: "Hand laborers and material movers", en: "Hand laborers and material movers" }, score: 2, wage: 38, cat: "transport" },
  { id: "bls_hazardous_materials_removal_workers", name: { da: "Hazardous materials removal workers", en: "Hazardous materials removal workers" }, score: 2, wage: 48, cat: "construction" },
  { id: "bls_health_and_safety_engineers", name: { da: "Health and safety engineers", en: "Health and safety engineers" }, score: 5, wage: 110, cat: "engineering" },
  { id: "bls_health_educators", name: { da: "Health education specialists", en: "Health education specialists" }, score: 6, wage: 63, cat: "business" },
  { id: "bls_health_information_technologists_and_medical_registrars", name: { da: "Health information technologists and medical registrars", en: "Health information technologists and medical registrars" }, score: 8, wage: 67, cat: "healthcare" },
  { id: "bls_heating_air_conditioning_and_refrigeration_mechanics_and_installers", name: { da: "Heating, air conditioning, and refrigeration mechanics and installers", en: "Heating, air conditioning, and refrigeration mechanics and installers" }, score: 2, wage: 60, cat: "maintenance" },
  { id: "bls_heavy_and_tractor_trailer_truck_drivers", name: { da: "Heavy and tractor-trailer truck drivers", en: "Heavy and tractor-trailer truck drivers" }, score: 5, wage: 57, cat: "transport" },
  { id: "bls_heavy_vehicle_and_mobile_equipment_service_technicians", name: { da: "Heavy vehicle and mobile equipment service technicians", en: "Heavy vehicle and mobile equipment service technicians" }, score: 3, wage: 63, cat: "maintenance" },
  { id: "bls_high_school_teachers", name: { da: "High school teachers", en: "High school teachers" }, score: 7, wage: 65, cat: "education" },
  { id: "bls_historians", name: { da: "Historians", en: "Historians" }, score: 7, wage: 74, cat: "business" },
  { id: "bls_home_health_aides_and_personal_care_aides", name: { da: "Home health and personal care aides", en: "Home health and personal care aides" }, score: 2, wage: 35, cat: "healthcare" },
  { id: "bls_human_resources_managers", name: { da: "Human resources managers", en: "Human resources managers" }, score: 7, wage: 140, cat: "management" },
  { id: "bls_human_resources_specialists", name: { da: "Human resources specialists", en: "Human resources specialists" }, score: 7, wage: 73, cat: "business" },
  { id: "bls_hydrologists", name: { da: "Hydrologists", en: "Hydrologists" }, score: 6, wage: 92, cat: "business" },
  { id: "bls_industrial_designers", name: { da: "Industrial designers", en: "Industrial designers" }, score: 8, wage: 79, cat: "arts" },
  { id: "bls_industrial_engineering_technicians", name: { da: "Industrial engineering technologists and technicians", en: "Industrial engineering technologists and technicians" }, score: 6, wage: 65, cat: "engineering" },
  { id: "bls_industrial_engineers", name: { da: "Industrial engineers", en: "Industrial engineers" }, score: 7, wage: 101, cat: "engineering" },
  { id: "bls_industrial_machinery_mechanics_and_maintenance_workers_and_millwrights", name: { da: "Industrial machinery mechanics, machinery maintenance workers, and millwrights", en: "Industrial machinery mechanics, machinery maintenance workers, and millwrights" }, score: 3, wage: 64, cat: "maintenance" },
  { id: "bls_industrial_production_managers", name: { da: "Industrial production managers", en: "Industrial production managers" }, score: 6, wage: 121, cat: "management" },
  { id: "bls_information_clerks", name: { da: "Information clerks", en: "Information clerks" }, score: 7, wage: 44, cat: "office" },
  { id: "bls_information_security_analysts", name: { da: "Information security analysts", en: "Information security analysts" }, score: 8, wage: 125, cat: "tech" },
  { id: "bls_instructional_coordinators", name: { da: "Instructional coordinators", en: "Instructional coordinators" }, score: 7, wage: 75, cat: "education" },
  { id: "bls_insulation_workers", name: { da: "Insulation workers", en: "Insulation workers" }, score: 2, wage: 51, cat: "construction" },
  { id: "bls_insurance_sales_agents", name: { da: "Insurance sales agents", en: "Insurance sales agents" }, score: 7, wage: 60, cat: "sales" },
  { id: "bls_insurance_underwriters", name: { da: "Insurance underwriters", en: "Insurance underwriters" }, score: 9, wage: 80, cat: "business" },
  { id: "bls_interior_designers", name: { da: "Interior designers", en: "Interior designers" }, score: 7, wage: 63, cat: "arts" },
  { id: "bls_interpreters_and_translators", name: { da: "Interpreters and translators", en: "Interpreters and translators" }, score: 9, wage: 59, cat: "arts" },
  { id: "bls_structural_iron_and_steel_workers", name: { da: "Ironworkers", en: "Ironworkers" }, score: 1, wage: 62, cat: "construction" },
  { id: "bls_janitors_and_building_cleaners", name: { da: "Janitors and building cleaners", en: "Janitors and building cleaners" }, score: 1, wage: 36, cat: "cleaning" },
  { id: "bls_jewelers_and_precious_stone_and_metal_workers", name: { da: "Jewelers and precious stone and metal workers", en: "Jewelers and precious stone and metal workers" }, score: 4, wage: 49, cat: "production" },
  { id: "bls_judges_and_hearing_officers", name: { da: "Judges and hearing officers", en: "Judges and hearing officers" }, score: 7, wage: 135, cat: "legal" },
  { id: "bls_kindergarten_and_elementary_school_teachers", name: { da: "Kindergarten and elementary school teachers", en: "Kindergarten and elementary school teachers" }, score: 6, wage: 62, cat: "education" },
  { id: "bls_labor_relations_specialists", name: { da: "Labor relations specialists", en: "Labor relations specialists" }, score: 7, wage: 94, cat: "business" },
  { id: "bls_landscape_architects", name: { da: "Landscape architects", en: "Landscape architects" }, score: 7, wage: 80, cat: "engineering" },
  { id: "bls_lawyers", name: { da: "Lawyers", en: "Lawyers" }, score: 8, wage: 151, cat: "legal" },
  { id: "bls_librarians", name: { da: "Librarians and library media specialists", en: "Librarians and library media specialists" }, score: 7, wage: 64, cat: "education" },
  { id: "bls_library_technicians_and_assistants", name: { da: "Library technicians and assistants", en: "Library technicians and assistants" }, score: 7, wage: 38, cat: "education" },
  { id: "bls_licensed_practical_and_licensed_vocational_nurses", name: { da: "Licensed practical and licensed vocational nurses", en: "Licensed practical and licensed vocational nurses" }, score: 4, wage: 62, cat: "healthcare" },
  { id: "bls_loan_officers", name: { da: "Loan officers", en: "Loan officers" }, score: 8, wage: 74, cat: "business" },
  { id: "bls_lodging_managers", name: { da: "Lodging managers", en: "Lodging managers" }, score: 5, wage: 68, cat: "management" },
  { id: "bls_logging_workers", name: { da: "Logging workers", en: "Logging workers" }, score: 2, wage: 50, cat: "production" },
  { id: "bls_logisticians", name: { da: "Logisticians", en: "Logisticians" }, score: 7, wage: 81, cat: "business" },
  { id: "bls_machinists_and_tool_and_die_makers", name: { da: "Machinists and tool and die makers", en: "Machinists and tool and die makers" }, score: 4, wage: 58, cat: "production" },
  { id: "bls_management_analysts", name: { da: "Management analysts", en: "Management analysts" }, score: 7, wage: 101, cat: "business" },
  { id: "bls_manicurists_and_pedicurists", name: { da: "Manicurists and pedicurists", en: "Manicurists and pedicurists" }, score: 2, wage: 35, cat: "office" },
  { id: "bls_marine_engineers_and_naval_architects", name: { da: "Marine engineers and naval architects", en: "Marine engineers and naval architects" }, score: 7, wage: 106, cat: "engineering" },
  { id: "bls_market_research_analysts", name: { da: "Market research analysts", en: "Market research analysts" }, score: 9, wage: 77, cat: "business" },
  { id: "bls_marriage_and_family_therapists", name: { da: "Marriage and family therapists", en: "Marriage and family therapists" }, score: 5, wage: 64, cat: "business" },
  { id: "bls_brickmasons_blockmasons_and_stonemasons", name: { da: "Masonry workers", en: "Masonry workers" }, score: 2, wage: 57, cat: "construction" },
  { id: "bls_massage_therapists", name: { da: "Massage therapists", en: "Massage therapists" }, score: 2, wage: 58, cat: "healthcare" },
  { id: "bls_material_moving_machine_operators", name: { da: "Material moving machine operators", en: "Material moving machine operators" }, score: 4, wage: 47, cat: "transport" },
  { id: "bls_material_recording_clerks", name: { da: "Material recording clerks", en: "Material recording clerks" }, score: 7, wage: 46, cat: "office" },
  { id: "bls_materials_engineers", name: { da: "Materials engineers", en: "Materials engineers" }, score: 7, wage: 108, cat: "engineering" },
  { id: "bls_mathematicians_and_statisticians", name: { da: "Mathematicians and statisticians", en: "Mathematicians and statisticians" }, score: 9, wage: 104, cat: "tech" },
  { id: "bls_mechanical_engineering_technicians", name: { da: "Mechanical engineering technologists and technicians", en: "Mechanical engineering technologists and technicians" }, score: 5, wage: 69, cat: "engineering" },
  { id: "bls_mechanical_engineers", name: { da: "Mechanical engineers", en: "Mechanical engineers" }, score: 7, wage: 102, cat: "engineering" },
  { id: "bls_medical_and_health_services_managers", name: { da: "Medical and health services managers", en: "Medical and health services managers" }, score: 6, wage: 118, cat: "management" },
  { id: "bls_medical_assistants", name: { da: "Medical assistants", en: "Medical assistants" }, score: 4, wage: 44, cat: "healthcare" },
  { id: "bls_medical_dosimetrists", name: { da: "Medical dosimetrists", en: "Medical dosimetrists" }, score: 8, wage: 138, cat: "healthcare" },
  { id: "bls_medical_equipment_repairers", name: { da: "Medical equipment repairers", en: "Medical equipment repairers" }, score: 3, wage: 63, cat: "maintenance" },
  { id: "bls_medical_records_and_health_information_technicians", name: { da: "Medical records specialists", en: "Medical records specialists" }, score: 9, wage: 50, cat: "healthcare" },
  { id: "bls_medical_scientists", name: { da: "Medical scientists", en: "Medical scientists" }, score: 7, wage: 101, cat: "business" },
  { id: "bls_medical_transcriptionists", name: { da: "Medical transcriptionists", en: "Medical transcriptionists" }, score: 10, wage: 38, cat: "healthcare" },
  { id: "bls_meeting_convention_and_event_planners", name: { da: "Meeting, convention, and event planners", en: "Meeting, convention, and event planners" }, score: 6, wage: 59, cat: "business" },
  { id: "bls_metal_and_plastic_machine_workers", name: { da: "Metal and plastic machine workers", en: "Metal and plastic machine workers" }, score: 4, wage: 47, cat: "production" },
  { id: "bls_microbiologists", name: { da: "Microbiologists", en: "Microbiologists" }, score: 6, wage: 87, cat: "business" },
  { id: "bls_middle_school_teachers", name: { da: "Middle school teachers", en: "Middle school teachers" }, score: 6, wage: 63, cat: "education" },
  { id: "bls_military_careers", name: { da: "Military careers", en: "Military careers" }, score: 4, wage: 0, cat: "protective" },
  { id: "bls_mining_and_geological_engineers", name: { da: "Mining and geological engineers", en: "Mining and geological engineers" }, score: 6, wage: 101, cat: "engineering" },
  { id: "bls_models", name: { da: "Models", en: "Models" }, score: 8, wage: 90, cat: "sales" },
  { id: "bls_music_directors_and_composers", name: { da: "Music directors and composers", en: "Music directors and composers" }, score: 7, wage: 64, cat: "arts" },
  { id: "bls_musicians_and_singers", name: { da: "Musicians and singers", en: "Musicians and singers" }, score: 4, wage: 88, cat: "arts" },
  { id: "bls_natural_sciences_managers", name: { da: "Natural sciences managers", en: "Natural sciences managers" }, score: 7, wage: 161, cat: "management" },
  { id: "bls_network_and_computer_systems_administrators", name: { da: "Network and computer systems administrators", en: "Network and computer systems administrators" }, score: 8, wage: 97, cat: "tech" },
  { id: "bls_reporters_correspondents_and_broadcast_news_analysts", name: { da: "News analysts, reporters, and journalists", en: "News analysts, reporters, and journalists" }, score: 7, wage: 60, cat: "arts" },
  { id: "bls_nuclear_engineers", name: { da: "Nuclear engineers", en: "Nuclear engineers" }, score: 7, wage: 128, cat: "engineering" },
  { id: "bls_nuclear_medicine_technologists", name: { da: "Nuclear medicine technologists", en: "Nuclear medicine technologists" }, score: 4, wage: 97, cat: "healthcare" },
  { id: "bls_nuclear_technicians", name: { da: "Nuclear technicians", en: "Nuclear technicians" }, score: 5, wage: 104, cat: "business" },
  { id: "bls_nurse_anesthetists_nurse_midwives_and_nurse_practitioners", name: { da: "Nurse anesthetists, nurse midwives, and nurse practitioners", en: "Nurse anesthetists, nurse midwives, and nurse practitioners" }, score: 5, wage: 132, cat: "healthcare" },
  { id: "bls_nursing_assistants", name: { da: "Nursing assistants and orderlies", en: "Nursing assistants and orderlies" }, score: 2, wage: 39, cat: "healthcare" },
  { id: "bls_occupational_health_and_safety_specialists_and_technicians", name: { da: "Occupational health and safety specialists and technicians", en: "Occupational health and safety specialists and technicians" }, score: 5, wage: 79, cat: "healthcare" },
  { id: "bls_occupational_therapists", name: { da: "Occupational therapists", en: "Occupational therapists" }, score: 3, wage: 98, cat: "healthcare" },
  { id: "bls_occupational_therapy_assistants_and_aides", name: { da: "Occupational therapy assistants and aides", en: "Occupational therapy assistants and aides" }, score: 3, wage: 66, cat: "healthcare" },
  { id: "bls_oil_and_gas_workers", name: { da: "Oil and gas workers", en: "Oil and gas workers" }, score: 3, wage: 53, cat: "construction" },
  { id: "bls_operations_research_analysts", name: { da: "Operations research analysts", en: "Operations research analysts" }, score: 9, wage: 91, cat: "tech" },
  { id: "bls_opticians_dispensing", name: { da: "Opticians", en: "Opticians" }, score: 4, wage: 47, cat: "healthcare" },
  { id: "bls_optometrists", name: { da: "Optometrists", en: "Optometrists" }, score: 4, wage: 135, cat: "healthcare" },
  { id: "bls_orthotists_and_prosthetists", name: { da: "Orthotists and prosthetists", en: "Orthotists and prosthetists" }, score: 4, wage: 78, cat: "healthcare" },
  { id: "bls_painters_construction_and_maintenance", name: { da: "Painters, construction and maintenance", en: "Painters, construction and maintenance" }, score: 1, wage: 49, cat: "construction" },
  { id: "bls_painting_and_coating_workers", name: { da: "Painting and coating workers", en: "Painting and coating workers" }, score: 3, wage: 47, cat: "production" },
  { id: "bls_paralegals_and_legal_assistants", name: { da: "Paralegals and legal assistants", en: "Paralegals and legal assistants" }, score: 9, wage: 61, cat: "legal" },
  { id: "bls_personal_financial_advisors", name: { da: "Personal financial advisors", en: "Personal financial advisors" }, score: 7, wage: 102, cat: "business" },
  { id: "bls_pest_control_workers", name: { da: "Pest control workers", en: "Pest control workers" }, score: 2, wage: 45, cat: "cleaning" },
  { id: "bls_petroleum_engineers", name: { da: "Petroleum engineers", en: "Petroleum engineers" }, score: 6, wage: 141, cat: "engineering" },
  { id: "bls_pharmacists", name: { da: "Pharmacists", en: "Pharmacists" }, score: 5, wage: 137, cat: "healthcare" },
  { id: "bls_pharmacy_technicians", name: { da: "Pharmacy technicians", en: "Pharmacy technicians" }, score: 4, wage: 43, cat: "healthcare" },
  { id: "bls_phlebotomists", name: { da: "Phlebotomists", en: "Phlebotomists" }, score: 2, wage: 44, cat: "healthcare" },
  { id: "bls_photographers", name: { da: "Photographers", en: "Photographers" }, score: 7, wage: 43, cat: "arts" },
  { id: "bls_physical_therapist_assistants_and_aides", name: { da: "Physical therapist assistants and aides", en: "Physical therapist assistants and aides" }, score: 3, wage: 60, cat: "healthcare" },
  { id: "bls_physical_therapists", name: { da: "Physical therapists", en: "Physical therapists" }, score: 3, wage: 101, cat: "healthcare" },
  { id: "bls_physician_assistants", name: { da: "Physician assistants", en: "Physician assistants" }, score: 5, wage: 133, cat: "healthcare" },
  { id: "bls_physicians_and_surgeons", name: { da: "Physicians and surgeons", en: "Physicians and surgeons" }, score: 5, wage: 239, cat: "healthcare" },
  { id: "bls_physicists_and_astronomers", name: { da: "Physicists and astronomers", en: "Physicists and astronomers" }, score: 7, wage: 166, cat: "business" },
  { id: "bls_plumbers_pipefitters_and_steamfitters", name: { da: "Plumbers, pipefitters, and steamfitters", en: "Plumbers, pipefitters, and steamfitters" }, score: 2, wage: 63, cat: "construction" },
  { id: "bls_podiatrists", name: { da: "Podiatrists", en: "Podiatrists" }, score: 4, wage: 153, cat: "healthcare" },
  { id: "bls_police_and_detectives", name: { da: "Police and detectives", en: "Police and detectives" }, score: 4, wage: 77, cat: "protective" },
  { id: "bls_political_scientists", name: { da: "Political scientists", en: "Political scientists" }, score: 8, wage: 139, cat: "business" },
  { id: "bls_postal_service_workers", name: { da: "Postal service workers", en: "Postal service workers" }, score: 3, wage: 58, cat: "office" },
  { id: "bls_postsecondary_education_administrators", name: { da: "Postsecondary education administrators", en: "Postsecondary education administrators" }, score: 7, wage: 104, cat: "management" },
  { id: "bls_postsecondary_teachers", name: { da: "Postsecondary teachers", en: "Postsecondary teachers" }, score: 7, wage: 84, cat: "education" },
  { id: "bls_power_plant_operators_distributors_and_dispatchers", name: { da: "Power plant operators, distributors, and dispatchers", en: "Power plant operators, distributors, and dispatchers" }, score: 6, wage: 104, cat: "production" },
  { id: "bls_preschool_and_childcare_center_directors", name: { da: "Preschool and childcare center directors", en: "Preschool and childcare center directors" }, score: 5, wage: 56, cat: "management" },
  { id: "bls_preschool_teachers", name: { da: "Preschool teachers", en: "Preschool teachers" }, score: 3, wage: 37, cat: "education" },
  { id: "bls_private_detectives_and_investigators", name: { da: "Private detectives and investigators", en: "Private detectives and investigators" }, score: 6, wage: 52, cat: "protective" },
  { id: "bls_probation_officers_and_correctional_treatment_specialists", name: { da: "Probation officers and correctional treatment specialists", en: "Probation officers and correctional treatment specialists" }, score: 6, wage: 65, cat: "business" },
  { id: "bls_producers_and_directors", name: { da: "Producers and directors", en: "Producers and directors" }, score: 7, wage: 83, cat: "arts" },
  { id: "bls_project_management_specialists", name: { da: "Project management specialists", en: "Project management specialists" }, score: 7, wage: 101, cat: "business" },
  { id: "bls_appraisers_and_assessors_of_real_estate", name: { da: "Property appraisers and assessors", en: "Property appraisers and assessors" }, score: 7, wage: 65, cat: "business" },
  { id: "bls_property_real_estate_and_community_association_managers", name: { da: "Property, real estate, and community association managers", en: "Property, real estate, and community association managers" }, score: 6, wage: 67, cat: "management" },
  { id: "bls_psychiatric_technicians_and_aides", name: { da: "Psychiatric technicians and aides", en: "Psychiatric technicians and aides" }, score: 3, wage: 42, cat: "healthcare" },
  { id: "bls_psychologists", name: { da: "Psychologists", en: "Psychologists" }, score: 6, wage: 94, cat: "business" },
  { id: "bls_public_relations_managers", name: { da: "Public relations and fundraising managers", en: "Public relations and fundraising managers" }, score: 7, wage: 133, cat: "management" },
  { id: "bls_public_relations_specialists", name: { da: "Public relations specialists", en: "Public relations specialists" }, score: 8, wage: 70, cat: "arts" },
  { id: "bls_police_fire_and_ambulance_dispatchers", name: { da: "Public safety telecommunicators", en: "Public safety telecommunicators" }, score: 7, wage: 51, cat: "office" },
  { id: "bls_purchasing_managers_buyers_and_purchasing_agents", name: { da: "Purchasing managers, buyers, and purchasing agents", en: "Purchasing managers, buyers, and purchasing agents" }, score: 7, wage: 80, cat: "business" },
  { id: "bls_quality_control_inspectors", name: { da: "Quality control inspectors", en: "Quality control inspectors" }, score: 5, wage: 47, cat: "production" },
  { id: "bls_radiation_therapists", name: { da: "Radiation therapists", en: "Radiation therapists" }, score: 4, wage: 102, cat: "healthcare" },
  { id: "bls_radiologic_technologists", name: { da: "Radiologic and MRI technologists", en: "Radiologic and MRI technologists" }, score: 4, wage: 79, cat: "healthcare" },
  { id: "bls_railroad_occupations", name: { da: "Railroad workers", en: "Railroad workers" }, score: 4, wage: 76, cat: "transport" },
  { id: "bls_real_estate_brokers_and_sales_agents", name: { da: "Real estate brokers and sales agents", en: "Real estate brokers and sales agents" }, score: 6, wage: 59, cat: "sales" },
  { id: "bls_receptionists", name: { da: "Receptionists", en: "Receptionists" }, score: 7, wage: 37, cat: "office" },
  { id: "bls_recreation_workers", name: { da: "Recreation workers", en: "Recreation workers" }, score: 3, wage: 35, cat: "office" },
  { id: "bls_recreational_therapists", name: { da: "Recreational therapists", en: "Recreational therapists" }, score: 3, wage: 60, cat: "healthcare" },
  { id: "bls_registered_nurses", name: { da: "Registered nurses", en: "Registered nurses" }, score: 4, wage: 94, cat: "healthcare" },
  { id: "bls_rehabilitation_counselors", name: { da: "Rehabilitation counselors", en: "Rehabilitation counselors" }, score: 5, wage: 46, cat: "business" },
  { id: "bls_respiratory_therapists", name: { da: "Respiratory therapists", en: "Respiratory therapists" }, score: 4, wage: 80, cat: "healthcare" },
  { id: "bls_retail_sales_workers", name: { da: "Retail sales workers", en: "Retail sales workers" }, score: 4, wage: 35, cat: "sales" },
  { id: "bls_roofers", name: { da: "Roofers", en: "Roofers" }, score: 1, wage: 51, cat: "construction" },
  { id: "bls_sales_engineers", name: { da: "Sales engineers", en: "Sales engineers" }, score: 7, wage: 122, cat: "sales" },
  { id: "bls_sales_managers", name: { da: "Sales managers", en: "Sales managers" }, score: 7, wage: 138, cat: "management" },
  { id: "bls_school_and_career_counselors", name: { da: "School and career counselors and advisors", en: "School and career counselors and advisors" }, score: 6, wage: 65, cat: "business" },
  { id: "bls_secretaries_and_administrative_assistants", name: { da: "Secretaries and administrative assistants", en: "Secretaries and administrative assistants" }, score: 8, wage: 47, cat: "office" },
  { id: "bls_securities_commodities_and_financial_services_sales_agents", name: { da: "Securities, commodities, and financial services sales agents", en: "Securities, commodities, and financial services sales agents" }, score: 8, wage: 78, cat: "sales" },
  { id: "bls_security_guards", name: { da: "Security guards and gambling surveillance officers", en: "Security guards and gambling surveillance officers" }, score: 5, wage: 38, cat: "protective" },
  { id: "bls_semiconductor_processing_technicians", name: { da: "Semiconductor processing technicians", en: "Semiconductor processing technicians" }, score: 4, wage: 51, cat: "production" },
  { id: "bls_set_and_exhibit_designers", name: { da: "Set and exhibit designers", en: "Set and exhibit designers" }, score: 7, wage: 66, cat: "arts" },
  { id: "bls_sheet_metal_workers", name: { da: "Sheet metal workers", en: "Sheet metal workers" }, score: 3, wage: 61, cat: "construction" },
  { id: "bls_skincare_specialists", name: { da: "Skincare specialists", en: "Skincare specialists" }, score: 3, wage: 42, cat: "office" },
  { id: "bls_small_engine_mechanics", name: { da: "Small engine mechanics", en: "Small engine mechanics" }, score: 2, wage: 48, cat: "maintenance" },
  { id: "bls_social_and_community_service_managers", name: { da: "Social and community service managers", en: "Social and community service managers" }, score: 6, wage: 78, cat: "management" },
  { id: "bls_social_and_human_service_assistants", name: { da: "Social and human service assistants", en: "Social and human service assistants" }, score: 5, wage: 45, cat: "business" },
  { id: "bls_social_workers", name: { da: "Social workers", en: "Social workers" }, score: 4, wage: 61, cat: "business" },
  { id: "bls_sociologists", name: { da: "Sociologists", en: "Sociologists" }, score: 7, wage: 102, cat: "business" },
  { id: "bls_software_developers", name: { da: "Software developers, quality assurance analysts, and testers", en: "Software developers, quality assurance analysts, and testers" }, score: 9, wage: 131, cat: "tech" },
  { id: "bls_solar_photovoltaic_installers", name: { da: "Solar photovoltaic installers", en: "Solar photovoltaic installers" }, score: 2, wage: 52, cat: "construction" },
  { id: "bls_special_education_teachers", name: { da: "Special education teachers", en: "Special education teachers" }, score: 5, wage: 64, cat: "education" },
  { id: "bls_multimedia_artists_and_animators", name: { da: "Special effects artists and animators", en: "Special effects artists and animators" }, score: 9, wage: 100, cat: "arts" },
  { id: "bls_speech_language_pathologists", name: { da: "Speech-language pathologists", en: "Speech-language pathologists" }, score: 5, wage: 95, cat: "healthcare" },
  { id: "bls_stationary_engineers_and_boiler_operators", name: { da: "Stationary engineers and boiler operators", en: "Stationary engineers and boiler operators" }, score: 3, wage: 75, cat: "production" },
  { id: "bls_substance_abuse_behavioral_disorder_and_mental_health_counselors", name: { da: "Substance abuse, behavioral disorder, and mental health counselors", en: "Substance abuse, behavioral disorder, and mental health counselors" }, score: 5, wage: 59, cat: "business" },
  { id: "bls_surgical_technologists", name: { da: "Surgical assistants and technologists", en: "Surgical assistants and technologists" }, score: 3, wage: 62, cat: "healthcare" },
  { id: "bls_survey_researchers", name: { da: "Survey researchers", en: "Survey researchers" }, score: 9, wage: 63, cat: "business" },
  { id: "bls_surveying_and_mapping_technicians", name: { da: "Surveying and mapping technicians", en: "Surveying and mapping technicians" }, score: 5, wage: 52, cat: "engineering" },
  { id: "bls_surveyors", name: { da: "Surveyors", en: "Surveyors" }, score: 5, wage: 73, cat: "engineering" },
  { id: "bls_tax_examiners_and_collectors_and_revenue_agents", name: { da: "Tax examiners and collectors, and revenue agents", en: "Tax examiners and collectors, and revenue agents" }, score: 8, wage: 60, cat: "business" },
  { id: "bls_taxi_drivers_and_chauffeurs", name: { da: "Taxi drivers, shuttle drivers, and chauffeurs", en: "Taxi drivers, shuttle drivers, and chauffeurs" }, score: 5, wage: 37, cat: "transport" },
  { id: "bls_teacher_assistants", name: { da: "Teacher assistants", en: "Teacher assistants" }, score: 4, wage: 35, cat: "education" },
  { id: "bls_technical_writers", name: { da: "Technical writers", en: "Technical writers" }, score: 9, wage: 92, cat: "arts" },
  { id: "bls_telecommunications_equipment_installers_and_repairers_except_line_installers", name: { da: "Telecommunications technicians", en: "Telecommunications technicians" }, score: 3, wage: 64, cat: "maintenance" },
  { id: "bls_tellers", name: { da: "Tellers", en: "Tellers" }, score: 7, wage: 39, cat: "office" },
  { id: "bls_top_executives", name: { da: "Top executives", en: "Top executives" }, score: 6, wage: 105, cat: "management" },
  { id: "bls_tour_and_travel_guides", name: { da: "Tour and travel guides", en: "Tour and travel guides" }, score: 4, wage: 37, cat: "office" },
  { id: "bls_training_and_development_managers", name: { da: "Training and development managers", en: "Training and development managers" }, score: 7, wage: 127, cat: "management" },
  { id: "bls_training_and_development_specialists", name: { da: "Training and development specialists", en: "Training and development specialists" }, score: 7, wage: 66, cat: "business" },
  { id: "bls_transportation_storage_and_distribution_managers", name: { da: "Transportation, storage, and distribution managers", en: "Transportation, storage, and distribution managers" }, score: 6, wage: 102, cat: "management" },
  { id: "bls_travel_agents", name: { da: "Travel agents", en: "Travel agents" }, score: 9, wage: 48, cat: "sales" },
  { id: "bls_tutors", name: { da: "Tutors", en: "Tutors" }, score: 7, wage: 40, cat: "education" },
  { id: "bls_umpires_referees_and_other_sports_officials", name: { da: "Umpires, referees, and other sports officials", en: "Umpires, referees, and other sports officials" }, score: 5, wage: 39, cat: "arts" },
  { id: "bls_urban_and_regional_planners", name: { da: "Urban and regional planners", en: "Urban and regional planners" }, score: 7, wage: 84, cat: "business" },
  { id: "bls_veterinarians", name: { da: "Veterinarians", en: "Veterinarians" }, score: 4, wage: 126, cat: "healthcare" },
  { id: "bls_veterinary_assistants_and_laboratory_animal_caretakers", name: { da: "Veterinary assistants and laboratory animal caretakers", en: "Veterinary assistants and laboratory animal caretakers" }, score: 2, wage: 37, cat: "healthcare" },
  { id: "bls_veterinary_technologists_and_technicians", name: { da: "Veterinary technologists and technicians", en: "Veterinary technologists and technicians" }, score: 4, wage: 46, cat: "healthcare" },
  { id: "bls_waiters_and_waitresses", name: { da: "Waiters and waitresses", en: "Waiters and waitresses" }, score: 3, wage: 34, cat: "food" },
  { id: "bls_water_and_wastewater_treatment_plant_and_system_operators", name: { da: "Water and wastewater treatment plant and system operators", en: "Water and wastewater treatment plant and system operators" }, score: 5, wage: 58, cat: "production" },
  { id: "bls_water_transportation_occupations", name: { da: "Water transportation workers", en: "Water transportation workers" }, score: 3, wage: 66, cat: "transport" },
  { id: "bls_web_developers", name: { da: "Web developers and digital designers", en: "Web developers and digital designers" }, score: 9, wage: 95, cat: "tech" },
  { id: "bls_welders_cutters_solderers_and_brazers", name: { da: "Welders, cutters, solderers, and brazers", en: "Welders, cutters, solderers, and brazers" }, score: 2, wage: 51, cat: "production" },
  { id: "bls_wholesale_and_manufacturing_sales_representatives", name: { da: "Wholesale and manufacturing sales representatives", en: "Wholesale and manufacturing sales representatives" }, score: 7, wage: 74, cat: "sales" },
  { id: "bls_wind_turbine_technicians", name: { da: "Wind turbine technicians", en: "Wind turbine technicians" }, score: 2, wage: 63, cat: "maintenance" },
  { id: "bls_woodworkers", name: { da: "Woodworkers", en: "Woodworkers" }, score: 3, wage: 44, cat: "production" },
  { id: "bls_writers_and_authors", name: { da: "Writers and authors", en: "Writers and authors" }, score: 9, wage: 72, cat: "arts" },
  { id: "bls_zoologists_and_wildlife_biologists", name: { da: "Zoologists and wildlife biologists", en: "Zoologists and wildlife biologists" }, score: 5, wage: 73, cat: "business" },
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
  // Mode selector (pre-step)
  mode_kicker:     { da: "AI-Tjek · Gratis · 2 minutter",                                     en: "AI Check · Free · 2 minutes" },
  mode_title_1:    { da: "Hvad vil du",                                                       en: "What would you like to" },
  mode_title_2:    { da: "analysere",                                                         en: "analyse" },
  mode_sub:        { da: "Vælg et udgangspunkt — du kan køre en ny analyse bagefter.",        en: "Pick a starting point — you can run another analysis afterwards." },
  mode_company_t:  { da: "En virksomhed",                                                     en: "An enterprise" },
  mode_company_d:  { da: "Helhedsanalyse af 10+ roller med brancheestimat og rollefordeling.", en: "Whole-company view of 10+ roles with industry benchmark and role breakdown." },
  mode_team_t:     { da: "Et team",                                                            en: "A team" },
  mode_team_d:     { da: "Fokuseret analyse af en enkelt gruppe — typisk 3–15 personer.",     en: "Focused analysis of a single group — typically 3–15 people." },
  mode_self_t:     { da: "Dig selv",                                                           en: "Yourself" },
  mode_self_d:     { da: "Vurdering af din egen rolle — også ideel for freelancere og solo-virksomheder.", en: "Assess your own role — also the right pick for freelancers and one-person businesses." },

  // Step 0 — Company/Team info
  hero_1:          { da: "Se hvor eksponeret din organisation er",                             en: "See how exposed your organisation is" },
  hero_2:          { da: "for AI-transformation",                                             en: "to AI transformation" },
  hero_sub:        { da: "Vi mapper dine roller mod AI-eksponeringsdata for 342 erhverv baseret på forskning fra Karpathy/BLS og Anthropic. Gratis. 2 minutter. Ingen login.", en: "We map your roles against AI exposure data for 342 occupations based on research from Karpathy/BLS and Anthropic. Free. 2 minutes. No login." },
  hero_badge:      { da: "Baseret på 342 erhvervs AI-eksponeringsdata", en: "Based on AI exposure data for 342 occupations" },

  // Step 0 — Self mode (individual)
  self_hero_1:     { da: "Se hvor eksponeret din rolle er",                                   en: "See how exposed your role is" },
  self_hero_2:     { da: "for AI-transformation",                                             en: "to AI transformation" },
  self_name:       { da: "Dit navn",                                                          en: "Your name" },
  self_name_ph:    { da: "Dit navn (valgfrit)",                                               en: "Your name (optional)" },
  self_role:       { da: "Din rolle",                                                         en: "Your role" },
  self_role_ph:    { da: "Vælg din rolle...",                                                 en: "Select your role..." },
  self_generate:   { da: "Se min analyse →",                                                  en: "See my analysis →" },

  // Team mode labels
  team_name:       { da: "Teamnavn",                                                          en: "Team name" },
  team_name_ph:    { da: "Teamets eller afdelingens navn",                                    en: "Your team or department name" },
  team_size:       { da: "Antal i teamet",                                                    en: "Number on the team" },
  team_hero_1:     { da: "Se hvor eksponeret dit team er",                                    en: "See how exposed your team is" },

  // Shared labels
  change_mode:     { da: "← Skift analysetype",                                               en: "← Change analysis type" },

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
  generate:        { da: "Generer rapport →",                                             en: "Generate report →" },

  // Analyzing
  analyzing:       { da: "Analyserer",                                                    en: "Analyzing" },
  a_step1:         { da: "Matcher roller mod 342 erhvervs AI-eksponeringsdata",            en: "Matching roles against 342-occupation AI exposure dataset" },
  a_step2:         { da: "Klassificerer AI-overlap i fire niveauer",                       en: "Classifying AI overlap into four tiers" },
  a_step3:         { da: "Identificerer kritiske transformationszoner",                    en: "Identifying critical transformation zones" },
  a_step4:         { da: "Sammenligner med branchegennemsnit",                             en: "Comparing against industry benchmarks" },
  a_step5:         { da: "Sammensætter din rapport",                                      en: "Assembling your report" },

  // Report — hero
  r_hero_of:       { da: "ud af",                                                         en: "out of" },

  // Report — stats
  r_emp_analyzed:  { da: "Analyserede medarbejdere",                                       en: "Employees analyzed" },
  r_across:        { da: "fordelt på",                                                     en: "across" },
  r_roles:         { da: "roller",                                                         en: "roles" },
  r_role_cats:     { da: "Rollekategorier",                                                en: "Role categories" },
  r_in_team:       { da: "i dit team",                                                     en: "on your team" },
  r_transform:     { da: "I transformationszone",                                          en: "In transformation zone" },
  r_transform_sub: { da: "af medarbejderne i Stor omstilling eller Grundlæggende ændring",  en: "of employees in Major shift or Fundamental change" },

  // Report — breakdown
  r_breakdown:     { da: "Fordeling pr. rolle",                                            en: "Breakdown by role" },
  r_role:          { da: "Rolle",                                                          en: "Role" },
  r_count:         { da: "Antal",                                                          en: "Count" },
  r_overlap:       { da: "AI-transformation",                                               en: "AI transformation" },
  r_anchor_same:   { da: "I samme eksponeringszone som",                                   en: "In the same exposure zone as" },

  // Report — urgency stats
  r_urgency_title: { da: "AI-adoption i Danmark",                                          en: "AI adoption in Denmark" },
  r_urgency_text:  { da: "37% af danske virksomheder med 10\u201349 ansatte bruger allerede AI \u2014 op fra 10% i 2023. Men 70% sidder fast ved ChatGPT til tekstgenerering. Virksomheder der kommer videre end basale AI-v\u00e6rkt\u00f8jer ser 2\u20133\u00d7 produktivitetseffekten.", en: "37% of Danish companies with 10\u201349 employees already use AI \u2014 up from 10% in 2023. But 70% are stuck at ChatGPT for text generation. Companies that move beyond basic AI tools see 2\u20133\u00d7 the productivity impact." },
  r_urgency_source: { da: "Kilder: Danmarks Statistik 2025, Dansk Erhverv, LSE 2025",      en: "Sources: Statistics Denmark 2025, Dansk Erhverv, LSE 2025" },

  // Report — benchmark
  r_benchmark:     { da: "Branchebenchmark",                                               en: "Industry benchmark" },
  r_bench_note:    { da: "Baseret p\u00e5 typisk rollefordeling for branchen",              en: "Based on typical role distribution for the industry" },
  r_your_company:  { da: "Din virksomhed",                                                  en: "Your company" },
  r_ind_avg:       { da: "Branchegennemsnit",                                               en: "Industry average" },
  r_above:         { da: "over gennemsnittet",                                              en: "above average" },
  r_below:         { da: "under gennemsnittet",                                             en: "below average" },
  r_at:            { da: "p\u00e5 gennemsnittet",                                           en: "at average" },

  // Report — narrative
  r_narrative:     { da: "Hvad betyder dette for jer",                                      en: "What this means for you" },

  // Report — tool readiness
  r_tool_ready:    { da: "V\u00e6rkt\u00f8jsparathed",                                     en: "Tool readiness" },
  r_tool_text:     { da: "Disse v\u00e6rkt\u00f8jer kan forbindes direkte:",                en: "These tools can connect directly:" },

  // Report — CTA
  r_cta_title:     { da: "Klar til at hj\u00e6lpe jeres team tilpasse sig?",              en: "Ready to help your team adapt?" },
  r_cta_text:      { da: "Qorpera giver hvert teammedlem en AI-companion der l\u00e6rer deres arbejde. Ingen teknisk baggrund n\u00f8dvendig. Forbind jeres eksisterende v\u00e6rkt\u00f8jer, og jeres team er i gang inden for timer.", en: "Qorpera gives every team member an AI companion that learns their work. No technical background needed. Connect your existing tools, and your team is up and running within hours." },
  r_cta_btn:       { da: "Start gratis \u2192",                                            en: "Start free \u2192" },

  // Report — methodology
  r_source:        { da: "Metode: AI-eksponeringsscorer fra Karpathy/BLS (marts 2026) \u2014 342 erhverv scoret 0-10 mod Bureau of Labor Statistics jobbeskrivelser, mappet til fire overlap-niveauer (Gradvis forandring, M\u00e6rkbar transformation, Stor omstilling, Grundl\u00e6ggende \u00e6ndring). Scorerne m\u00e5ler i hvilken grad AI omformer et erhverv \u2014 ikke en forudsigelse om jobtab eller en andel af automatiserbare timer. Sektorvalidering fra Anthropic, \u201cLabor market impacts of AI,\u201d marts 2026. Adoptionsdata fra Danmarks Statistik 2025 og Dansk Erhverv.", en: "Methodology: AI exposure scores from Karpathy/BLS (March 2026) \u2014 342 occupations scored 0-10 against Bureau of Labor Statistics job duty descriptions, mapped to four overlap tiers (Gradual change, Notable transformation, Major shift, Fundamental change). Scores measure the degree to which AI is reshaping an occupation \u2014 not a prediction of job loss or a percentage of automatable hours. Sector-level validation from Anthropic, \u201cLabor market impacts of AI,\u201d March 2026. Adoption data from Statistics Denmark 2025 and Dansk Erhverv." },
  r_start_over:    { da: "Start forfra",                                                    en: "Start over" },
  r_download_pdf:  { da: "Download PDF-rapport",                                            en: "Download PDF report" },

  // Email gate
  gate_title:      { da: "Se hvad det betyder for jeres branche",                           en: "See what it means for your industry" },
  gate_get1:       { da: "AI-genereret transformationsanalyse for jeres branche",            en: "AI-generated transformation analysis for your industry" },
  gate_get2:       { da: "Fuld rollefordeling med alle jeres stillinger",                    en: "Full role breakdown with all your positions" },
  gate_get3:       { da: "Branchebenchmark",                                                 en: "Industry benchmark" },
  gate_get4:       { da: "PDF-rapport til download",                                         en: "Downloadable PDF report" },
  gate_email_ph:   { da: "din@email.dk",                                                     en: "you@company.com" },
  gate_btn:        { da: "L\u00e5s rapporten op \u2192",                                     en: "Unlock the report \u2192" },

  // Validation
  v_mismatch:      { da: "Du angav {n} medarbejdere. Just\u00e9r rollefordelingen s\u00e5 den matcher dit team.", en: "You entered {n} employees. Adjust the role breakdown to match your team." },
  v_assigned:      { da: "Fordelt:",                                                       en: "Assigned:" },
  v_entered:       { da: "Angivet:",                                                       en: "Entered:" },
  v_name:          { da: "Indtast venligst virksomhedsnavn.",                               en: "Please enter your company name." },
  v_industry:      { da: "V\u00e6lg venligst en branche.",                                  en: "Please select an industry." },
  v_employees:     { da: "Indtast venligst antal medarbejdere.",                             en: "Please enter the number of employees." },
  v_country:       { da: "V\u00e6lg venligst et land.",                                     en: "Please select a country." },
};

/* ── Currency map (used by lead API for country context) ──── */

export const CURRENCY_MAP: Record<string, { symbol: string; rate: number; code: string; hrsPerWeek: number; wageMult: number }> = {
  DK: { symbol: "kr.", rate: 7.46, code: "DKK", hrsPerWeek: 37.5, wageMult: 1.35 },
  SE: { symbol: "kr",  rate: 11.49, code: "SEK", hrsPerWeek: 40,   wageMult: 1.25 },
  NO: { symbol: "kr",  rate: 11.80, code: "NOK", hrsPerWeek: 37.5, wageMult: 1.45 },
  FI: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 37.5, wageMult: 1.15 },
  DE: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 38,   wageMult: 1.15 },
  NL: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 36,   wageMult: 1.20 },
  BE: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 38,   wageMult: 1.10 },
  FR: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 35,   wageMult: 1.05 },
  GB: { symbol: "\u00a3",   rate: 0.86,  code: "GBP", hrsPerWeek: 37.5, wageMult: 1.20 },
  IE: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 39,   wageMult: 1.25 },
  US: { symbol: "$",   rate: 1.08,  code: "USD", hrsPerWeek: 40,   wageMult: 1.55 },
  ES: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.85 },
  IT: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.90 },
  AT: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 38,   wageMult: 1.15 },
  CH: { symbol: "CHF", rate: 0.97,  code: "CHF", hrsPerWeek: 42,   wageMult: 1.85 },
  PL: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.55 },
  PT: { symbol: "\u20ac",   rate: 1.0,   code: "EUR", hrsPerWeek: 40,   wageMult: 0.65 },
};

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

/* ── Tier system ──────────────────────────────────────────── */

export type TierKey = "limited" | "significant" | "high" | "critical";

export interface Tier {
  key: TierKey;
  label: L;
  description: L;
  pillBg: string;
  pillText: string;
}

export const TIERS: Record<TierKey, Tier> = {
  limited: {
    key: "limited",
    label: { da: "Gradvis forandring", en: "Gradual change" },
    description: {
      da: "AI berører kun perifere opgaver. Rollen ændrer sig langsomt.",
      en: "AI only touches peripheral tasks. The role changes slowly.",
    },
    pillBg: "#22c55e",
    pillText: "#ffffff",
  },
  significant: {
    key: "significant",
    label: { da: "Mærkbar transformation", en: "Notable transformation" },
    description: {
      da: "Centrale dele af arbejdet forandres. Nye kompetencer med AI bliver vigtige.",
      en: "Core parts of the work are changing. New AI competencies become important.",
    },
    pillBg: "#eab308",
    pillText: "#422006",
  },
  high: {
    key: "high",
    label: { da: "Stor omstilling", en: "Major shift" },
    description: {
      da: "Størstedelen af det daglige arbejde er i AI\u2019s kernezone. Rollen vil se markant anderledes ud. Medarbejdere der tilpasser sig trives.",
      en: "Most of the daily work is in AI\u2019s sweet spot. The role will look significantly different. Employees who adapt thrive.",
    },
    pillBg: "#f97316",
    pillText: "#ffffff",
  },
  critical: {
    key: "critical",
    label: { da: "Grundlæggende ændring", en: "Fundamental change" },
    description: {
      da: "Hele arbejdsformen er under forandring. Tidlig tilpasning er afgørende.",
      en: "The entire way of working is changing. Early adaptation is essential.",
    },
    pillBg: "#ef4444",
    pillText: "#ffffff",
  },
};

export function getTier(score: number): TierKey {
  if (score <= 3) return "limited";
  if (score <= 5) return "significant";
  if (score <= 7) return "high";
  return "critical";
}

export const CATEGORY_ANCHORS: Record<string, L> = {
  management:    { da: "finansrådgivere og forsikringsagenter",                             en: "financial advisors and insurance agents" },
  business:      { da: "revisorer, finansanalytikere og compliance-ansvarlige",             en: "accountants, financial analysts, and compliance officers" },
  office:        { da: "sekretærer, bogholdere og kontormedarbejdere",                     en: "secretaries, bookkeepers, and office clerks" },
  sales:         { da: "forsikringsagenter og markedsanalytikere",                         en: "insurance agents and market research analysts" },
  tech:          { da: "softwareudviklere, dataanalytikere og systemadministratorer",      en: "software developers, data analysts, and systems administrators" },
  arts:          { da: "oversættere, copywriters og grafiske designere",                   en: "translators, copywriters, and graphic designers" },
  legal:         { da: "advokater, advokatfuldmægtige og compliance-ansvarlige",           en: "lawyers, paralegals, and compliance officers" },
  transport:     { da: "chauffører, lagermedarbejdere og logistikoperatører",              en: "drivers, warehouse workers, and logistics operators" },
  construction:  { da: "teknikere og projektledere i byggebranchen",                       en: "technicians and construction project managers" },
  healthcare:    { da: "sygeplejersker og lægesekretærer",                                 en: "nurses and medical assistants" },
  production:    { da: "kvalitetskontrollører og maskinoperatører",                        en: "quality inspectors and machine operators" },
  maintenance:   { da: "vedligeholdelsesteknikere og servicepersonale",                    en: "maintenance technicians and service staff" },
  food:          { da: "kokke, tjenere og restaurantchefer",                               en: "cooks, servers, and restaurant managers" },
  cleaning:      { da: "rengøringsassistenter og servicepersonale",                        en: "cleaners and service staff" },
  protective:    { da: "sikkerhedsvagter og overvågningspersonale",                        en: "security guards and surveillance staff" },
  education:     { da: "lærere og undervisere",                                            en: "teachers and instructors" },
  engineering:   { da: "arkitekter og ingeniører",                                         en: "architects and engineers" },
};
