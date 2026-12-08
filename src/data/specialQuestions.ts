import {
  EnumerationQuestion,
  ExplainQuestion,
  IdentificationQuestion,
  ModifiedTfQuestion,
} from '../types/reviewer';

export type IdentificationSeed = Omit<
  IdentificationQuestion,
  'selectedTerm' | 'flagged' | 'type'
>;

export type EnumerationSeed = Omit<
  EnumerationQuestion,
  'allChoices' | 'selectedItems' | 'flagged' | 'type'
>;

export type ModifiedTfSeed = Omit<
  ModifiedTfQuestion,
  'selectedTruth' | 'selectedCorrection' | 'flagged' | 'type' | 'prompt'
>;

export type ExplainSeed = Omit<
  ExplainQuestion,
  'userResponse' | 'flagged' | 'type'
>;

export const IDENTIFICATION_BANK: IdentificationSeed[] = [
  // TOPIC 5
  {
    id: 'id-t5-1',
    cardId: 't5-2',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 2',
    prompt:
      'Identify the body and Republic Act that set regional minimum wages in the Philippines.',
    correctAnswer: 'RTWPBs under RA 6727 (Wage Rationalization Act)',
    termChoices: [
      'RTWPBs under RA 6727 (Wage Rationalization Act)',
      'BLR under RA 9481',
      'NLRC under PD 442 Book V',
      'NCMB under RA 10396',
      'SSS under RA 11199',
      'Pag-IBIG under RA 9679',
    ],
    choiceNotes: {
      'BLR under RA 9481': 'BLR registers unions/CBAs; RA 9481 governs the 20% independent union membership rule.',
      'NLRC under PD 442 Book V': 'NLRC decides illegal dismissal, ULP, and money claims cases.',
      'NCMB under RA 10396': 'NCMB handles conciliation-mediation; RA 10396 is SEnA (30-day mandatory conciliation).',
      'SSS under RA 11199': 'RA 11199 is the Social Security Act of 2018 for private-sector social insurance.',
      'Pag-IBIG under RA 9679': 'RA 9679 governs the Home Development Mutual Fund (savings and housing loans).',
    },
    keyPoint: 'Minimum wage in the Philippines is regional, set by the RTWPBs, not one national rate.',
    greenMemorize: ['RA 6727'],
    explanation:
      'Base pay cannot go below the regional minimum wage set per region by the Regional Tripartite Wages and Productivity Boards (RTWPBs) under RA 6727.',
  },
  {
    id: 'id-t5-2',
    cardId: 't5-4',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 4',
    prompt:
      'Identify the Labor Code rule and article stating that a voluntary benefit given regularly and deliberately over a long time becomes a right that cannot be withdrawn.',
    correctAnswer: 'Non-diminution of benefits rule (Art. 100)',
    termChoices: [
      'Non-diminution of benefits rule (Art. 100)',
      'Twin-notice rule (Art. 297)',
      'Four-fold test (Control test)',
      'Assumption of jurisdiction (Art. 278(g))',
      'Freedom period (Art. 265 [253-A])',
      '13th month pay rule (PD 851)',
    ],
    choiceNotes: {
      'Twin-notice rule (Art. 297)': 'Governs procedural due process for just-cause dismissals.',
      'Four-fold test (Control test)': 'Determines whether an employer-employee relationship exists (Topic 8).',
      'Assumption of jurisdiction (Art. 278(g))': 'Allows the Secretary of Labor to stop strikes in industries indispensable to the national interest.',
      'Freedom period (Art. 265 [253-A])': 'Last 60 days of a 5-year CBA term when rival unions may challenge.',
      '13th month pay rule (PD 851)': 'Requires 1/12 of total basic salary on or before December 24.',
    },
    keyPoint:
      'Statutory benefits are required by law; voluntary benefits, once established by long practice, cannot be removed (non-diminution of benefits).',
    greenMemorize: ['Art. 100'],
    explanation:
      'Under Article 100 of the Labor Code, voluntary benefits such as HMO, rice allowance, or extra leave cannot be withdrawn once established by long, deliberate practice.',
  },
  {
    id: 'id-t5-3',
    cardId: 't5-5',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 5',
    prompt:
      'Identify the public-sector social insurance counterpart of SSS that covers government employees.',
    correctAnswer: 'GSIS (Government Service Insurance System)',
    termChoices: [
      'GSIS (Government Service Insurance System)',
      'PhilHealth (RA 11223)',
      'Pag-IBIG / HDMF (RA 9679)',
      'EC (Employees’ Compensation)',
      'NCMB (National Conciliation and Mediation Board)',
      'RTWPB',
    ],
    choiceNotes: {
      'PhilHealth (RA 11223)': 'Runs the national health insurance program covering every Filipino (50/50 premiums).',
      'Pag-IBIG / HDMF (RA 9679)': 'A national savings and housing finance program, not social insurance.',
      'EC (Employees’ Compensation)': 'A small employer-paid contribution under SSS for work-related injury or illness.',
      'NCMB (National Conciliation and Mediation Board)': 'Handles conciliation, mediation, and voluntary arbitration.',
      RTWPB: 'Sets regional minimum wages under RA 6727.',
    },
    keyPoint:
      'GSIS covers government employees, not private workers; private-sector workers belong to SSS instead.',
    greenMemorize: ['RA 11199', '15% MSC (10% employer, 5% employee)', 'Max MSC ₱35,000'],
    explanation:
      'SSS (RA 11199) covers private-sector workers, whereas GSIS is the social insurance program for government employees.',
  },
  {
    id: 'id-t5-4',
    cardId: 't5-11',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 11',
    prompt:
      'Identify the law and exact number of paid leave days for live childbirth (including solo parent total and miscarriage days).',
    correctAnswer: 'RA 11210: 105 days (120 for solo parents), 60 days for miscarriage',
    termChoices: [
      'RA 11210: 105 days (120 for solo parents), 60 days for miscarriage',
      'RA 8187: 7 days for first 4 deliveries',
      'RA 9710: up to 2 months for gynecological surgery',
      'RA 11861: 7 days parental leave a year',
      'SIL: 5 days paid leave after 1 year',
      'RA 7641: 22.5 days per year of service',
    ],
    choiceNotes: {
      'RA 8187: 7 days for first 4 deliveries': 'That is the Paternity Leave Act of 1996 for married fathers.',
      'RA 9710: up to 2 months for gynecological surgery': 'That is the Magna Carta of Women special leave.',
      'RA 11861: 7 days parental leave a year': 'That is the Expanded Solo Parents Welfare Act.',
      'SIL: 5 days paid leave after 1 year': 'That is Service Incentive Leave under the Labor Code.',
      'RA 7641: 22.5 days per year of service': 'That is the Retirement Pay Law formula.',
    },
    keyPoint: 'Maternity leave = 105 days (120 for solo parents), 60 days for miscarriage.',
    greenMemorize: ['RA 11210', '105 days', '120 days (solo parent)', '60 days (miscarriage)'],
    explanation:
      'Under the Expanded Maternity Leave Law (RA 11210), female workers get 105 days (+15 for solo parents = 120), 60 days for miscarriage, optional 30 days unpaid extension, and up to 7 transferable days.',
  },
  {
    id: 'id-t5-5',
    cardId: 't5-15',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 15',
    prompt:
      'Identify the pay metric computed as: employee’s pay ÷ midpoint of the salary range (where 1.00 means paid exactly at midpoint).',
    correctAnswer: 'Compa-ratio',
    termChoices: [
      'Compa-ratio',
      'Broadbanding',
      'Wage distortion',
      'Point-factor method',
      'Selection ratio',
      'Turnover rate',
    ],
    choiceNotes: {
      Broadbanding: 'Combines many narrow salary grades into a few wide bands for flexibility.',
      'Wage distortion': 'Occurs when a wage increase eliminates or shrinks intended pay gaps between employee groups.',
      'Point-factor method': 'A job evaluation method that assigns points to compensable factors.',
      'Turnover rate': 'Computed as (separations ÷ average headcount) × 100 (Topic 8).',
    },
    keyPoint: 'Pay grades turn job evaluation results into actual salary ranges.',
    explanation:
      'Compa-ratio measures where an employee’s salary sits relative to the midpoint of their pay grade.',
  },
  {
    id: 'id-t5-6',
    cardId: 't5-19',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 19',
    prompt:
      'Identify the law governing statutory retirement pay (age 60 optional / 65 compulsory, 5 years service) and the exact number of days in "one-half month salary."',
    correctAnswer: 'RA 7641 — 22.5 days per year of service',
    termChoices: [
      'RA 7641 — 22.5 days per year of service',
      'PD 851 — 1/12 of basic salary',
      'RA 9679 — 2% capped at ₱10,000',
      'RA 11199 — 15% of MSC',
      'Arts. 298–299 — 1 month per year',
      'RA 10396 — 30 days mandatory conciliation',
    ],
    choiceNotes: {
      'PD 851 — 1/12 of basic salary': 'That is 13th month pay, due on or before Dec 24.',
      'RA 9679 — 2% capped at ₱10,000': 'That is the Pag-IBIG Fund contribution formula.',
      'RA 11199 — 15% of MSC': 'That is the SSS contribution rate since Jan 2025.',
      'Arts. 298–299 — 1 month per year': 'That is separation pay for redundancy and labor-saving devices.',
      'RA 10396 — 30 days mandatory conciliation': 'That is the Single Entry Approach (SEnA).',
    },
    keyPoint: 'Retirement pay = ½ month per year of service, where ½ month = 22.5 days (RA 7641).',
    greenMemorize: ['RA 7641', 'Age 60 / 65', '5 years', '22.5 days'],
    explanation:
      '22.5 days = 15 days’ salary + 1/12 of 13th month pay (2.5 days) + 5 days of Service Incentive Leave.',
  },

  // TOPIC 6
  {
    id: 'id-t6-1',
    cardId: 't6-3',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 3',
    prompt:
      'Identify the government agency that registers unions and CBAs and handles inter- and intra-union disputes.',
    correctAnswer: 'BLR (Bureau of Labor Relations)',
    termChoices: [
      'BLR (Bureau of Labor Relations)',
      'NLRC (National Labor Relations Commission)',
      'NCMB (National Conciliation and Mediation Board)',
      'RTWPB',
      'GSIS',
      'OSH Committee',
    ],
    choiceNotes: {
      'NLRC (National Labor Relations Commission)': 'Quasi-judicial body whose Labor Arbiters hear illegal dismissal, ULP, and money claims cases.',
      'NCMB (National Conciliation and Mediation Board)': 'Handles conciliation, mediation, voluntary arbitration, and strike/lockout notices.',
      RTWPB: 'Sets regional minimum wages under RA 6727.',
      GSIS: 'Social insurance program for government employees.',
      'OSH Committee': 'Workplace safety committee required under RA 11058.',
    },
    keyPoint: 'BLR registers unions and CBAs; NLRC decides cases; NCMB conciliates and mediates.',
    explanation:
      'Together with the DOLE Regional Office Med-Arbiters, BLR registers unions/CBAs and resolves inter- and intra-union disputes.',
  },
  {
    id: 'id-t6-2',
    cardId: 't6-6',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 6',
    prompt:
      'Identify the acronym for the winning union chosen in a DOLE-supervised certification election.',
    correctAnswer: 'SEBA (Sole and Exclusive Bargaining Agent)',
    termChoices: [
      'SEBA (Sole and Exclusive Bargaining Agent)',
      'SEnA (Single Entry Approach)',
      'ULP (Unfair Labor Practice)',
      'CBA (Collective Bargaining Agreement)',
      'LMC (Labor-Management Council)',
      'HRIS (Human Resource Information System)',
    ],
    choiceNotes: {
      'SEnA (Single Entry Approach)': 'Mandatory 30-day conciliation-mediation under RA 10396 before filing a formal case.',
      'ULP (Unfair Labor Practice)': 'Acts violating workers’ right to self-organization (Arts. 259–260).',
      'CBA (Collective Bargaining Agreement)': 'The written contract between employer and union ("law between the parties").',
      'LMC (Labor-Management Council)': 'Forum outside formal bargaining to prevent disputes from escalating.',
      'HRIS (Human Resource Information System)': 'Software for employee data regulated under RA 10173.',
    },
    keyPoint:
      'A certification election decides the exclusive bargaining agent by secret ballot under DOLE supervision.',
    explanation:
      'To win, a union needs a majority of valid votes cast, provided a majority of eligible voters actually voted.',
  },
  {
    id: 'id-t6-3',
    cardId: 't6-8',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 8',
    prompt:
      'Identify the union security clause where non-members do not have to join the union, but must pay an agency fee because they also benefit from the CBA.',
    correctAnswer: 'Agency shop',
    termChoices: [
      'Agency shop',
      'Closed shop',
      'Union shop',
      'Maintenance of membership',
      'Yellow-dog contract',
      'Company unionism',
    ],
    choiceNotes: {
      'Closed shop': 'Only union members may be hired.',
      'Union shop': 'New employees must join the union within a set period after hiring.',
      'Maintenance of membership': 'Current union members must remain members for the life of the CBA.',
      'Yellow-dog contract': 'Employer ULP requiring a worker NOT to join a union.',
      'Company unionism': 'Employer ULP of dominating or funding a union.',
    },
    keyPoint:
      'Union security clauses: closed shop (member before hiring), union shop (join after hiring), maintenance of membership (stay a member), agency shop (pay agency fee).',
    explanation:
      'An agency shop prevents "free-riding" by charging non-members covered by the CBA an agency fee equal to union dues.',
  },
  {
    id: 'id-t6-4',
    cardId: 't6-12',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 12',
    prompt:
      'Identify the exact window under Art. 265 [253-A] when a rival union may file a petition for certification election in an organized bargaining unit.',
    correctAnswer: 'Freedom period (last 60 days of the 5-year CBA representation term)',
    termChoices: [
      'Freedom period (last 60 days of the 5-year CBA representation term)',
      'Cooling-off period (30 days deadlock / 15 days ULP)',
      'Certification year bar (within 1 year of election)',
      'SEnA period (30 days before filing)',
      'Preventive suspension (up to 30 days)',
      'Economic renegotiation (within 3 years)',
    ],
    choiceNotes: {
      'Cooling-off period (30 days deadlock / 15 days ULP)': 'Wait period after filing a notice of strike/lockout with NCMB.',
      'Certification year bar (within 1 year of election)': 'Blocks new certification election petitions for 1 year after a valid election.',
      'SEnA period (30 days before filing)': 'Mandatory conciliation-mediation period under RA 10396.',
      'Preventive suspension (up to 30 days)': 'Temporary removal from work during investigation of a serious threat.',
      'Economic renegotiation (within 3 years)': 'When economic CBA provisions are renegotiated, not when rival unions challenge.',
    },
    keyPoint:
      'CBA = 5 years for representation; economic terms renegotiated within 3 years; the 60-day freedom period is the only time to challenge the union.',
    greenMemorize: ['Art. 265 [253-A]', '5 years', '3 years', '60 days'],
    explanation:
      'Outside the 60-day freedom period, the contract bar rule blocks any rival union’s certification election petition.',
  },
  {
    id: 'id-t6-5',
    cardId: 't6-15',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 15',
    prompt:
      'Identify the union ULP under Art. 260 [249] defined as demanding pay for work not done or not to be done.',
    correctAnswer: 'Featherbedding',
    termChoices: [
      'Featherbedding',
      'Yellow-dog contract',
      'Company unionism',
      'Check-off',
      'Picketing',
      'Broadbanding',
    ],
    choiceNotes: {
      'Yellow-dog contract': 'Employer ULP requiring a worker not to join a union.',
      'Company unionism': 'Employer ULP of dominating or funding a union.',
      'Check-off': 'Employer deduction of union dues from wages remitted to the union.',
      Picketing: 'Marching or standing at the workplace with signs to publicize a dispute.',
      Broadbanding: 'Compensation structure combining narrow pay grades into wide bands.',
    },
    keyPoint:
      'ULP = violation of the right to self-organize, committed by either the employer or the union.',
    greenMemorize: ['Art. 259 [248]', 'Art. 260 [249]'],
    explanation:
      'Under Art. 260 [249], featherbedding is an unfair labor practice committed by a labor organization.',
  },
  {
    id: 'id-t6-6',
    cardId: 't6-16',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 16',
    prompt:
      'Identify the minimum bargaining-unit membership percentage and law required for an independent union to register with DOLE.',
    correctAnswer: 'At least 20% of the bargaining unit under RA 9481',
    termChoices: [
      'At least 20% of the bargaining unit under RA 9481',
      'Majority of valid votes cast under Art. 265',
      'At least 10% under RA 6727',
      'At least 50% under RA 10396',
      'No percentage needed (same as a chartered local)',
      'At least 30% under Art. 278',
    ],
    choiceNotes: {
      'Majority of valid votes cast under Art. 265': 'Double-majority rule applies to winning a certification election, not initial registration.',
      'No percentage needed (same as a chartered local)': 'Only chartered locals get legal personality from a federation’s charter without the 20% rule.',
      'At least 10% under RA 6727': 'RA 6727 is the Wage Rationalization Act; 10% is the night shift differential.',
      'At least 50% under RA 10396': 'RA 10396 is SEnA (30-day conciliation-mediation).',
      'At least 30% under Art. 278': 'Art. 278 governs strikes/lockouts (30 days cooling-off for deadlock).',
    },
    keyPoint: 'An independent union needs at least 20% of the bargaining unit as members to register.',
    greenMemorize: ['20%', 'RA 9481'],
    explanation:
      'As amended by RA 9481, an independent union must have members equal to at least 20% of all employees in the bargaining unit.',
  },

  // TOPIC 7
  {
    id: 'id-t7-1',
    cardId: 't7-6',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 6',
    prompt:
      'Identify the landmark Supreme Court case and minimum calendar-day period required for an employee to answer a Notice to Explain (first notice).',
    correctAnswer: 'King of Kings Transport v. Mamac (2007) — at least 5 calendar days',
    termChoices: [
      'King of Kings Transport v. Mamac (2007) — at least 5 calendar days',
      'Agabon v. NLRC (2004) — ₱30,000 nominal damages',
      'Jaka Food Processing v. Pacot (2005) — ₱50,000 nominal damages',
      'Brent School v. Zamora (1990) — fixed-term employment',
      'Art. 298 [283] — 30 days to employee and DOLE',
      'Art. 300 [285] — 30-day resignation notice',
    ],
    choiceNotes: {
      'Agabon v. NLRC (2004) — ₱30,000 nominal damages': 'Sets ₱30,000 nominal damages when a just-cause dismissal lacks due process.',
      'Jaka Food Processing v. Pacot (2005) — ₱50,000 nominal damages': 'Sets ₱50,000 nominal damages when an authorized-cause dismissal lacks due process.',
      'Brent School v. Zamora (1990) — fixed-term employment': 'Recognizes valid fixed-term employment freely agreed by both parties.',
      'Art. 298 [283] — 30 days to employee and DOLE': 'Applies to authorized-cause terminations, not just-cause NTEs.',
      'Art. 300 [285] — 30-day resignation notice': 'Applies to employee resignation without just cause.',
    },
    keyPoint: 'Twin-notice rule = notice to explain (at least 5 days) → hearing → notice of decision.',
    greenMemorize: ['at least 5 calendar days', 'King of Kings Transport v. Mamac (2007)'],
    explanation:
      'Under King of Kings Transport v. Mamac (2007), the first written notice must state the specific acts charged and give at least 5 calendar days to submit a written explanation.',
  },
  {
    id: 'id-t7-2',
    cardId: 't7-9',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 9',
    prompt:
      'Identify the Supreme Court doctrine and exact nominal damages awarded when a dismissal has a valid AUTHORIZED cause, but the employer skipped due process.',
    correctAnswer: 'Jaka Food Processing v. Pacot (2005) — ₱50,000 nominal damages',
    termChoices: [
      'Jaka Food Processing v. Pacot (2005) — ₱50,000 nominal damages',
      'Agabon v. NLRC (2004) — ₱30,000 nominal damages',
      'King of Kings Transport v. Mamac (2007) — 5 calendar days',
      'Brent School v. Zamora (1990) — fixed-term contracts',
      'Art. 294 [279] — reinstatement + full backwages',
      'Art. 100 — non-diminution of benefits',
    ],
    choiceNotes: {
      'Agabon v. NLRC (2004) — ₱30,000 nominal damages': 'Agabon awards ₱30,000 for JUST-cause dismissal without due process (not authorized cause).',
      'King of Kings Transport v. Mamac (2007) — 5 calendar days': 'Defines the 5-day notice-to-explain rule.',
      'Brent School v. Zamora (1990) — fixed-term contracts': 'Governs fixed-term employment.',
      'Art. 294 [279] — reinstatement + full backwages': 'Applies to ILLEGAL dismissal (no valid cause), not valid cause with defective procedure.',
      'Art. 100 — non-diminution of benefits': 'Protects established voluntary benefits.',
    },
    keyPoint:
      'Valid cause + no due process = dismissal upheld, but employer pays nominal damages (Agabon doctrine).',
    greenMemorize: ['₱50,000', 'Jaka (2005)', '₱30,000', 'Agabon (2004)'],
    explanation:
      'Agabon (2004) sets ₱30,000 for just cause without due process; Jaka (2005) sets ₱50,000 for authorized cause without due process.',
  },
  {
    id: 'id-t7-3',
    cardId: 't7-12',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 12',
    prompt:
      'Identify the law and 30-day mandatory conciliation-mediation program required before most formal labor cases can be filed.',
    correctAnswer: 'SEnA (Single Entry Approach) under RA 10396',
    termChoices: [
      'SEnA (Single Entry Approach) under RA 10396',
      'Voluntary arbitration under the CBA',
      'Assumption of jurisdiction under Art. 278(g)',
      'Twin-notice rule under Art. 297 [282]',
      'Certification election under Art. 265',
      'Labor-only contracting under DO 174-17',
    ],
    choiceNotes: {
      'Voluntary arbitration under the CBA': 'Binding decision by a party-chosen arbitrator for unresolved CBA grievances.',
      'Assumption of jurisdiction under Art. 278(g)': 'Secretary of Labor takeover of disputes in vital national-interest industries.',
      'Twin-notice rule under Art. 297 [282]': 'Procedural due process for just-cause terminations.',
      'Certification election under Art. 265': 'DOLE secret ballot to select a union.',
      'Labor-only contracting under DO 174-17': 'Prohibited contracting arrangement making the principal the direct employer.',
    },
    keyPoint:
      'Conciliation-mediation helps the parties settle on their own; SEnA = 30-day mandatory conciliation before filing a case.',
    greenMemorize: ['RA 10396', '30 days'],
    explanation:
      'Under RA 10396, SEnA provides a mandatory 30-day conciliation-mediation period handled by NCMB/DOLE before filing a formal labor case.',
  },
  {
    id: 'id-t7-4',
    cardId: 't7-14',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 14',
    prompt:
      'Identify the power under Article 278(g) [263(g)] allowing the Secretary of Labor to take over a dispute in an industry indispensable to the national interest.',
    correctAnswer: 'Assumption of jurisdiction',
    termChoices: [
      'Assumption of jurisdiction',
      'Voluntary arbitration',
      'Preventive mediation',
      'Preventive suspension',
      'Constructive dismissal',
      'Voluntary recognition',
    ],
    choiceNotes: {
      'Voluntary arbitration': 'Parties mutually agree to submit a dispute to a chosen arbitrator whose decision is final and binding.',
      'Preventive mediation': 'NCMB assistance offered before a notice of strike or lockout is filed.',
      'Preventive suspension': 'Employer’s up-to-30-day removal of an employee posing an imminent threat during investigation.',
      'Constructive dismissal': 'When unbearable conditions force an employee to quit (treated as illegal dismissal).',
      'Voluntary recognition': 'Employer recognizes a sole legitimate union in an unorganized firm without an election.',
    },
    keyPoint:
      'Compulsory arbitration = government decides; the Secretary of Labor can assume jurisdiction in industries vital to the national interest.',
    greenMemorize: ['Article 278(g) [263(g)]'],
    explanation:
      'In hospitals, power, telecommunications, and similar vital industries, assumption of jurisdiction automatically stops any strike or lockout and orders workers back to work.',
  },
  {
    id: 'id-t7-5',
    cardId: 't7-19',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 19',
    prompt:
      'Identify the Labor Code article and DOLE Department Order governing contracting and prohibiting labor-only contracting.',
    correctAnswer: 'Article 106 and DOLE DO No. 174, Series of 2017',
    termChoices: [
      'Article 106 and DOLE DO No. 174, Series of 2017',
      'RA 11036 and DOLE DO No. 208, Series of 2020',
      'Article 100 and PD 851',
      'Article 295 [280] and Brent School v. Zamora',
      'RA 11058 (OSH Law)',
      'Arts. 305–306 and Civil Code',
    ],
    choiceNotes: {
      'RA 11036 and DOLE DO No. 208, Series of 2020': 'Governs Mental Health in the workplace (Topic 8).',
      'Article 100 and PD 851': 'Art. 100 is non-diminution of benefits; PD 851 is 13th month pay.',
      'Article 295 [280] and Brent School v. Zamora': 'Defines the 5 kinds of employment including fixed-term.',
      'RA 11058 (OSH Law)': 'Governs occupational safety and health standards.',
      'Arts. 305–306 and Civil Code': 'Sets prescriptive periods (3 yrs money claims, 1 yr ULP, 4 yrs illegal dismissal).',
    },
    keyPoint:
      'Labor-only contracting is prohibited; the principal becomes the employer of the contractor’s workers.',
    greenMemorize: ['Article 106', 'DO 174-17'],
    explanation:
      'When a contractor lacks substantial capital/investment and performs work directly related to the principal’s main business (or the principal controls the work), labor-only contracting exists.',
  },
  {
    id: 'id-t7-6',
    cardId: 't7-20',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 20',
    prompt:
      'Identify the exact prescriptive period (filing deadline) for: (a) Unfair Labor Practice, (b) Money Claims, and (c) Illegal Dismissal.',
    correctAnswer: 'ULP: 1 year | Money claims: 3 years | Illegal dismissal: 4 years',
    termChoices: [
      'ULP: 1 year | Money claims: 3 years | Illegal dismissal: 4 years',
      'ULP: 3 years | Money claims: 1 year | Illegal dismissal: 4 years',
      'ULP: 4 years | Money claims: 3 years | Illegal dismissal: 1 year',
      'ULP: 1 year | Money claims: 5 years | Illegal dismissal: 3 years',
      'All three prescribe in 3 years under Art. 306 [291]',
      'ULP: 60 days | Money claims: 6 months | Illegal dismissal: 1 year',
    ],
    choiceNotes: {
      'ULP: 3 years | Money claims: 1 year | Illegal dismissal: 4 years': 'ULP (1 year, Art. 305) and money claims (3 years, Art. 306) are swapped.',
      'ULP: 4 years | Money claims: 3 years | Illegal dismissal: 1 year': 'Illegal dismissal (4 years under Civil Code) and ULP (1 year) are swapped.',
      'ULP: 1 year | Money claims: 5 years | Illegal dismissal: 3 years': 'Money claims prescribe in 3 years, not 5.',
      'All three prescribe in 3 years under Art. 306 [291]': 'Only money claims prescribe in 3 years.',
      'ULP: 60 days | Money claims: 6 months | Illegal dismissal: 1 year': '60 days is the freedom period; 6 months is max probation.',
    },
    keyPoint: 'File money claims within 3 years, ULP within 1 year, and illegal dismissal within 4 years.',
    greenMemorize: ['3 years (Art. 306)', '1 year (Art. 305)', '4 years (Civil Code)'],
    explanation:
      'Once a prescriptive period expires, the claim can no longer be filed.',
  },

  // TOPIC 8
  {
    id: 'id-t8-1',
    cardId: 't8-5',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 5',
    prompt:
      'Identify the concept described by Denise Rousseau as the unwritten set of mutual expectations between an employee and the employer.',
    correctAnswer: 'Psychological contract',
    termChoices: [
      'Psychological contract',
      'Collective Bargaining Agreement (CBA)',
      'Employee Value Proposition (EVP)',
      'Job Demands-Resources (JD-R) model',
      'Organizational culture (Schein)',
      'Four-fold test',
    ],
    choiceNotes: {
      'Collective Bargaining Agreement (CBA)': 'A written, DOLE-registered labor contract—not unwritten expectations.',
      'Employee Value Proposition (EVP)': 'The full package of rewards, benefits, culture, and opportunities an employer offers.',
      'Job Demands-Resources (JD-R) model': 'Explains how job demands cause burnout while job resources build engagement.',
      'Organizational culture (Schein)': 'Shared values, beliefs, and unwritten rules (artifacts, espoused values, underlying assumptions).',
      'Four-fold test': 'Legal test determining whether an employer-employee relationship exists.',
    },
    keyPoint: 'The psychological contract is unwritten; a perceived breach damages trust and engagement.',
    explanation:
      'Psychological contracts can be relational (long-term loyalty) or transactional (short-term work for pay). A perceived breach lowers trust and can cause resignation.',
  },
  {
    id: 'id-t8-2',
    cardId: 't8-7',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 7',
    prompt:
      'Identify the Philippine law that prohibits age discrimination in hiring, promotion, pay, dismissal, and job advertisements.',
    correctAnswer: 'RA 10911 (Anti-Age Discrimination in Employment Act, 2016)',
    termChoices: [
      'RA 10911 (Anti-Age Discrimination in Employment Act, 2016)',
      'RA 7277 (Magna Carta for Disabled Persons)',
      'RA 9710 (Magna Carta of Women)',
      'RA 11313 (Safe Spaces Act)',
      'RA 11861 (Expanded Solo Parents Welfare Act)',
      'RA 10173 (Data Privacy Act of 2012)',
    ],
    choiceNotes: {
      'RA 7277 (Magna Carta for Disabled Persons)': 'Prohibits discrimination against qualified PWDs.',
      'RA 9710 (Magna Carta of Women)': 'Protects women and grants up to 2 months special leave with full pay after gynecological surgery.',
      'RA 11313 (Safe Spaces Act)': 'Prohibits gender-based sexual harassment in the workplace and online.',
      'RA 11861 (Expanded Solo Parents Welfare Act)': 'Grants 7 days of parental leave a year for qualified solo parents.',
      'RA 10173 (Data Privacy Act of 2012)': 'Protects employee personal data inside an HRIS.',
    },
    keyPoint: 'Know the laws: RA 10911 (age), RA 7277 (PWDs), RA 9710 (women), RA 7877 and RA 11313 (sexual harassment).',
    greenMemorize: ['RA 10911'],
    explanation:
      'RA 10911 prohibits age limits in job ads and age-based discrimination across employment decisions.',
  },
  {
    id: 'id-t8-3',
    cardId: 't8-9',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 9',
    prompt:
      'Identify the Philippine law that protects employee personal data stored and processed in an HRIS.',
    correctAnswer: 'Data Privacy Act of 2012 (RA 10173)',
    termChoices: [
      'Data Privacy Act of 2012 (RA 10173)',
      'Telecommuting Act of 2018 (RA 11165)',
      'Philippine Mental Health Act (RA 11036)',
      'OSH Standards Law (RA 11058)',
      'Anti-Sexual Harassment Act (RA 7877)',
      'Expanded Maternity Leave Law (RA 11210)',
    ],
    choiceNotes: {
      'Telecommuting Act of 2018 (RA 11165)': 'Governs voluntary remote work and equal treatment with on-site staff.',
      'Philippine Mental Health Act (RA 11036)': 'Requires a workplace mental health policy, non-discrimination, and confidentiality.',
      'OSH Standards Law (RA 11058)': 'Requires safe workplaces, safety officer/committee, and free PPE.',
      'Anti-Sexual Harassment Act (RA 7877)': 'Prohibits workplace sexual harassment.',
      'Expanded Maternity Leave Law (RA 11210)': 'Grants 105 days maternity leave (120 solo parent, 60 miscarriage).',
    },
    keyPoint: 'HRIS = the system for HR administration; it must comply with the Data Privacy Act (RA 10173).',
    greenMemorize: ['RA 10173'],
    explanation:
      'An HRIS centralizes personal records, payroll, timekeeping, leave, and performance, and must protect personal data under RA 10173.',
  },
  {
    id: 'id-t8-4',
    cardId: 't8-12',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 12',
    prompt:
      'Among the four elements of the four-fold test (selection, wages, dismissal, control), identify which element is the MOST important in proving an employer-employee relationship.',
    correctAnswer: 'Power of control (control test)',
    termChoices: [
      'Power of control (control test)',
      'Payment of wages',
      'Selection and engagement',
      'Power of dismissal',
      'Written contract title',
      'Hours logged in HRIS',
    ],
    choiceNotes: {
      'Payment of wages': 'Part of the four-fold test, but secondary to the power of control.',
      'Selection and engagement': 'Part of the four-fold test, but not the most decisive.',
      'Power of dismissal': 'Part of the four-fold test, but secondary to control over how work is done.',
      'Written contract title': 'Topic 7 Item 16 notes the nature of work—not the contract’s label—decides status.',
      'Hours logged in HRIS': 'Not one of the four legal elements of the four-fold test.',
    },
    keyPoint: 'Four-fold test: selection, wages, dismissal, and control (the most important).',
    explanation:
      'In the gig economy and contracting disputes, control over how the work is performed is the most decisive factor.',
  },
  {
    id: 'id-t8-5',
    cardId: 't8-18',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 18',
    prompt:
      'Identify the law and DOLE Department Order requiring employers to maintain a workplace mental health policy, non-discrimination, and confidentiality.',
    correctAnswer: 'RA 11036 and DOLE DO No. 208, Series of 2020',
    termChoices: [
      'RA 11036 and DOLE DO No. 208, Series of 2020',
      'RA 11058 (2018 OSH Law)',
      'RA 106 / DOLE DO No. 174, Series of 2017',
      'RA 11165 (Telecommuting Act)',
      'RA 10173 (Data Privacy Act)',
      'RA 7277 (Magna Carta for PWDs)',
    ],
    choiceNotes: {
      'RA 11058 (2018 OSH Law)': 'Governs physical occupational safety and health (right to know, refuse unsafe work, free PPE).',
      'RA 106 / DOLE DO No. 174, Series of 2017': 'Art. 106 & DO 174-17 prohibit labor-only contracting.',
      'RA 11165 (Telecommuting Act)': 'Governs voluntary telecommuting and equal rights with on-site workers.',
      'RA 10173 (Data Privacy Act)': 'Protects personal data in HRIS and analytics.',
      'RA 7277 (Magna Carta for PWDs)': 'Prohibits discrimination against qualified PWDs.',
    },
    keyPoint: 'RA 11036 requires a workplace mental health policy, non-discrimination and confidentiality.',
    greenMemorize: ['RA 11036', 'DO 208-20'],
    explanation:
      'Employers must run awareness, prevention, and referral-to-treatment programs while keeping employee mental health data confidential.',
  },
  {
    id: 'id-t8-6',
    cardId: 't8-19',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 19',
    prompt:
      'Identify the 2018 law that gives workers the right to know hazards, refuse unsafe work without penalty, report accidents, and receive free PPE.',
    correctAnswer: 'RA 11058 (Occupational Safety and Health Standards Law, 2018)',
    termChoices: [
      'RA 11058 (Occupational Safety and Health Standards Law, 2018)',
      'RA 11036 (Philippine Mental Health Act)',
      'RA 11223 (Universal Health Care Act)',
      'RA 11165 (Telecommuting Act of 2018)',
      'RA 10911 (Anti-Age Discrimination Act)',
      'RA 9679 (Pag-IBIG Law)',
    ],
    choiceNotes: {
      'RA 11036 (Philippine Mental Health Act)': 'Focuses on workplace mental health policy, non-discrimination, and confidentiality.',
      'RA 11223 (Universal Health Care Act)': 'Governs PhilHealth health insurance (50/50 premiums).',
      'RA 11165 (Telecommuting Act of 2018)': 'Governs voluntary remote work arrangements.',
      'RA 10911 (Anti-Age Discrimination Act)': 'Prohibits age discrimination in hiring, pay, promotion, and dismissal.',
      'RA 9679 (Pag-IBIG Law)': 'Governs savings and housing loans.',
    },
    keyPoint:
      'RA 11058 gives workers the right to know, the right to refuse unsafe work, the right to report accidents, and the right to free PPE.',
    greenMemorize: ['RA 11058'],
    explanation:
      'Employers must also designate a safety officer, safety and health committee, and OSH training; violations carry DOLE administrative fines.',
  },
];

export const ENUMERATION_BANK: EnumerationSeed[] = [
  // TOPIC 5
  {
    id: 'enum-t5-1',
    cardId: 't5-1',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 1',
    prompt: 'Select ALL 4 components that make up Total Rewards:',
    requiredItems: ['Base pay', 'Variable pay', 'Benefits', 'Non-financial rewards'],
    distractorItems: ['Separation pay', 'Nominal damages', 'Union agency fees'],
    distractorNotes: {
      'Separation pay': 'Paid upon authorized-cause termination (Topic 7), not a universal Total Rewards pillar.',
      'Nominal damages': 'Court-awarded penalty for valid-cause dismissal without due process (Agabon/Jaka).',
      'Union agency fees': 'Fees deducted from non-members covered by a CBA (Topic 6).',
    },
    keyPoint: 'Total rewards = base pay + variable pay + benefits + non-financial rewards.',
    explanation:
      'Total compensation includes base pay, variable pay, and benefits; total rewards adds non-financial rewards such as recognition, career growth, work-life balance, and work environment.',
  },
  {
    id: 'enum-t5-2',
    cardId: 't5-10',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 10',
    prompt: 'Select ALL 4 correct statutory premium pay rules:',
    requiredItems: [
      'Ordinary day overtime: +25%',
      'Rest day or holiday overtime: +30%',
      'Night shift differential (10 PM–6 AM): +10%',
      'Regular holiday worked: 200%',
    ],
    distractorItems: [
      'Ordinary day overtime: +10%',
      'Special non-working day unworked: 100% mandatory',
      'Night shift differential (8 PM–4 AM): +25%',
    ],
    distractorNotes: {
      'Ordinary day overtime: +10%': '+10% is the night shift differential rate; ordinary OT is +25%.',
      'Special non-working day unworked: 100% mandatory': 'Special non-working day is "no work, no pay" unless company policy says otherwise (100% unworked applies to Regular holidays).',
      'Night shift differential (8 PM–4 AM): +25%': 'Night shift differential is at least +10% between 10:00 PM and 6:00 AM.',
    },
    keyPoint:
      'Know the four premium rates: OT +25%, rest day/holiday OT +30%, night shift +10%, regular holiday worked = 200%.',
    greenMemorize: ['+25%', '+30%', '+10% (10:00 PM–6:00 AM)', '200%'],
    explanation:
      'Normal hours are 8 hours/day. Regular holiday unworked = 100%, worked = 200%; special non-working day = no work no pay, +30% if worked.',
  },
  {
    id: 'enum-t5-3',
    cardId: 't5-13',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 13',
    prompt: 'Select ALL 4 standard Job Evaluation methods:',
    requiredItems: [
      'Job ranking',
      'Job classification',
      'Point-factor method',
      'Factor comparison',
    ],
    distractorItems: ['Broadbanding', 'Salary survey', 'Progressive discipline'],
    distractorNotes: {
      Broadbanding: 'A pay structure design combining narrow grades into wide bands (Item 15), not a job evaluation method.',
      'Salary survey': 'Checks external equity (Item 14), whereas job evaluation sets internal pay fairness.',
      'Progressive discipline': 'Escalating corrective penalties for employee behavior (Topic 7).',
    },
    keyPoint: 'Job evaluation sets internal pay fairness; the point-factor method uses compensable factors.',
    explanation:
      'Job evaluation decides how much each job is worth compared to other jobs in the organization (evaluating the job, not the person).',
  },
  {
    id: 'enum-t5-4',
    cardId: 't5-17',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 17',
    prompt: 'Select ALL 3 conditions required before the fair value of FACILITIES may be deducted from wages:',
    requiredItems: [
      'Customarily furnished',
      'Voluntarily accepted by the employee in writing',
      'Charged at fair and reasonable value',
    ],
    distractorItems: [
      'Mainly benefits the employer on site',
      'Approved by a majority union strike vote',
      'Used as a penalty for absenteeism',
    ],
    distractorNotes: {
      'Mainly benefits the employer on site': 'If an item mainly benefits the employer (e.g., meals to keep a worker on site), it is a SUPPLEMENT and cannot be deducted.',
      'Approved by a majority union strike vote': 'Strike votes apply to strikes under Art. 278, not facility deductions.',
      'Used as a penalty for absenteeism': 'Facilities are items necessary for existence (board, lodging, utilities), never disciplinary fines.',
    },
    keyPoint: 'Facilities can be deducted from wages (with conditions); supplements cannot.',
    explanation:
      'All three conditions must be met for facilities; supplements may never be deducted from wages.',
  },
  {
    id: 'enum-t5-5',
    cardId: 't5-19',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 19',
    prompt: 'Select the 3 components that make up the 22.5 days ("one-half month salary") in RA 7641 Retirement Pay:',
    requiredItems: [
      '15 days’ salary',
      '1/12 of the 13th month pay (2.5 days)',
      '5 days of Service Incentive Leave',
    ],
    distractorItems: [
      '7 days of paternity leave',
      '10% night shift differential',
      '30 days preventive suspension pay',
    ],
    distractorNotes: {
      '7 days of paternity leave': 'Paternity leave (RA 8187) is not part of the 22.5-day retirement formula.',
      '10% night shift differential': 'Not included in the standard 22.5-day breakdown.',
      '30 days preventive suspension pay': 'Applies to preventive suspension exceeding 30 days (Topic 7).',
    },
    keyPoint: 'Retirement pay = ½ month per year of service, where ½ month = 22.5 days (RA 7641).',
    greenMemorize: ['15 days', '2.5 days (1/12 of 13th month)', '5 days SIL', '22.5 days'],
    explanation: '15 + 2.5 + 5 = 22.5 days per year of service under RA 7641.',
  },

  // TOPIC 6
  {
    id: 'enum-t6-1',
    cardId: 't6-8',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 8',
    prompt: 'Select ALL 4 Union Security Clauses:',
    requiredItems: [
      'Closed shop',
      'Union shop',
      'Maintenance of membership',
      'Agency shop',
    ],
    distractorItems: ['Yellow-dog contract', 'Featherbedding', 'Check-off'],
    distractorNotes: {
      'Yellow-dog contract': 'An illegal employer ULP forcing a worker NOT to join a union.',
      Featherbedding: 'A union ULP demanding pay for work not done.',
      'Check-off': 'Payroll deduction mechanism for remitting union dues (Item 19), not a union security membership requirement.',
    },
    keyPoint:
      'Union security clauses: closed shop (member before hiring), union shop (join after hiring), maintenance of membership (stay a member), agency shop (pay agency fee).',
    explanation:
      'Union security clauses are CBA provisions requiring union membership or agency fee payment as a condition of employment.',
  },
  {
    id: 'enum-t6-2',
    cardId: 't6-11',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 11',
    prompt: 'Select ALL 5 steps of the Collective Bargaining Process:',
    requiredItems: [
      'Notice to bargain',
      'Negotiation',
      'Ratification by majority of the bargaining unit',
      'Registration with DOLE',
      'Administration',
    ],
    distractorItems: [
      'Compulsory arbitration by Labor Arbiter',
      'Preventive suspension',
    ],
    distractorNotes: {
      'Compulsory arbitration by Labor Arbiter': 'Labor Arbiters decide cases like illegal dismissal and ULP, not normal CBA execution.',
      'Preventive suspension': 'A 30-day investigative measure in discipline (Topic 7).',
    },
    keyPoint:
      'Notice → Negotiation → Ratification by majority → Registration with DOLE → Administration.',
    explanation:
      'If negotiation reaches a deadlock, NCMB can mediate; once agreed, a majority of all bargaining unit members ratify it before DOLE registration.',
  },
  {
    id: 'enum-t6-3',
    cardId: 't6-15',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 15',
    prompt: 'Select ALL examples of Unfair Labor Practices committed by EMPLOYERS (Art. 259 [248]):',
    requiredItems: [
      'Yellow-dog contracts',
      'Company unionism (dominating or funding a union)',
      'Dismissing an employee for testifying in a labor case',
      'Refusing to bargain in good faith',
    ],
    distractorItems: [
      'Featherbedding (demanding pay for work not done)',
      'Filing a certification election during the 60-day freedom period',
      'Redundancy with 30-day notice and 1 month/year separation pay',
    ],
    distractorNotes: {
      'Featherbedding (demanding pay for work not done)': 'Featherbedding is a ULP committed by LABOR ORGANIZATIONS (Art. 260 [249]), not employers.',
      'Filing a certification election during the 60-day freedom period': 'A lawful union right under Art. 265 [253-A].',
      'Redundancy with 30-day notice and 1 month/year separation pay': 'A lawful authorized-cause termination under Art. 298 [283].',
    },
    keyPoint:
      'ULP = violation of the right to self-organize, committed by either the employer or the union.',
    greenMemorize: ['Article 259 [248]', 'Article 260 [249]'],
    explanation:
      'Employer ULPs interfere with self-organization, discriminate against unionists, impose yellow-dog contracts, fund company unions, refuse good-faith bargaining, or retaliate against witnesses.',
  },
  {
    id: 'enum-t6-4',
    cardId: 't6-17',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 17',
    prompt: 'Select ALL 4 Election Bar Rules that block a certification election petition:',
    requiredItems: [
      'Contract bar rule',
      'Certification year (one-year) bar rule',
      'Deadlock bar rule',
      'Negotiation bar rule',
    ],
    distractorItems: ['Freedom period rule', 'Compa-ratio rule', 'Agabon rule'],
    distractorNotes: {
      'Freedom period rule': 'The 60-day freedom period is the EXCEPTION that allows a petition, not a bar blocking it.',
      'Compa-ratio rule': 'Measures pay position relative to grade midpoint (Topic 5).',
      'Agabon rule': 'Awards ₱30,000 nominal damages for just-cause dismissal lacking due process (Topic 7).',
    },
    keyPoint:
      'Bar rules (contract, one-year, deadlock, negotiation) block certification elections to protect stable bargaining.',
    explanation:
      'The four bar rules protect bargaining stability after elections, during negotiations, during deadlocks, and under an active registered CBA.',
  },

  // TOPIC 7
  {
    id: 'enum-t7-1',
    cardId: 't7-2',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 2',
    prompt: 'Select ALL 5 Just Causes for termination under Article 297 [282]:',
    requiredItems: [
      'Serious misconduct or willful disobedience of lawful orders',
      'Gross and habitual neglect of duties',
      'Fraud or willful breach of trust',
      'Commission of a crime against employer/family/representative',
      'Other analogous causes (e.g., gross inefficiency)',
    ],
    distractorItems: [
      'Redundancy',
      'Retrenchment to prevent losses',
      'Disease certified by a public health authority',
    ],
    distractorNotes: {
      Redundancy: 'An AUTHORIZED cause under Art. 298 [283] (business reason, requires 1 month/year separation pay).',
      'Retrenchment to prevent losses': 'An AUTHORIZED cause under Art. 298 [283] (requires ½ month/year separation pay).',
      'Disease certified by a public health authority': 'An AUTHORIZED cause under Art. 299 [284] (requires ½ month/year separation pay).',
    },
    keyPoint: 'Just causes = employee’s fault; no separation pay is required.',
    greenMemorize: ['Article 297 [282]'],
    explanation:
      'Just causes come from the employee’s own fault or wrongdoing and generally do not require separation pay.',
  },
  {
    id: 'enum-t7-2',
    cardId: 't7-4',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 4',
    prompt: 'Select ALL 5 Authorized Causes for termination under Articles 298 [283] and 299 [284]:',
    requiredItems: [
      'Installation of labor-saving devices',
      'Redundancy',
      'Retrenchment to prevent losses',
      'Closure or cessation of business',
      'Disease (certified by a competent public health authority)',
    ],
    distractorItems: [
      'Serious misconduct',
      'Loss of trust and confidence',
      'Habitual neglect of duties',
    ],
    distractorNotes: {
      'Serious misconduct': 'A JUST cause under Art. 297 [282] (employee’s fault).',
      'Loss of trust and confidence': 'A JUST cause under Art. 297 [282] for positions of trust.',
      'Habitual neglect of duties': 'A JUST cause under Art. 297 [282] (must be gross and habitual).',
    },
    keyPoint:
      'Authorized causes = business or health reasons, not the employee’s fault, and they require separation pay.',
    greenMemorize: ['Articles 298 [283], 299 [284]'],
    explanation:
      'Authorized causes stem from business or health reasons and require a 30-day advance written notice to both employee and DOLE (plus separation pay, except closure due to serious losses).',
  },
  {
    id: 'enum-t7-3',
    cardId: 't7-6',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 6',
    prompt: 'Select ALL 3 steps in procedural due process for just-cause dismissal (Twin-Notice Rule):',
    requiredItems: [
      'First notice (notice to explain, giving at least 5 calendar days)',
      'Hearing or conference',
      'Second notice (notice of decision)',
    ],
    distractorItems: [
      '30-day advance written notice to DOLE',
      'NCMB strike vote report (7-day wait)',
    ],
    distractorNotes: {
      '30-day advance written notice to DOLE': 'Applies to AUTHORIZED-cause dismissals (Art. 298 [283]), not just-cause twin-notice dismissals.',
      'NCMB strike vote report (7-day wait)': 'Applies to legal strikes under Art. 278 [263].',
    },
    keyPoint: 'Twin-notice rule = notice to explain (at least 5 days) → hearing → notice of decision.',
    greenMemorize: ['at least 5 calendar days', 'King of Kings Transport v. Mamac (2007)'],
    explanation:
      'Employers must observe all three steps under the twin-notice rule; otherwise, even with a valid just cause, ₱30,000 nominal damages apply (Agabon).',
  },
  {
    id: 'enum-t7-4',
    cardId: 't7-16',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 16',
    prompt: 'Select ALL 5 Kinds of Employment defined under Article 295 [280] and Brent School v. Zamora:',
    requiredItems: [
      'Regular',
      'Project',
      'Seasonal',
      'Casual',
      'Fixed-term',
    ],
    distractorItems: ['Independent union', 'Preventive suspension'],
    distractorNotes: {
      'Independent union': 'A form of labor organization (Topic 6), not a kind of employment.',
      'Preventive suspension': 'An investigative measure up to 30 days, not an employment kind.',
    },
    keyPoint: 'The nature of the work, not the contract’s label, decides whether an employee is regular.',
    greenMemorize: ['Article 295 [280]', '1 year (casual becomes regular)'],
    explanation:
      'Casual employees become regular for that activity after at least 1 year of service; fixed-term employment must be freely agreed (Brent School v. Zamora, 1990).',
  },

  // TOPIC 8
  {
    id: 'enum-t8-1',
    cardId: 't8-1',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 1',
    prompt: 'Select ALL 3 dimensions of Employee Engagement (Schaufeli and Bakker):',
    requiredItems: ['Vigor', 'Dedication', 'Absorption'],
    distractorItems: ['Expectancy', 'Instrumentality', 'Continuance commitment'],
    distractorNotes: {
      Expectancy: 'Part of Vroom’s Expectancy Theory (Topic 5 Item 20), not engagement.',
      Instrumentality: 'Part of Vroom’s Expectancy Theory (Topic 5 Item 20).',
      'Continuance commitment': 'One of Meyer & Allen’s organizational commitment types ("need to stay").',
    },
    keyPoint: 'Engagement = vigor + dedication + absorption.',
    explanation:
      'Vigor (high energy), Dedication (significance, enthusiasm, pride), and Absorption (happily engrossed) drive discretionary effort.',
  },
  {
    id: 'enum-t8-2',
    cardId: 't8-4',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 4',
    prompt: 'Select ALL 3 levels of Organizational Culture described by Edgar Schein:',
    requiredItems: [
      'Artifacts (visible/audible rituals, dress code, layout)',
      'Espoused values (mission, vision, stated values)',
      'Basic underlying assumptions (deep, taken-for-granted beliefs)',
    ],
    distractorItems: [
      'Unfreeze',
      'Change (move)',
      'Descriptive analytics',
    ],
    distractorNotes: {
      Unfreeze: 'Step 1 of Kurt Lewin’s three-step change model (Item 20), not Schein’s culture levels.',
      'Change (move)': 'Step 2 of Kurt Lewin’s three-step change model.',
      'Descriptive analytics': 'A category of people analytics (Item 10).',
    },
    keyPoint:
      'Schein’s three levels of culture: artifacts, espoused values, basic underlying assumptions.',
    explanation:
      'Basic underlying assumptions are the deepest level that truly drives everyday workplace behavior.',
  },
  {
    id: 'enum-t8-3',
    cardId: 't8-12',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 12',
    prompt: 'Select ALL 4 elements of the Four-Fold Test for an employer-employee relationship:',
    requiredItems: [
      'Selection and engagement of the worker',
      'Payment of wages',
      'Power of dismissal',
      'Power of control over how the work is done',
    ],
    distractorItems: [
      '20% bargaining unit membership',
      'Written CBA registration with DOLE',
    ],
    distractorNotes: {
      '20% bargaining unit membership': 'Required for registering an independent union under RA 9481 (Topic 6).',
      'Written CBA registration with DOLE': 'Applies to collective bargaining agreements (Topic 6), not the four-fold test.',
    },
    keyPoint: 'Four-fold test: selection, wages, dismissal, and control (the most important).',
    explanation:
      'The power of control over how the work is done is the most important element of the four-fold test.',
  },
  {
    id: 'enum-t8-4',
    cardId: 't8-15',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 15',
    prompt: 'Select ALL 4 HR roles in Dave Ulrich’s HR model:',
    requiredItems: [
      'Strategic partner',
      'Change agent',
      'Administrative expert',
      'Employee champion',
    ],
    distractorItems: ['Med-Arbiter', 'Labor Arbiter', 'Conciliator-mediator'],
    distractorNotes: {
      'Med-Arbiter': 'A DOLE official handling certification election petitions and union disputes (Topic 6).',
      'Labor Arbiter': 'NLRC official deciding illegal dismissal, ULP, and money claims cases.',
      'Conciliator-mediator': 'NCMB neutral third party helping parties settle voluntarily.',
    },
    keyPoint:
      'Ulrich’s four HR roles: strategic partner, change agent, administrative expert, employee champion.',
    explanation:
      'Ulrich’s model balances business alignment, organizational transformation, efficient HR processes, and employee advocacy.',
  },
  {
    id: 'enum-t8-5',
    cardId: 't8-19',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 19',
    prompt: 'Select ALL 4 core worker rights under the OSH Standards Law (RA 11058, 2018):',
    requiredItems: [
      'Right to know about workplace hazards',
      'Right to refuse unsafe work without penalty',
      'Right to report accidents',
      'Right to free personal protective equipment (PPE)',
    ],
    distractorItems: [
      'Right to deduct PPE cost from wages as facilities',
      'Right to strike over wage distortion without notice',
    ],
    distractorNotes: {
      'Right to deduct PPE cost from wages as facilities': 'False—PPE must be provided FREE by the employer under RA 11058.',
      'Right to strike over wage distortion without notice': 'Topic 5 Item 18 explicitly states wage distortion is NOT a valid ground for a strike.',
    },
    keyPoint:
      'RA 11058 gives workers the right to know, the right to refuse unsafe work, the right to report accidents, and the right to free PPE.',
    greenMemorize: ['RA 11058'],
    explanation:
      'Employers must also maintain a safety officer, safety and health committee, and OSH training; violations carry DOLE fines.',
  },
  {
    id: 'enum-t8-6',
    cardId: 't8-20',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 20',
    prompt: 'Select ALL 3 steps of Kurt Lewin’s Change Management Model:',
    requiredItems: ['Unfreeze', 'Change (move)', 'Refreeze'],
    distractorItems: ['Ratification', 'Arbitration', 'Absorption'],
    distractorNotes: {
      Ratification: 'Step 3 of collective bargaining (majority approval of the CBA).',
      Arbitration: 'Dispute resolution method in Topic 7.',
      Absorption: 'A dimension of employee engagement (Schaufeli & Bakker).',
    },
    keyPoint: 'Lewin’s model: unfreeze, change, refreeze.',
    explanation:
      'Unfreeze creates readiness, Change introduces new processes/behaviors with training and support, and Refreeze locks changes in via policies, rewards, and culture.',
  },
];

export const MODIFIED_TF_BANK: ModifiedTfSeed[] = [
  // TOPIC 5
  {
    id: 'mtf-t5-1',
    cardId: 't5-2',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 2',
    statementPrefix: 'In the Philippines, minimum wage is ',
    underlinedPart: 'a single national rate set by Congress for all regions',
    statementSuffix: ' under RA 6727.',
    isTrue: false,
    correctCorrection: 'set regionally by the RTWPBs',
    correctionChoices: [
      'set regionally by the RTWPBs',
      'set individually by each employer’s CBA',
      'set annually by the NLRC Labor Arbiters',
      'set at 15% of the Monthly Salary Credit',
    ],
    keyPoint: 'Minimum wage in the Philippines is regional, set by the RTWPBs, not one national rate.',
    greenMemorize: ['RA 6727'],
    explanation:
      'Under RA 6727 (Wage Rationalization Act), minimum wage is regional—set per region by the Regional Tripartite Wages and Productivity Boards (RTWPBs).',
  },
  {
    id: 'mtf-t5-2',
    cardId: 't5-7',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 7',
    statementPrefix: 'Under RA 9679 (Pag-IBIG Fund), employee and employer each contribute ',
    underlinedPart: '2% of monthly fund salary capped at ₱10,000 (₱200 each per month max)',
    statementSuffix: '.',
    isTrue: true,
    correctCorrection: '2% of monthly fund salary capped at ₱10,000 (₱200 each per month max)',
    correctionChoices: [
      '15% of MSC (10% employer, 5% employee)',
      '50/50 split of basic salary with no cap',
      '5% employee and 10% employer capped at ₱35,000',
      '1/12 of basic salary due December 24',
    ],
    keyPoint: 'Pag-IBIG = savings + housing loans, not insurance.',
    greenMemorize: ['RA 9679', '2%', '₱10,000', '₱200 each'],
    explanation:
      'This statement is TRUE. Pag-IBIG is a savings and housing finance program where both employee and employer contribute 2% up to the ₱10,000 fund salary cap.',
  },
  {
    id: 'mtf-t5-3',
    cardId: 't5-8',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 8',
    statementPrefix: 'Under PD 851, 13th month pay is computed on ',
    underlinedPart: 'gross pay including overtime, night shift differential, and allowances',
    statementSuffix: ', and is due on or before December 24.',
    isTrue: false,
    correctCorrection: 'basic salary only (excluding OT, NSD, holiday pay, and allowances)',
    correctionChoices: [
      'basic salary only (excluding OT, NSD, holiday pay, and allowances)',
      '22.5 days of salary regardless of months worked',
      'net take-home pay after SSS and PhilHealth deductions',
      'overtime pay and commissions only',
    ],
    keyPoint: '13th month pay = total basic salary for the year ÷ 12, paid on or before December 24.',
    greenMemorize: ['PD 851', '1/12', 'December 24', '₱90,000'],
    explanation:
      '13th month pay is computed on basic salary only; overtime, night shift differential, holiday pay, and allowances are excluded unless company policy says otherwise.',
  },
  {
    id: 'mtf-t5-4',
    cardId: 't5-12',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 12',
    statementPrefix: 'As of December 2026 under RA 8187, a married male employee is entitled to ',
    underlinedPart: '30 days of paid paternity leave for unlimited deliveries',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: '7 days of paid leave for each of the first 4 deliveries',
    correctionChoices: [
      '7 days of paid leave for each of the first 4 deliveries',
      '105 days of paid leave for the first 2 deliveries',
      '15 days of paid leave for all male employees',
      '60 days of paid leave for miscarriage only',
    ],
    keyPoint: 'Paternity leave = 7 days with full pay, first 4 deliveries, married fathers only.',
    greenMemorize: ['RA 8187', '7 days', 'first 4 deliveries', 'December 2026'],
    explanation:
      'Bills to extend paternity leave (to 15, 30, or 105 days) are still pending in Congress as of December 2026; RA 8187 still grants 7 days for the first 4 deliveries (up to 14 days if the mother transfers 7 days under RA 11210).',
  },
  {
    id: 'mtf-t5-5',
    cardId: 't5-17',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 17',
    statementPrefix: 'If an item such as meals for a worker required to stay on site mainly benefits the employer, it is a ',
    underlinedPart: 'facility and may be deducted from wages',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'supplement and may NOT be deducted from wages',
    correctionChoices: [
      'supplement and may NOT be deducted from wages',
      'non-diminution bonus under Art. 100',
      'deductible statutory benefit under SSS',
      'variable pay incentive under Goal-Setting Theory',
    ],
    keyPoint: 'Facilities can be deducted from wages (with conditions); supplements cannot.',
    explanation:
      'The PDF’s test states: if the item mainly benefits the employer, it is a supplement, and supplements may not be deducted from wages.',
  },
  {
    id: 'mtf-t5-6',
    cardId: 't5-18',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 18',
    statementPrefix: 'Wage distortion is settled through grievance/voluntary arbitration or NCMB conciliation/NLRC, and is ',
    underlinedPart: 'never a valid ground for a strike',
    statementSuffix: '.',
    isTrue: true,
    correctCorrection: 'never a valid ground for a strike',
    correctionChoices: [
      'a valid ground for an immediate strike without notice',
      'subject to a 15-day ULP cooling-off strike',
      'resolved only through a certification election',
      'a criminal unfair labor practice under Art. 259',
    ],
    keyPoint:
      'Wage distortion = a wage increase erases the pay gap between groups; it is resolved through grievance or conciliation, never by strike.',
    explanation:
      'This statement is TRUE. Only a bargaining deadlock and ULP are valid grounds for a strike—wage distortion is never a valid ground for a strike.',
  },

  // TOPIC 6
  {
    id: 'mtf-t6-1',
    cardId: 't6-2',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 2',
    statementPrefix: 'Under Philippine labor law, ',
    underlinedPart: 'managerial employees may join the rank-and-file union',
    statementSuffix: ' as long as they do not hold officer positions.',
    isTrue: false,
    correctCorrection: 'managerial employees cannot join any labor organization',
    correctionChoices: [
      'managerial employees cannot join any labor organization',
      'supervisory employees must join the rank-and-file union',
      'rank-and-file employees cannot form unions',
      'only managerial employees may vote in certification elections',
    ],
    keyPoint:
      'Workers have a constitutional right to self-organize; managerial employees are not allowed to join unions.',
    explanation:
      'Managerial employees are barred from joining any labor organization; supervisory employees may form their own union but cannot join the rank-and-file union.',
  },
  {
    id: 'mtf-t6-2',
    cardId: 't6-6',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 6',
    statementPrefix: 'To win a certification election, a union needs ',
    underlinedPart: 'a majority of the valid votes cast, provided that a majority of eligible voters actually voted',
    statementSuffix: '.',
    isTrue: true,
    correctCorrection: 'a majority of the valid votes cast, provided that a majority of eligible voters actually voted',
    correctionChoices: [
      'at least 20% of the bargaining unit votes',
      'unanimous approval from management and the BLR',
      'only a simple plurality regardless of turnout',
      'approval by the NLRC Labor Arbiter',
    ],
    keyPoint:
      'A certification election decides the exclusive bargaining agent by secret ballot under DOLE supervision.',
    explanation:
      'This statement is TRUE. Certification elections use this double-majority rule, and employees may also vote for "No Union."',
  },
  {
    id: 'mtf-t6-3',
    cardId: 't6-9',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 9',
    statementPrefix: 'The duty to bargain in good faith ',
    underlinedPart: 'legally forces both the employer and union to agree to proposals and make concessions',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'requires meeting and negotiating in good faith, without forcing either side to agree or concede',
    correctionChoices: [
      'requires meeting and negotiating in good faith, without forcing either side to agree or concede',
      'requires signing a CBA within 5 calendar days of notice',
      'applies only to the union during the 60-day freedom period',
      'allows oral agreements without putting terms in writing',
    ],
    keyPoint:
      'The duty to bargain = meet and negotiate in good faith; it does not force either side to agree.',
    explanation:
      'Refusing to bargain or bargaining in bad faith is ULP, but the duty to bargain does NOT compel either party to agree to a proposal or make a concession.',
  },
  {
    id: 'mtf-t6-4',
    cardId: 't6-12',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 12',
    statementPrefix: 'Under Article 265 [253-A], a CBA’s representation aspect lasts 5 years, and economic provisions are renegotiated ',
    underlinedPart: 'not later than 5 years after the CBA took effect',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'not later than 3 years after the CBA took effect',
    correctionChoices: [
      'not later than 3 years after the CBA took effect',
      'every 60 days during the freedom period',
      'within 1 year after certification',
      'only if a strike vote passes',
    ],
    keyPoint:
      'CBA = 5 years for representation; economic terms renegotiated within 3 years; the 60-day freedom period is the only time to challenge the union.',
    greenMemorize: ['Art. 265 [253-A]', '5 years', '3 years', '60 days'],
    explanation:
      'Representation lasts 5 years, while economic provisions must be renegotiated not later than 3 years after the CBA took effect.',
  },
  {
    id: 'mtf-t6-5',
    cardId: 't6-19',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 19',
    statementPrefix: 'Special assessments and attorney’s fees require ',
    underlinedPart: 'the individual written authorization of each employee',
    statementSuffix: ', approved by majority of members in a meeting.',
    isTrue: true,
    correctCorrection: 'the individual written authorization of each employee',
    correctionChoices: [
      'only the union president’s verbal instruction',
      'no employee authorization as long as the CBA allows it',
      'approval by the NLRC Labor Arbiter',
      'a 30-day notice to DOLE',
    ],
    keyPoint:
      'Special assessments need each employee’s written authorization; regular dues can be checked off under the CBA or by-laws.',
    explanation:
      'This statement is TRUE. Regular union dues can be checked off under the constitution/by-laws or CBA, but special assessments and attorney’s fees require individual written authorization.',
  },
  {
    id: 'mtf-t6-6',
    cardId: 't6-20',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 20',
    statementPrefix: 'During a legal strike, workers who block free entry/exit or commit violence ',
    underlinedPart: 'are completely immune from dismissal',
    statementSuffix: ' under Article 279 [264].',
    isTrue: false,
    correctCorrection: 'commit illegal acts and may be dismissed',
    correctionChoices: [
      'commit illegal acts and may be dismissed',
      'receive ₱30,000 nominal damages automatically',
      'are protected as peaceful picketing',
      'convert the strike into voluntary arbitration',
    ],
    keyPoint:
      'Picketing is protected only if peaceful; blocking ingress and egress or using violence makes it illegal.',
    greenMemorize: ['Article 279 [264]'],
    explanation:
      'Picketing is protected only when peaceful; blocking ingress and egress or committing violence, coercion, or intimidation is illegal and grounds for dismissal.',
  },

  // TOPIC 7
  {
    id: 'mtf-t7-1',
    cardId: 't7-3',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 3',
    statementPrefix: 'Loss of trust and confidence as a just cause applies ',
    underlinedPart: 'to all rank-and-file employees even if they do not hold positions of trust',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'only to employees holding positions of trust (managers or cash/property handlers)',
    correctionChoices: [
      'only to employees holding positions of trust (managers or cash/property handlers)',
      'based solely on employer suspicion without clear facts',
      'only to probationary employees during their first 6 months',
      'as an authorized cause requiring separation pay',
    ],
    keyPoint: 'Loss of trust and confidence applies only to employees holding positions of trust.',
    explanation:
      'It applies only to managerial employees or those handling money/property (such as cashiers), and must be based on a willful breach supported by clear facts, not suspicion.',
  },
  {
    id: 'mtf-t7-2',
    cardId: 't7-5',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 5',
    statementPrefix: 'For separation pay on authorized causes, ',
    underlinedPart: 'redundancy and labor-saving devices pay 1 month per year of service',
    statementSuffix: ' (or at least 1 month pay, whichever is higher).',
    isTrue: true,
    correctCorrection: 'redundancy and labor-saving devices pay 1 month per year of service',
    correctionChoices: [
      'redundancy pays ½ month per year of service',
      'closure due to serious business losses pays 1 month per year',
      'fractions of at least 6 months are ignored',
      'just-cause dismissals pay 1 month per year',
    ],
    keyPoint:
      'Redundancy and labor-saving devices = 1 month per year; retrenchment, closure and disease = ½ month per year.',
    greenMemorize: ['1 month/year', '½ month/year', '6 months = 1 year'],
    explanation:
      'This statement is TRUE. Retrenchment, closure (not due to serious losses), and disease pay ½ month/year (or 1 month min); closure due to serious losses requires no separation pay.',
  },
  {
    id: 'mtf-t7-3',
    cardId: 't7-7',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 7',
    statementPrefix: 'For an authorized-cause termination, the employer must serve written notice to the employee and DOLE at least ',
    underlinedPart: '5 calendar days before termination and hold a formal hearing',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: '30 days before termination, with no hearing required',
    correctionChoices: [
      '30 days before termination, with no hearing required',
      '15 days before termination, with NCMB mediation',
      '60 days before termination, during the freedom period',
      '7 days before termination, after a secret ballot',
    ],
    keyPoint: 'Authorized cause = 30-day written notice to the employee and to DOLE.',
    greenMemorize: ['30 days', 'Art. 298 [283]'],
    explanation:
      '5 calendar days + hearing applies to JUST causes (twin-notice rule). Authorized causes require a 30-day written notice to BOTH the employee and DOLE, with no hearing.',
  },
  {
    id: 'mtf-t7-4',
    cardId: 't7-10',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 10',
    statementPrefix: 'Preventive suspension is not a penalty and may last up to ',
    underlinedPart: '30 days (beyond that, the employee must be reinstated or paid)',
    statementSuffix: '.',
    isTrue: true,
    correctCorrection: '30 days (beyond that, the employee must be reinstated or paid)',
    correctionChoices: [
      '6 months unpaid under Art. 296 [281]',
      '60 days unpaid as a punitive sanction',
      '5 calendar days under King of Kings',
      '15 days during ULP cooling-off',
    ],
    keyPoint: 'Preventive suspension is not a penalty and may not exceed 30 days.',
    greenMemorize: ['up to 30 days'],
    explanation:
      'This statement is TRUE. Preventive suspension applies only when the employee’s presence poses a serious and imminent threat to life, property, or the investigation.',
  },
  {
    id: 'mtf-t7-5',
    cardId: 't7-17',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 17',
    statementPrefix: 'If reasonable regularization standards are NOT made known to a probationary employee at the time of hiring, the employee ',
    underlinedPart: 'remains on probation for an extra 6 months',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'is deemed regular from day one',
    correctionChoices: [
      'is deemed regular from day one',
      'is treated as a casual employee for 1 year',
      'may be dismissed at will without due process',
      'becomes a fixed-term contractor',
    ],
    keyPoint:
      'Probation = maximum 6 months; standards must be made known at hiring, or the employee is regular from the start.',
    greenMemorize: ['Article 296 [281]', '6 months'],
    explanation:
      'Under Article 296 [281], failure to communicate reasonable regularization standards at hiring makes the employee regular from Day 1.',
  },
  {
    id: 'mtf-t7-6',
    cardId: 't7-18',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 18',
    statementPrefix: 'An employee resigning WITH just cause (e.g., serious insult, inhuman treatment, or crime by employer) ',
    underlinedPart: 'must still give 30 days’ advance written notice',
    statementSuffix: ' under Article 300 [285].',
    isTrue: false,
    correctCorrection: 'may leave immediately, without notice',
    correctionChoices: [
      'may leave immediately, without notice',
      'must give at least 5 calendar days’ notice',
      'must file a 30-day SEnA request first',
      'forfeits 13th month pay automatically',
    ],
    keyPoint: 'Resignation without just cause needs a 30-day written notice; with just cause, no notice is needed.',
    greenMemorize: ['Article 300 [285]', '30 days'],
    explanation:
      '30-day written notice applies only when resigning WITHOUT just cause; with just cause, the employee may leave immediately without notice.',
  },

  // TOPIC 8
  {
    id: 'mtf-t8-1',
    cardId: 't8-2',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 2',
    statementPrefix: 'Job satisfaction means feeling good about one’s job (a satisfied employee can still be passive), whereas engagement means ',
    underlinedPart: 'actively investing energy and involvement in the work itself',
    statementSuffix: '.',
    isTrue: true,
    correctCorrection: 'actively investing energy and involvement in the work itself',
    correctionChoices: [
      'merely needing to stay for pay (continuance commitment)',
      'refusing unsafe work under RA 11058',
      'evaluating jobs via the point-factor method',
      'complying passively without discretionary effort',
    ],
    keyPoint:
      'Satisfaction = feeling good; commitment = wanting to stay; engagement = actively investing energy in the work.',
    explanation:
      'This statement is TRUE. Satisfaction is passive positive attitude, commitment (affective/continuance/normative) is intention to stay, and engagement is active energy.',
  },
  {
    id: 'mtf-t8-2',
    cardId: 't8-6',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 6',
    statementPrefix: 'In DEI, ',
    underlinedPart: 'equality gives each person what they need to account for different starting points, while equity gives everyone the exact same thing',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'equity gives each person what they need for a fair chance, while equality gives everyone the same',
    correctionChoices: [
      'equity gives each person what they need for a fair chance, while equality gives everyone the same',
      'diversity alone produces inclusion automatically',
      'inclusion refers to hiring quotas without belonging',
      'equity and equality have identical meanings',
    ],
    keyPoint: 'Diversity = the mix; equity = fair access; inclusion = making the mix feel they belong.',
    explanation:
      'Equality gives everyone the same treatment; equity accounts for different starting points so everyone has a fair chance.',
  },
  {
    id: 'mtf-t8-3',
    cardId: 't8-11',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 11',
    statementPrefix: 'Under RA 11165 (Telecommuting Act of 2018), telecommuting is ',
    underlinedPart: 'mandatory for employers, and remote workers receive 20% fewer benefits than on-site workers',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'voluntary by agreement, and telecommuters get the same rights and benefits as on-site workers',
    correctionChoices: [
      'voluntary by agreement, and telecommuters get the same rights and benefits as on-site workers',
      'allowed only for managerial employees',
      'treated as gig-economy independent contracting',
      'barred from training and career opportunities',
    ],
    keyPoint:
      'RA 11165: telecommuting is voluntary, and telecommuters get the same rights and benefits as on-site workers.',
    greenMemorize: ['RA 11165'],
    explanation:
      'Under RA 11165, telecommuting is voluntary based on agreement, and telecommuters must receive fair treatment equal to comparable on-site workers.',
  },
  {
    id: 'mtf-t8-4',
    cardId: 't8-15',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 15',
    statementPrefix: 'In preparing for automation, ',
    underlinedPart: 'reskilling means improving skills in the current role, while upskilling means learning new skills for a different role',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'reskilling is learning new skills for a different role, while upskilling is improving skills in the current role',
    correctionChoices: [
      'reskilling is learning new skills for a different role, while upskilling is improving skills in the current role',
      'both terms mean terminating workers under Art. 298',
      'only administrative experts perform reskilling',
      'reskilling violates the non-diminution rule',
    ],
    keyPoint:
      'Ulrich’s four HR roles: strategic partner, change agent, administrative expert, employee champion.',
    explanation:
      'Reskilling = learning new skills for a DIFFERENT role; upskilling = improving skills in the CURRENT role.',
  },
  {
    id: 'mtf-t8-5',
    cardId: 't8-17',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 17',
    statementPrefix: 'When a high-performing employee leaves an organization, it is classified as ',
    underlinedPart: 'dysfunctional turnover',
    statementSuffix: ', whereas a low performer leaving is functional turnover.',
    isTrue: true,
    correctCorrection: 'dysfunctional turnover',
    correctionChoices: [
      'functional turnover',
      'involuntary retrenchment',
      'algorithmic bias',
      'relational breach',
    ],
    keyPoint:
      'Turnover rate = separations ÷ average headcount × 100; losing high performers is dysfunctional turnover.',
    greenMemorize: ['Turnover rate = (separations ÷ average headcount) × 100'],
    explanation:
      'This statement is TRUE. Functional turnover (low performer leaves) can benefit the company, while dysfunctional turnover (high performer leaves) is a loss.',
  },
  {
    id: 'mtf-t8-6',
    cardId: 't8-20',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 20',
    statementPrefix: 'In Kurt Lewin’s three-step change model, the step that makes the change stick through policies, rewards, and culture is ',
    underlinedPart: 'Unfreeze',
    statementSuffix: '.',
    isTrue: false,
    correctCorrection: 'Refreeze',
    correctionChoices: [
      'Refreeze',
      'Change (move)',
      'Espoused values',
      'Absorption',
    ],
    keyPoint: 'Lewin’s model: unfreeze, change, refreeze.',
    explanation:
      'Unfreeze creates readiness; Change (move) introduces new processes with training/support; Refreeze makes the change stick through policies, rewards, and culture.',
  },
];

export const EXPLAIN_BANK: ExplainSeed[] = [
  // TOPIC 5
  {
    id: 'exp-t5-1',
    cardId: 't5-1',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 1 (Bold Term)',
    targetTerm: 'Total Compensation vs. Total Rewards',
    prompt:
      'Explain in your own words: What is Total Compensation, and what does Total Rewards add on top of it?',
    reviewerAnswer:
      'Total compensation is everything an employee receives in exchange for work (base pay + variable pay + benefits). Total rewards adds non-financial rewards on top—such as recognition, career growth, work-life balance, and a good work environment.',
    acceptedKeywords: [
      'non-financial',
      'nonfinancial',
      'recognition',
      'career growth',
      'work-life balance',
      'work environment',
      'base pay',
      'variable pay',
      'benefits',
      'direct',
      'indirect',
      'engagement',
      'retention',
    ],
    coreConcepts: [
      'Total compensation = base pay + variable pay + benefits',
      'Total rewards adds non-financial rewards (recognition, growth, work-life balance, environment)',
    ],
    detailConcepts: [
      'Financial rewards = direct pay (cash) + indirect benefits (insurance, leave)',
      'Non-financial rewards cost little yet strongly boost engagement and retention',
    ],
    contradictionPhrases: [
      {
        phrase: 'excludes benefits',
        reason: 'Total compensation and total rewards both include benefits (indirect financial rewards).',
      },
      {
        phrase: 'only base pay',
        reason: 'Total compensation includes base pay, variable pay, and benefits, and total rewards adds non-financial rewards.',
      },
    ],
    keyPoint: 'Total rewards = base pay + variable pay + benefits + non-financial rewards.',
    explanation:
      'Financial rewards = direct (pay as money) + indirect (benefits like insurance and leave). Non-financial rewards cost little but strongly affect engagement and retention.',
  },
  {
    id: 'exp-t5-2',
    cardId: 't5-4',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 4 (Bold Term)',
    targetTerm: 'Non-Diminution of Benefits (Art. 100)',
    prompt:
      'Explain in your own words: How do statutory and voluntary benefits differ, and when can a voluntary benefit NOT be removed?',
    reviewerAnswer:
      'Statutory benefits are required by law regardless of company policy. Voluntary benefits (e.g., HMO, rice allowance, life insurance, extra leave) are given by choice, but once given regularly and deliberately over a long time they cannot be withdrawn (non-diminution of benefits rule, Art. 100).',
    acceptedKeywords: [
      'required by law',
      'mandatory',
      'by choice',
      'company-provided',
      'non-diminution',
      'cannot be withdrawn',
      'cannot be removed',
      'long practice',
      'regularly',
      'art 100',
      'article 100',
      'hmo',
      'rice allowance',
    ],
    coreConcepts: [
      'Statutory benefits are required by law; voluntary benefits are company-provided by choice',
      'Voluntary benefits given regularly and deliberately over a long time cannot be withdrawn (Art. 100)',
    ],
    detailConcepts: [
      'Statutory benefits must be given regardless of company policy or agreement',
      'Examples of voluntary benefits: HMO coverage, rice allowance, life insurance, extra leave',
    ],
    contradictionPhrases: [
      {
        phrase: 'can be removed anytime',
        reason: 'Under Art. 100 (non-diminution of benefits), voluntary benefits established by long practice cannot be withdrawn.',
      },
      {
        phrase: 'statutory benefits are optional',
        reason: 'Statutory benefits are mandatory by law regardless of company policy or employee agreement.',
      },
    ],
    keyPoint:
      'Statutory benefits are required by law; voluntary benefits, once established by long practice, cannot be removed (non-diminution of benefits).',
    greenMemorize: ['Art. 100'],
    explanation:
      'Statutory benefits must be given regardless of company policy or agreement; voluntary benefits established regularly and deliberately over time become protected under Art. 100.',
  },
  {
    id: 'exp-t5-3',
    cardId: 't5-14',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 14 (Bold Term)',
    targetTerm: 'Internal Equity, External Equity & Adams’ Equity Theory',
    prompt:
      'Explain in your own words: What are internal and external equity, and how do employees react under Adams’ Equity Theory?',
    reviewerAnswer:
      'Internal equity means pay is fair compared with other jobs inside the organization; external equity means pay is fair compared with other employers (checked via salary survey). Under Adams’ Equity Theory, employees compare their outcome-to-input ratio against a comparison person and restore fairness if imbalanced (lower effort, ask for a raise, or leave).',
    acceptedKeywords: [
      'inside',
      'other employers',
      'salary survey',
      'outcomes',
      'inputs',
      'ratio',
      'comparison',
      'perceived fairness',
      'fairness',
      'lower effort',
      'raise',
      'leave',
      'imbalance',
    ],
    coreConcepts: [
      'Internal equity = fair pay vs. other jobs inside the company; external equity = fair pay vs. other employers (salary survey)',
      'Employees compare their outcome-to-input ratio against a comparison person',
    ],
    detailConcepts: [
      'Perceived imbalance triggers actions to restore fairness: lower effort, ask for a raise, or leave',
      'Pay satisfaction depends more on perceived fairness than on the peso amount alone',
    ],
    keyPoint:
      'Pay satisfaction depends more on perceived fairness than on the amount itself (Adams’ Equity Theory).',
    explanation:
      'Combines internal job comparisons, external salary survey benchmarks, and J. Stacy Adams’ outcomes-to-inputs ratio.',
  },
  {
    id: 'exp-t5-4',
    cardId: 't5-18',
    deckId: 'topic-5-compensation-benefits',
    topicLabel: 'Topic 5 · Item 18 (Bold Term)',
    targetTerm: 'Wage Distortion',
    prompt:
      'Explain in your own words: What causes wage distortion, and how must it be settled?',
    reviewerAnswer:
      'Wage distortion happens when a wage increase (usually from a new Wage Order) eliminates or severely shrinks the intended pay gap between employee groups based on skills, length of service, or other logical bases. It is resolved through grievance machinery/voluntary arbitration (unionized) or NCMB conciliation/NLRC (non-unionized), and is never a valid ground for a strike.',
    acceptedKeywords: [
      'wage increase',
      'wage order',
      'pay gap',
      'shrinks',
      'eliminates',
      'erases',
      'grievance',
      'voluntary arbitration',
      'ncmb',
      'conciliation',
      'nlrc',
      'not a valid ground for a strike',
      'never by strike',
      'no strike',
    ],
    coreConcepts: [
      'A wage increase (e.g., Wage Order) eliminates or shrinks intended pay gaps based on skills or length of service',
      'Resolved via grievance/voluntary arbitration (unionized) or NCMB/NLRC (non-unionized)—never by strike',
    ],
    detailConcepts: [
      'Example: a minimum wage hike makes new hires’ pay almost equal to senior workers',
      'Wage distortion is NOT a valid ground for a strike',
    ],
    contradictionPhrases: [
      {
        phrase: 'valid ground for a strike',
        reason: 'The reviewer explicitly states wage distortion is NOT a valid ground for a strike.',
      },
      {
        phrase: 'can strike',
        reason: 'Wage distortion is resolved through grievance machinery or NCMB conciliation/NLRC, never by strike.',
      },
    ],
    keyPoint:
      'Wage distortion = a wage increase erases the pay gap between groups; it is resolved through grievance or conciliation, never by strike.',
    explanation:
      'Example: a minimum wage increase brings new hires’ pay almost equal to senior workers.',
  },

  // TOPIC 6
  {
    id: 'exp-t6-1',
    cardId: 't6-5',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 5 (Bold Term)',
    targetTerm: 'Appropriate Bargaining Unit',
    prompt:
      'Explain in your own words: What is an appropriate bargaining unit, and who must be kept separate?',
    reviewerAnswer:
      'A bargaining unit is a group of employees who share a community of interest (similar duties, pay, working conditions) and are represented by one union under the same CBA. Rank-and-file and supervisory employees must be in separate bargaining units.',
    acceptedKeywords: [
      'community of interest',
      'similar duties',
      'one union',
      'same cba',
      'rank-and-file',
      'rank and file',
      'supervisory',
      'supervisors',
      'separate',
    ],
    coreConcepts: [
      'A group of employees sharing a community of interest (similar duties, pay, working conditions) represented by one union',
      'Rank-and-file and supervisory employees must be in separate bargaining units',
    ],
    detailConcepts: [
      'Employees in one bargaining unit are covered by the same CBA',
      'Managerial employees cannot join any union at all (Item 2)',
    ],
    contradictionPhrases: [
      {
        phrase: 'same bargaining unit as rank',
        reason: 'Rank-and-file and supervisory employees must be kept in separate bargaining units.',
      },
    ],
    keyPoint:
      'A bargaining unit groups employees with a community of interest; rank-and-file and supervisors are kept separate.',
    explanation:
      'Employees in one bargaining unit share a community of interest and are covered by the same CBA, keeping rank-and-file and supervisors separate.',
  },
  {
    id: 'exp-t6-2',
    cardId: 't6-10',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 10 (Bold Term)',
    targetTerm: 'Collective Bargaining Agreement (CBA)',
    prompt:
      'Explain in your own words: What is a CBA, why is it called the "law between the parties," and what are its durations?',
    reviewerAnswer:
      'A CBA is the written contract between the employer and exclusive bargaining agent setting wages, hours, benefits, and dispute rules—binding both for its term ("law between the parties"). Representation lasts 5 years, economic provisions are renegotiated within 3 years, and the freedom period is the last 60 days (Art. 265 [253-A]).',
    acceptedKeywords: [
      'written contract',
      'law between the parties',
      'binds both',
      'binding',
      'terms and conditions',
      '5 years',
      'five years',
      '3 years',
      'three years',
      '60 days',
      'freedom period',
      'art 265',
    ],
    coreConcepts: [
      'Written contract between employer and SEBA setting wages, hours, benefits, and dispute rules—binding on both for its term',
      '5-year representation term; economic terms renegotiated within 3 years; 60-day freedom period at the end',
    ],
    detailConcepts: [
      'Typical contents include union security clause, grievance machinery, and voluntary arbitration',
      'Rival unions can only challenge the incumbent during the 60-day freedom period (Art. 265 [253-A])',
    ],
    contradictionPhrases: [
      {
        phrase: 'unwritten',
        reason: 'A CBA is a WRITTEN contract registered with DOLE (unlike the unwritten psychological contract).',
      },
    ],
    keyPoint: 'A CBA is the law between the parties: it binds both employer and union for its term.',
    greenMemorize: ['Art. 265 [253-A]', '5 years', '3 years', '60 days'],
    explanation:
      'Under Art. 265 [253-A], representation lasts 5 years, economic terms are renegotiated within 3 years, and rival unions can only challenge during the last 60 days.',
  },
  {
    id: 'exp-t6-3',
    cardId: 't6-13',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 13 (Bold Term)',
    targetTerm: 'Distributive vs. Integrative Bargaining',
    prompt:
      'Explain in your own words: How do distributive bargaining and integrative bargaining differ?',
    reviewerAnswer:
      'Distributive bargaining treats negotiation as a fixed pie where one side’s gain is the other’s loss (win-lose, e.g., arguing only over wage hike size). Integrative bargaining looks at underlying interests to expand the pie and find win-win solutions built on trust (Walton & McKersie, 1965).',
    acceptedKeywords: [
      'fixed pie',
      'win-lose',
      'win lose',
      'expand the pie',
      'win-win',
      'win win',
      'interests',
      'trust',
      'mutual',
      'benefit both',
    ],
    coreConcepts: [
      'Distributive = fixed pie, win-lose (what one side gains, the other loses)',
      'Integrative = expands the pie, win-win based on underlying interests and trust',
    ],
    detailConcepts: [
      'Distributive example: arguing only over wage increase size; integrative example: trading a smaller raise for flexible schedules',
      'Framework from Walton and McKersie (1965)',
    ],
    keyPoint: 'Distributive = fixed pie, win-lose; integrative = expand the pie, win-win, built on trust.',
    explanation:
      'Distributive = fixed pie, win-lose; integrative = expand the pie, win-win based on underlying interests (Walton & McKersie, 1965).',
  },
  {
    id: 'exp-t6-4',
    cardId: 't6-18',
    deckId: 'topic-6-labor-relations',
    topicLabel: 'Topic 6 · Item 18 (Bold Term)',
    targetTerm: 'Inter-Union vs. Intra-Union Disputes (Med-Arbiter / BLR)',
    prompt:
      'Explain in your own words: What distinguishes inter-union from intra-union disputes, and which body resolves them?',
    reviewerAnswer:
      'An inter-union dispute is between two or more unions (e.g., over who represents the bargaining unit). An intra-union dispute is within one union (e.g., union elections, officers’ conduct, members’ rights). Both are handled by the DOLE Regional Office (Med-Arbiter) or BLR, not the NLRC.',
    acceptedKeywords: [
      'two or more unions',
      'between unions',
      'within one union',
      'inside one union',
      'med-arbiter',
      'med arbiter',
      'blr',
      'dole',
      'not nlrc',
      'not the nlrc',
    ],
    coreConcepts: [
      'Inter-union = between two or more unions (e.g., representation); intra-union = within one union (e.g., elections, officers)',
      'Handled by DOLE Regional Office (Med-Arbiter) or BLR—NOT the NLRC',
    ],
    detailConcepts: [
      'A Med-Arbiter is a DOLE official who also handles petitions for certification election',
      'NLRC Labor Arbiters handle illegal dismissal, ULP, and money claims instead',
    ],
    contradictionPhrases: [
      {
        phrase: 'handled by the nlrc',
        reason: 'Certification election petitions and union disputes go to the Med-Arbiter or BLR, NOT the NLRC.',
      },
    ],
    keyPoint:
      'Certification election petitions and union disputes go to the Med-Arbiter or BLR, not the NLRC.',
    explanation:
      'Inter = between unions; intra = within one union. Handled by DOLE Med-Arbiter or BLR, not the NLRC.',
  },

  // TOPIC 7
  {
    id: 'exp-t7-1',
    cardId: 't7-1',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 1 (Bold Term)',
    targetTerm: 'Security of Tenure & Due Process',
    prompt:
      'Explain in your own words: What is security of tenure, and what two due process requirements must an employer satisfy for a valid dismissal?',
    reviewerAnswer:
      'Security of tenure is a regular employee’s right not to be dismissed except for a just or authorized cause and after due process (1987 Constitution & Art. 294 [279]). A valid dismissal needs substantive due process (valid cause) and procedural due process (proper procedure), with the burden of proof on the employer.',
    acceptedKeywords: [
      'just or authorized cause',
      'just cause',
      'authorized cause',
      'due process',
      'substantive',
      'procedural',
      'valid cause',
      'proper procedure',
      'burden of proof',
      'employer',
      'art 294',
    ],
    coreConcepts: [
      'Right of a regular employee not to be dismissed except for a just or authorized cause and after due process',
      'Requires substantive due process (valid cause) + procedural due process (correct procedure)',
    ],
    detailConcepts: [
      'Guaranteed by the 1987 Constitution and Art. 294 [279] of the Labor Code',
      'The employer carries the burden of proof that the dismissal was valid',
    ],
    contradictionPhrases: [
      {
        phrase: 'employee carries the burden',
        reason: 'The EMPLOYER carries the burden of proof that the dismissal was valid.',
      },
    ],
    keyPoint:
      'A valid dismissal needs both a valid cause (substantive) and the correct procedure (procedural).',
    greenMemorize: ['Article 294 [279]'],
    explanation:
      'Guaranteed by the 1987 Constitution and Art. 294 [279]; the employer carries the burden of proof.',
  },
  {
    id: 'exp-t7-2',
    cardId: 't7-8',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 8 (Bold Term)',
    targetTerm: 'Illegal Dismissal & Constructive Dismissal',
    prompt:
      'Explain in your own words: What is constructive dismissal, and what remedies apply to illegal dismissal?',
    reviewerAnswer:
      'Constructive dismissal happens when continued work becomes impossible, unreasonable, or unlikely (e.g., demotion, big pay cut, harassment), forcing the employee to quit—and it is treated as illegal dismissal. Under Art. 294 [279], illegal dismissal entitles the employee to reinstatement without loss of seniority and full backwages (or separation pay in lieu of reinstatement if impossible).',
    acceptedKeywords: [
      'forced to quit',
      'impossible',
      'unreasonable',
      'demotion',
      'pay cut',
      'harassment',
      'reinstatement',
      'full backwages',
      'backwages',
      'separation pay',
      'strained relations',
      'art 294',
    ],
    coreConcepts: [
      'Constructive dismissal = employer makes work impossible/unreasonable (demotion, big pay cut, harassment), forcing the employee to quit',
      'Illegal dismissal remedies (Art. 294 [279]): reinstatement without loss of seniority + full backwages',
    ],
    detailConcepts: [
      'If reinstatement is impossible (e.g., strained relations), separation pay in lieu of reinstatement is given',
      'Backwages include allowances and benefits from time pay was withheld until actual reinstatement',
    ],
    contradictionPhrases: [
      {
        phrase: 'voluntary resignation',
        reason: 'A forced resignation or unbearable demotion/harassment is constructive dismissal, treated as ILLEGAL dismissal.',
      },
    ],
    keyPoint:
      'Illegal dismissal = reinstatement + full backwages (or separation pay if reinstatement is no longer possible).',
    greenMemorize: ['Article 294 [279]'],
    explanation:
      'Constructive dismissal is treated legally as illegal dismissal under Art. 294 [279].',
  },
  {
    id: 'exp-t7-3',
    cardId: 't7-10',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 10 (Bold Term)',
    targetTerm: 'Preventive Suspension',
    prompt:
      'Explain in your own words: When can preventive suspension be used, is it a penalty, and what happens after 30 days?',
    reviewerAnswer:
      'Preventive suspension is NOT a penalty. It temporarily removes an employee during an investigation only when their presence poses a serious and imminent threat to life, property, or the investigation. It may last up to 30 days; beyond that, the employee must be reinstated or paid.',
    acceptedKeywords: [
      'not a penalty',
      'not penalty',
      'investigation',
      'serious',
      'imminent threat',
      'threat',
      '30 days',
      'thirty days',
      'reinstated',
      'paid',
    ],
    coreConcepts: [
      'Not a penalty—temporarily removes an employee during investigation only when their presence poses a serious and imminent threat',
      'May last up to 30 days; beyond 30 days, the employee must be reinstated or paid',
    ],
    detailConcepts: [
      'Threat may be to life, property, or the integrity of the investigation',
      'Contrasts with progressive discipline suspension (which is an actual penalty)',
    ],
    contradictionPhrases: [
      {
        phrase: 'is a penalty',
        reason: 'Preventive suspension is explicitly NOT a penalty.',
      },
      {
        phrase: '6 months',
        reason: 'Preventive suspension may not exceed 30 days (6 months is probation under Art. 296).',
      },
    ],
    keyPoint: 'Preventive suspension is not a penalty and may not exceed 30 days.',
    greenMemorize: ['up to 30 days'],
    explanation:
      'After 30 days, the employer must either reinstate the employee or pay wages during any extension.',
  },
  {
    id: 'exp-t7-4',
    cardId: 't7-19',
    deckId: 'topic-7-grievance-discipline-dispute',
    topicLabel: 'Topic 7 · Item 19 (Bold Term)',
    targetTerm: 'Legitimate Job Contracting vs. Labor-Only Contracting',
    prompt:
      'Explain in your own words: What separates legitimate job contracting from prohibited labor-only contracting?',
    reviewerAnswer:
      'Legitimate job contracting exists when the contractor has substantial capital or investment and controls how its own workers perform the work. Labor-only contracting is prohibited (when the contractor lacks substantial capital and workers do activities directly related to the principal’s main business, or the principal controls the work); the principal is treated as the direct employer (Art. 106; DO 174-17).',
    acceptedKeywords: [
      'substantial capital',
      'investment',
      'control',
      'controls',
      'prohibited',
      'main business',
      'direct employer',
      'art 106',
      'do 174',
    ],
    coreConcepts: [
      'Legitimate contracting: contractor has substantial capital/investment and controls how its workers perform the work',
      'Labor-only contracting (prohibited): lacks substantial capital, work is directly related to principal’s main business, or principal controls the work',
    ],
    detailConcepts: [
      'In labor-only contracting, the principal is treated as the direct employer of the contractor’s workers',
      'Governed by Art. 106 of the Labor Code and DOLE DO No. 174, Series of 2017',
    ],
    contradictionPhrases: [
      {
        phrase: 'labor-only contracting is allowed',
        reason: 'Labor-only contracting is strictly PROHIBITED under Art. 106 and DO 174-17.',
      },
    ],
    keyPoint:
      'Labor-only contracting is prohibited; the principal becomes the employer of the contractor’s workers.',
    greenMemorize: ['Article 106', 'DO 174-17'],
    explanation:
      'Check substantial capital/investment and who controls how the work is performed.',
  },

  // TOPIC 8
  {
    id: 'exp-t8-1',
    cardId: 't8-3',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 3 (Bold Term)',
    targetTerm: 'Job Demands-Resources (JD-R) Model & Burnout',
    prompt:
      'Explain in your own words: How does the JD-R model distinguish job demands from job resources?',
    reviewerAnswer:
      'Job demands (workload, time pressure, emotional strain) drain energy and lead to burnout (exhaustion, cynicism, reduced effectiveness). Job resources (support, autonomy, feedback, growth opportunities) build engagement.',
    acceptedKeywords: [
      'workload',
      'time pressure',
      'drain energy',
      'burnout',
      'exhaustion',
      'cynicism',
      'support',
      'autonomy',
      'feedback',
      'growth',
      'engagement',
      'resources build engagement',
    ],
    coreConcepts: [
      'Job demands (workload, time pressure, emotional strain) drain energy and lead to burnout',
      'Job resources (support, autonomy, feedback, growth opportunities) build engagement',
    ],
    detailConcepts: [
      'Burnout is the opposite of engagement: exhaustion, cynicism, and reduced effectiveness',
      'Other drivers: meaningful work, good supervisor relationship, recognition, fairness, career growth',
    ],
    contradictionPhrases: [
      {
        phrase: 'demands build engagement',
        reason: 'In the JD-R model, job RESOURCES build engagement while excessive job DEMANDS cause burnout.',
      },
    ],
    keyPoint: 'Job resources build engagement; excessive job demands lead to burnout.',
    explanation:
      'Balancing high job demands with strong job resources prevents burnout and sustains engagement.',
  },
  {
    id: 'exp-t8-2',
    cardId: 't8-8',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 8 (Bold Term)',
    targetTerm: 'Implicit Bias & Inclusive HR Practices',
    prompt:
      'Explain in your own words: What is implicit bias, and how can HR reduce its impact?',
    reviewerAnswer:
      'Implicit (unconscious) bias is an automatic attitude or stereotype affecting decisions (hiring, appraisals, promotions) without the person being aware of it. Countermeasures include structured interviews, blind resume screening, diverse interview panels, clear rating criteria, and bias-awareness training.',
    acceptedKeywords: [
      'unconscious',
      'automatic',
      'stereotype',
      'without being aware',
      'unaware',
      'structured',
      'blind resume',
      'diverse',
      'rating criteria',
      'bias training',
      'criteria-based',
    ],
    coreConcepts: [
      'Automatic attitude or stereotype affecting hiring, appraisals, or promotions without conscious awareness',
      'Reduced via structured interviews, blind resume screening, diverse panels, clear criteria, and bias training',
    ],
    detailConcepts: [
      'Connects to Topic 2 (selection) and Topic 4 (rater errors such as similarity bias and halo effect)',
      'Structured, criteria-based processes replace subjective gut-feel decisions',
    ],
    keyPoint: 'Structured, criteria-based processes reduce the effect of implicit bias.',
    explanation:
      'Standardizing evaluation rubrics and removing demographic cues keeps hiring and appraisals fair.',
  },
  {
    id: 'exp-t8-3',
    cardId: 't8-10',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 10 (Bold Term)',
    targetTerm: 'People Analytics & Algorithmic Bias',
    prompt:
      'Explain in your own words: What are the three levels of people analytics, and what is its biggest risk?',
    reviewerAnswer:
      'Descriptive analytics shows what happened, predictive shows what is likely to happen, and prescriptive shows what action to take. Its big risk is algorithmic bias—an algorithm trained on biased past decisions repeats and amplifies that bias at scale—plus employee privacy.',
    acceptedKeywords: [
      'descriptive',
      'predictive',
      'prescriptive',
      'what happened',
      'likely to happen',
      'what action',
      'algorithmic bias',
      'bias',
      'amplify',
      'amplifies',
      'privacy',
    ],
    coreConcepts: [
      'Descriptive (what happened), Predictive (what is likely to happen), and Prescriptive (what action to take)',
      'Risk: algorithmic bias (repeating/amplifying biased past decisions at scale) and employee privacy',
    ],
    detailConcepts: [
      'Uses workforce data and statistical analysis for evidence-based HR decisions',
      'Must respect employee privacy alongside RA 10173 (Data Privacy Act)',
    ],
    keyPoint:
      'People analytics supports evidence-based decisions, but algorithms can repeat human bias at scale.',
    explanation:
      'Distinguish Descriptive → Predictive → Prescriptive, and watch for algorithmic bias and privacy.',
  },
  {
    id: 'exp-t8-4',
    cardId: 't8-16',
    deckId: 'topic-8-engagement-culture-future',
    topicLabel: 'Topic 8 · Item 16 (Bold Term)',
    targetTerm: 'Employer Branding & Employee Value Proposition (EVP)',
    prompt:
      'Explain in your own words: How do EVP and employer branding relate, and what happens if the EVP doesn’t match reality?',
    reviewerAnswer:
      'The EVP is the full set of rewards, benefits, culture, and opportunities an employer offers in return for an employee’s skills and effort; employer branding is how the organization is seen as a place to work outside and inside. If the EVP does not match reality, it breaks the psychological contract.',
    acceptedKeywords: [
      'rewards',
      'offers',
      'offer',
      'seen',
      'reputation',
      'place to work',
      'reality',
      'psychological contract',
      'breaks',
      'retention',
      'attracts',
    ],
    coreConcepts: [
      'EVP = full set of rewards, benefits, culture, and opportunities offered for skills and effort; Employer branding = how the org is seen outside and inside',
      'EVP must match reality—unkept workplace promises break the psychological contract',
    ],
    detailConcepts: [
      'A strong EVP attracts better applicants, lowers hiring costs, and improves retention',
      'Links directly to Item 5 (psychological contract breach)',
    ],
    keyPoint:
      'The EVP is what the employer offers in return for an employee’s work; employer branding is how that offer is seen outside.',
    explanation:
      'EVP is the actual offer; employer branding is the perception/reputation of that offer.',
  },
];
