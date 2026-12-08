import { Deck } from '../types/reviewer';
import { createPdfCard } from './topic5';

export const TOPIC_8_DECK: Deck = {
  id: 'topic-8-engagement-culture-future',
  title: 'Topic 8: Engagement, Culture & Future of Work',
  description:
    '20 items covering engagement (Schaufeli & Bakker), JD-R model, Schein’s culture levels, psychological contract, DEI, PH anti-discrimination laws, implicit bias, HRIS & Data Privacy Act, people analytics, Telecommuting Act, gig economy four-fold test, FWAs, HR ethics, Ulrich’s 4 roles, EVP, turnover, mental health, OSH, and Lewin’s change model.',
  category: 'Topic 8 · 20 Items',
  createdAt: '2026-12-08T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
  cards: [
    createPdfCard('t8', {
      itemNumber: 1,
      tag: 'Item 1 · Employee Engagement',
      question:
        'How do Schaufeli and Bakker define employee engagement, and what are its three dimensions?',
      answer:
        'A positive, fulfilling, work-related state of mind marked by Vigor (high energy/effort), Dedication (significance, enthusiasm, pride), and Absorption (full concentration, happily engrossed).',
      keyPoint: 'Engagement = vigor + dedication + absorption.',
      details:
        'Engaged employees give discretionary effort—they do more than the minimum required.',
      distractors: [
        'Expectancy, Instrumentality, and Valence (Victor Vroom).',
        'Artifacts, Espoused values, and Basic underlying assumptions (Edgar Schein).',
        'Affective, Continuance, and Normative attachment (Meyer and Allen).',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 2,
      tag: 'Item 2 · Engagement vs Satisfaction vs Commitment',
      question:
        'How do job satisfaction, organizational commitment (Meyer & Allen), and engagement differ?',
      answer:
        'Job satisfaction is a positive feeling about one’s job (can still be passive); organizational commitment is attachment and intention to stay (affective: want to, continuance: need to, normative: ought to); engagement is active energy and involvement in the work itself.',
      keyPoint:
        'Satisfaction = feeling good; commitment = wanting to stay; engagement = actively investing energy in the work.',
      details:
        'Meyer and Allen’s three commitment types are affective (want to stay), continuance (need to stay), and normative (feel they ought to stay).',
      distractors: [
        'Job satisfaction means active discretionary effort, while engagement means passive contentment.',
        'Continuance commitment means wanting to stay out of emotional loyalty; affective means needing to stay.',
        'All three terms are identical synonyms under Philippine labor law.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 3,
      tag: 'Item 3 · JD-R Model',
      question:
        'What does the Job Demands-Resources (JD-R) model explain about engagement and burnout?',
      answer:
        'Job demands (workload, time pressure, emotional strain) drain energy and lead to burnout (exhaustion, cynicism, reduced effectiveness), whereas job resources (support, autonomy, feedback, growth opportunities) build engagement.',
      keyPoint: 'Job resources build engagement; excessive job demands lead to burnout.',
      details:
        'Other common drivers include meaningful work, a good relationship with the immediate supervisor, recognition, fairness, and career growth.',
      distractors: [
        'Excessive job demands automatically build higher engagement, while autonomy causes burnout.',
        'Burnout consists of vigor, dedication, and absorption.',
        'Job resources only refer to base salary and 13th month pay.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 4,
      tag: 'Item 4 · Organizational Culture',
      question:
        'What is organizational culture, and what are Edgar Schein’s three levels of culture?',
      answer:
        'Organizational culture is the set of shared values, beliefs, norms, and unwritten rules shaping "how things are done here"; Schein’s three levels are: 1. Artifacts (visible/audible: dress code, office layout, rituals, logos), 2. Espoused values (mission, vision, stated values), and 3. Basic underlying assumptions (deep, taken-for-granted beliefs).',
      keyPoint:
        'Schein’s three levels of culture: artifacts, espoused values, basic underlying assumptions.',
      details:
        'Culture is one of the strongest drivers of engagement—good HR policies fail if the culture is toxic or contradicts them.',
      distractors: [
        '1. Unfreeze, 2. Change, 3. Refreeze.',
        '1. Policies, 2. Salaries, 3. Union contracts.',
        '1. Selection, 2. Wages, 3. Dismissal, 4. Control.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 5,
      tag: 'Item 5 · Psychological Contract',
      question:
        'What is the psychological contract (Denise Rousseau), and how do relational vs. transactional contracts differ?',
      answer:
        'It is the unwritten set of mutual expectations between employee and employer about what each owes the other; relational contracts are long-term (loyalty and security for commitment), whereas transactional contracts are short-term (specific work for pay).',
      keyPoint:
        'The psychological contract is unwritten; a perceived breach damages trust and engagement.',
      details:
        'A breach (perceived broken promise) lowers trust, engagement, and commitment, and can lead to resignation. Gig and remote work are shifting many contracts from relational to transactional.',
      distractors: [
        'It is a notarized CBA registered with the BLR for a 5-year representation term.',
        'Transactional contracts are long-term loyalty pledges, while relational contracts are one-off gig tasks.',
        'A breach of the psychological contract carries ₱30,000 nominal damages under Agabon.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 6,
      tag: 'Item 6 · DEI',
      question:
        'How do Diversity, Equity, and Inclusion (DEI)—and Equality vs. Equity—differ?',
      answer:
        'Diversity is the presence of workforce differences (age, gender, ethnicity, religion, disability, background); Equity is fair treatment and access accounting for different starting points (vs. Equality, which gives everyone the same); Inclusion is a culture where everyone feels respected, valued, and belongs.',
      keyPoint: 'Diversity = the mix; equity = fair access; inclusion = making the mix feel they belong.',
      details:
        'Diversity without inclusion does not produce the benefits of diversity.',
      distractors: [
        'Equality accounts for different starting points, whereas equity gives every person identical treatment.',
        'Diversity alone guarantees belonging without needing an inclusive culture.',
        'Inclusion refers strictly to hiring quotas regardless of workplace respect.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 7,
      tag: 'Item 7 · PH Workplace Protection Laws',
      question:
        'Match these Philippine protection laws to their coverage: RA 10911, RA 7277, RA 9710, RA 7877/11313, and RA 11861.',
      answer:
        'RA 10911: Anti-Age Discrimination in Employment Act (2016); RA 7277: Magna Carta for Disabled Persons (PWDs); RA 9710: Magna Carta of Women (up to 2 months special leave with full pay after gynecological surgery); RA 7877 & RA 11313: Anti-Sexual Harassment & Safe Spaces Acts; RA 11861: Expanded Solo Parents Welfare Act (7 days parental leave/year).',
      keyPoint:
        'Know the laws: RA 10911 (age), RA 7277 (PWDs), RA 9710 (women), RA 7877 and RA 11313 (sexual harassment).',
      details:
        'RA 10911 also prohibits age limits in job ads; RA 11313 covers gender-based harassment in the workplace and online.',
      distractors: [
        'RA 10911 (mental health), RA 7277 (telecommuting), RA 9710 (paternity leave), RA 11861 (retirement pay).',
        'RA 9710 grants 7 days leave for solo parents, while RA 11861 grants 2 months gynecological leave.',
        'RA 7877 covers age discrimination in job ads, while RA 10911 covers online sexual harassment.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 8,
      tag: 'Item 8 · Implicit Bias',
      question:
        'What is implicit (unconscious) bias, and what HR practices counter it?',
      answer:
        'Implicit bias is an automatic attitude or stereotype affecting decisions without awareness (entering hiring, appraisals, promotions); countermeasures include structured interviews, blind resume screening (removing names, photos, age), diverse interview panels, clear rating criteria, and bias-awareness training.',
      keyPoint: 'Structured, criteria-based processes reduce the effect of implicit bias.',
      details:
        'Links back to Topic 2 (selection) and Topic 4 (rater errors such as similarity bias and halo effect).',
      distractors: [
        'Implicit bias is deliberate, overt refusal to hire protected groups; unstructured interviews counter it best.',
        'Including candidate photos, age, and full names on resumes eliminates implicit bias.',
        'Solo subjective interviews without rating rubrics prevent similarity and halo biases.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 9,
      tag: 'Item 9 · HRIS & Data Privacy',
      question:
        'What is an HRIS, what are its benefits, and what Philippine law governs employee data stored in it?',
      answer:
        'A Human Resource Information System (HRIS) is software storing and managing employee data and HR processes (records, payroll, timekeeping, leave, benefits, performance), bringing fewer manual errors, faster processing, self-service, and decision data—and must comply with the Data Privacy Act of 2012 (RA 10173).',
      keyPoint:
        'HRIS = the system for HR administration; it must comply with the Data Privacy Act (RA 10173).',
      details:
        'Protecting employee personal data is a legal requirement under RA 10173.',
      distractors: [
        'HRIS is a union bargaining portal governed by RA 9481.',
        'Employee data inside an internal HRIS is exempt from the Data Privacy Act (RA 10173).',
        'HRIS only handles recruitment ads and cannot process payroll or leave.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 10,
      tag: 'Item 10 · People Analytics',
      question:
        'What are the three types of people analytics (descriptive, predictive, prescriptive), and what is its key risk?',
      answer:
        'Descriptive: what happened (e.g., last year’s turnover rate); Predictive: what is likely to happen (e.g., attrition risk); Prescriptive: what action to take (e.g., which retention program to offer). Key risk: algorithmic bias (repeating/amplifying biased past decisions at scale) and privacy concerns.',
      keyPoint:
        'People analytics supports evidence-based decisions, but algorithms can repeat human bias at scale.',
      details:
        'Analytics uses workforce data and statistical analysis to improve HR decisions while respecting employee privacy.',
      distractors: [
        'Descriptive predicts future attrition, predictive reports last year’s turnover, and prescriptive eliminates privacy laws.',
        'Algorithms trained on past human decisions are guaranteed to be completely bias-free.',
        'People analytics replaces all HR judgment with automated dismissals.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 11,
      tag: 'Item 11 · Telecommuting Act',
      question:
        'Under the Telecommuting Act of 2018 (RA 11165), is telecommuting mandatory, and what treatment must telecommuters receive?',
      answer:
        'Telecommuting (working from an alternative place like home using telecommunication/computer technology) is VOLUNTARY and based on employer-employee agreement, and telecommuters must receive fair treatment: the same pay, benefits, workload, training, and career opportunities as comparable on-site workers.',
      keyPoint:
        'RA 11165: telecommuting is voluntary, and telecommuters get the same rights and benefits as on-site workers.',
      details:
        'Hybrid work combines on-site and remote days.',
      distractors: [
        'Telecommuting is mandatory for all office workers, and employers may reduce base pay by 20% for remote days.',
        'Telecommuters are treated as independent contractors with no statutory benefits under RA 11165.',
        'Employers may unilaterally force telecommuting without employee agreement and exclude remote staff from training.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 12,
      tag: 'Item 12 · Gig Economy & Four-Fold Test',
      question:
        'What is the gig economy, and what four elements make up the four-fold test for an employer-employee relationship?',
      answer:
        'The gig economy is a labor market of short-term, task-based, or freelance work via digital platforms (often treated as independent contractors lacking statutory benefits); the four-fold test checks: (1) selection and engagement, (2) payment of wages, (3) power of dismissal, and (4) power of control over how work is done (the most important).',
      keyPoint: 'Four-fold test: selection, wages, dismissal, and control (the most important).',
      details:
        'The control test—whether the employer controls not just the result but the means and methods of doing the work—is the most decisive element.',
      distractors: [
        'Payment of wages is the most important factor; power of control is irrelevant.',
        '1. Registration with BLR, 2. 6-month probation, 3. 13th month pay, 4. SIL.',
        'All digital platform workers automatically qualify as managerial employees.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 13,
      tag: 'Item 13 · Flexible Work Arrangements',
      question:
        'What are Flexible Work Arrangements (FWAs), and what are five examples?',
      answer:
        'FWAs are voluntary, agreed alternative schedules/setups differing from the standard 8-hour, 5- or 6-day workweek; examples include compressed workweek (e.g., 4 days × 10 hours), flexitime (flexible start/end times), reduced workdays, job sharing, and rotation of workers.',
      keyPoint:
        'Flexible work arrangements are voluntary, agreed alternatives to the standard schedule.',
      details:
        'Benefits include better work-life balance, lower commuting stress, and higher engagement and retention.',
      distractors: [
        'FWAs are unilateral schedule cuts imposed without employee agreement to bypass overtime.',
        'FWAs require every employee to work 12 hours a day for 6 days.',
        'Job sharing and flexitime are prohibited under Philippine labor standards.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 14,
      tag: 'Item 14 · Ethics in HR',
      question:
        'Why does HR face unique ethical tensions, and what principles guide HR ethics?',
      answer:
        'HR is employed by the organization yet expected to be a fair, trusted resource for employees (creating dilemmas like confidentiality vs. duty to report, cost-cutting vs. fair treatment, protecting the company vs. advocating for an employee); guiding principles are fairness, honesty, confidentiality, respect, compliance with law, and consistency.',
      keyPoint:
        'HR serves both the organization and the employees, which creates ethical tensions that require consistent, principled judgment.',
      details:
        'HR ethics applies moral principles to people management.',
      distractors: [
        'HR’s sole ethical duty is to maximize short-term cost-cutting regardless of law or fairness.',
        'HR should never maintain employee confidentiality when management asks for private medical records.',
        'Ethical consistency means waiving policies only for top-performing executives.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 15,
      tag: 'Item 15 · Ulrich’s Model & Future-Ready HR',
      question:
        'What are Dave Ulrich’s four roles of HR, and how do reskilling and upskilling differ?',
      answer:
        'Ulrich’s 4 roles: 1. Strategic partner (aligns HR with business strategy), 2. Change agent (leads transformation), 3. Administrative expert (runs efficient HR processes), 4. Employee champion (supports employees’ needs/concerns). Reskilling = learning new skills for a different role; upskilling = improving skills in the current role.',
      keyPoint:
        'Ulrich’s four HR roles: strategic partner, change agent, administrative expert, employee champion.',
      details:
        'A future-ready HR function integrates planning, capability-building, fair pay/performance, and labor relations while adapting to AI, analytics, new work setups, and changing laws.',
      distractors: [
        'Ulrich’s 4 roles are Recruiter, Payroll Clerk, Arbiter, and Union Steward.',
        'Reskilling improves skills in the current role, while upskilling prepares for an entirely different role.',
        'Administrative expert leads cultural transformation, while change agent solely processes timesheets.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 16,
      tag: 'Item 16 · Employer Branding & EVP',
      question:
        'How does Employer Branding differ from the Employee Value Proposition (EVP)?',
      answer:
        'EVP is the full set of rewards, benefits, culture, and opportunities an employer offers in exchange for skills and effort, whereas Employer Branding is how the organization is seen as a place to work by current employees and job seekers.',
      keyPoint:
        'The EVP is what the employer offers in return for an employee’s work; employer branding is how that offer is seen outside.',
      details:
        'A strong EVP attracts better applicants, lowers hiring costs, and improves retention—but it must match reality or it breaks the psychological contract.',
      distractors: [
        'Employer branding is the internal payroll budget, while EVP is strictly the company logo.',
        'EVP should exaggerate workplace perks even if reality differs, because marketing matters more than trust.',
        'Employer branding applies only to product customers, not job seekers or employees.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 17,
      tag: 'Item 17 · Turnover & Retention',
      question:
        'How is turnover rate computed, and what is the difference between functional and dysfunctional turnover?',
      answer:
        'Turnover rate = (number of separations during the period ÷ average number of employees) × 100; functional turnover is when a low performer leaves (can benefit the company), whereas dysfunctional turnover is when a high performer leaves (a loss).',
      keyPoint:
        'Turnover rate = separations ÷ average headcount × 100; losing high performers is dysfunctional turnover.',
      details:
        'Voluntary turnover = employee chooses to leave (resignation); involuntary turnover = employer ends employment (dismissal, retrenchment).',
      distractors: [
        'Turnover rate = (average headcount ÷ separations) × 100; functional turnover is losing top performers.',
        'Dysfunctional turnover benefits the company because low performers exit.',
        'Involuntary turnover means an employee resigns voluntarily for personal reasons.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 18,
      tag: 'Item 18 · Workplace Mental Health',
      question:
        'What does the Philippine Mental Health Act (RA 11036) and DOLE DO No. 208, Series of 2020 require of employers?',
      answer:
        'Employers must establish a workplace mental health policy and program (awareness, prevention, referral to treatment), must not discriminate against employees with mental health conditions, and must keep their information confidential.',
      keyPoint:
        'RA 11036 requires a workplace mental health policy, non-discrimination and confidentiality.',
      details:
        'Linked to engagement and burnout (Item 3): workload and stress management are part of a healthy workplace.',
      distractors: [
        'Employers may dismiss employees who disclose a mental health condition for loss of trust.',
        'Employers must publish employees’ psychiatric diagnoses to their immediate teams for awareness.',
        'RA 11036 applies only to hospitals and imposes no workplace policy requirement on private firms.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 19,
      tag: 'Item 19 · Occupational Safety & Health (OSH)',
      question:
        'Under the OSH Standards Law (RA 11058, 2018), what four core rights do workers have, and what must employers provide?',
      answer:
        'Workers have: (1) the right to know about workplace hazards, (2) the right to refuse unsafe work without penalty, (3) the right to report accidents, and (4) the right to free personal protective equipment (PPE); employers must have a safety officer, safety and health committee, and OSH training.',
      keyPoint:
        'RA 11058 gives workers the right to know, the right to refuse unsafe work, the right to report accidents, and the right to free PPE.',
      details:
        'Violations of RA 11058 carry administrative fines from DOLE.',
      distractors: [
        'Employers may deduct the cost of mandatory PPE as a wage facility without restriction.',
        'Workers who refuse unsafe work may be dismissed for willful disobedience without penalty protection.',
        'Only manufacturing plants with over 500 workers need a safety officer or OSH committee.',
      ],
    }),
    createPdfCard('t8', {
      itemNumber: 20,
      tag: 'Item 20 · Lewin’s Change Model',
      question:
        'What are the three steps of Kurt Lewin’s change management model, and what causes and reduces resistance to change?',
      answer:
        '1. Unfreeze (create readiness by showing why current way must change), 2. Change/move (introduce new processes/systems/behaviors with training and support), 3. Refreeze (make change stick through policies, rewards, and culture). Resistance comes from fear of loss, uncertainty, or distrust, and is reduced by communication, participation, and support.',
      keyPoint: 'Lewin’s model: unfreeze, change, refreeze.',
      details:
        'HR leads the people side of change, linking directly to Ulrich’s role of HR as change agent (Item 15).',
      distractors: [
        '1. Plan, 2. Enforce, 3. Punish; resistance is reduced by withholding information until launch day.',
        '1. Refreeze, 2. Unfreeze, 3. Terminate; HR has no role in change management.',
        '1. Artifacts, 2. Espoused values, 3. Underlying assumptions.',
      ],
    }),
  ],
};
