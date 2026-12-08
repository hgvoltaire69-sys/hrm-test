import { Deck } from '../types/reviewer';
import { createPdfCard } from './topic5';

export const TOPIC_7_DECK: Deck = {
  id: 'topic-7-grievance-discipline-dispute',
  title: 'Topic 7: Grievance Handling, Discipline & Dispute Resolution',
  description:
    '20 items covering security of tenure, just & authorized causes, separation pay, twin-notice rule, Agabon/Jaka nominal damages, preventive suspension, grievance machinery, SEnA, voluntary & compulsory arbitration, strikes, kinds of employment, probation, resignation, contracting, and prescriptive periods.',
  category: 'Topic 7 · 20 Items',
  createdAt: '2026-12-08T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
  cards: [
    createPdfCard('t7', {
      itemNumber: 1,
      tag: 'Item 1 · Security of Tenure',
      question:
        'What is security of tenure under Art. 294 [279], what two requirements make a dismissal valid, and who has the burden of proof?',
      answer:
        'Security of tenure is a regular employee’s right not to be dismissed except for a just or authorized cause and after due process; a valid dismissal requires substantive due process (valid cause) and procedural due process (proper procedure), and the employer carries the burden of proof.',
      keyPoint:
        'A valid dismissal needs both a valid cause (substantive) and the correct procedure (procedural).',
      details:
        'Guaranteed by the 1987 Constitution and Article 294 [279] of the Labor Code.',
      distractors: [
        'The employee carries the burden of proof to show innocence, and only procedural due process is required.',
        'Security of tenure allows dismissal at any time for any business preference without due process.',
        'Substantive due process means giving 5 days’ notice, while procedural due process means paying separation pay.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 2,
      tag: 'Item 2 · Just Causes',
      question:
        'What are the five just causes for termination under Article 297 [282], and is separation pay required?',
      answer:
        '1. Serious misconduct or willful disobedience; 2. Gross and habitual neglect of duties; 3. Fraud or willful breach of trust; 4. Commission of a crime against the employer, family member, or representative; 5. Other analogous causes (e.g., gross inefficiency). Separation pay is generally NOT required.',
      keyPoint: 'Just causes = employee’s fault; no separation pay is required.',
      details:
        'Just causes stem from the employee’s own fault or wrongdoing.',
      distractors: [
        'Redundancy, retrenchment, closure, labor-saving devices, and disease—all requiring 1 month/year separation pay.',
        'A single minor act of tardiness automatically counts as gross and habitual neglect requiring separation pay.',
        'Just-cause dismissal under Art. 297 [282] always requires 22.5 days of separation pay per year of service.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 3,
      tag: 'Item 3 · Willful Disobedience & Trust',
      question:
        'What are the legal tests for willful disobedience and loss of trust and confidence?',
      answer:
        'Willful disobedience requires a willful (wrongful, perverse) act against a lawful, reasonable order known to the employee and connected to duties; loss of trust and confidence applies only to positions of trust (managers or cash/property handlers like cashiers) based on clear facts, not suspicion.',
      keyPoint: 'Loss of trust and confidence applies only to employees holding positions of trust.',
      details:
        'A rank-and-file employee who does not hold a position of trust cannot be dismissed for loss of trust and confidence without a clear fiduciary role.',
      distractors: [
        'Loss of trust and confidence applies to all employees equally based on an employer’s subjective suspicion.',
        'Willful disobedience applies even if the employer’s order was unlawful and unrelated to the employee’s job.',
        'Only union officers can be dismissed for loss of trust and confidence.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 4,
      tag: 'Item 4 · Authorized Causes',
      question:
        'What are the five authorized causes for termination under Articles 298 [283] and 299 [284]?',
      answer:
        '1. Installation of labor-saving devices (automation); 2. Redundancy; 3. Retrenchment to prevent actual or expected serious losses; 4. Closure or cessation of business; 5. Disease (certified by a competent public health authority that work is prohibited or harmful).',
      keyPoint:
        'Authorized causes = business or health reasons, not the employee’s fault, and they require separation pay.',
      details:
        'Unlike just causes, authorized causes do not stem from employee misconduct.',
      distractors: [
        'Serious misconduct, willful disobedience, fraud, crime, and gross inefficiency.',
        'Resignation without notice, preventive suspension, and bargaining deadlock.',
        'Disease certified solely by the company supervisor without any public health authority certification.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 5,
      tag: 'Item 5 · Separation Pay',
      question:
        'What are the separation pay rates for authorized causes under Arts. 298–299, and how are fractions of a year treated?',
      answer:
        'Labor-saving devices and redundancy: 1 month pay per year of service (or at least 1 month); retrenchment, closure (not due to serious losses), and disease: 1/2 month pay per year of service (or at least 1 month); closure due to serious business losses: none. A fraction of at least 6 months counts as 1 whole year.',
      keyPoint:
        'Redundancy and labor-saving devices = 1 month per year; retrenchment, closure and disease = ½ month per year.',
      details:
        'Whichever is higher between the per-year computation and the 1-month minimum applies (except closure due to serious business losses, where no separation pay is required).',
      distractors: [
        'Redundancy = 1/2 month per year; retrenchment = 1 month per year; fractions under 11 months are dropped.',
        'All authorized causes pay 22.5 days per year, including closures caused by severe bankruptcy.',
        'Closure due to serious business losses requires 2 months pay per year of service.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 6,
      tag: 'Item 6 · Twin-Notice Rule',
      question:
        'What are the three steps of procedural due process for just-cause dismissal (the twin-notice rule)?',
      answer:
        '1. First notice (notice to explain) stating specific acts charged and giving at least 5 calendar days to submit a written explanation (King of Kings Transport v. Mamac, 2007); 2. Hearing or conference; 3. Second notice (notice of decision) stating grounds found.',
      keyPoint: 'Twin-notice rule = notice to explain (at least 5 days) → hearing → notice of decision.',
      details:
        'During the hearing or conference, the employee has the opportunity to explain, present evidence, and be assisted by a representative or counsel.',
      distractors: [
        '30-day advance notice to DOLE and the employee, with no hearing required.',
        'Verbal warning → 24-hour notice to explain → immediate termination without a second notice.',
        'First notice giving 2 calendar days → NCMB mediation → second notice.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 7,
      tag: 'Item 7 · Authorized-Cause Notice',
      question:
        'What procedural due process is required for dismissal based on an authorized cause?',
      answer:
        'The employer must serve a written notice to BOTH the employee and DOLE at least 30 days before the date of termination; no hearing is required because the cause is not the employee’s fault.',
      keyPoint: 'Authorized cause = 30-day written notice to the employee and to DOLE.',
      details:
        'Unlike just-cause dismissal, the twin-notice-and-hearing procedure does not apply.',
      distractors: [
        'A 5-day notice to explain plus a mandatory hearing, with no notice to DOLE.',
        'A 15-day notice to the NLRC and a secret-ballot vote by coworkers.',
        'A 60-day notice only to the employee; DOLE does not need to be notified.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 8,
      tag: 'Item 8 · Illegal & Constructive Dismissal',
      question:
        'What are the remedies for illegal dismissal under Art. 294 [279], and what is constructive dismissal?',
      answer:
        'Illegal dismissal entitles the employee to reinstatement without loss of seniority rights and full backwages (or separation pay in lieu of reinstatement if strained relations make reinstatement impossible); constructive dismissal occurs when work becomes impossible/unreasonable (e.g., demotion, big pay cut, harassment), forcing the employee to quit.',
      keyPoint:
        'Illegal dismissal = reinstatement + full backwages (or separation pay if reinstatement is no longer possible).',
      details:
        'Constructive dismissal is treated legally as illegal dismissal.',
      distractors: [
        'Illegal dismissal entitles the employee only to ₱30,000 nominal damages without backwages or reinstatement.',
        'Constructive dismissal counts as a voluntary resignation requiring the employee to pay 30 days’ damages.',
        'Backwages are capped at 3 months’ basic salary and exclude allowances and benefits.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 9,
      tag: 'Item 9 · Agabon & Jaka Nominal Damages',
      question:
        'What happens when there is a valid cause for dismissal, but the employer failed to follow procedural due process?',
      answer:
        'The dismissal remains valid, but the employer must pay nominal damages: ₱30,000 for a just-cause dismissal without due process (Agabon v. NLRC, 2004) or ₱50,000 for an authorized-cause dismissal without due process (Jaka Food Processing v. Pacot, 2005).',
      keyPoint:
        'Valid cause + no due process = dismissal upheld, but employer pays nominal damages (Agabon doctrine).',
      details:
        'Note the difference: ₱30,000 (just cause) vs. ₱50,000 (authorized cause).',
      distractors: [
        'The dismissal is automatically voided and the employer must pay full backwages and reinstatement.',
        '₱50,000 under Agabon for just cause and ₱30,000 under Jaka for authorized cause.',
        'No damages are awarded as long as the employer had a valid cause.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 10,
      tag: 'Item 10 · Discipline & Preventive Suspension',
      question:
        'What is progressive discipline, and what are the rules and maximum duration of preventive suspension?',
      answer:
        'Progressive discipline escalates penalties (verbal warning → written warning → suspension → dismissal) proportionally to the offense; preventive suspension is NOT a penalty (used only when the employee’s presence poses a serious and imminent threat during investigation) and may last up to 30 days, after which the employee must be reinstated or paid.',
      keyPoint: 'Preventive suspension is not a penalty and may not exceed 30 days.',
      details:
        'Company rules must be reasonable and known to employees, and penalties must fit the offense (proportionality).',
      distractors: [
        'Preventive suspension is a disciplinary penalty that can be extended unpaid for up to 6 months.',
        'Preventive suspension may be imposed routinely for minor absences up to 60 days unpaid.',
        'Progressive discipline requires skipping warnings and imposing dismissal on every first offense.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 11,
      tag: 'Item 11 · Grievance Machinery',
      question:
        'What is a grievance, what are the typical steps of grievance machinery, and where do unresolved grievances go?',
      answer:
        'A grievance is any dispute over interpreting/implementing the CBA or company personnel policies; typical steps go immediate supervisor → department head → grievance committee → voluntary arbitration if still unresolved.',
      keyPoint:
        'Grievance machinery is required in every CBA; unresolved grievances go to voluntary arbitration.',
      details:
        'A labor-management council (LMC) is a regular forum outside formal bargaining where workers and management discuss workplace issues to prevent disputes from escalating.',
      distractors: [
        'Grievance machinery is optional in CBAs, and unresolved grievances go directly to a certification election.',
        'Unresolved CBA grievances go straight to a strike without arbitration.',
        'A labor-management council replaces the union as the exclusive bargaining agent.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 12,
      tag: 'Item 12 · NCMB & SEnA',
      question:
        'What is conciliation-mediation, and what is the Single Entry Approach (SEnA) under RA 10396?',
      answer:
        'Conciliation-mediation is a process handled mainly by NCMB where a neutral third party helps parties reach a voluntary settlement without deciding the case; SEnA (RA 10396) is a mandatory 30-day conciliation-mediation period before most formal labor cases are filed.',
      keyPoint:
        'Conciliation-mediation helps the parties settle on their own; SEnA = 30-day mandatory conciliation before filing a case.',
      details:
        'Preventive mediation is NCMB assistance provided before a notice of strike or lockout is filed.',
      distractors: [
        'Under SEnA, the conciliator-mediator issues a final and binding judgment within 5 days.',
        'SEnA is a 60-day cooling-off period that applies only to unionized strikes.',
        'Conciliation-mediation is handled by the BLR and forces parties to accept a government wage order.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 13,
      tag: 'Item 13 · Voluntary Arbitration',
      question:
        'What is voluntary arbitration, and over what disputes do voluntary arbitrators have original and exclusive jurisdiction?',
      answer:
        'Voluntary arbitration is when both parties submit their dispute to a chosen arbitrator/panel whose decision is final and binding; voluntary arbitrators have original and exclusive jurisdiction over unresolved grievances on CBA interpretation/implementation and company personnel policies.',
      keyPoint: 'Voluntary arbitration = chosen by the parties; the decision is final and binding.',
      details:
        'It is faster, cheaper, and less adversarial than going to court.',
      distractors: [
        'Voluntary arbitration decisions are merely advisory and non-binding on the parties.',
        'Voluntary arbitrators are appointed unilaterally by the employer without union consent.',
        'Only Labor Arbiters of the NLRC have jurisdiction over unresolved CBA grievances.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 14,
      tag: 'Item 14 · Compulsory Arbitration & Art. 278(g)',
      question:
        'What is compulsory arbitration, and what happens under the Secretary of Labor’s assumption of jurisdiction (Article 278(g) [263(g)])?',
      answer:
        'Compulsory arbitration is when the government (Labor Arbiters and NLRC) decides the dispute whether or not parties agree; under Art. 278(g), the Secretary of Labor may assume jurisdiction over a dispute in an industry indispensable to the national interest (e.g., hospitals, power, telecom), automatically stopping any strike/lockout and ordering return to work.',
      keyPoint:
        'Compulsory arbitration = government decides; the Secretary of Labor can assume jurisdiction in industries vital to the national interest.',
      details:
        'Labor Arbiters hear illegal dismissal, ULP, and money claims arising from employer-employee relations.',
      distractors: [
        'Compulsory arbitration is decided by a private arbitrator chosen jointly by the union and management.',
        'Assumption of jurisdiction allows strikes in hospitals and power plants to continue indefinitely.',
        'The BLR Director assumes jurisdiction over all private retail store disputes.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 15,
      tag: 'Item 15 · Strikes & Lockouts',
      question:
        'Under Article 278 [263], what are the valid grounds, cooling-off periods, and strike vote rules for a legal strike?',
      answer:
        'Valid grounds: (1) bargaining deadlock or (2) ULP; notice of strike/lockout filed with NCMB + cooling-off period (30 days for deadlock, 15 days for ULP; waived for union busting); strike vote approved by majority of union members by secret ballot and reported to NCMB at least 7 days before the strike.',
      keyPoint:
        'Strike requirements: valid ground (deadlock or ULP) → notice → cooling-off (30 or 15 days) → strike vote → 7-day wait after reporting the vote.',
      details:
        'A strike skipping these steps is illegal, and union officers who knowingly join an illegal strike may lose their jobs.',
      distractors: [
        'Valid grounds include wage distortion; cooling-off is 15 days for deadlock and 30 days for ULP; 5-day strike ban.',
        'No secret ballot is needed if union officers declare a strike with 24 hours’ notice.',
        'In union busting, the cooling-off period increases to 60 days before a vote can be held.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 16,
      tag: 'Item 16 · Kinds of Employment',
      question:
        'Under Article 295 [280], what are the five kinds of employment, and when does a casual employee become regular?',
      answer:
        'Regular (activities usually necessary or desirable to the business), Project (specific project set at hiring), Seasonal (depends on a season), Casual (not usually necessary—becomes regular for that activity after rendering at least 1 year of service), and Fixed-term (set period freely agreed, Brent School v. Zamora, 1990).',
      keyPoint:
        'The nature of the work, not the contract’s label, decides whether an employee is regular.',
      details:
        'Even if a contract calls someone "casual" or "contractual," if the work is usually necessary or desirable in the employer’s usual business, the worker is regular.',
      distractors: [
        'The contract’s written label strictly controls employment status regardless of actual duties.',
        'A casual employee becomes regular after 30 days of service; fixed-term contracts are prohibited.',
        'Project and seasonal employees automatically become regular on Day 1.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 17,
      tag: 'Item 17 · Probationary Employment',
      question:
        'What is the maximum duration of probationary employment under Article 296 [281], and what happens if regularization standards are not disclosed at hiring?',
      answer:
        'Probation may not exceed 6 months (unless covered by an apprenticeship agreement or longer period set by law/industry practice), and reasonable standards must be made known at the time of hiring—otherwise the employee is deemed regular from Day 1.',
      keyPoint:
        'Probation = maximum 6 months; standards must be made known at hiring, or the employee is regular from the start.',
      details:
        'A probationary employee may be dismissed for just cause or for failing to meet the disclosed standards; working beyond the probation period makes the employee regular.',
      distractors: [
        'Probation lasts up to 1 year, and standards may be announced on the final week of probation.',
        'If standards are not disclosed at hiring, the employer may extend probation by another 6 months.',
        'Probationary employees cannot be dismissed for failing performance standards.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 18,
      tag: 'Item 18 · Resignation',
      question:
        'Under Article 300 [285], when does resignation require advance notice, and when may an employee leave immediately?',
      answer:
        'Without just cause, the employee must give written notice at least 1 month (30 days) in advance (or risk liability for damages); with just cause (e.g., serious insult, inhuman treatment, or crime by employer), the employee may leave immediately without notice.',
      keyPoint:
        'Resignation without just cause needs a 30-day written notice; with just cause, no notice is needed.',
      details:
        'A resignation that was forced is treated as constructive dismissal.',
      distractors: [
        'Resignation without just cause needs only 5 calendar days’ verbal notice.',
        'Even when subjected to inhuman treatment or crime by the employer, the employee must serve 30 days.',
        'Failure to give a 30-day notice converts voluntary resignation into a criminal ULP.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 19,
      tag: 'Item 19 · Contracting Rules',
      question:
        'How does legitimate job contracting differ from prohibited labor-only contracting (Art. 106 & DO 174, Series of 2017)?',
      answer:
        'Legitimate job contracting has substantial capital/investment and contractor control over how workers perform the work; labor-only contracting is prohibited (contractor lacks substantial capital and workers do activities directly related to principal’s main business, or principal controls the work), making the principal the direct employer.',
      keyPoint:
        'Labor-only contracting is prohibited; the principal becomes the employer of the contractor’s workers.',
      details:
        'Governed by Article 106 of the Labor Code and DOLE Department Order No. 174, Series of 2017.',
      distractors: [
        'Labor-only contracting is allowed as long as workers sign a 6-month probationary waiver.',
        'In legitimate job contracting, the principal directly supervises and controls how the contractor’s workers perform tasks.',
        'In labor-only contracting, the contractor remains solely liable and the principal has zero employer liability.',
      ],
    }),
    createPdfCard('t7', {
      itemNumber: 20,
      tag: 'Item 20 · Prescriptive Periods',
      question:
        'What are the prescriptive periods (filing deadlines) for money claims, unfair labor practice, and illegal dismissal?',
      answer:
        'Money claims (unpaid wages, benefits): 3 years (Art. 306 [291]); Unfair labor practice (ULP): 1 year (Art. 305 [290]); Illegal dismissal: 4 years (as an injury to rights under the Civil Code).',
      keyPoint:
        'File money claims within 3 years, ULP within 1 year, and illegal dismissal within 4 years.',
      details:
        'Once the prescriptive period passes, the claim can no longer be filed.',
      distractors: [
        'Money claims: 1 year; ULP: 4 years; Illegal dismissal: 3 years.',
        'Money claims: 4 years; ULP: 3 years; Illegal dismissal: 1 year.',
        'All labor cases share a uniform 2-year prescriptive period under the Labor Code.',
      ],
    }),
  ],
};
