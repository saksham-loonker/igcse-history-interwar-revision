/* Syllabus map and argued revision notes.
   Source: Cambridge IGCSE History 0470 syllabus for 2027–2028 (Core content, Option B, key questions 1–2).
   The 2024–2026 syllabus uses the same key questions and focus points.

   Each focus point:
   { id, q (official focus point wording), cards (event-card ids),
     big:   the central argument in two or three sentences,
     know:  must-know evidence (precise, examinable),
     agree / disagree: the two lines of argument for a “how far” question on this focus point,
     judge: a model judgement — note how it weighs, not just summarises,
     traps: misconceptions and errors that cost marks } */

const syllabusMeta = {
  papers: [
    ['Paper 1 · Structured questions', '2 h · 60 marks · 40%', 'Two Core questions (Section A) + one Depth Study question (Section B). Each: (a) 4, (b) 6, (c) 10. AO1 33% / AO2 67%.'],
    ['Paper 2 · Document questions', '1 h 45 · 40 marks · 30%', 'One question, five parts, up to seven sources on the prescribed topic. AO3 80% / AO1 20%.'],
    ['Component 3 (coursework) or Paper 4', '40 marks · 30%', 'Your school chooses: coursework (up to 2000 words) or Paper 4 (alternative to coursework, 1 h).']
  ],
  aos: [
    ['AO1 · 30%', 'Recall, select, organise and deploy knowledge of the syllabus content.'],
    ['AO2 · 45%', 'Construct historical explanations using cause and consequence, change and continuity, similarity and difference, and the motives, emotions, intentions and beliefs of people in the past.'],
    ['AO3 · 25%', 'Understand, interpret, evaluate and use a range of sources as evidence, in their historical context.']
  ],
  commandWords: [
    ['Describe', 'State the points of a topic / give characteristics and main features. → Part (a). Facts with detail; no explanation.'],
    ['Explain', 'Set out purposes or reasons / make the relationships between things clear / say why and/or how, supported with relevant evidence. → Part (b). Reasons + mechanism.'],
    ['Discuss', 'Write about issue(s) or topic(s) in depth in a structured way.'],
    ['How far do you agree …?', 'Not a formal command word but the standard Part (c) form: argue both sides and reach a reasoned judgement on the extent.']
  ],
  prescribed: ['Mar 2027 (India): Was the Treaty of Versailles fair?', 'Jun 2027: USSR control over Eastern Europe', 'Nov 2027: Was the Treaty of Versailles fair?', 'Mar & Nov 2028: Who was to blame for the Cold War?', 'Jun 2028: Hitler’s foreign policy and 1939'],
  scopeNote: 'The textbook chapter is titled “Were the peace treaties of 1919–23 fair?” (an older syllabus wording). The current key question is about the Treaty of Versailles only. The other treaties (Saint-Germain, Trianon, Neuilly, Sèvres, Lausanne) remain on the event cards as context and comparison, but questions will be set on Versailles.'
};

const syllabus = [
  {
    id: 'peace', topic: 'peace',
    kq: 'Was the Treaty of Versailles fair?',
    specified: ['The roles of Wilson, Clemenceau and Lloyd George in the peacemaking process', 'The terms of the Treaty', 'Social, economic and political impact of the Treaty in Germany to the end of 1923', 'Contemporary opinions about the Treaty'],
    focus: [
      {
        id: 'v1', q: 'What were the motives and aims of the Big Three at Versailles?',
        cards: ['armistice', 'points', 'france', 'britain'],
        big: 'Each leader’s aims grew out of his country’s war experience and position. France, invaded twice and devastated, wanted security through a permanently weak Germany. Britain, an island trading empire, wanted naval supremacy, colonies and a Germany strong enough to trade and resist communism. The USA, barely touched and far away, could afford idealism: a fair peace and a League. Aims followed from interests — that is the explanatory key.',
        know: ['Clemenceau (“the Tiger”): Rhineland as a separate buffer state; army crippled; reparations for damage; Alsace-Lorraine back; Saar coal. France: about 1.4 million soldiers dead; invaded 1870 and 1914; northern France wrecked.',
          'Lloyd George: publicly “make Germany pay” (Dec 1918 election); privately moderate — Fontainebleau Memorandum (March 1919) warned an unjust peace would cause a war of revenge. Wanted naval supremacy, German colonies, German trade revived, a barrier to Bolshevism.',
          'Wilson: Fourteen Points (Jan 1918) — open diplomacy (1), freedom of the seas (2), free trade (3), disarmament (4), self-determination (e.g. 10, 13), League of Nations (14). Wanted punishment but not a peace of revenge.',
          'Pressures on them: French and British public opinion wanted harshness; Wilson’s Democrats lost control of Congress in November 1918.'],
        agree: 'Claim tested: “The Big Three were driven by national self-interest rather than by principle.” FOR: Clemenceau’s demands (buffer state, Saar coal, reparations) all served French security and recovery; Lloyd George wanted the German navy and colonies removed but German trade revived — British interests at every point; even Wilson’s free trade and freedom of the seas suited a rising American economy.',
        disagree: 'AGAINST: Wilson’s self-determination and League were genuine principles that he pursued at real political cost at home; Lloyd George’s Fontainebleau Memorandum argued for moderation on grounds of justice as well as interest; and Clemenceau’s fear was rooted in two real invasions, not simple greed or revenge.',
        judge: 'Self-interest explains Clemenceau and Lloyd George best, and even Wilson’s ideals fitted American interests — but each leader’s “interest” was shaped by his country’s war experience (geography, losses, economy). Explaining aims through that experience, rather than labelling them “harsh” or “lenient”, is what turns description into AO2 explanation.',
        traps: ['Saying Wilson wanted no punishment at all — he accepted that Germany should pay for damage and lose Alsace-Lorraine.', 'Saying Lloyd George simply wanted a lenient peace — he wanted the German navy and colonies removed.', 'Describing aims without explaining WHY each leader held them.']
      },
      {
        id: 'v2', q: 'Why did the victors not get everything they wanted?',
        cards: ['paris', 'versailles', 'guarantee', 'mandates'],
        big: 'Three leaders with incompatible aims had to agree one treaty, so almost every clause was a compromise that fully satisfied nobody. Domestic politics then limited both what they could concede and what they could deliver. Compromise explains the terms; politics at home explains why even the agreed terms disappointed.',
        know: ['Rhineland: Clemenceau wanted a separate state; Wilson and Lloyd George refused. Compromise: demilitarised, Allied occupation for 15 years, plus an Anglo-American guarantee to France.',
          'Saar: France wanted it; compromise — League rule for 15 years, French use of coal, then a plebiscite.',
          'Reparations: Lloyd George and Wilson kept the figure out of the treaty; set in 1921 at £6.6 billion.',
          'Self-determination applied to Poland, Czechoslovakia and Yugoslavia, but not to Germans (Anschluss banned; Germans in the Sudetenland and Polish Corridor).',
          'Freedom of the seas (Point 2) rejected by Britain.',
          'US Senate rejected the treaty (Nov 1919, Mar 1920): no US membership of the League and the guarantee to France collapsed.'],
        agree: 'Clemenceau got the most concrete gains (Alsace-Lorraine, a 100,000 army, a demilitarised Rhineland), yet French opinion thought the treaty too soft, and he lost the presidential election in January 1920.',
        disagree: 'Lloyd George came closest to his goals — the German fleet was gone (scuttled at Scapa Flow) and Britain gained colonies as mandates — but he believed the reparations and the Polish borders stored up trouble.',
        judge: 'The deepest reason is that their aims were incompatible: a treaty harsh enough for French security was too harsh for Wilson’s fair peace and Britain’s trade. Wilson was the most disappointed because his central achievement, the League, was rejected by his own country.',
        traps: ['Writing “the Big Three disagreed” without giving the specific compromise (Rhineland, Saar, reparations).', 'Forgetting the US Senate — it is the clearest example of a leader unable to deliver what he agreed.']
      },
      {
        id: 'v3', q: 'What was the impact of the Treaty on Germany up to the end of 1923?',
        cards: ['germans', 'unrest', 'reparations', 'ruhr', 'versailles'],
        big: 'The treaty hit Germany politically (a new democracy blamed for a humiliating “Diktat”), economically (lost resources plus reparations led to the Ruhr crisis and hyperinflation) and socially (savings destroyed, bitterness, extremism). The strongest answers separate these strands and show how they connected: the reparations dispute is the hinge linking the economic crisis to the political one.',
        know: ['Terms: Article 231 (war guilt); reparations £6.6 billion (1921); 13% of European land, 10% of population, 26% of coal and 75% of iron ore lost (textbook figures); army 100,000; no air force or submarines; six battleships; Rhineland demilitarised; colonies lost; Anschluss forbidden.',
          'Political: “Diktat” and “November criminals” / stab-in-the-back myth; Kapp Putsch March 1920 (Freikorps; defeated by a general strike); assassinations of Erzberger (1921) and Rathenau (1922); Munich Putsch November 1923.',
          'Economic: default 1922 → French and Belgian troops occupy the Ruhr (January 1923) → passive resistance → government prints money → hyperinflation (one US dollar = over 4 trillion marks by November 1923). Over 100,000 Germans expelled by the French; over 130 killed.',
          'Social: middle-class savings and pensions wiped out; barter (eggs, cigarettes); debtors gained.',
          'Recovery began: Stresemann ended passive resistance (September 1923) and introduced the Rentenmark; the Dawes Plan followed in 1924.'],
        agree: 'The treaty was the root: reparations led to the Ruhr and hyperinflation, and the Diktat robbed the Republic of legitimacy, fuelling extremists on the right.',
        disagree: 'Inflation began in the war (financed by borrowing and printing); the Spartacist rising (January 1919) came from communism, not the treaty; and in 1923 the government chose passive resistance and printing money.',
        judge: 'The treaty was the most important cause of the 1919–23 crises because it supplied both the trigger (reparations → Ruhr) and the grievance (Diktat). But the speed of recovery under Stresemann without any change to the treaty shows German choices decided how bad things became.',
        traps: ['Dating the Kapp Putsch to 1923 (the textbook misprint) — it was March 1920.', 'Running past 1923: the focus point stops at the end of 1923, so the Depression and Hitler’s rise are outside it.', 'Claiming that reparations alone caused hyperinflation, without the Ruhr and the printing of money.']
      },
      {
        id: 'v4', q: 'Could the Treaty be justified at the time?',
        cards: ['fairness', 'versailles', 'brest', 'germans'],
        big: '“At the time” is the key phrase: judge by what people knew and believed in 1919, not by 1939. By 1919 standards there was a strong case — Germany had caused immense destruction and had itself imposed Brest-Litovsk on Russia. But contemporaries also predicted its dangers, so “justified” does not mean “wise”.',
        know: ['For: scale of losses (France about 1.4 million dead, Britain about 0.9 million); devastation of northern France; Brest-Litovsk (March 1918) took about a third of Russia’s population and much of its farmland and industry; public opinion demanded harshness; Germany kept its industrial core and stayed united.',
          'Against, at the time: Fontainebleau Memorandum (March 1919); Keynes, The Economic Consequences of the Peace (December 1919); German protest across all parties; Foch — “an armistice for twenty years” (it was too lenient for him); the Daily Herald cartoon of May 1919 (“1940 class”).',
          'Contemporary opinions differed by nation: many in France thought it too soft, in Britain opinion shifted towards seeing it as too harsh, in Germany it was seen as a Diktat, and the US Senate rejected it.'],
        agree: 'Germany had lost a war it started with aggressive aims, and its own treaty with Russia showed what a German victory would have meant, so severity was defensible.',
        disagree: 'Self-determination was applied unevenly and reparations were set without regard to Germany’s ability to pay — critics said so at the time.',
        judge: 'Best line: the treaty was justifiable as a compromise between victors who had suffered terribly, but its process (no negotiation) and open-ended reparations were criticised as unwise even in 1919 — so it was justified in its aims, less so in its methods.',
        traps: ['Using hindsight (“it caused the Second World War”) as the main argument — that is not “at the time”.', 'Treating “contemporary opinion” as one view — it varied by country and changed between 1919 and 1923.']
      }
    ]
  },
  {
    id: 'league', topic: 'league',
    kq: 'To what extent was the League of Nations a success?',
    specified: ['The structure, aims and membership of the League', 'Successes and failures in peacekeeping during the 1920s: Vilna 1920, Aaland Islands 1920–21, Corfu 1923, Bulgaria 1925', 'The League’s humanitarian work: refugees, health, working conditions, slavery', 'The League in the 1930s: causes, events and consequences of the Manchurian crisis and of the Abyssinian crisis'],
    focus: [
      {
        id: 'l1', q: 'How far did weaknesses in the League’s organisation and membership make failure inevitable?',
        cards: ['founding', 'organs', 'members', 'enforcement'],
        big: 'The League depended on collective security — members acting together against an aggressor — but it had no army, needed unanimity and lacked the USA. These weaknesses meant it could only act as strongly as Britain and France were willing to. “Inevitable” is the word to attack: weakness made failure likely against great powers, not certain.',
        know: ['Aims: keep the peace through collective security; encourage disarmament; improve living and working conditions; uphold the treaties.',
          'Structure: Assembly (all members, one vote each, met once a year, unanimous); Council (permanent members Britain, France, Italy, Japan — and Germany from 1926 — each with a veto, plus non-permanent members); Permanent Court of International Justice (The Hague; advisory, no enforcement); Secretariat (civil service); agencies and commissions.',
          'Powers (Covenant, Article 16): moral condemnation → economic sanctions → military action, using troops that members would have to supply.',
          'Membership: 42 members in 1920; USA never joined; Germany 1926–33; USSR joined 1934; Japan left 1933.'],
        agree: 'Unanimity let any permanent member block action against itself; without the USA sanctions could be evaded; without an army threats were hollow.',
        disagree: 'The same structure delivered real successes in the 1920s; the decisive failures followed choices (Suez, oil, Hoare–Laval) and the Depression.',
        judge: 'Structural weakness was a necessary condition of failure but not a sufficient one: the League failed when great powers were the aggressors and when Britain and France would not act. Weaknesses made failure likely, not inevitable.',
        traps: ['Listing weaknesses without explaining how each one affected a specific crisis.', 'Saying the League “had no power” — it had sanctions; the problem was the willingness to use them.']
      },
      {
        id: 'l2', q: 'How successful were the League’s attempts at peacekeeping in the 1920s?',
        cards: ['vilna', 'aland', 'corfu', 'bulgaria', 'silesia', 'pacts'],
        big: 'The pattern is the analysis: the League succeeded when the disputing states were small and willing to accept its rulings (Åland 1921, Bulgaria 1925) and failed when a stronger state was determined (Vilna 1920, Corfu 1923). Corfu and Bulgaria make the perfect pair: similar crises with opposite outcomes, because of who the aggressor was.',
        know: ['Vilna (1920): capital of Lithuania with a largely Polish population; seized by a Polish army; the League asked Poland to withdraw and Poland refused; Britain and France would not act; the Conference of Ambassadors awarded it to Poland (1923). FAILURE.',
          'Åland Islands (1920–21): Sweden v Finland; the islanders wanted Swedish rule; the League awarded them to Finland with protection for the Swedish language and culture and demilitarisation; Sweden accepted. SUCCESS.',
          'Corfu (1923): General Tellini murdered on Greek soil; Mussolini demanded 50 million lire, then bombarded and occupied Corfu; the League condemned this, but Mussolini moved the matter to the Conference of Ambassadors, which made Greece pay. FAILURE — aggression rewarded.',
          'Bulgaria (1925): a Greek sentry was killed and Greece invaded Bulgaria; the League ordered withdrawal and £45,000 compensation; Greece complied but complained of double standards. SUCCESS.',
          'Context: Upper Silesia partitioned (1921) — success; Ruhr (1923) — France acted outside the League; Locarno (1925) and Kellogg–Briand (1928) made outside the League.'],
        agree: 'No major war; several disputes settled; rulings obeyed by Sweden and Greece.',
        disagree: 'Vilna and Corfu showed that force paid; the great powers made their own security agreements outside the League.',
        judge: 'Successful to a limited or moderate extent: the League handled minor disputes well but had not shown that it could stop a great power — a weakness exposed decisively in the 1930s.',
        traps: ['Calling Corfu a League success because Italy withdrew — the victim paid and the aggressor got its money.', 'Dating Åland to 1925 or Bulgaria to 1923 — be precise.']
      },
      {
        id: 'l3', q: 'How important was the League’s humanitarian work?',
        cards: ['refugees', 'health', 'ilo', 'welfare', 'finance'],
        big: 'The agencies were the League’s most lasting success, because they needed cooperation rather than coercion — governments generally wanted help with refugees and disease. Their limits appear where reform cost governments or employers money (working conditions), because the League could only recommend.',
        know: ['Refugees: Nansen; about 425,000 people helped to return home or resettle in 1920–22; Nansen passports; camps and settlements for Greeks displaced by the war with Turkey.',
          'Health: Ludwik Rajchman; worked with non-members (USA, Germany, Soviet Russia); helped prevent a typhus epidemic in Siberia; campaigns against leprosy and malaria; research on vaccines; became the World Health Organisation.',
          'Working conditions (ILO, Albert Thomas): recommended an 8-hour day and 48-hour week, paid holidays, the right to join unions and a minimum working age of 15; showed white lead paint was dangerous — but recommendations were often ignored (e.g. Britain did not raise its school-leaving age to 15 until after 1945).',
          'Slavery Commission: helped free 200,000 slaves in Sierra Leone; cut the death rate on the Tanganyika railway from 50% to 4%; but slave trading continued (1937 report).',
          'Finance: rescue of Austria (1922), later Hungary, Greece and Bulgaria.'],
        agree: 'It saved and improved hundreds of thousands of lives, worked even with non-members, and outlived the League (WHO, ILO).',
        disagree: 'It could not make governments act; it did not prevent the wars that undid much of its work; it does not answer whether the League kept the peace — its main purpose.',
        judge: 'Very important for human welfare and as a legacy, but less important to the League’s main purpose of keeping the peace — the humanitarian work succeeded precisely because it did not require anyone to be coerced.',
        traps: ['Writing general praise (“it helped lots of people”) without names and figures — this is where precise statistics earn marks.', 'Forgetting the limits: the ILO could only recommend.']
      },
      {
        id: 'l4', q: 'How far did the Depression make the work of the League more difficult in the 1930s?',
        cards: ['depression', 'manchuria', 'lytton', 'disarm', 'stresa', 'invasion', 'hoare', 'abyssinia'],
        big: 'The Depression changed the incentives on both sides: it made aggression attractive (Japan, Italy, the rise of Hitler) and sanctions costly (members feared losing trade). But Abyssinia shows that choices still mattered: Britain and France had the means to stop Italy and chose not to, because they feared Hitler more than Mussolini.',
        know: ['Depression: Wall Street Crash, October 1929; world trade collapsed; about six million unemployed in Germany by 1932; Japan’s silk exports to the USA collapsed and militarists gained influence.',
          'Manchuria: Mukden Incident (18 September 1931); Manchukuo (1932); Lytton Commission reported in 1932 that Japan was wrong; Assembly vote 42–1 (February 1933); Japan left the League (March 1933). Consequence: a great power had gone unpunished.',
          'Disarmament Conference (1932–34) failed; Germany left the Conference and the League (October 1933).',
          'Abyssinia: Wal Wal incident (December 1934); Stresa Front (April 1935); invasion (October 1935); sanctions from November but not on oil, coal or steel, and Suez kept open; Hoare–Laval Plan (December 1935) offered Italy about two-thirds of Abyssinia — leaked, Hoare resigned; Addis Ababa fell in May 1936; Haile Selassie addressed the League (30 June 1936); sanctions lifted (July 1936). Consequence: collective security discredited.'],
        agree: 'Without the Depression, Japanese militarists and Mussolini would have had less reason to expand and members more willingness to impose sanctions; it also cut the US further off from Europe.',
        disagree: 'Structural weaknesses predated 1929, and over Abyssinia the decisive failures were strategic choices made to keep Italy against Germany.',
        judge: 'The Depression made the League’s work far more difficult and largely explains Manchuria, but not Abyssinia, where the will rather than the means was lacking — the more damaging failure.',
        traps: ['Writing about events after 1936 (Rhineland, Munich) as if they were part of this focus point.', 'Treating Manchuria and Abyssinia as identical — distance, the League’s response and their consequences differed.']
      }
    ]
  }
];

/* “Quality of ideas” — the analytical moves that separate A* answers from competent ones. */
const ideaMoves = [
  ['Define the key word', 'Turn the question’s key word into a test you can apply: “success” = disputes settled without war AND rulings obeyed; “fair” = proportionate to Germany’s guilt AND acceptable enough to last; “inevitable” = would have happened whatever anyone did.', '“If ‘success’ means stopping aggression, the 1920s record is weaker than the number of settled disputes suggests.”'],
  ['Find the pattern', 'Instead of listing cases, ask what the successes have in common and what the failures have in common.', '“The League succeeded when the aggressor was small (Greece in 1925) and failed when it was a great power (Italy in 1923).”'],
  ['Distinguish conditions from causes', 'Some factors make an outcome possible; others actually trigger it.', '“The Depression created the conditions for failure, but over Abyssinia the trigger was Britain’s and France’s decision to keep Suez open.”'],
  ['A constant cannot explain change', 'A factor present throughout (e.g. US absence) cannot by itself explain why outcomes differed.', '“The USA was absent in 1925 and in 1935, so its absence cannot explain why the League succeeded in one case and failed in the other.”'],
  ['Counterfactual test', 'Ask what would have happened without the factor.', '“Even with a League army, Britain and France would have had to agree to use it — and their actions over oil and Suez suggest they would not.”'],
  ['Short term vs long term', 'Weigh immediate effects against lasting ones.', '“The Ruhr crisis was over by 1924, but the resentment caused by the War Guilt Clause lasted.”'],
  ['Perspective', 'Fair or successful for whom? Judge from more than one viewpoint.', '“From France’s point of view the treaty was too lenient; from Germany’s it was a Diktat; the fact that both sides objected suggests a compromise.”'],
  ['Weigh, don’t summarise', 'Your conclusion must say WHICH side is stronger and WHY, using one of the moves above.', '“The military terms were justified, but the open-ended reparations mattered more, because a peace must be accepted by the defeated to last.”']
];

/* Sentence-level upgrades: weak → strong. */
const upgrades = [
  ['Description → explanation', '“Germany lost 75% of its iron ore.”', '“Germany lost 75% of its iron ore, so it had fewer resources with which to earn the money to pay reparations.”'],
  ['Assertion → evidence', '“The League was weak because of its members.”', '“The League was weak because the USA never joined, so Japan could keep trading with its largest market during the Manchurian crisis.”'],
  ['Vague → precise', '“The League helped many refugees.”', '“Nansen’s Refugee Organisation helped about 425,000 people to return home or resettle between 1920 and 1922.”'],
  ['Narrative → analysis', '“Then Italy invaded Corfu and then the Ambassadors decided Greece had to pay.”', '“Corfu showed that a great power could bypass the League: Mussolini moved the dispute to the Conference of Ambassadors and the victim paid.”'],
  ['Summary conclusion → evaluation', '“So there are arguments on both sides.”', '“Both mattered, but the Depression only made failure more likely; Abyssinia shows that the deciding factor was Britain’s and France’s unwillingness to act.”'],
  ['Hedging → a committed judgement', '“It was kind of fair and kind of unfair.”', '“I agree to a moderate extent: the military terms were defensible, but the way the treaty was imposed was not.”']
];
