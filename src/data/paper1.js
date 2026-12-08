/* Paper 1 — structured questions: technique, level ladders and the model-answer bank.

   Bank entry schema
   {
     part:  'a' | 'b' | 'c',
     card:  event-card id the question is anchored to (opens from "Read the event card"),
     focus: syllabus focus-point id from syllabus.js (e.g. 'v3', 'l2'),
     q:     question text,
     plan:  [2-minute plan lines the candidate jots before writing],
     answer:[ paragraph, paragraph, … ] where each paragraph is [[AO, label, sentence], …],
     why:   why the model reaches the top level,
     weak:  a typical weaker answer to the same question, with the level it would reach
   }
   Marks: (a) 4, (b) 6, (c) 10. Model answers are written to be achievable in exam time. */

const p1Technique = {
  a: 'Describe = state the points and give their features. Cambridge credits a relevant point and gives further credit for supporting detail, so write 3–4 separate points, each with a precise detail (a date, number, name or place). Do not explain why — it earns nothing here and costs time you need for (c).',
  b: 'Explain = give reasons and show HOW each one caused the outcome. Two different reasons, each in its own paragraph, each developed: name the reason → prove it with specific evidence → explain the mechanism that links it to the question. One fully explained reason reaches Level 3; two reach Level 4 (6/6).',
  c: '“How far” = argue both sides, then evaluate. Level 4 (7–9) needs a developed explanation on each side. Level 5 (10) needs a judgement that is itself explained — say WHICH side is stronger and WHY, using a criterion (scale, duration, what mattered most to the people involved, what would have happened otherwise). A one-sided answer is capped at Level 3 (6/10).'
};

const p1Levels = {
  a: [
    ['4 marks', 'Several relevant points, or fewer points each with supporting detail.', 'The army was limited to 100,000 men and conscription was banned. Germany could have no air force and no submarines, and its navy was cut to six battleships.'],
    ['3 marks', 'Three creditworthy points or details.', 'The army was limited to 100,000 men. Conscription was banned. Germany could have no air force.'],
    ['2 marks', 'Two creditworthy points or details.', 'The army was limited to 100,000 men. Conscription was banned.'],
    ['1 mark', 'One relevant point.', 'The army was made smaller.'],
    ['0 marks', 'No relevant content.', 'The treaty set up the League.']
  ],
  b: [
    ['Level 4 · 6', 'Explains two reasons.', 'Lloyd George feared that a crippled Germany could not buy British exports, so harsh terms would prolong unemployment in Britain. Separately, he feared a desperate Germany would turn to communism as Russia had in 1917, so a viable German state was a barrier against revolution spreading west.'],
    ['Level 3 · 4–5', 'Explains one reason. Five marks for a fully developed explanation or one explanation plus an identified second reason.', 'Lloyd George wanted trade with Germany to recover, because before 1914 it had been one of Britain’s biggest customers; if Germany was bankrupted it could not buy British goods and British jobs would suffer.'],
    ['Level 2 · 2–3', 'Identifies and/or describes reasons.', 'He wanted trade with Germany. He was worried about communism.'],
    ['Level 1 · 1', 'General answer lacking specific contextual knowledge.', 'He did not want to be too harsh.'],
    ['Level 0 · 0', 'No creditable response.', 'He went to Paris.']
  ],
  c: [
    ['Level 5 · 10', 'Explains with evaluation: both sides developed AND a judgement that weighs them using a reason.', '… Overall the treaty was harsh but not unjustified. The military terms answered a real security problem after two invasions of France; what made the settlement unjust in German eyes was the combination of Article 231 and an unknown reparations bill imposed without negotiation. Since a peace depends on the defeated accepting it, the way the treaty was imposed mattered more than the severity of any single term.'],
    ['Level 4 · 7–9', 'Explains both sides. Higher in the band for more, and better-developed, explanation on each side.', 'The treaty was harsh because Germany lost 13% of its land and 75% of its iron ore while being made to pay £6.6 billion, which weakened its ability to pay. However, it could be justified because France had been invaded in 1870 and 1914, so limiting the army to 100,000 and demilitarising the Rhineland protected France.'],
    ['Level 3 · 4–6', 'Explains one side only (or one side well, the other only identified).', 'The treaty was harsh because reparations of £6.6 billion had to be paid while Germany had lost 75% of its iron ore, so it had fewer resources to earn the money. It also lost all its colonies.'],
    ['Level 2 · 2–3', 'Identifies and/or describes relevant factors without explaining.', 'Germany lost land, its army was reduced and it had to pay reparations.'],
    ['Level 1 · 1', 'General answer lacking specific knowledge.', 'The treaty was very unfair on Germany.'],
    ['Level 0 · 0', 'No creditable response.', 'Every treaty is different.']
  ]
};

const bank = [
  /* ===================== PART (a) — 4 marks ===================== */
  {
    part: 'a', card: 'versailles', focus: 'v3',
    q: 'Describe the military restrictions imposed on Germany by the Treaty of Versailles.',
    plan: ['Army size + conscription', 'Weapons/air force', 'Navy numbers', 'Rhineland'],
    answer: [
      [['AO1', 'Point + detail', 'The German army was limited to 100,000 men, and conscription was banned, so it had to be made up of volunteers.']],
      [['AO1', 'Point + detail', 'Germany was not allowed tanks, armoured cars or heavy artillery, and could have no military air force at all.']],
      [['AO1', 'Point + detail', 'The navy was limited to six battleships, with no submarines.']],
      [['AO1', 'Point + detail', 'The Rhineland was demilitarised: no German troops or fortifications were allowed there, and Allied troops occupied the west bank for 15 years.']]
    ],
    why: 'Four separate restrictions, each made precise with a number or a named weapon. Nothing is explained, because “describe” does not ask why.',
    weak: 'Level: 1–2 marks. “Germany had to disarm and have a smaller army. This was because France was scared of being invaded again.” Vague, overlapping points, and time is wasted on explanation.'
  },
  {
    part: 'a', card: 'france', focus: 'v1',
    q: 'What were Clemenceau’s aims at the Paris Peace Conference?',
    plan: ['Security / Rhineland', 'Weaken army', 'Reparations for damage', 'Alsace-Lorraine'],
    answer: [
      [['AO1', 'Point + detail', 'Clemenceau wanted security for France, ideally by detaching the Rhineland from Germany as a buffer state between the two countries.']],
      [['AO1', 'Point + detail', 'He wanted Germany’s armed forces cut so severely that it could not invade France again, as it had in 1870 and 1914.']],
      [['AO1', 'Point + detail', 'He demanded heavy reparations to pay for the devastation of northern France, where mines, railways and towns had been destroyed.']],
      [['AO1', 'Point + detail', 'He wanted Alsace-Lorraine, lost in 1871, returned to France.']]
    ],
    why: 'Each aim is specific and supported with a detail (the buffer-state idea, the two invasions, the type of damage, the date Alsace-Lorraine was lost).',
    weak: 'Level: 2 marks. “He wanted revenge and to make Germany pay.” Two generic points with no supporting detail.'
  },
  {
    part: 'a', card: 'versailles', focus: 'v3',
    q: 'Describe the territorial losses Germany suffered under the Treaty of Versailles.',
    plan: ['West: Alsace-Lorraine, Eupen-Malmédy', 'East: Poland / corridor, Danzig', 'Saar', 'Colonies + overall %'],
    answer: [
      [['AO1', 'Point + detail', 'Alsace-Lorraine was returned to France, and Eupen and Malmédy went to Belgium.']],
      [['AO1', 'Point + detail', 'West Prussia and Posen went to Poland, creating the “Polish Corridor” that separated East Prussia from the rest of Germany; Danzig became a Free City run by the League.']],
      [['AO1', 'Point + detail', 'The coal-rich Saar was placed under League control for 15 years, with France taking its coal.']],
      [['AO1', 'Point + detail', 'Germany lost all of its overseas colonies, which became League mandates; in total it lost about 13% of its European land and 10% of its population.']]
    ],
    why: 'Covers west, east and overseas, with named places and a statistic — breadth plus precision.',
    weak: 'Level: 1–2 marks. “Germany lost a lot of land and its colonies.” No named territory.'
  },
  {
    part: 'a', card: 'unrest', focus: 'v3',
    q: 'Describe the Kapp Putsch of 1920.',
    plan: ['When/who', 'Freikorps march on Berlin', 'Army would not act; government fled', 'General strike → collapse'],
    answer: [
      [['AO1', 'Point + detail', 'In March 1920 Wolfgang Kapp led Freikorps units, angry at the treaty’s disarmament terms and at plans to disband them, in an attempt to seize power in Berlin.']],
      [['AO1', 'Point + detail', 'The army refused to fire on the Freikorps, so the government fled the capital and Kapp declared himself head of a new government.']],
      [['AO1', 'Point + detail', 'Trade unions called a general strike: workers shut down transport, gas, water and electricity, so Berlin could not be governed.']],
      [['AO1', 'Point + detail', 'After about four days the putsch collapsed, Kapp fled, and the elected government returned.']]
    ],
    why: 'A clear sequence — cause, events, response, outcome — each step with a specific detail. (Note: one textbook misprints the date as 1923; it was March 1920.)',
    weak: 'Level: 1 mark. “It was a revolt against the government that failed.” No detail of who, when or how.'
  },
  {
    part: 'a', card: 'ruhr', focus: 'v3',
    q: 'Describe the effects of hyperinflation on the German people in 1923.',
    plan: ['Savings wiped out (middle class)', 'Wages/prices — barter', 'Fixed incomes', 'Winners: debtors'],
    answer: [
      [['AO1', 'Point + detail', 'The mark became worthless: by November 1923 one US dollar was worth over 4 trillion marks.']],
      [['AO1', 'Point + detail', 'Middle-class savings, pensions and fixed incomes lost their value, so people who had saved carefully were ruined.']],
      [['AO1', 'Point + detail', 'Prices rose so quickly that workers were paid daily and people bartered with goods such as eggs, cigarettes or sugar instead of money.']],
      [['AO1', 'Point + detail', 'Some people gained: those with debts or mortgages could pay them off with worthless money.']]
    ],
    why: 'Distinguishes different groups (savers, workers, debtors) and uses one memorable statistic.',
    weak: 'Level: 2 marks. “Money became worthless and people were poor.”'
  },
  {
    part: 'a', card: 'organs', focus: 'l1',
    q: 'Describe the structure of the League of Nations.',
    plan: ['Assembly', 'Council', 'Court', 'Secretariat + agencies'],
    answer: [
      [['AO1', 'Point + detail', 'The Assembly contained every member state, each with one vote; it met once a year and its decisions had to be unanimous.']],
      [['AO1', 'Point + detail', 'The Council was a smaller body that met more often to deal with disputes; its permanent members were Britain, France, Italy and Japan, and each permanent member had a veto.']],
      [['AO1', 'Point + detail', 'The Permanent Court of International Justice at The Hague gave rulings on legal disputes between states, but had no way to enforce them.']],
      [['AO1', 'Point + detail', 'The Secretariat was the League’s civil service, and agencies such as the ILO and the Health Organisation carried out its humanitarian work.']]
    ],
    why: 'Names each body and gives one precise feature of how it worked.',
    weak: 'Level: 2 marks. “It had an Assembly and a Council which made decisions.”'
  },
  {
    part: 'a', card: 'refugees', focus: 'l3',
    q: 'Describe the work of the League of Nations in helping refugees.',
    plan: ['Nansen + scale', 'Methods', 'Nansen passport', 'Greeks/Turkey'],
    answer: [
      [['AO1', 'Point + detail', 'The Refugee Organisation, led by Fridtjof Nansen, dealt with prisoners of war stranded after the war, such as Germans and former Austro-Hungarians held in Soviet Russia.']],
      [['AO1', 'Point + detail', 'Working with the Red Cross on a very small budget, it helped about 425,000 displaced people return home or find new homes between 1920 and 1922.']],
      [['AO1', 'Point + detail', 'It issued identity documents (“Nansen passports”) so that stateless refugees could cross borders.']],
      [['AO1', 'Point + detail', 'It also set up camps and new settlements and taught new trades, for example for the many Greeks made homeless by the war with Turkey.']]
    ],
    why: 'Specific person, number, method and example.',
    weak: 'Level: 1 mark. “The League helped lots of refugees go home.”'
  },
  {
    part: 'a', card: 'vilna', focus: 'l2',
    q: 'Describe the dispute over Vilna in 1920.',
    plan: ['Vilna capital of Lithuania; Polish population', 'Polish army seizes it', 'League asks withdrawal', 'Refused; Ambassadors award to Poland'],
    answer: [
      [['AO1', 'Point + detail', 'Vilna was made the capital of the new state of Lithuania, although most of its population was Polish.']],
      [['AO1', 'Point + detail', 'In 1920 a Polish army seized the city, and Lithuania appealed to the League.']],
      [['AO1', 'Point + detail', 'The League asked Poland to withdraw its troops while a plebiscite was arranged, but Poland refused.']],
      [['AO1', 'Point + detail', 'Britain and France, who saw Poland as an ally, would not act, and the Conference of Ambassadors later awarded Vilna to Poland.']]
    ],
    why: 'A complete sequence from cause to outcome, with the key actors named.',
    weak: 'Level: 1–2 marks. “Poland took Vilna and the League did nothing.”'
  },
  {
    part: 'a', card: 'corfu', focus: 'l2',
    q: 'Describe what happened in the Corfu Incident of 1923.',
    plan: ['Tellini murdered', 'Demand 50m lire', 'Bombard/occupy Corfu', 'Ambassadors ruling'],
    answer: [
      [['AO1', 'Point + detail', 'In August 1923 the Italian general Tellini and his staff were murdered on Greek soil while mapping the Greek–Albanian border.']],
      [['AO1', 'Point + detail', 'Mussolini demanded 50 million lire compensation and the execution of the killers; when Greece could not find them, Italy bombarded and occupied the island of Corfu.']],
      [['AO1', 'Point + detail', 'Greece appealed to the League, whose first response was to condemn the invasion.']],
      [['AO1', 'Point + detail', 'Mussolini insisted the matter go to the Conference of Ambassadors, which ordered Greece to pay the compensation and Italy to withdraw.']]
    ],
    why: 'Four events in the right order, each with a detail (name, sum, body that decided).',
    weak: 'Level: 1 mark. “Italy and Greece argued over an island.”'
  },
  {
    part: 'a', card: 'bulgaria', focus: 'l2',
    q: 'Describe how the League dealt with the dispute between Greece and Bulgaria in 1925.',
    plan: ['Border shooting', 'Greek invasion', 'Bulgaria appeals', 'Greece ordered out + £45,000'],
    answer: [
      [['AO1', 'Point + detail', 'In October 1925 a Greek sentry was killed in an exchange of fire on the Greek–Bulgarian border.']],
      [['AO1', 'Point + detail', 'Greece responded by invading Bulgaria, and Bulgaria appealed to the League.']],
      [['AO1', 'Point + detail', 'The League judged the invasion a disproportionate response and ordered Greece to withdraw.']],
      [['AO1', 'Point + detail', 'Greece was ordered to pay £45,000 compensation to Bulgaria; it complied, though it complained that Italy had been treated more generously over Corfu.']]
    ],
    why: 'Sequence plus the precise outcome and the telling detail about Corfu.',
    weak: 'Level: 2 marks. “Greece invaded Bulgaria and the League made it leave.”'
  },
  {
    part: 'a', card: 'manchuria', focus: 'l4',
    q: 'Describe the events of the Manchurian crisis, 1931–33.',
    plan: ['Mukden Incident', 'Conquest + Manchukuo', 'Lytton', 'Vote 42–1 → Japan leaves'],
    answer: [
      [['AO1', 'Point + detail', 'In September 1931 Japanese officers claimed Chinese soldiers had sabotaged the South Manchurian Railway near Mukden, and used this as an excuse to invade Manchuria.']],
      [['AO1', 'Point + detail', 'Japan conquered the region and in 1932 set up a puppet state called Manchukuo.']],
      [['AO1', 'Point + detail', 'China appealed to the League, which sent the Lytton Commission; its report (1932) found Japan in the wrong and said Manchuria should be returned to China.']],
      [['AO1', 'Point + detail', 'When the Assembly accepted the report by 42 votes to 1 in February 1933, Japan left the League and kept Manchuria.']]
    ],
    why: 'Covers trigger, conquest, League response and outcome with dates and the vote.',
    weak: 'Level: 2 marks. “Japan invaded Manchuria and the League sent Lytton.”'
  },
  {
    part: 'a', card: 'invasion', focus: 'l4',
    q: 'Describe the measures the League took against Italy after it invaded Abyssinia.',
    plan: ['Condemnation', 'Arms embargo', 'Loans + imports', 'What was NOT banned'],
    answer: [
      [['AO1', 'Point + detail', 'The League condemned Italy as the aggressor soon after the invasion of October 1935.']],
      [['AO1', 'Point + detail', 'From November 1935 members banned arms sales and loans to Italy.']],
      [['AO1', 'Point + detail', 'Members stopped importing Italian goods and banned the export of some raw materials, such as rubber and tin, to Italy.']],
      [['AO1', 'Point + detail', 'However, oil, coal and steel were not banned, and Britain kept the Suez Canal open to Italian ships.']]
    ],
    why: 'Distinguishes types of sanction and adds the precise limits, which shows real knowledge.',
    weak: 'Level: 1 mark. “The League put sanctions on Italy.”'
  },
  {
    part: 'a', card: 'points', focus: 'v1',
    q: 'Describe the main features of Wilson’s Fourteen Points.',
    plan: ['Open diplomacy', 'Disarmament', 'Self-determination', 'League (Point 14)'],
    answer: [
      [['AO1', 'Point + detail', 'Point 1 called for an end to secret treaties, with agreements “openly arrived at”.']],
      [['AO1', 'Point + detail', 'Point 4 called for all nations to reduce armaments to the lowest level consistent with domestic safety.']],
      [['AO1', 'Point + detail', 'Several points applied self-determination, such as an independent Poland with access to the sea (Point 13).']],
      [['AO1', 'Point + detail', 'Point 14 proposed a general association of nations — the League of Nations.']]
    ],
    why: 'Four distinct points, each tied to a specific Point number or example.',
    weak: 'Level: 1 mark. “The Points were about peace and freedom.”'
  },

  /* ===================== PART (b) — 6 marks ===================== */
  {
    part: 'b', card: 'france', focus: 'v1',
    q: 'Why did Clemenceau want a harsh treaty?',
    plan: ['R1 Security: 1870 + 1914, shared border → army/Rhineland', 'R2 Damage & public opinion: northern France devastated, 1.4m dead → reparations'],
    answer: [
      [['AO2', 'Point', 'The first reason was security.'], ['AO1', 'Evidence', 'France shared a border with Germany and had been invaded twice in less than fifty years, in 1870 and 1914, and Germany still had a larger population and industry.'], ['AO2', 'Explain', 'Clemenceau therefore believed that only a Germany permanently weakened — with a tiny army and no troops in the Rhineland — could not invade again, so harshness was a defensive necessity rather than simple revenge.']],
      [['AO2', 'Point', 'The second reason was the scale of French losses and the pressure of French opinion.'], ['AO1', 'Evidence', 'About 1.4 million French soldiers had been killed, and the retreating Germans had wrecked mines, railways and towns across northern France.'], ['AO2', 'Explain', 'Rebuilding had to be paid for, so Clemenceau demanded heavy reparations; and because the French public expected Germany to be made to pay, a lenient peace would have been politically impossible for him.']]
    ],
    why: 'Two genuinely different reasons (strategic and economic/political), each proved with specific evidence and explained with a “so / because” mechanism.',
    weak: 'Level 2 (3 marks): “Clemenceau wanted revenge because France had suffered in the war. He also wanted Germany to pay.” Reasons identified but the link between evidence and aim is never explained.'
  },
  {
    part: 'b', card: 'britain', focus: 'v1',
    q: 'Why did Lloyd George oppose a very harsh peace on Germany?',
    plan: ['R1 Trade: Germany a key customer → British jobs', 'R2 Communism: Russia 1917, Spartacists → buffer', '(R3 Revenge → future war: Fontainebleau)'],
    answer: [
      [['AO2', 'Point', 'Lloyd George wanted German trade to recover.'], ['AO1', 'Evidence', 'Before 1914 Germany had been one of Britain’s most important trading partners, and post-war Britain faced rising unemployment.'], ['AO2', 'Explain', 'A Germany crippled by huge reparations and the loss of its industry would not be able to buy British goods, so a harsh peace would damage the British economy and British jobs.']],
      [['AO2', 'Point', 'He also feared the spread of communism.'], ['AO1', 'Evidence', 'The Bolsheviks had seized power in Russia in 1917, and in January 1919 the Spartacists tried to start a communist revolution in Berlin.'], ['AO2', 'Explain', 'A humiliated and impoverished Germany might turn to communism, so he wanted a stable Germany that could act as a barrier between Bolshevik Russia and western Europe.']]
    ],
    why: 'Each reason connects a British interest to the specific danger of harsh terms. (A third reason — his warning that injustice would breed a war of revenge — could replace either.)',
    weak: 'Level 2 (2–3 marks): “Germany was important for trade. Lloyd George was afraid of communism.” Both reasons identified, neither explained.'
  },
  {
    part: 'b', card: 'paris', focus: 'v2',
    q: 'Why were the Big Three unable to achieve all their aims at Versailles?',
    plan: ['R1 Aims contradicted each other (Clemenceau vs Wilson) → compromise', 'R2 Domestic pressures (British election; US Senate) limited what each could accept'],
    answer: [
      [['AO2', 'Point', 'Their aims contradicted each other, so every outcome had to be a compromise.'], ['AO1', 'Evidence', 'Clemenceau wanted the Rhineland separated from Germany, while Wilson insisted on self-determination for its German population; the result was that the Rhineland stayed German but was demilitarised.'], ['AO2', 'Explain', 'Because they could not all get their way on the same issue, each leader had to accept a half-measure — which is why Clemenceau thought the treaty too lenient and Wilson thought parts of it too harsh.']],
      [['AO2', 'Point', 'Each leader was also constrained by opinion at home.'], ['AO1', 'Evidence', 'Lloyd George had won the December 1918 election partly on promises to make Germany pay, while Wilson faced a Republican Senate that later refused to ratify the treaty.'], ['AO2', 'Explain', 'This limited how far Lloyd George could soften the terms and meant Wilson could not guarantee American support for the League or for France, so even promises they did secure could not be delivered.']]
    ],
    why: 'One reason explains the negotiation itself; the second explains the limits imposed from outside it. Both use precise examples.',
    weak: 'Level 3 (4 marks): explains the Rhineland compromise well but gives no second reason.'
  },
  {
    part: 'b', card: 'germans', focus: 'v3',
    q: 'Why did Germans resent the Treaty of Versailles?',
    plan: ['R1 Diktat: not invited, signed under threat', 'R2 War guilt + reparations: blank cheque', '(R3 Self-determination double standard)'],
    answer: [
      [['AO2', 'Point', 'Germans resented the treaty because it was a dictated peace — a “Diktat”.'], ['AO1', 'Evidence', 'Germany was not invited to the negotiations; it was handed the terms in May 1919 and told to sign or face renewed war, and the Allied naval blockade was still in force.'], ['AO2', 'Explain', 'Germans had expected a negotiated peace based on the Fourteen Points, so being forced to accept terms they had no say in felt like humiliation, not justice.']],
      [['AO2', 'Point', 'They also resented the War Guilt Clause and the reparations that followed from it.'], ['AO1', 'Evidence', 'Article 231 made Germany accept blame for the war, which became the legal basis for reparations set in 1921 at £6.6 billion — while Germany had lost 75% of its iron ore and a quarter of its coal.'], ['AO2', 'Explain', 'Many Germans believed they had not started the war alone, so being made to pay for all its damage, with fewer resources to pay from, seemed both unjust and economically crippling.']]
    ],
    why: 'Separates the process (how the treaty was imposed) from the content (what it demanded) — two genuinely different reasons.',
    weak: 'Level 2 (2 marks): “Germans were angry about reparations and land.”'
  },
  {
    part: 'b', card: 'ruhr', focus: 'v3',
    q: 'Why did the occupation of the Ruhr lead to hyperinflation in Germany in 1923?',
    plan: ['R1 Revenue collapsed (passive resistance, lost Ruhr taxes)', 'R2 Spending rose and was covered by printing money'],
    answer: [
      [['AO2', 'Point', 'The occupation cut the government’s income.'], ['AO1', 'Evidence', 'After French and Belgian troops entered the Ruhr in January 1923, the German government ordered passive resistance, so mines and factories in Germany’s most valuable industrial area stopped working.'], ['AO2', 'Explain', 'With production halted, the government lost tax revenue from the Ruhr at the very moment it needed more money, opening a huge gap in its finances.']],
      [['AO2', 'Point', 'The government then filled that gap by printing money.'], ['AO1', 'Evidence', 'It had to pay the striking workers and feed and re-house over 100,000 Germans expelled by the French.'], ['AO2', 'Explain', 'Printing ever more banknotes meant far more money chasing far fewer goods, so prices rose out of control until the mark became worthless by November 1923.']]
    ],
    why: 'A two-step causal chain: falling income, then the policy response. Each step has its own evidence and mechanism.',
    weak: 'Level 2 (2–3 marks): “There were strikes. The government printed money.”'
  },
  {
    part: 'b', card: 'bulgaria', focus: 'l2',
    q: 'Why was the League able to settle some disputes successfully in the 1920s?',
    plan: ['R1 Small states depended on great powers → complied (Bulgaria 1925)', 'R2 Investigation + compromise when both sides wanted a settlement (Åland 1921)'],
    answer: [
      [['AO2', 'Point', 'The League succeeded when the states involved were too weak to defy it.'], ['AO1', 'Evidence', 'In 1925 Greece invaded Bulgaria; the League ordered it to withdraw and pay £45,000, and Greece complied.'], ['AO2', 'Explain', 'Greece was a small power that could not risk sanctions or the hostility of Britain and France, so the League’s authority — backed by the great powers on its Council — was enough.']],
      [['AO2', 'Point', 'It also succeeded where both sides wanted a peaceful outcome and accepted an impartial investigation.'], ['AO1', 'Evidence', 'Over the Åland Islands (1921), the League investigated and awarded the islands to Finland, but with safeguards for the Swedish-speaking islanders and demilitarisation; Sweden accepted.'], ['AO2', 'Explain', 'Neither country wanted war, so a compromise that protected both sides’ interests gave them a respectable way to settle — the League’s method worked when there was goodwill.']]
    ],
    why: 'The two reasons are conditions for success, and they set up the obvious contrast with Corfu, where neither condition applied.',
    weak: 'Level 2 (3 marks): “The League solved the Aaland Islands and Bulgaria disputes.” Describes successes but does not explain why they worked.'
  },
  {
    part: 'b', card: 'corfu', focus: 'l2',
    q: 'Why was the Corfu Incident a failure for the League?',
    plan: ['R1 Bypassed: Ambassadors overruled → aggression rewarded', 'R2 Exposed dependence on Britain/France who would not confront a great power'],
    answer: [
      [['AO2', 'Point', 'The League’s authority was bypassed and aggression was rewarded.'], ['AO1', 'Evidence', 'Although the League condemned Italy’s occupation of Corfu, Mussolini had the dispute moved to the Conference of Ambassadors, which ordered Greece to pay Italy 50 million lire.'], ['AO2', 'Explain', 'The victim paid compensation while the aggressor kept most of what it demanded, so the incident suggested that a great power could ignore the League and profit from using force.']],
      [['AO2', 'Point', 'It also exposed the League’s dependence on its leading members.'], ['AO1', 'Evidence', 'Britain and France were unwilling to confront Italy, a fellow permanent member of the Council, and the Geneva Protocol designed afterwards to strengthen the League was abandoned.'], ['AO2', 'Explain', 'Without the great powers’ will to act, the League had no means of its own to coerce a major state — a weakness that later aggressors would exploit.']]
    ],
    why: 'Separates the immediate failure (outcome) from the structural lesson (dependence on great powers).',
    weak: 'Level 2 (2 marks): “The League did nothing at Corfu.” Inaccurate and unexplained.'
  },
  {
    part: 'b', card: 'health', focus: 'l3',
    q: 'Why was the League’s humanitarian work important?',
    plan: ['R1 Saved and improved lives at scale (Nansen 425k; slavery 200k; Tanganyika)', 'R2 Built cooperation even with non-members, and lasting standards (Health Org → WHO, ILO)'],
    answer: [
      [['AO2', 'Point', 'It made a direct, measurable difference to millions of lives.'], ['AO1', 'Evidence', 'Nansen’s Refugee Organisation helped about 425,000 people return home or resettle between 1920 and 1922, and the Slavery Commission helped free 200,000 slaves in Sierra Leone and cut the death rate on the Tanganyika railway from 50% to 4%.'], ['AO2', 'Explain', 'These were problems no single country would solve alone, so the League showed that international cooperation could achieve practical results.']],
      [['AO2', 'Point', 'It also built cooperation that outlasted the League’s political failures.'], ['AO1', 'Evidence', 'The Health Organisation worked with non-members such as the USA, Germany and Soviet Russia, for example helping prevent a typhus epidemic in Siberia, and it later became the World Health Organisation.'], ['AO2', 'Explain', 'Because it worked even with states outside the League, and set standards governments found hard to ignore, its humanitarian work created a legacy of international cooperation that its peacekeeping never achieved.']]
    ],
    why: 'One reason measures importance by immediate impact; the other by long-term legacy — two different criteria, both evidenced.',
    weak: 'Level 2 (3 marks): “It helped refugees and fought diseases like leprosy.” Describes the work without explaining why it mattered.'
  },
  {
    part: 'b', card: 'lytton', focus: 'l4',
    q: 'Why did the League fail to take effective action against Japan over Manchuria?',
    plan: ['R1 Depression → no appetite for sanctions; USA outside', 'R2 Distance + no army; Britain/France would not risk war in Asia'],
    answer: [
      [['AO2', 'Point', 'Economic sanctions were never seriously attempted.'], ['AO1', 'Evidence', 'The crisis came at the worst point of the Depression, and the USA — Japan’s main trading partner — was not a League member.'], ['AO2', 'Explain', 'Members did not want to lose trade with Japan when their own economies were collapsing, and sanctions would have been pointless while Japan could still trade with America, so the League relied on investigation instead.']],
      [['AO2', 'Point', 'Military action was even less realistic.'], ['AO1', 'Evidence', 'The League had no army, and Manchuria was thousands of miles from Europe; Britain and France were the only members strong enough to act and both had Asian colonies exposed to Japanese attack.'], ['AO2', 'Explain', 'Neither power was prepared to risk a distant war in which its own empire could be hit, so the Lytton Report took a year and, when it condemned Japan, nothing enforced it.']]
    ],
    why: 'The two reasons explain why each enforcement option — economic and military — was ruled out.',
    weak: 'Level 2 (2 marks): “The League had no army. America wasn’t a member.” Lists problems without showing how they affected the response.'
  },
  {
    part: 'b', card: 'hoare', focus: 'l4',
    q: 'Why did Britain and France not take strong action against Italy over Abyssinia?',
    plan: ['R1 Wanted Italy as ally vs Hitler (Stresa 1935)', 'R2 Feared war/economic cost: oil, Suez'],
    answer: [
      [['AO2', 'Point', 'Britain and France wanted to keep Mussolini as an ally against Hitler.'], ['AO1', 'Evidence', 'In April 1935 they had formed the Stresa Front with Italy to oppose German rearmament, and in December 1935 the Hoare–Laval Plan secretly offered Italy about two-thirds of Abyssinia.'], ['AO2', 'Explain', 'Because Germany was the greater threat to their own security, they were willing to sacrifice Abyssinia rather than push Mussolini towards Hitler.']],
      [['AO2', 'Point', 'They also feared the cost of strong action.'], ['AO1', 'Evidence', 'Oil was left out of sanctions and Britain kept the Suez Canal open, even though closing it would have cut Italy’s supply route to East Africa.'], ['AO2', 'Explain', 'Closing Suez or banning oil risked a war with Italy in the Mediterranean, and with the USA outside the League an oil ban might not work anyway, so the powers chose measures that looked tough but did not stop the invasion.']]
    ],
    why: 'One diplomatic and one practical reason, each tied to a specific decision.',
    weak: 'Level 2 (2 marks): “They did not want war. They wanted Italy as a friend.”'
  },
  {
    part: 'b', card: 'organs', focus: 'l1',
    q: 'Why did the League’s organisation make it difficult to take decisive action?',
    plan: ['R1 Unanimity + veto → slow, blocked by the guilty party', 'R2 No army → sanctions/force depended on members’ willingness'],
    answer: [
      [['AO2', 'Point', 'Decisions required unanimity, which made action slow and easy to block.'], ['AO1', 'Evidence', 'Both the Assembly and the Council had to agree unanimously, the Assembly met only once a year, and each permanent member of the Council — Britain, France, Italy and Japan — had a veto.'], ['AO2', 'Explain', 'A permanent member that was itself the aggressor could delay or block action against itself, and even when agreement was possible it took time; the Lytton Report took a year, by which time Japan controlled Manchuria.']],
      [['AO2', 'Point', 'The League also had no armed force of its own.'], ['AO1', 'Evidence', 'Under Article 16 its strongest measure was military action, but troops would have to be supplied by members, and none was obliged to send them.'], ['AO2', 'Explain', 'This meant every threat depended on governments, mainly Britain and France, being willing to risk their own soldiers and trade, so aggressors could calculate that the League’s condemnation would not be backed by force.']]
    ],
    why: 'Two separate features of the organisation, each linked to the specific way it slowed or weakened action, with an example.',
    weak: 'Level 2 (2 marks): “It needed everyone to agree and it had no army.” Features identified, effect not explained.'
  },
  {
    part: 'b', card: 'points', focus: 'v1',
    q: 'Why did Wilson propose the Fourteen Points?',
    plan: ['R1 Remove causes of war (secret treaties, arms race)', 'R2 Self-determination + League for lasting peace'],
    answer: [
      [['AO2', 'Point', 'Wilson wanted to remove what he saw as the causes of the war.'], ['AO1', 'Evidence', 'He blamed secret alliances and the arms race before 1914, so Point 1 demanded open diplomacy and Point 4 general disarmament.'], ['AO2', 'Explain', 'If states negotiated openly and had fewer weapons, suspicion would fall and a local crisis would be less likely to escalate into a world war, as it had in 1914.']],
      [['AO2', 'Point', 'He also wanted a peace that would last because it was fair.'], ['AO1', 'Evidence', 'Points such as 10 and 13 applied self-determination to the peoples of Austria-Hungary and Poland, and Point 14 proposed a League of Nations.'], ['AO2', 'Explain', 'Wilson believed that peoples ruled by others would keep rebelling, so letting nations govern themselves — and creating a League to settle future disputes — would remove grievances instead of storing them up.']]
    ],
    why: 'Separates the backward-looking aim (cure the causes of 1914) from the forward-looking one (prevent future war).',
    weak: 'Level 2 (2 marks): “Wilson wanted peace and a League.”'
  },

  /* ===================== PART (c) — 10 marks ===================== */
  {
    part: 'c', card: 'france', focus: 'v1',
    q: '“Clemenceau’s aims at the Paris Peace Conference were driven more by revenge than by the need for security.” How far do you agree? Explain your answer.',
    plan: [
      'Distinguish revenge (punishment for its own sake, humiliation) from security (preventing a future attack)',
      'AGREE: French losses and destruction; public anger; War Guilt; Hall of Mirrors symbolism; reparations beyond damage?',
      'DISAGREE: geography (shared border), population gap, 1870 and 1914; buffer-state aim; military terms; guarantee',
      'Judgement: security was the driving motive; revenge shaped the tone and presentation → disagree to a large extent'
    ],
    answer: [
      [['AO2', 'Introduction', 'Revenge means punishing Germany for what it had done; security means preventing it from doing it again. Both influenced Clemenceau, but his central aims were about security, so I disagree to a large extent.']],
      [['AO2', 'Point', 'There was a strong element of revenge in French demands.'], ['AO1', 'Evidence', 'About 1.4 million French soldiers had died and the retreating Germans had deliberately destroyed mines, railways and towns in northern France. French opinion was bitter, and the treaty was signed in the Hall of Mirrors, where the German Empire had been proclaimed after France’s defeat in 1871.'], ['AO2', 'Explain', 'Clemenceau needed to satisfy a public that wanted Germany punished, and the choice of venue and the War Guilt Clause suggest a wish to humiliate Germany as well as to weaken it.']],
      [['AO2', 'Point', 'However, his most important aims were about security.'], ['AO1', 'Evidence', 'France shared a border with Germany, had been invaded in 1870 and 1914, and had a smaller population and less industry. Clemenceau’s main demand was a separate Rhineland buffer state, and he accepted demilitarisation only in return for an Anglo-American guarantee to defend France.'], ['AO2', 'Explain', 'These are not the demands of a man seeking revenge but of one trying to stop a stronger neighbour invading for a third time. Even reparations had a security purpose: rebuilding France while limiting Germany’s capacity to rearm.']],
      [['AO2', 'Judgement', 'Overall I disagree to a large extent. Revenge shaped the tone of the peace — the War Guilt Clause and the Hall of Mirrors — and Clemenceau had to respond to French anger. But the test of his priorities is what he fought hardest for and what he accepted in exchange: he gave up the buffer state only for a guarantee of French security. Security, rooted in France’s geography and history, was the driving motive; revenge was a reason to be harsh, not the purpose of harshness.']]
    ],
    why: 'Defines both terms, gives revenge a fair hearing, and the judgement uses a clever test — what he fought hardest for and what he traded — to decide between motives.',
    weak: 'Level 3 (5 marks): “Clemenceau wanted revenge because France had suffered badly — 1.4 million soldiers died and the north was destroyed — so he wanted Germany to pay.” One side only.'
  },
  {
    part: 'c', card: 'versailles', focus: 'v4',
    q: '“The Treaty of Versailles was too harsh on Germany.” How far do you agree? Explain your answer.',
    plan: [
      'Criterion: “too harsh” = harsher than needed for security, and harsher than Germany could accept or bear',
      'AGREE: process (Diktat) + Art. 231 + blank-cheque reparations £6.6bn while losing 13% land, 75% iron ore',
      'DISAGREE: security case (1870/1914; 100,000 army; Rhineland stays German) + Brest-Litovsk comparison + Germany kept its industrial core',
      'Judgement: harsh in how it was imposed and in the open-ended money; not in its military terms → resentment came more from humiliation than from weakness'
    ],
    answer: [
      [['AO2', 'Introduction', 'Whether the treaty was “too harsh” depends on what it needed to achieve: security for France and a peace Germany would accept. I will argue that it was harsh in the way it was imposed and in its financial terms, but that much of it was justified by security needs, so I agree only to a moderate extent.']],
      [['AO2', 'Point', 'There is a strong case that the financial and moral terms were too harsh.'], ['AO1', 'Evidence', 'Under Article 231 Germany had to accept blame for the war, and this became the basis for reparations — a “blank cheque” that was only fixed in 1921 at £6.6 billion. At the same time Germany lost 13% of its European land, 75% of its iron ore and 26% of its coal.'], ['AO2', 'Explain', 'Germany was therefore asked to pay an enormous sum while losing the resources it needed to earn it. When it defaulted in 1922, France occupied the Ruhr, which triggered the hyperinflation of 1923 — showing the terms could destabilise the very state that was meant to pay.']],
      [['AO2', 'Point', 'The way the treaty was made added to the sense of injustice.'], ['AO1', 'Evidence', 'Germany was excluded from the negotiations and given the choice of signing or facing renewed war, while self-determination was denied to Germans — union with Austria was forbidden.'], ['AO2', 'Explain', 'This allowed Germans to call it a Diktat, and the new Weimar Republic was blamed for signing it, so the treaty undermined German democracy from the start.']],
      [['AO2', 'Point', 'However, many terms were a reasonable response to a real security problem.'], ['AO1', 'Evidence', 'France had been invaded in 1870 and 1914 and lost about 1.4 million soldiers. The treaty limited Germany to 100,000 men and demilitarised the Rhineland — but left the Rhineland German, rejecting Clemenceau’s demand for a separate buffer state.'], ['AO2', 'Explain', 'These terms reduced Germany’s ability to attack without dismembering it, and Germany kept its industrial heartland. Compared with the Treaty of Brest-Litovsk, which Germany itself imposed on Russia in 1918 and which took a third of Russia’s population, Versailles was arguably moderate.']],
      [['AO2', 'Judgement', 'Overall, I agree to a moderate extent. The military and territorial terms were defensible, because they answered France’s legitimate fear of a third invasion while leaving Germany a great power. What made the treaty too harsh was the combination of war guilt, open-ended reparations and the absence of any negotiation. Since a peace only lasts if the defeated can be brought to accept it, these elements mattered more than the army limits: they turned a defeated Germany into a resentful one, which is exactly what Lloyd George had warned against.']]
    ],
    why: 'Defines a criterion in the introduction, develops two arguments for and one strong argument against with precise evidence, and the conclusion evaluates — it explains which terms were harsh and WHY those mattered more (a peace must be accepted to last). That evaluation is what lifts it from Level 4 to Level 5.',
    weak: 'Level 3 (5–6 marks): “The treaty was too harsh because Germany lost 13% of its land and had to pay £6.6 billion. It also had to accept the blame. Germans called it a Diktat. So I agree it was too harsh.” Developed on one side only — the cap is 6/10, however good the detail.'
  },
  {
    part: 'c', card: 'fairness', focus: 'v4',
    q: '“The Treaty of Versailles could be justified at the time it was made.” How far do you agree? Explain your answer.',
    plan: [
      'Key phrase: “at the time” — judge by 1919 standards and knowledge, not by 1939 hindsight',
      'AGREE: public opinion & scale of destruction; security; Brest-Litovsk; compromise between Big Three',
      'DISAGREE: contemporaries themselves criticised it (Lloyd George’s Fontainebleau warning; Keynes 1919; Germans); self-determination applied unevenly',
      'Judgement: justified in its aims by 1919 standards, but even then informed observers predicted its dangers → partly justified'
    ],
    answer: [
      [['AO2', 'Introduction', 'The question asks whether the treaty could be justified by the standards and knowledge of 1919, not with hindsight of later events. By that test it was largely justifiable, although some of its critics in 1919 already identified its weaknesses.']],
      [['AO2', 'Point', 'In 1919 there were strong reasons for a severe treaty.'], ['AO1', 'Evidence', 'The war had killed around 1.4 million French and 0.9 million British soldiers, and northern France had been deliberately devastated during the German retreat. Germany itself had imposed the Treaty of Brest-Litovsk on Russia in 1918, taking vast territory and resources.'], ['AO2', 'Explain', 'Victorious publics expected Germany to pay, and Brest-Litovsk suggested Germany would have imposed something harsher had it won, so a punitive peace seemed both fair and necessary to most people in Allied countries.']],
      [['AO2', 'Point', 'The treaty was also a genuine compromise rather than a purely vengeful peace.'], ['AO1', 'Evidence', 'Clemenceau did not get the Rhineland separated or Germany broken up; the League and new states such as Poland reflected Wilson’s principles; and Lloyd George kept the reparations figure out of the treaty itself.'], ['AO2', 'Explain', 'Because three very different aims were balanced against each other, the result was defensible as the best agreement available in 1919.']],
      [['AO2', 'Point', 'However, even at the time it was criticised by well-informed people, which weakens the claim.'], ['AO1', 'Evidence', 'In March 1919 Lloyd George’s Fontainebleau Memorandum warned that an unjust peace would leave Germany seeking revenge, and in 1919 the British economist Keynes argued that the reparations would ruin Germany and harm all of Europe. Germans across the political spectrum denounced it as a Diktat.'], ['AO2', 'Explain', 'These were not judgements made with hindsight: they show that its dangers — resentment and economic instability — were foreseeable in 1919. Self-determination was also applied unevenly, with Germans placed under Polish and Czech rule and union with Austria banned.']],
      [['AO2', 'Judgement', 'Overall I largely agree. The treaty’s aims — security for France, compensation for real destruction, and a League to keep the peace — were justifiable to most people in 1919, and it was more moderate than many in France wanted. But the fact that its own chief negotiator and leading experts warned against parts of it shows it was not fully justified even by the standards of the time. It could be justified as a compromise, but not as a just or lasting settlement.']]
    ],
    why: 'Unpacks the key phrase “at the time” and uses it as the criterion throughout — including using contemporary critics, which is the sharpest counter-argument because it meets the question on its own terms.',
    weak: 'Level 3 (6 marks): “It could not be justified because it caused Hitler to rise and led to the Second World War.” Uses hindsight, which ignores “at the time”, and argues one side only.'
  },
  {
    part: 'c', card: 'paris', focus: 'v2',
    q: '“Clemenceau was the most successful of the Big Three at the Paris Peace Conference.” How far do you agree? Explain your answer.',
    plan: [
      'Criterion: success = how far each got his MOST IMPORTANT aim',
      'Clemenceau: Alsace-Lorraine, 100k army, Rhineland demilitarised, reparations, Saar — BUT no buffer state, guarantee collapsed',
      'Lloyd George: navy, colonies, Germany intact for trade — BUT reparations he thought too high',
      'Wilson: League, self-determination in E. Europe — BUT Senate rejected treaty/League',
      'Judgement: LG most successful because his core aims were achieved and secure; Clemenceau’s security depended on enforcement'
    ],
    answer: [
      [['AO2', 'Introduction', 'Success should be measured by how far each leader achieved what mattered most to him. On that basis Clemenceau did well, but Lloyd George was more successful, because his central aims were achieved more completely and more securely.']],
      [['AO2', 'Point', 'Clemenceau gained a great deal of what France wanted.'], ['AO1', 'Evidence', 'France regained Alsace-Lorraine, took the Saar’s coal for 15 years, and Germany’s army was cut to 100,000 with no tanks, aircraft or troops in the Rhineland. Article 231 established the basis for reparations.'], ['AO2', 'Explain', 'Germany was therefore weaker militarily and France was compensated, which met his aim of making a third invasion difficult.']],
      [['AO2', 'Point', 'But Clemenceau failed in his most important aim — lasting security.'], ['AO1', 'Evidence', 'He did not get the Rhineland made into an independent buffer state, and the Anglo-American guarantee to defend France collapsed when the US Senate rejected the treaty. In France he was criticised as too lenient and lost the presidential election of 1920.'], ['AO2', 'Explain', 'France’s security now depended on enforcing restrictions on a country with a larger population and industry, so his gains were real but fragile.']],
      [['AO2', 'Point', 'Lloyd George achieved his core aims more fully.'], ['AO1', 'Evidence', 'The German navy was reduced to six battleships and its fleet was scuttled at Scapa Flow, Britain gained German colonies as mandates, and Germany was kept intact as a potential trading partner.'], ['AO2', 'Explain', 'Britain’s naval and imperial supremacy — its central interest — was secured immediately and did not depend on future enforcement, although he privately thought reparations too high. Wilson was the least successful: he secured the League and self-determination for peoples such as the Poles, but the Senate’s refusal to join the League meant his most important achievement was crippled.']],
      [['AO2', 'Judgement', 'I therefore disagree to a large extent. Clemenceau won more of his individual demands than Wilson, but his overriding aim of permanent security was only partly met and soon undermined. Lloyd George’s key aims were achieved in full and were self-enforcing — the German fleet was gone and the colonies were British mandates. Because success should be judged by the most important aims and how secure they were, Lloyd George, not Clemenceau, was the most successful.']]
    ],
    why: 'Sets a criterion (core aims, and how secure they were), deals with all three leaders but keeps the focus on the named one, and the judgement explains why the criterion favours Lloyd George.',
    weak: 'Level 4 (7 marks): lists what each leader gained and lost, but ends “So all three got some things they wanted.” Both sides explained, but no reasoned judgement.'
  },
  {
    part: 'c', card: 'ruhr', focus: 'v3',
    q: '“The Treaty of Versailles was the main cause of Germany’s problems between 1919 and 1923.” How far do you agree? Explain your answer.',
    plan: [
      'AGREE: reparations → default → Ruhr → hyperinflation; Diktat/army cuts → Freikorps, Kapp, assassinations',
      'DISAGREE: war debts + printing money from 1914; government decisions (passive resistance, printing); Weimar weaknesses; left-wing revolt (Spartacists) unrelated to treaty',
      'Judgement: treaty the main trigger but government choices turned crisis into catastrophe → agree to a large extent, with qualification'
    ],
    answer: [
      [['AO2', 'Introduction', 'The treaty caused or worsened many of Germany’s problems, especially the 1923 crisis, but some problems existed before it and others were made worse by German decisions. I agree to a large extent, while recognising those other causes.']],
      [['AO2', 'Point', 'The treaty was the root of the economic crisis of 1923.'], ['AO1', 'Evidence', 'Reparations of £6.6 billion were set in 1921; Germany paid its first instalment but defaulted in 1922, and in January 1923 French and Belgian troops occupied the Ruhr to take goods instead.'], ['AO2', 'Explain', 'Passive resistance halted production in Germany’s main industrial area, so tax income collapsed while spending rose, and the resulting gap was filled by printing money — hyperinflation followed directly from the reparations dispute.']],
      [['AO2', 'Point', 'The treaty also caused much of the political violence.'], ['AO1', 'Evidence', 'Nationalists blamed the “November criminals” who had signed it. The army cuts left former soldiers in the Freikorps, who backed the Kapp Putsch in March 1920 when the government tried to disband them, and right-wing extremists murdered ministers such as Erzberger and Rathenau.'], ['AO2', 'Explain', 'Because the Republic was associated with the humiliation of the Diktat, it lacked legitimacy, which encouraged attempts to overthrow it.']],
      [['AO2', 'Point', 'However, other causes were important.'], ['AO1', 'Evidence', 'Germany had financed the war by borrowing and printing money, so inflation had already begun before 1919. The Spartacist rising of January 1919 came from communists inspired by Russia, not from the treaty. And in 1923 it was the government that chose passive resistance and chose to print money to pay strikers.'], ['AO2', 'Explain', 'This shows the treaty created pressures, but wartime debt, deep political divisions and the government’s own responses determined how severe the problems became.']],
      [['AO2', 'Judgement', 'Overall I agree to a large extent. Without reparations there would have been no Ruhr occupation, and without the Diktat the Republic’s enemies would have lost their most powerful grievance, so the treaty was the most important single cause. But it was not the only one: inflation predated it, and the decision to print money turned a crisis into a catastrophe. The fact that Stresemann was able to end the crisis by November 1923 without the treaty changing shows that German policy also mattered.']]
    ],
    why: 'Tests the treaty against other factors and uses a strong piece of reasoning in the judgement: the crisis was ended by German decisions while the treaty stayed the same, so the treaty cannot be the whole explanation.',
    weak: 'Level 4 (7 marks): explains reparations → Ruhr well and mentions that the government printed money, but the conclusion just restates “the treaty was the main cause” without weighing.'
  },
  {
    part: 'c', card: 'enforcement', focus: 'l1',
    q: '“Weaknesses in its organisation and membership made the League’s failure inevitable.” How far do you agree? Explain your answer.',
    plan: [
      '“Inevitable” = bound to happen whatever anyone did — an absolute claim, so one counter-example damages it',
      'AGREE: USA absent; Germany/USSR excluded; unanimity; no army; Britain/France self-interest; Council veto',
      'DISAGREE: 1920s successes (Åland, Bulgaria) + agencies; 1930s failures caused by Depression and choices (Suez/oil)',
      'Judgement: weaknesses made failure LIKELY when great powers were aggressors, but not inevitable'
    ],
    answer: [
      [['AO2', 'Introduction', '“Inevitable” means bound to happen whatever anyone did. The League’s weaknesses made it fragile, but its successes and the role of later choices show failure was not inevitable, so I disagree to a large extent.']],
      [['AO2', 'Point', 'The League’s membership was seriously weakened from the start.'], ['AO1', 'Evidence', 'The USA never joined after the Senate rejected the treaty; Germany was excluded until 1926 and the USSR until 1934, and Japan left in 1933.'], ['AO2', 'Explain', 'Without the world’s greatest economic power, sanctions could always be evaded by trading with America, and the League depended on Britain and France, who put their own interests first — as at Vilna in 1920, when they would not act against Poland.']],
      [['AO2', 'Point', 'Its organisation also made decisive action difficult.'], ['AO1', 'Evidence', 'Decisions in the Assembly and Council had to be unanimous, each permanent Council member had a veto, and the League had no army of its own.'], ['AO2', 'Explain', 'A great power on the Council, such as Italy or Japan, could block or delay action against itself, and any military threat depended on members volunteering troops, so its threats were easy to ignore.']],
      [['AO2', 'Point', 'However, the League worked well despite these weaknesses in the 1920s.'], ['AO1', 'Evidence', 'It settled the Åland Islands dispute in 1921 and forced Greece out of Bulgaria in 1925, while its agencies helped 425,000 refugees and freed 200,000 slaves in Sierra Leone.'], ['AO2', 'Explain', 'The same structure produced these successes, which shows it could work when members cooperated. The decisive failures came in the 1930s after the Depression, and over Abyssinia Britain and France chose to leave oil out of sanctions and keep Suez open — choices, not structural necessities.']],
      [['AO2', 'Judgement', 'Overall I agree only to a limited extent. The weaknesses made failure likely whenever a great power was the aggressor, because the League could do nothing that Britain and France would not do. But “inevitable” is too strong: the League had real successes, and in Abyssinia the tools to make sanctions bite existed and were not used. Its failure was the result of its weaknesses combined with the Depression and members’ choices, not of its weaknesses alone.']]
    ],
    why: 'Exploits the absolute word “inevitable” — showing that failure was likely rather than certain is a precise, evaluative judgement.',
    weak: 'Level 3 (5 marks): “The League was weak because America didn’t join, it had no army and decisions had to be unanimous. So it was bound to fail.” Lists weaknesses; one-sided.'
  },
  {
    part: 'c', card: 'aland', focus: 'l2',
    q: '“The League of Nations was successful in keeping the peace in the 1920s.” How far do you agree? Explain your answer.',
    plan: [
      'Criterion: success = disputes settled without war AND League authority respected',
      'AGREE: Åland 1921; Upper Silesia 1921; Bulgaria 1925; no major war in the decade',
      'DISAGREE: Vilna 1920 (Poland kept it); Corfu 1923 (great power bypassed); Ruhr 1923 outside League; Locarno/Kellogg–Briand made outside League',
      'Judgement: successful against small states only → pattern: success depended on who the aggressor was'
    ],
    answer: [
      [['AO2', 'Introduction', 'The League kept the peace in several disputes in the 1920s, but it succeeded mainly when small states were involved and failed when a stronger power defied it. I agree only to a moderate extent.']],
      [['AO2', 'Point', 'The League settled several disputes peacefully.'], ['AO1', 'Evidence', 'In 1921 it awarded the Åland Islands to Finland with safeguards for the Swedish-speaking islanders, and Sweden accepted. In 1925, when Greece invaded Bulgaria after a border shooting, the League ordered Greece to withdraw and pay £45,000 compensation, and Greece complied.'], ['AO2', 'Explain', 'In both cases war was prevented and the League’s decision was obeyed, which is exactly what collective security was meant to achieve.']],
      [['AO2', 'Point', 'However, when stronger states were involved the League was defied or bypassed.'], ['AO1', 'Evidence', 'In 1920 Poland seized Vilna and refused to withdraw, and Britain and France would not act. In 1923 Mussolini occupied Corfu after the murder of General Tellini, and the Conference of Ambassadors made Greece pay Italy 50 million lire.'], ['AO2', 'Explain', 'Here the aggressor gained from using force, which undermined the principle that disputes should be settled by the League rather than by strength.']],
      [['AO2', 'Point', 'The most important agreements of the decade were also made outside the League.'], ['AO1', 'Evidence', 'France occupied the Ruhr in 1923 without reference to the League, and the Locarno Treaties of 1925 and the Kellogg–Briand Pact of 1928 were negotiated separately.'], ['AO2', 'Explain', 'This suggests that the great powers did not trust the League to guarantee their own security, and that the peace of the late 1920s owed more to them than to it.']],
      [['AO2', 'Judgement', 'Overall I agree to a moderate extent. There was no major war in the 1920s, and the League did resolve disputes between smaller states. But the pattern is clear: Greece obeyed in 1925, yet Italy was rewarded for similar behaviour in 1923. A peacekeeping system that only works against the weak has not really been tested, so the League’s 1920s record shows it could manage minor disputes but had not shown it could stop a great power.']]
    ],
    why: 'Identifies a pattern (success depended on the aggressor’s strength) and uses the Corfu–Bulgaria comparison as evidence in the judgement — evaluation, not just summary.',
    weak: 'Level 3 (5 marks): “The League solved the Åland Islands, Upper Silesia and Bulgaria disputes, so it was successful.” One-sided.'
  },
  {
    part: 'c', card: 'welfare', focus: 'l3',
    q: '“The League’s humanitarian work was more successful than its peacekeeping.” How far do you agree? Explain your answer.',
    plan: [
      'Comparative question: must weigh BOTH, not describe each',
      'AGREE: refugees 425k; slavery 200k, Tanganyika 50%→4%; Health Org → WHO; worked with non-members',
      'DISAGREE (qualify): ILO recommendations often ignored; slavery persisted; peacekeeping had successes too (Åland, Bulgaria)',
      'Judgement: agree to a large extent — humanitarian work needed cooperation, not coercion, so the League’s weakness mattered less'
    ],
    answer: [
      [['AO2', 'Introduction', 'Both areas had successes and failures, but the humanitarian work achieved more of what it set out to do and left a lasting legacy, so I agree to a large extent.']],
      [['AO2', 'Point', 'The humanitarian agencies achieved large, measurable results.'], ['AO1', 'Evidence', 'Nansen’s Refugee Organisation helped about 425,000 displaced people between 1920 and 1922; the Slavery Commission helped free 200,000 slaves in Sierra Leone; and the Health Organisation helped prevent a typhus epidemic in Siberia and later became the World Health Organisation.'], ['AO2', 'Explain', 'These successes did not depend on forcing anyone to obey. Governments wanted help with refugees and disease, so the League’s lack of an army hardly mattered and it could even work with non-members such as the USA and the USSR.']],
      [['AO2', 'Point', 'Its peacekeeping was much less consistent.'], ['AO1', 'Evidence', 'It succeeded over the Åland Islands and Bulgaria, but failed when Poland seized Vilna (1920) and Italy occupied Corfu (1923), and in the 1930s Japan kept Manchuria and Italy conquered Abyssinia.'], ['AO2', 'Explain', 'Peacekeeping required the League to coerce determined states, so its structural weaknesses — no army and dependence on Britain and France — were fatal in exactly the crises that mattered most.']],
      [['AO2', 'Point', 'However, the humanitarian work had clear limits too.'], ['AO1', 'Evidence', 'The ILO could only recommend: its proposed minimum working age of 15 was not adopted even in Britain until after the Second World War, and the Slavery Commission’s 1937 report admitted that slave trading continued.'], ['AO2', 'Explain', 'Where reforms cost governments money or challenged employers, the League had no more power to compel than it did in disputes.']],
      [['AO2', 'Judgement', 'Overall I agree to a large extent. Both kinds of work shared the same weakness — the League could only persuade. But humanitarian problems were ones that governments mostly wanted solved, so persuasion and expertise were enough, while peacekeeping failed against aggressors who did not want to be stopped. Because the humanitarian work saved hundreds of thousands of lives and survived the League itself, while its peacekeeping collapsed by 1936, the humanitarian work was the more successful.']]
    ],
    why: 'Treats it as a genuine comparison, and the judgement explains WHY one succeeded and the other failed (cooperation versus coercion) — a strong analytical idea.',
    weak: 'Level 4 (7 marks): a paragraph on agencies and a paragraph on disputes, with a conclusion that says “so the humanitarian work was more successful” without explaining why.'
  },
  {
    part: 'c', card: 'depression', focus: 'l4',
    q: '“The Depression was the main reason for the League’s failures in the 1930s.” How far do you agree? Explain your answer.',
    plan: [
      'AGREE: created aggressors (Japan silk/militarists → Manchuria; Mussolini’s search for glory); destroyed will for sanctions; USA isolationist',
      'DISAGREE: structural flaws (no army, unanimity, USA absent) predate it; British/French CHOICES over Abyssinia (Hoare–Laval, Suez, oil) driven by fear of Hitler',
      'Judgement: Depression = the condition that turned weaknesses into failure; but Abyssinia shows choices decisive → partly agree'
    ],
    answer: [
      [['AO2', 'Introduction', 'The Depression transformed the international situation, making aggression more attractive and sanctions harder to impose. But the League’s structural weaknesses and the decisions of Britain and France were also crucial, so I agree only partly.']],
      [['AO2', 'Point', 'The Depression helped create the aggression the League had to face.'], ['AO1', 'Evidence', 'After the Wall Street Crash of 1929, Japan’s silk exports to the USA collapsed. Militarists blamed weak politicians and argued that conquering Manchuria would provide raw materials and markets; Japan invaded in 1931.'], ['AO2', 'Explain', 'Economic collapse discredited moderate governments and made expansion look like a solution, so the League faced determined great-power aggressors for the first time.']],
      [['AO2', 'Point', 'It also weakened the League’s ability to respond.'], ['AO1', 'Evidence', 'With unemployment of around six million in Germany by 1932 and severe slumps in Britain and France, members were unwilling to impose sanctions that would cost them trade with Japan, and the USA, outside the League, was even more isolationist.'], ['AO2', 'Explain', 'Economic sanctions — the League’s main weapon — therefore looked too costly to use, which is why Manchuria was answered with an inquiry that took a year.']],
      [['AO2', 'Point', 'However, the League’s failures also came from weaknesses that existed before 1929 and from deliberate choices.'], ['AO1', 'Evidence', 'It had no army, required unanimity and lacked the USA from the start. Over Abyssinia in 1935–36, Britain and France left oil off the sanctions list, kept the Suez Canal open and, in the Hoare–Laval Plan, offered Mussolini two-thirds of the country.'], ['AO2', 'Explain', 'These decisions were driven mainly by their wish to keep Mussolini as an ally against Hitler after the Stresa Front, not by economics. The tools to stop Italy existed and were not used.']],
      [['AO2', 'Judgement', 'Overall I agree to a limited extent. The Depression was the condition that turned the League’s weaknesses into failures: it produced the aggressors and made members reluctant to act, which matters most for Manchuria. But it was not the main reason for the most damaging failure, Abyssinia, where Britain and France had the means to act and chose not to for strategic reasons. The main reason was the unwillingness of the leading members to put the League before their own interests — the Depression made that unwillingness more likely, but did not make it certain.']]
    ],
    why: 'Distinguishes conditions from decisive causes and tests the claim against each crisis separately — the judgement differs between Manchuria and Abyssinia, which is sophisticated evaluation.',
    weak: 'Level 3 (6 marks): “The Depression caused unemployment, so countries became aggressive and nobody wanted sanctions. So the Depression was the main reason.” One-sided, with no other factor tested.'
  },
  {
    part: 'c', card: 'abyssinia', focus: 'l4',
    q: '“The main reason the League failed over Abyssinia was its lack of an army.” How far do you agree? Explain your answer.',
    plan: [
      'AGREE: no army → no credible threat; members would not risk war; Italy a great power with a strong navy',
      'DISAGREE: economic tools existed but were weakened (oil, Suez); Hoare–Laval; Stresa priorities; USA outside',
      'Counterfactual test: even WITH an army, would Britain/France have used it? → choices decisive'
    ],
    answer: [
      [['AO2', 'Introduction', 'The lack of an army limited the League’s options, but the more important reason for failure was that Britain and France chose not to use the economic measures that were available. I agree only to a limited extent.']],
      [['AO2', 'Point', 'Without an army, the League could not physically stop Italy.'], ['AO1', 'Evidence', 'Italy invaded in October 1935 from Eritrea and Italian Somaliland with a modern army, aircraft and poison gas. The League could only ask members to supply troops, and none offered.'], ['AO2', 'Explain', 'Mussolini knew that no force would oppose him on the ground, so condemnation and sanctions carried no immediate military threat and he could complete the conquest by May 1936.']],
      [['AO2', 'Point', 'However, the League had economic weapons that could have worked, and they were deliberately weakened.'], ['AO1', 'Evidence', 'Sanctions from November 1935 banned arms, loans and Italian imports, but not oil, and Britain kept the Suez Canal — Italy’s supply route to East Africa — open. In December the Hoare–Laval Plan proposed giving Italy about two-thirds of Abyssinia.'], ['AO2', 'Explain', 'An oil embargo and the closing of Suez could have halted the Italian army without a League force. Britain and France held back because they wanted Mussolini as an ally against Hitler after the Stresa Front of April 1935, and the leak of Hoare–Laval showed that they were negotiating with the aggressor.']],
      [['AO2', 'Point', 'The absence of the USA also limited what sanctions could achieve.'], ['AO1', 'Evidence', 'The USA was not a member and was not bound by the sanctions.'], ['AO2', 'Explain', 'Members feared that an oil ban would be undermined by American suppliers, which gave them an excuse not to impose it — although this too was a judgement they chose to make.']],
      [['AO2', 'Judgement', 'Overall I agree only to a limited extent. If the League had had an army, it would still have needed Britain and France to agree to use it — and their behaviour over Suez and oil shows they were not prepared to risk war with Italy. The lack of an army was a weakness, but the decisive reason was the leading members’ choice to put their strategic interests before collective security.']]
    ],
    why: 'Uses a counterfactual test in the judgement (“even with an army, would they have used it?”) to explain why one factor outweighs the other — a strong evaluative technique.',
    weak: 'Level 3 (6 marks): “The League had no army so it couldn’t stop Italy. Its sanctions were weak too because they didn’t include oil.” Two points identified, the counter-argument not explained, no weighing.'
  },
  {
    part: 'c', card: 'members', focus: 'l1',
    q: '“The absence of the USA was the main reason for the League’s failure.” How far do you agree? Explain your answer.',
    plan: [
      'AGREE: sanctions undermined (trade with USA); loss of the strongest power; League seen as a victors’ club run by Britain/France',
      'DISAGREE: the USA was absent during the 1920s successes too; Britain/France choices (Vilna, Corfu, Suez); Depression',
      'Judgement: a significant weakness, but a constant — it cannot explain why the League succeeded in some cases and failed in others'
    ],
    answer: [
      [['AO2', 'Introduction', 'American absence weakened the League throughout its existence, but it was not the main reason for its failures, because those failures depended on the choices of the members who did belong. I agree only to a limited extent.']],
      [['AO2', 'Point', 'US absence seriously weakened economic sanctions.'], ['AO1', 'Evidence', 'The US Senate refused to ratify the treaty, so the world’s largest economy never joined. During the Manchurian crisis the USA was Japan’s main trading partner, and over Abyssinia members feared that an oil embargo would be undermined by American suppliers.'], ['AO2', 'Explain', 'Sanctions only work if the aggressor cannot trade elsewhere, so without the USA the League’s main non-military weapon was weakened, and members had an excuse not to use it.']],
      [['AO2', 'Point', 'It also left the League dependent on Britain and France.'], ['AO1', 'Evidence', 'With the USA absent and Germany and the USSR excluded at first, the League was led by two European powers with their own empires and priorities.'], ['AO2', 'Explain', 'This made it look like a “victors’ club”, and meant it would only act when British and French interests allowed.']],
      [['AO2', 'Point', 'However, the decisive failures were caused by members’ own decisions.'], ['AO1', 'Evidence', 'Over Abyssinia, Britain kept the Suez Canal open and oil was left out of sanctions, and the Hoare–Laval Plan offered Italy two-thirds of the country. None of these decisions needed American involvement.'], ['AO2', 'Explain', 'Britain and France had the power to block Italy’s supply route themselves but chose not to, to keep Mussolini as an ally against Hitler.']],
      [['AO2', 'Judgement', 'Overall I agree to a limited extent. US absence was a constant weakness, but a constant cannot explain why the League succeeded over Bulgaria in 1925 and failed over Abyssinia in 1935 — the USA was absent both times. What changed was the strength of the aggressor and the willingness of Britain and France to act, so those were the more important reasons.']]
    ],
    why: 'The judgement uses a precise logical argument: a factor that was always present cannot explain why outcomes varied. Examiners reward this kind of reasoning highly.',
    weak: 'Level 3 (6 marks): “America was the most powerful country, so without it sanctions didn’t work and the League was weak.” One side developed.'
  },
  {
    part: 'c', card: 'lytton', focus: 'l4',
    q: '“The Manchurian crisis did more damage to the League than the Abyssinian crisis.” How far do you agree? Explain your answer.',
    plan: [
      'Criterion: damage = loss of authority/credibility + loss of members + encouragement to other aggressors',
      'AGREE (Manchuria): first great-power aggression went unpunished; Japan left 1933; precedent for Italy and Germany',
      'DISAGREE (Abyssinia): League actually tried sanctions and failed in public; Hoare–Laval showed leaders betraying League; European power next door; sanctions lifted July 1936 → League finished as a peacekeeper',
      'Judgement: Abyssinia more damaging — Manchuria could be excused by distance; Abyssinia could not'
    ],
    answer: [
      [['AO2', 'Introduction', 'Both crises damaged the League, but in different ways. Manchuria set a dangerous precedent, while Abyssinia destroyed the League’s credibility completely. I disagree to a large extent: Abyssinia did more damage.']],
      [['AO2', 'Point', 'Manchuria was the first time a great power used force and got away with it.'], ['AO1', 'Evidence', 'Japan invaded in 1931 and set up Manchukuo in 1932. The Lytton Report took a year to condemn Japan, and when the Assembly accepted it by 42 votes to 1 in February 1933, Japan simply left the League and kept Manchuria.'], ['AO2', 'Explain', 'This showed future aggressors that the League would investigate and condemn but not act, and Japan’s departure removed a permanent Council member. In that sense Manchuria opened the door for Mussolini and Hitler.']],
      [['AO2', 'Point', 'However, Manchuria’s damage was limited by its circumstances.'], ['AO1', 'Evidence', 'It was thousands of miles from Europe, it came at the worst point of the Depression, and Japan’s main trading partner, the USA, was outside the League.'], ['AO2', 'Explain', 'Members could plausibly argue that effective action was impossible, so the failure could be excused as one of distance and circumstance rather than principle.']],
      [['AO2', 'Point', 'Abyssinia was more damaging because the League tried, and was seen to fail.'], ['AO1', 'Evidence', 'Italy invaded a fellow member in Africa in October 1935, close to British and French territory and to the Suez Canal. The League imposed sanctions but left out oil; the Hoare–Laval Plan revealed that Britain and France were secretly offering Italy two-thirds of Abyssinia; and in July 1936 sanctions were lifted after Italy had won.'], ['AO2', 'Explain', 'There was no excuse of distance or lack of means: Britain could have closed Suez. The League’s leading members were seen to betray its principles, so after 1936 no state relied on collective security.']],
      [['AO2', 'Judgement', 'Overall I disagree to a large extent. Manchuria set the precedent, but its failure could be put down to impossible circumstances. Abyssinia showed that even when the League acted and the means to succeed existed, its leading members would sacrifice it for their own interests. A failure of will is more damaging than a failure of means, because it destroys trust in the system itself — which is why Abyssinia, not Manchuria, ended the League as a peacekeeping body.']]
    ],
    why: 'Defines “damage”, gives Manchuria its full weight before turning, and the judgement rests on a clear principle — a failure of will is worse than a failure of means.',
    weak: 'Level 4 (7 marks): narrates both crises accurately and concludes “both were very damaging”. Both sides explained, but there is no comparison and no judgement.'
  }
];
