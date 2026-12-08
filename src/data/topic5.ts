import { Deck, ReviewCard } from '../types/reviewer';

export interface PdfItemInput {
  itemNumber: number;
  tag: string;
  question: string;
  answer: string;
  keyPoint: string;
  details: string;
  distractors: [string, string, string];
  boldTerms?: string[];
  greenMemorize?: string[];
}

const GREEN_PATTERN =
  /(?:RA\s+\d+|PD\s+\d+|Arts?\.?\s+\d+(?:–\d+)?(?:\([a-z]\))?(?:\s*\[\d+(?:-[A-Z])?(?:\([a-z]\))?\])?|DO\s+\d+-\d+|DOLE\s+Department\s+Order\s+No\.\s+\d+,\s+Series\s+of\s+\d+|₱[\d,]+(?:\s*(?:per\s+year|each|nominal\s+damages))?|\d+(?:\.\d+)?%|\b\d+\s+(?:days?|calendar\s+days?|months?|years?|hours?|consecutive\s+hours?|deliveries|employees)\b|10:00\s+PM\s+to\s+6:00\s+AM|December\s+24|January\s+2025|December\s+2026|1\/12|½|1\/2|22\.5\s+days)/gi;

export function extractGreenTerms(text: string): string[] {
  const matches = text.match(GREEN_PATTERN) ?? [];
  return Array.from(new Set(matches.map((m) => m.trim())));
}

export function createPdfCard(prefix: string, item: PdfItemInput): ReviewCard {
  const combined = `${item.answer} ${item.keyPoint} ${item.details}`;
  const greenMemorize =
    item.greenMemorize && item.greenMemorize.length > 0
      ? item.greenMemorize
      : extractGreenTerms(combined);

  return {
    id: `${prefix}-${item.itemNumber}`,
    tag: item.tag,
    question: item.question,
    answer: item.answer,
    hint: `Key point: ${item.keyPoint}`,
    keyPoint: item.keyPoint,
    greenMemorize: greenMemorize.slice(0, 6),
    boldTerms: item.boldTerms,
    explanation: item.details,
    options: [item.answer, ...item.distractors],
    mastery: 'new',
    bookmarked: false,
    reviewCount: 0,
    correctCount: 0,
  };
}

export const TOPIC_5_DECK: Deck = {
  id: 'topic-5-compensation-benefits',
  title: 'Topic 5: Compensation and Benefits Administration',
  description:
    '20 items covering total rewards, base & variable pay, SSS/GSIS, PhilHealth, Pag-IBIG, 13th month pay, SIL, premium pays, statutory leaves, job evaluation, equity, pay structures, rest days, facilities vs. supplements, wage distortion, retirement pay, and Expectancy Theory.',
  category: 'Topic 5 · 20 Items',
  createdAt: '2026-12-08T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
  cards: [
    createPdfCard('t5', {
      itemNumber: 1,
      tag: 'Item 1 · Total Rewards',
      question:
        'How does Total Rewards differ from Total Compensation?',
      answer:
        'Total compensation covers base pay, variable pay, and benefits, while total rewards adds non-financial rewards such as recognition, career growth, work-life balance, and a good work environment.',
      keyPoint: 'Total rewards = base pay + variable pay + benefits + non-financial rewards.',
      details:
        'Financial rewards consist of direct pay (money received) and indirect benefits (such as insurance and leave). Non-financial rewards cost the employer little but strongly affect engagement and retention.',
      distractors: [
        'Total compensation includes only base pay, while total rewards adds statutory benefits like SSS and PhilHealth.',
        'Total rewards excludes benefits and counts only cash bonuses and commissions.',
        'Total compensation refers to non-financial perks, while total rewards refers strictly to hourly wages.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 2,
      tag: 'Item 2 · Base Pay',
      question:
        'How is minimum wage set in the Philippines, and what is the difference between a wage and a salary?',
      answer:
        'Minimum wage is set regionally by the Regional Tripartite Wages and Productivity Boards (RTWPBs) under RA 6727; a wage is hourly or daily pay (common for rank-and-file), while a salary is a fixed monthly or semi-monthly amount.',
      keyPoint: 'Minimum wage in the Philippines is regional, set by the RTWPBs, not one national rate.',
      details:
        'Base pay is the fixed amount paid for doing the job before any bonus or allowance. It cannot go below the regional minimum wage under RA 6727 (Wage Rationalization Act) and is the basis for computing 13th month pay, overtime, and most statutory benefits.',
      distractors: [
        'Minimum wage is a single national rate set by Congress; a wage is monthly pay while a salary is hourly pay.',
        'Minimum wage is set per company by the BLR; a wage includes bonuses while a salary excludes 13th month pay.',
        'Minimum wage is set by the NLRC; wages apply only to managerial employees and salaries apply to rank-and-file.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 3,
      tag: 'Item 3 · Variable Pay',
      question:
        'What is variable pay, and how does its purpose differ from base pay?',
      answer:
        'Variable pay is non-guaranteed pay that changes with performance or results (such as bonuses, commissions, incentives, profit-sharing, and gain-sharing); base pay rewards the job, whereas variable pay rewards results.',
      keyPoint: 'Base pay rewards the job; variable pay rewards results.',
      details:
        'Individual incentives reward one person (e.g., sales commission), while group incentives reward a team (e.g., gain-sharing on cost savings). Variable pay links pay to performance and supports Goal-Setting Theory from Topic 4.',
      distractors: [
        'Variable pay is guaranteed fixed pay required under RA 6727 for overtime and rest day work.',
        'Variable pay rewards tenure and seniority only, whereas base pay changes daily based on sales.',
        'Variable pay consists solely of indirect statutory benefits like PhilHealth and Pag-IBIG.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 4,
      tag: 'Item 4 · Benefits',
      question:
        'What distinguishes statutory benefits from voluntary benefits, and what is the non-diminution of benefits rule?',
      answer:
        'Statutory benefits are required by law regardless of company policy, while voluntary benefits (e.g., HMO, rice allowance) are given by choice—but once established regularly and deliberately over a long time, they cannot be withdrawn (Art. 100, Labor Code).',
      keyPoint:
        'Statutory benefits are required by law; voluntary benefits, once established by long practice, cannot be removed (non-diminution of benefits).',
      details:
        'Benefits are indirect compensation given in forms other than direct pay. Examples of voluntary company-provided benefits include HMO coverage, rice allowance, life insurance, or extra leave.',
      distractors: [
        'Statutory benefits can be waived by employee agreement, while voluntary benefits expire every December 24.',
        'Voluntary benefits are always deducted from wages as facilities, while statutory benefits are optional.',
        'Under Art. 100, employers may freely withdraw any company-provided allowance at any time with 5 days’ notice.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 5,
      tag: 'Item 5 · SSS & GSIS',
      question:
        'Who does SSS cover under RA 11199, what is the contribution rate since January 2025, and what is its public-sector counterpart?',
      answer:
        'SSS covers private-sector workers at 15% of the Monthly Salary Credit (10% employer, 5% employee, max MSC ₱35,000); GSIS (Government Service Insurance System) is the counterpart for government employees.',
      keyPoint:
        'SSS = social insurance for private employees; contributions are shared, with the employer paying the larger share. GSIS covers government employees, not private workers.',
      details:
        'Governed by RA 11199 (Social Security Act of 2018), SSS pays benefits for sickness, maternity, disability, retirement, death, funeral, and unemployment. The employer also pays a small Employees’ Compensation (EC) contribution.',
      distractors: [
        'SSS covers government employees at 2% employer and 2% employee capped at ₱10,000; GSIS covers private workers.',
        'SSS is 15% split equally 7.5% employer and 7.5% employee with a max MSC of ₱90,000.',
        'SSS provides housing loans only, while GSIS provides universal health insurance for all Filipinos.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 6,
      tag: 'Item 6 · PhilHealth',
      question:
        'Under what law does PhilHealth operate, who is covered, and how are premiums shared?',
      answer:
        'PhilHealth operates under RA 11223 (Universal Health Care Act), automatically covers every Filipino, and its premium is a percentage of monthly basic salary shared equally (50/50) by employer and employee.',
      keyPoint: 'PhilHealth = health insurance; premiums are shared equally by employer and employee.',
      details:
        'PhilHealth (Philippine Health Insurance Corporation) runs the national health insurance program and pays part of hospitalization, outpatient, and other medical costs.',
      distractors: [
        'PhilHealth operates under RA 9679, covers only private rank-and-file workers, and is paid 100% by the employer.',
        'PhilHealth operates under PD 851, and premiums are split 10% employer and 5% employee.',
        'PhilHealth operates under RA 11199, and only employees with at least 1 year of service are covered.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 7,
      tag: 'Item 7 · Pag-IBIG (HDMF)',
      question:
        'What is the purpose of Pag-IBIG Fund (HDMF) under RA 9679, and what is the contribution cap?',
      answer:
        'Pag-IBIG is a national savings and housing finance program (for housing, multi-purpose, and calamity loans) where employee and employer each contribute 2% of monthly fund salary capped at ₱10,000 (₱200 each per month max).',
      keyPoint: 'Pag-IBIG = savings + housing loans, not insurance.',
      details:
        'Savings are returned with dividends at retirement or after 20 years of membership.',
      distractors: [
        'Pag-IBIG is a private health insurance program where premiums are 15% of MSC capped at ₱35,000.',
        'Pag-IBIG is mandatory unemployment insurance where only the employer contributes 2% up to ₱200.',
        'Pag-IBIG savings are forfeited if not used within 5 years and cannot be borrowed against.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 8,
      tag: 'Item 8 · 13th Month Pay',
      question:
        'Under PD 851, how is 13th month pay computed, who is covered, when is it due, and what is its tax-exempt limit?',
      answer:
        'It equals at least 1/12 of total basic salary earned in the calendar year, covers all rank-and-file employees who worked at least 1 month, is due on or before December 24, and is tax-exempt (with other benefits) up to ₱90,000 per year.',
      keyPoint: '13th month pay = total basic salary for the year ÷ 12, paid on or before December 24.',
      details:
        'Computed on basic salary only—overtime, night shift differential, holiday pay, and allowances are excluded unless company policy says otherwise.',
      distractors: [
        'It equals 1/12 of gross pay including overtime and allowances, due on December 31, and tax-exempt up to ₱50,000.',
        'It covers only regular employees with 1 year of service and is computed as 22.5 days of salary.',
        'It equals 1/10 of basic salary and is paid only to managerial employees on or before December 24.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 9,
      tag: 'Item 9 · Service Incentive Leave',
      question:
        'Who is entitled to Service Incentive Leave (SIL), how many days is it, and what happens if it goes unused?',
      answer:
        'Employees who have rendered at least 1 year of service get 5 days of paid leave a year (for vacation or sick leave), and unused SIL must be converted to cash at year-end; establishments with fewer than 10 employees are exempt.',
      keyPoint: 'SIL = 5 days paid leave after 1 year of service; unused SIL is converted to cash.',
      details:
        'Also not required for employees who already enjoy at least five days of paid vacation leave.',
      distractors: [
        'SIL gives 15 days paid leave upon hiring, and unused days are forfeited at year-end.',
        'SIL gives 7 days paid leave after 6 months of service and applies even to firms with 3 employees.',
        'SIL may only be used for sick leave and cannot be converted to cash.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 10,
      tag: 'Item 10 · Premium Pays',
      question:
        'What are the four statutory premium pay rates (ordinary OT, rest day/holiday OT, night shift differential, and regular holiday worked)?',
      answer:
        'Ordinary overtime: +25%; rest day/holiday overtime: +30%; night shift differential (10:00 PM to 6:00 AM): +10%; regular holiday: 100% if unworked, 200% if worked.',
      keyPoint:
        'Know the four premium rates: OT +25%, rest day/holiday OT +30%, night shift +10%, regular holiday worked = 200%.',
      details:
        'Normal hours of work are 8 hours a day. A special non-working day follows "no work, no pay" (unless company policy says otherwise) and pays at least +30% if worked.',
      distractors: [
        'Ordinary OT +30%, rest day/holiday OT +25%, night shift (9:00 PM–5:00 AM) +15%, regular holiday worked = 130%.',
        'Ordinary OT +10%, rest day/holiday OT +25%, night shift +20%, regular holiday worked = 150%.',
        'Ordinary OT +25%, rest day/holiday OT +50%, night shift (10:00 PM–6:00 AM) +25%, special non-working day = 200%.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 11,
      tag: 'Item 11 · Maternity Leave',
      question:
        'Under the Expanded Maternity Leave Law (RA 11210), how many paid leave days are granted for live childbirth, solo parents, and miscarriage?',
      answer:
        '105 days with full pay for live childbirth (+15 more days for a solo parent = 120 days), and 60 days with full pay for miscarriage or emergency termination of pregnancy.',
      keyPoint: 'Maternity leave = 105 days (120 for solo parents), 60 days for miscarriage.',
      details:
        'Applies regardless of civil status or legitimacy of the child. Includes an option to extend by 30 days without pay, and the mother may transfer up to 7 days to the child’s father or an alternate caregiver.',
      distractors: [
        '60 days for live childbirth, 75 days for solo parents, and 30 days for miscarriage.',
        '105 days only for married employees, 120 days for miscarriage, and up to 14 days transferable.',
        '90 days for live childbirth, +10 days for solo parents, and 45 days for miscarriage.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 12,
      tag: 'Item 12 · Paternity Leave',
      question:
        'Who qualifies for Paternity Leave under RA 8187, and how many days and deliveries are covered as of December 2026?',
      answer:
        'A married male employee gets 7 days of paid leave for each of the first 4 deliveries of his legitimate spouse with whom he lives (expandable up to 14 days with 7 transferred days from the mother under RA 11210).',
      keyPoint: 'Paternity leave = 7 days with full pay, first 4 deliveries, married fathers only.',
      details:
        'Bills to extend paternity leave (to 15, 30, or 105 days) are pending in Congress but are not yet law as of December 2026.',
      distractors: [
        'All male employees regardless of marital status get 15 days for unlimited deliveries.',
        'Married male employees get 30 days of paid leave for the first 2 deliveries under RA 8187.',
        'Married male employees get 7 days for the first 4 deliveries, and cannot receive transferred days from the mother.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 13,
      tag: 'Item 13 · Job Evaluation',
      question:
        'What is job evaluation, and which method is the most widely used and most objective?',
      answer:
        'Job evaluation is the systematic process of deciding how much each job is worth compared with other jobs in the organization (evaluating the job, not the person); the point-factor method is the most widely used and most objective.',
      keyPoint: 'Job evaluation sets internal pay fairness; the point-factor method uses compensable factors.',
      details:
        'The four methods are: Job ranking (simplest, subjective), Job classification (predefined grades, common in government), Point-factor method (points for skill, effort, responsibility, working conditions), and Factor comparison (benchmark jobs).',
      distractors: [
        'Job evaluation measures an individual employee’s annual sales performance; job ranking is the most objective.',
        'Job evaluation sets external market wages using salary surveys; factor comparison is the simplest method.',
        'Job evaluation rates employee personality traits; job classification awards points for working conditions.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 14,
      tag: 'Item 14 · Pay Equity',
      question:
        'What is the difference between internal equity and external equity, and what does Adams’ Equity Theory state?',
      answer:
        'Internal equity compares pay across jobs inside the organization, whereas external equity compares pay with other employers (via salary survey); Adams’ Equity Theory states employees compare their outcome-to-input ratio against a comparison person.',
      keyPoint: 'Pay satisfaction depends more on perceived fairness than on the amount itself (Adams’ Equity Theory).',
      details:
        'When employees perceive an imbalance in outcomes (pay, recognition) versus inputs (effort, skills), they act to restore fairness by lowering effort, asking for a raise, or leaving.',
      distractors: [
        'Internal equity uses salary surveys, while external equity compares only base pay against minimum wage.',
        'Adams’ Equity Theory states that motivation equals Expectancy × Instrumentality × Valence.',
        'Pay satisfaction depends strictly on the absolute peso amount rather than comparison with others.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 15,
      tag: 'Item 15 · Pay Structures',
      question:
        'What are pay grades, broadbanding, and a compa-ratio?',
      answer:
        'Pay grades group jobs of similar value into salary ranges (min, midpoint, max); broadbanding combines many narrow grades into a few wide bands for flexibility; compa-ratio = employee’s pay ÷ midpoint (1.00 = at midpoint).',
      keyPoint: 'Pay grades turn job evaluation results into actual salary ranges.',
      details:
        'A pay structure keeps pay consistent and controls cost while allowing increases for experience or performance.',
      distractors: [
        'Broadbanding splits one salary range into 20 narrow grades; compa-ratio = midpoint ÷ minimum wage.',
        'Pay grades eliminate salary ranges so every employee receives the exact same flat rate.',
        'A compa-ratio of 1.00 means the employee is paid below the minimum of the grade.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 16,
      tag: 'Item 16 · Rest Day',
      question:
        'What is an employee’s statutory rest day entitlement, and how is rest day work paid?',
      answer:
        'Every employee is entitled to a rest day of at least 24 consecutive hours after every 6 consecutive normal workdays, and work on a rest day is paid at least +30% more than the regular daily rate.',
      keyPoint: 'Rest day = 24 consecutive hours after every 6 workdays; rest day work = +30%.',
      details:
        'The employer schedules the rest day but must respect the employee’s preference when based on religious grounds. Employers may require rest day work only in specific cases like emergencies or to prevent serious loss.',
      distractors: [
        '48 consecutive hours after every 5 workdays, with rest day work paid at +25%.',
        '24 consecutive hours after every 7 workdays, with rest day work paid at +10%.',
        '12 consecutive hours after every 6 workdays, and religious preference is entirely optional for the employer.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 17,
      tag: 'Item 17 · Facilities vs Supplements',
      question:
        'How do facilities differ from supplements regarding wage deductions?',
      answer:
        'Facilities are items necessary for the employee’s and family’s existence (board, lodging, utilities) and their fair value may be deducted from wages under strict conditions; supplements are extra benefits (or items mainly benefiting the employer) and may NOT be deducted.',
      keyPoint: 'Facilities can be deducted from wages (with conditions); supplements cannot.',
      details:
        'Facilities may be deducted only if customarily furnished, voluntarily accepted by the employee in writing, and charged at fair and reasonable value. Test: if an item mainly benefits the employer (e.g., meals for a worker who must stay on site), it is a supplement.',
      distractors: [
        'Supplements may be deducted freely from wages, while facilities require a DOLE court order to deduct.',
        'Both facilities and supplements may be deducted from wages without written employee consent.',
        'Meals provided so a worker stays on site for the employer’s benefit are classified as deductible facilities.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 18,
      tag: 'Item 18 · Wage Distortion',
      question:
        'What is wage distortion, how is it resolved, and is it a valid ground for a strike?',
      answer:
        'Wage distortion occurs when a wage increase (e.g., a new Wage Order) eliminates or severely shrinks intended pay gaps between employee groups; it is resolved through grievance/voluntary arbitration (unionized) or NCMB conciliation/NLRC (non-unionized), and is NEVER a valid ground for a strike.',
      keyPoint:
        'Wage distortion = a wage increase erases the pay gap between groups; it is resolved through grievance or conciliation, never by strike.',
      details:
        'Example: a minimum wage increase brings new hires’ pay almost equal to that of senior workers.',
      distractors: [
        'Wage distortion happens when an employer fails to pay 13th month pay and is a valid ground for an immediate strike.',
        'Wage distortion is resolved solely by the BLR through a certification election.',
        'Wage distortion means paying an employee below minimum wage, which allows a 15-day strike cooling-off period.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 19,
      tag: 'Item 19 · Retirement Pay',
      question:
        'Under RA 7641 (Retirement Pay Law), what are the retirement ages, service requirement, and exact retirement pay formula?',
      answer:
        'Optional retirement is at age 60 (with at least 5 years of service) and compulsory at age 65; retirement pay is at least 1/2 month salary per year of service, where 1/2 month = 22.5 days (15 days salary + 2.5 days 13th month + 5 days SIL).',
      keyPoint: 'Retirement pay = ½ month per year of service, where ½ month = 22.5 days (RA 7641).',
      details:
        'Applies when an employee retires with no company retirement plan.',
      distractors: [
        'Optional at age 55 with 1 year of service, compulsory at 60, and 1/2 month equals 15 days per year.',
        'Optional at age 60 with 10 years of service, compulsory at 70, and 1/2 month equals 30 days per year.',
        'Payable only at age 65 at 1 month salary per year of service, excluding 13th month pay and SIL.',
      ],
    }),
    createPdfCard('t5', {
      itemNumber: 20,
      tag: 'Item 20 · Expectancy Theory',
      question:
        'What are the three multiplicative components of Victor Vroom’s Expectancy Theory, and how does merit pay differ from a bonus?',
      answer:
        'Motivation = Expectancy (effort → performance) × Instrumentality (performance → reward) × Valence (value of reward); merit pay permanently increases base pay, whereas a bonus is a one-time payment.',
      keyPoint: 'Vroom’s Expectancy Theory: Motivation = Expectancy × Instrumentality × Valence.',
      details:
        'If any one of the three beliefs is zero, motivation is zero—which is why pay-for-performance fails when targets are unreachable, rewards are unclear, or rewards are not valued.',
      distractors: [
        'Motivation = Hygiene + Equity + Affiliation; merit pay is a one-time payment while a bonus permanently raises base pay.',
        'Motivation = Expectancy + Instrumentality + Valence (additive); if one is zero, motivation stays positive.',
        'Motivation = Vigor × Dedication × Absorption; both merit pay and bonuses permanently raise base pay.',
      ],
    }),
  ],
};
