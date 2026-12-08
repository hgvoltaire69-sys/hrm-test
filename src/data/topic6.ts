import { Deck } from '../types/reviewer';
import { createPdfCard } from './topic5';

export const TOPIC_6_DECK: Deck = {
  id: 'topic-6-labor-relations',
  title: 'Topic 6: Labor Relations and Collective Bargaining',
  description:
    '20 items covering Book V of the Labor Code, right to self-organization, DOLE/BLR/NLRC/NCMB, bargaining units, certification elections, voluntary recognition, union security clauses, CBA terms & freedom period, ULP, election bars, check-off, and picketing.',
  category: 'Topic 6 · 20 Items',
  createdAt: '2026-12-08T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
  cards: [
    createPdfCard('t6', {
      itemNumber: 1,
      tag: 'Item 1 · Labor Relations',
      question:
        'What is labor relations, how do individual and collective relations differ, and what Book of the Labor Code governs it in the Philippines?',
      answer:
        'Labor relations is the relationship between management and employees acting as a group through a union (collective relations, vs. individual relations between employer and one employee), governed mainly by Book V of the Labor Code (PD 442).',
      keyPoint:
        'Labor relations = the collective side of the employment relationship, governed by Book V of the Labor Code.',
      details:
        'It covers organizing, collective bargaining, administering the agreement, and settling disputes.',
      distractors: [
        'Labor relations covers only individual employment contracts and is governed by Book III on wages.',
        'Labor relations refers strictly to government civil service examinations under the Civil Code.',
        'Labor relations is governed exclusively by RA 6727 (Wage Rationalization Act).',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 2,
      tag: 'Item 2 · Self-Organization',
      question:
        'Where is the right to self-organization guaranteed, and what are the rules for managerial and supervisory employees?',
      answer:
        'It is guaranteed by the 1987 Constitution (Article XIII, Section 3) and the Labor Code; managerial employees cannot join any labor organization, while supervisory employees may form their own union but cannot join the rank-and-file union.',
      keyPoint:
        'Workers have a constitutional right to self-organize; managerial employees are not allowed to join unions.',
      details:
        'Article XIII, Section 3 also guarantees collective bargaining, peaceful concerted activities (including strikes in accordance with law), security of tenure, humane working conditions, and a living wage.',
      distractors: [
        'Managerial employees may join the rank-and-file union, while supervisory employees are barred from all unions.',
        'Self-organization applies only to government employees and is not protected by the 1987 Constitution.',
        'Supervisors and rank-and-file employees must always belong to a single combined union.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 3,
      tag: 'Item 3 · Government Bodies',
      question:
        'What are the distinct roles of DOLE, BLR, NLRC, and NCMB in Philippine labor relations?',
      answer:
        'DOLE enforces labor policy; BLR registers unions and CBAs and handles inter-/intra-union disputes; NLRC (via Labor Arbiters) decides illegal dismissal, ULP, and money claims cases; NCMB handles conciliation, mediation, voluntary arbitration, and strike/lockout notices.',
      keyPoint: 'BLR registers unions and CBAs; NLRC decides cases; NCMB conciliates and mediates.',
      details:
        'NLRC is a quasi-judicial body whose Labor Arbiters hear formal cases, whereas NCMB facilitates voluntary settlement and oversees strike/lockout notices.',
      distractors: [
        'NLRC registers CBAs, BLR conciliates strike notices, and NCMB hears illegal dismissal cases.',
        'NCMB issues final court rulings on ULP, while BLR conducts Labor Arbiter trials.',
        'DOLE handles all private disputes directly without BLR, NLRC, or NCMB.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 4,
      tag: 'Item 4 · Legitimate Labor Organization',
      question:
        'What makes a labor organization "legitimate," and what are its three main forms?',
      answer:
        'A legitimate labor organization is one registered with DOLE (the only kind that can file for certification election and bargain collectively); its forms are independent union, chartered local (local chapter of a federation), and federation or national union.',
      keyPoint: 'Only a DOLE-registered (legitimate) labor organization can bargain collectively.',
      details:
        'A labor organization is any union or association of employees existing for collective bargaining or dealing with employers on terms and conditions of employment.',
      distractors: [
        'Any informal group of employees can bargain collectively without DOLE registration.',
        'A union becomes legitimate only after winning a strike or securing NLRC arbitration approval.',
        'Legitimate labor organizations exist only as employer-funded company unions.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 5,
      tag: 'Item 5 · Bargaining Unit',
      question:
        'What defines an appropriate bargaining unit, and how are rank-and-file and supervisory employees grouped?',
      answer:
        'A bargaining unit is a group of employees sharing a community of interest (similar duties, pay, working conditions) represented by one union and covered by the same CBA; rank-and-file and supervisory employees must be in separate bargaining units.',
      keyPoint:
        'A bargaining unit groups employees with a community of interest; rank-and-file and supervisors are kept separate.',
      details:
        'Employees in one bargaining unit are covered by the same Collective Bargaining Agreement.',
      distractors: [
        'A bargaining unit groups employees by age and gender, and supervisors share the same unit as rank-and-file.',
        'Each individual employee forms a separate bargaining unit under the Labor Code.',
        'A bargaining unit is formed only after a CBA expires during the freedom period.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 6,
      tag: 'Item 6 · Certification Election',
      question:
        'What is a certification election, and what double-majority rule is required for a union to win?',
      answer:
        'A certification election is a DOLE-conducted secret-ballot election to choose the sole and exclusive bargaining agent (SEBA); to win, a union needs a majority of the valid votes cast, provided that a majority of eligible voters actually voted.',
      keyPoint:
        'A certification election decides the exclusive bargaining agent by secret ballot under DOLE supervision.',
      details:
        'Employees may also vote for "No Union." In an organized unit, a petition for certification election can only be filed during the 60-day freedom period.',
      distractors: [
        'A union wins with a simple plurality even if only 20% of eligible voters participate.',
        'It is an open show-of-hands vote conducted solely by the employer without DOLE.',
        'Employees are not allowed to vote for "No Union" in a certification election.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 7,
      tag: 'Item 7 · Voluntary Recognition',
      question:
        'When is voluntary recognition allowed instead of a certification election?',
      answer:
        'Voluntary recognition—where the employer recognizes a union as SEBA without an election—is allowed only in an unorganized establishment with only one legitimate union that shows majority support.',
      keyPoint:
        'Voluntary recognition skips the election but is allowed only when there is just one union.',
      details:
        'If there are two or more competing legitimate unions, or if the establishment is already organized, voluntary recognition cannot be used.',
      distractors: [
        'It is allowed in organized establishments whenever two rival unions agree to split the bargaining unit.',
        'It can be used even when the union represents less than 20% of the bargaining unit.',
        'It requires a mandatory 30-day NCMB conciliation before employer recognition.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 8,
      tag: 'Item 8 · Union Security Clauses',
      question:
        'What are the four types of union security clauses in a CBA?',
      answer:
        'Closed shop (only union members may be hired), union shop (new hires must join within a set period), maintenance of membership (existing union members must stay members for the CBA’s life), and agency shop (non-members pay an agency fee).',
      keyPoint:
        'Union security clauses: closed shop (member before hiring), union shop (join after hiring), maintenance of membership (stay a member), agency shop (pay agency fee).',
      details:
        'A union security clause is a CBA provision requiring union membership (or fee payment) as a condition of employment to strengthen the union.',
      distractors: [
        'Closed shop requires joining after hiring; agency shop forbids any union dues or fees.',
        'Yellow-dog shop, featherbedding shop, company shop, and deadlock shop.',
        'Union shop bans new hires from joining; maintenance of membership applies only to managers.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 9,
      tag: 'Item 9 · Duty to Bargain',
      question:
        'What does the "duty to bargain in good faith" require—and NOT require—of employer and union?',
      answer:
        'It requires both sides to meet, negotiate in good faith, and put any agreement in writing, but does NOT require either side to agree to a proposal or make a concession.',
      keyPoint:
        'The duty to bargain = meet and negotiate in good faith; it does not force either side to agree.',
      details:
        'Refusing to bargain or bargaining in bad faith constitutes an unfair labor practice (ULP).',
      distractors: [
        'It legally forces the employer to accept the union’s first wage proposal within 15 days.',
        'It allows oral handshake agreements without putting terms in writing.',
        'It applies only to the union and carries no penalty if the employer refuses to meet.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 10,
      tag: 'Item 10 · CBA',
      question:
        'What is a Collective Bargaining Agreement (CBA), and what are its typical contents?',
      answer:
        'A CBA is the written contract between the employer and the exclusive bargaining agent ("the law between the parties") setting employment terms such as wage increases, benefits, hours of work, leave, union security, grievance machinery, and voluntary arbitration.',
      keyPoint:
        'A CBA is the law between the parties: it binds both employer and union for its term.',
      details:
        'Because the CBA is the law between the parties, both management and the union must follow its terms throughout its duration.',
      distractors: [
        'A CBA is an informal verbal pledge covering only non-unionized managerial staff.',
        'A CBA applies only to wage rates and cannot include grievance machinery or leave provisions.',
        'A CBA binds only the union while leaving the employer free to modify benefits unilaterally.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 11,
      tag: 'Item 11 · Bargaining Process',
      question:
        'What are the five sequential steps in the collective bargaining process?',
      answer:
        '1. Notice to bargain → 2. Negotiation (with NCMB mediation if deadlocked) → 3. Ratification by a majority of all bargaining unit members → 4. Registration with DOLE → 5. Administration (day-to-day application and grievance handling).',
      keyPoint:
        'Notice → Negotiation → Ratification by majority → Registration with DOLE → Administration.',
      details:
        'Note that ratification requires approval by a majority of all members of the bargaining unit before registration with DOLE.',
      distractors: [
        'Registration with NLRC → Strike vote → Negotiation → Notice to bargain → Ratification.',
        'Negotiation → Unilateral implementation → Voluntary recognition → Notice to bargain.',
        'Ratification by union officers only → NCMB arbitration → Notice to bargain → Administration.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 12,
      tag: 'Item 12 · CBA Term & Freedom Period',
      question:
        'Under Article 265 [253-A], what are the durations of a CBA’s representation aspect, economic provisions, and freedom period?',
      answer:
        'Representation aspect: 5 years; Economic provisions: renegotiated not later than 3 years after effectivity; Freedom period: the last 60 days before the 5-year representation term expires.',
      keyPoint:
        'CBA = 5 years for representation; economic terms renegotiated within 3 years; the 60-day freedom period is the only time to challenge the union.',
      details:
        'Only during the 60-day freedom period can a rival union challenge the incumbent union by filing a petition for certification election.',
      distractors: [
        'Representation aspect: 3 years; economic provisions: 5 years; freedom period: first 30 days after signing.',
        'Representation aspect: 10 years; economic provisions: 1 year; freedom period: last 15 days.',
        'Both representation and economic terms last 5 years with no renegotiation, and rival unions can file anytime.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 13,
      tag: 'Item 13 · Bargaining Approaches',
      question:
        'How does distributive bargaining differ from integrative bargaining (Walton and McKersie, 1965)?',
      answer:
        'Distributive bargaining treats negotiation as a fixed pie (win-lose, e.g., arguing only over wage increase size), whereas integrative bargaining seeks win-win solutions based on underlying interests (e.g., trading a smaller raise for valued flexible schedules).',
      keyPoint: 'Distributive = fixed pie, win-lose; integrative = expand the pie, win-win, built on trust.',
      details:
        'Integrative bargaining expands value by addressing mutual interests rather than fighting over a single zero-sum number.',
      distractors: [
        'Distributive bargaining is win-win and built on trust, while integrative bargaining is fixed-pie win-lose.',
        'Distributive bargaining is illegal under the Labor Code, while integrative bargaining is mandatory.',
        'Both terms refer strictly to NCMB compulsory arbitration hearings.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 14,
      tag: 'Item 14 · Bargaining Deadlock',
      question:
        'What is a bargaining deadlock, and what must happen before a strike or lockout over a deadlock?',
      answer:
        'A bargaining deadlock is an impasse where parties cannot agree despite negotiating in good faith (one of two legal grounds for a strike or lockout), and the parties must first undergo conciliation and mediation by the NCMB (or opt for voluntary arbitration).',
      keyPoint: 'A deadlock is a legal ground for a strike, but NCMB conciliation comes first.',
      details:
        'A deadlock alone does not permit an instant walkout—notice, NCMB conciliation-mediation, cooling-off, and strike vote procedures apply.',
      distractors: [
        'A deadlock occurs when an employer commits a criminal act, allowing an immediate strike without NCMB notice.',
        'A deadlock permanently dissolves the union and cancels the certification election.',
        'A deadlock must be resolved exclusively by the BLR Med-Arbiter without mediation.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 15,
      tag: 'Item 15 · Unfair Labor Practices',
      question:
        'What is an Unfair Labor Practice (ULP), which Labor Code articles cover employers vs. unions, and what are examples of each?',
      answer:
        'ULP is an act violating workers’ right to self-organization; employer ULP (Art. 259 [248]) includes yellow-dog contracts, company unionism, and bad-faith bargaining, while union ULP (Art. 260 [249]) includes coercion, causing discrimination, and featherbedding.',
      keyPoint:
        'ULP = violation of the right to self-organize, committed by either the employer or the union.',
      details:
        'Yellow-dog contracts require a worker not to join a union; featherbedding demands pay for work not done or not to be done. ULP has civil and criminal aspects; the civil case is filed with the NLRC Labor Arbiter.',
      distractors: [
        'Only employers can commit ULP; unions are exempt under Article 260 [249].',
        'ULP refers to any minor violation of company dress codes and is handled by the BLR.',
        'Yellow-dog contracts are union ULP, while featherbedding is an employer-only ULP.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 16,
      tag: 'Item 16 · Union Registration',
      question:
        'What membership threshold does an independent union need to register with DOLE under RA 9481, and how does a chartered local differ?',
      answer:
        'An independent union needs members equal to at least 20% of all employees in the bargaining unit (plus constitution/by-laws, officers/members list, and minutes), whereas a chartered local gets legal personality from a federation’s charter without the 20% requirement.',
      keyPoint:
        'An independent union needs at least 20% of the bargaining unit as members to register.',
      details:
        'Registration with DOLE gives a union legal personality and the right to represent employees.',
      distractors: [
        'An independent union needs at least 50% + 1 of all employees, and chartered locals need 20%.',
        'Both independent unions and chartered locals require at least 30% membership to register.',
        'Independent unions register with the NLRC, while chartered locals register with the SEC.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 17,
      tag: 'Item 17 · Election Bar Rules',
      question:
        'What are the four election bar rules that block a petition for certification election?',
      answer:
        'Contract bar rule (valid registered CBA in force, except during 60-day freedom period), Certification year / one-year bar rule (within 1 year after a valid election), Deadlock bar rule (deadlock submitted to conciliation/arbitration or strike/lockout notice), and Negotiation bar rule (certified union negotiating within 1 year of certification).',
      keyPoint:
        'Bar rules (contract, one-year, deadlock, negotiation) block certification elections to protect stable bargaining.',
      details:
        'These Labor Code limits prevent constant union-raiding and preserve stability in labor relations.',
      distractors: [
        'Contract bar (blocks for 10 years), Strike bar (blocks forever), Management bar, and Probationary bar.',
        'Certification year bar blocks elections for 3 years, and contract bar blocks even during the freedom period.',
        'Only the contract bar rule exists; there are no bars during deadlock or first-year CBA negotiations.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 18,
      tag: 'Item 18 · Med-Arbiter & Union Disputes',
      question:
        'Who handles petitions for certification election, inter-union disputes, and intra-union disputes?',
      answer:
        'A Med-Arbiter (at the DOLE Regional Office) or the BLR handles certification election petitions, inter-union disputes (between unions), and intra-union disputes (within one union)—NOT the NLRC.',
      keyPoint:
        'Certification election petitions and union disputes go to the Med-Arbiter or BLR, not the NLRC.',
      details:
        'Inter-union disputes involve two or more unions competing over representation; intra-union disputes involve internal union elections, officers’ conduct, or members’ rights.',
      distractors: [
        'The NLRC Labor Arbiter has exclusive jurisdiction over all certification elections and intra-union elections.',
        'The NCMB decides intra-union disputes by issuing binding arbitral awards.',
        'Employer HR managers adjudicate inter-union disputes under Book V.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 19,
      tag: 'Item 19 · Check-off & Dues',
      question:
        'When may an employer deduct regular union dues vs. special assessments and attorney’s fees (check-off)?',
      answer:
        'Regular union dues may be checked off under the union’s constitution and by-laws or CBA; special assessments and attorney’s fees require the individual written authorization of each employee (approved by majority of members in a meeting).',
      keyPoint:
        'Special assessments need each employee’s written authorization; regular dues can be checked off under the CBA or by-laws.',
      details:
        'Check-off is the employer’s deduction of union dues from wages remitted to the union. Non-members covered by the CBA may be charged an agency fee equal to union dues.',
      distractors: [
        'Special assessments can be deducted automatically without individual written authorization if the union president approves.',
        'Non-members covered by the CBA cannot be charged an agency fee under any circumstances.',
        'Regular union dues are illegal to deduct via payroll check-off in the Philippines.',
      ],
    }),
    createPdfCard('t6', {
      itemNumber: 20,
      tag: 'Item 20 · Picketing',
      question:
        'When is picketing protected as a concerted activity, and what makes it illegal under Article 279 [264]?',
      answer:
        'Peaceful picketing (marching/standing with signs to publicize a labor dispute) is protected free expression, but blocking free entry or exit (ingress/egress) of the workplace or committing violence, coercion, or intimidation is illegal under Art. 279 [264].',
      keyPoint:
        'Picketing is protected only if peaceful; blocking ingress and egress or using violence makes it illegal.',
      details:
        'Even during a legal strike, workers who commit illegal acts such as violence or blocking entrances/exits may be dismissed.',
      distractors: [
        'Picketing is always illegal regardless of whether it is peaceful or violent.',
        'During a legal strike, workers are immune from dismissal even if they block factory gates or use coercion.',
        'Picketing is protected even when strikers block deliveries and employee entry under Art. 279 [264].',
      ],
    }),
  ],
};
