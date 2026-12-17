/* Exam intelligence for 2027–2028, historians' interpretations, and the active-recall deck.
   Source for examIntel: Cambridge IGCSE History 0470 syllabus for 2027 and 2028 (version 1, September 2024),
   sections 2 (overview), 3 (Option B content) and 4 (details of the assessment). */

const examIntel = {
  headline: 'For 2028, Key Questions 1 and 2 are examined in Paper 1 (Section A). Paper 2 is set on a different Option B key question.',
  facts: [
    ['Paper 1 · Section A', 'Eight Core questions: four from Option A, four from Option B. In each option, two are set from key questions 1–3 and two from key questions 4–6. You answer any two.'],
    ['What that means for you', 'Two of the four Option B questions come from Versailles, the League and Hitler’s foreign policy. Prepare all three so you always have a choice, and never rely on one topic appearing.'],
    ['Question format', 'Every Paper 1 question is a structured essay in three parts: (a) 4 marks, (b) 6 marks, (c) 10 marks. All parts test AO1 and AO2 only — no sources.'],
    ['Command words', 'Officially: Describe, Explain, Discuss. Also expect “How far do you agree …?” and “Write an account …”.'],
    ['Paper 2 prescribed topics, 2028', 'Option B: Hitler’s foreign policy (June 2028) and Who was to blame for the Cold War? (November 2028; also March 2028, India only). Versailles and the League are not the Paper 2 topic in 2028.'],
    ['Paper 2 prescribed topics, 2027', 'Option B: Was the Treaty of Versailles fair? (November 2027; also March 2027, India only). USSR control over Eastern Europe (June 2027).'],
    ['Why the source packs here still matter', 'The Manchuria and Abyssinia packs train AO3 source skills that transfer to any prescribed topic, and the knowledge in them is examinable in Paper 1 (focus point 4 of the League).'],
    ['Syllabus changes', 'The 2027–28 syllabus states there are no significant changes that affect teaching. Key questions, focus points and specified content are the same as 2024–26.']
  ],
  weights: [['Paper 1', '2 h', '60 marks', '40%'], ['Paper 2', '1 h 45', '40 marks', '30%'], ['Component 3 / Paper 4', '— / 1 h', '40 marks', '30%']]
};

/* Interpretations to strengthen a (c) judgement. Paper 1 does not require historians, but a named view,
   used to sharpen your own argument, shows the examiner you are weighing rather than listing. */
const historians = {
  peace: [
    ['J. M. Keynes', 'The Economic Consequences of the Peace, 1919', 'A “Carthaginian peace”: reparations were beyond Germany’s capacity and would wreck the European economy.', 'Contemporary British economist who resigned from the delegation. Use it for “too harsh” and for “could it be justified at the time?”.'],
    ['Marshal Foch', 'French commander, 1919', '“This is not peace. It is an armistice for twenty years.” He thought the treaty far too lenient — France needed the Rhine frontier.', 'Shows French opinion judged the treaty too soft, the opposite of German opinion. Powerful for “fair to whom?”.'],
    ['Philipp Scheidemann', 'German Chancellor, May 1919', '“What hand would not wither that binds itself and us in these fetters?” He resigned rather than sign.', 'Evidence for the Diktat view and for the treaty’s political impact on Weimar.'],
    ['Harold Nicolson', 'Peacemaking 1919, published 1933', 'British delegate: the peacemakers arrived determined on a just and wise peace and left knowing the treaties were “neither just nor wise”.', 'Insider disillusion — but written in 1933, so shaped by hindsight.'],
    ['Sally Marks', '“The Myths of Reparations”, 1978', 'Germany could have paid; the burden was manageable and Germany chose resistance and evasion over payment.', 'Revisionist challenge to Keynes. Use it to argue the hyperinflation of 1923 owed more to German policy than to the treaty itself.'],
    ['Margaret MacMillan', 'Peacemakers / Paris 1919, 2001', 'The peacemakers did as well as was possible amid collapsing empires and furious public opinion; later disasters owed more to decisions in the 1930s.', 'The modern “justified in the circumstances” case. Pair with the Brest-Litovsk comparison.'],
    ['A. J. P. Taylor', 'The Origins of the Second World War, 1961', 'The treaty lacked moral validity in German eyes from the start, so Germans felt no obligation to keep it.', 'Bridges KQ1 and KQ3: why resentment of Versailles fed later revisionism.']
  ],
  league: [
    ['E. H. Carr', 'The Twenty Years’ Crisis, 1939', 'The League rested on a utopian belief in a natural harmony of interests between states; power, not principle, decided international politics.', 'The structural “failure was inevitable” argument (focus point 1).'],
    ['F. P. Walters', 'A History of the League of Nations, 1952', 'Written by a former Deputy Secretary-General: the League’s social and humanitarian work was a lasting achievement even where its peacekeeping failed.', 'An insider — sympathetic, so weigh its provenance. Use for focus point 3.'],
    ['A. J. P. Taylor', 'The Origins of the Second World War, 1961', '“The real death of the League was in December 1935, not in 1939 or 1945.” Hoare–Laval showed the great powers would sell out a member.', 'Use to argue Abyssinia, not Manchuria, was the decisive failure.'],
    ['Zara Steiner', 'The Lights that Failed / The Triumph of the Dark, 2005–11', 'The League could only do what its leading members were willing to do; it reflected great-power politics rather than replacing it.', 'Supports “failure of will, not of machinery” — a strong (c) judgement.'],
    ['Ruth Henig', 'The League of Nations, 2010', 'The League was not doomed from the start: it handled many 1920s disputes, but it was never designed to coerce great powers.', 'Use against “failure was inevitable”: it worked for the problems it was built for.'],
    ['Susan Pedersen', '“Back to the League of Nations”, 2007; The Guardians, 2015', 'Judge the League by its technical, humanitarian and mandates work, which created lasting international institutions — not only by collective security.', 'Changes the criterion for “success” — an excellent analytical move.']
  ]
};

/* Active recall deck: [focus id, prompt, answer]. Focus ids match data/syllabus.js. */
const flashcards = [
  // v1 — aims of the Big Three
  ['v1', 'When did Wilson announce the Fourteen Points?', '8 January 1918 — ten months before the armistice.'],
  ['v1', 'Which Fourteen Points matter most for Versailles?', '1 open diplomacy · 2 freedom of the seas · 3 free trade · 4 disarmament · self-determination (10, 13) · 14 a League of Nations.'],
  ['v1', 'Give four of Clemenceau’s aims.', 'Rhineland as a separate buffer state; German army crippled; reparations for war damage; Alsace-Lorraine returned; Saar coal.'],
  ['v1', 'Why did France want a harsh peace?', 'Invaded in 1870 and 1914; about 1.4 million soldiers dead; north-east France devastated; Germany still larger in population and industry.'],
  ['v1', 'What was the Fontainebleau Memorandum?', 'Lloyd George’s memo of March 1919 warning that an unjust peace would provoke a war of revenge and push Germany towards Bolshevism.'],
  ['v1', 'Why did Lloyd George want Germany to recover economically?', 'Germany was a major British trading partner (jobs, exports) and a stable Germany was a barrier to communism spreading west.'],
  ['v1', 'What did Britain want at sea?', 'To keep naval supremacy: the German fleet reduced and German colonies removed. Britain rejected Wilson’s freedom of the seas.'],
  ['v1', 'Why could Wilson afford to be idealistic?', 'The USA joined the war only in April 1917, was never invaded and lost far fewer men than Britain or France.'],
  ['v1', 'What pressure was Lloyd George under at home?', 'He won the December 1918 election promising to make Germany pay; the public and press wanted a harsh peace.'],
  ['v1', 'What weakened Wilson’s position at home?', 'The Democrats lost control of Congress in November 1918, so a Republican Senate could reject his treaty.'],

  // v2 — why the victors did not get everything
  ['v2', 'Clemenceau wanted a separate Rhineland state. What did he get instead?', 'A demilitarised Rhineland, Allied occupation of the west bank for 15 years, and an Anglo-American guarantee of France.'],
  ['v2', 'Why did the guarantee to France collapse?', 'The US Senate rejected the treaty (November 1919 and March 1920), and Britain’s guarantee depended on America’s.'],
  ['v2', 'Name two ways self-determination was not applied to Germans.', 'Union with Austria forbidden; Germans placed in Poland and Czechoslovakia; Danzig made a Free City.'],
  ['v2', 'Why did Wilson accept compromises he disliked?', 'To secure the League, which he believed would correct the treaty’s faults later.'],
  ['v2', 'Which Fourteen Point did Britain refuse outright?', 'Point 2, freedom of the seas — it threatened the Royal Navy’s blockade power.'],
  ['v2', 'What happened to the German fleet at Scapa Flow?', 'Its crews scuttled it on 21 June 1919, a week before the treaty was signed.'],
  ['v2', 'What did Lloyd George fail to achieve?', 'Moderate reparations and a quickly recovering Germany — though he gained the navy and colonial terms Britain wanted.'],

  // v3 — impact on Germany to 1923
  ['v3', 'Where and when was the treaty signed?', 'Hall of Mirrors, Versailles, 28 June 1919 — five years to the day after Sarajevo.'],
  ['v3', 'What was Article 231?', 'The War Guilt Clause: Germany and its allies accepted responsibility for the war — the legal basis for reparations.'],
  ['v3', 'How much were reparations, and when were they set?', '£6.6 billion (132 billion gold marks), fixed by the Reparations Commission in April 1921.'],
  ['v3', 'German armed forces after Versailles?', 'Army 100,000, no conscription; no tanks, heavy artillery or air force; navy six battleships and no submarines.'],
  ['v3', 'Territorial losses (textbook figures)?', 'About 13% of European territory, 10% of population, 26% of coal and 75% of iron ore — plus all colonies.'],
  ['v3', 'What was the Kapp Putsch?', 'March 1920: Freikorps seized Berlin to install Wolfgang Kapp; defeated by a general strike of Berlin workers.'],
  ['v3', 'Which politicians were assassinated, and why?', 'Erzberger (1921), who signed the armistice, and Rathenau (1922), the foreign minister — killed by nationalists as “November criminals”.'],
  ['v3', 'Why did France and Belgium occupy the Ruhr?', 'Germany fell behind with reparations deliveries; troops entered in January 1923 to take coal and goods directly.'],
  ['v3', 'How did passive resistance cause hyperinflation?', 'The government paid striking Ruhr workers by printing money while losing Ruhr output and tax revenue.'],
  ['v3', 'How bad was hyperinflation at its peak?', 'November 1923: one US dollar bought about 4.2 trillion marks.'],
  ['v3', 'Who lost and who gained from hyperinflation?', 'Lost: savers, pensioners, people on fixed incomes, the middle classes. Gained: debtors, mortgage holders, some industrialists.'],
  ['v3', 'How was the 1923 crisis brought under control?', 'Stresemann called off passive resistance (September) and introduced the Rentenmark (November). The Dawes Plan followed in 1924.'],
  ['v3', 'What was the “stab in the back” myth?', 'The claim that the army was undefeated in 1918 and betrayed by the politicians who signed the armistice and treaty.'],
  ['v3', 'Why did Germans call the treaty a Diktat?', 'Germany was excluded from negotiations and forced to sign under threat of renewed war and blockade.'],
  ['v3', 'What was the Munich Putsch?', '8–9 November 1923: Hitler’s failed attempt to seize power in Bavaria, exploiting anger over the Ruhr and inflation.'],

  // v4 — justified at the time?
  ['v4', 'What did Brest-Litovsk (March 1918) take from Russia?', 'Poland, the Baltic lands and Ukraine — about a third of its population and much of its coal and industry. Germany’s own idea of a victor’s peace.'],
  ['v4', 'What did Keynes call the treaty?', 'A “Carthaginian peace” (The Economic Consequences of the Peace, 1919) — too harsh to be workable.'],
  ['v4', 'What did Foch say about it?', '“This is not peace. It is an armistice for twenty years.” — he thought it too lenient.'],
  ['v4', 'Give two arguments that the treaty was justified in 1919.', 'Germany had imposed Brest-Litovsk; France’s land was devastated while Germany’s was not; Germany kept its unity and most of its industry.'],
  ['v4', 'Give two arguments it was unjust even by 1919 standards.', 'Germany was excluded from talks; self-determination was denied to Germans; disarmament was imposed on Germany alone.'],

  // l1 — organisation and membership
  ['l1', 'When did the League begin, and where was it based?', '10 January 1920; headquarters in Geneva, Switzerland.'],
  ['l1', 'How many founding members?', '42 members at the start.'],
  ['l1', 'Who were the permanent members of the Council?', 'Britain, France, Italy and Japan — Germany joined in 1926.'],
  ['l1', 'Why did unanimity matter?', 'Council and Assembly decisions had to be unanimous, so one member could block action and decisions were slow.'],
  ['l1', 'What were the League’s three steps of collective security?', 'Moral condemnation → economic sanctions (Article 16) → military force — but it had no army of its own.'],
  ['l1', 'Why did the USA never join?', 'The Senate rejected the treaty: isolationism, fear of Article 10 dragging the USA into wars, and Republican opposition to Wilson.'],
  ['l1', 'When did major powers join or leave?', 'Germany joined 1926, left 1933; Japan left March 1933; USSR joined 1934; Italy left 1937.'],
  ['l1', 'Name four League agencies or commissions.', 'International Labour Organisation, Health Organisation, Refugees Commission, Slavery Commission, Mandates Commission, Permanent Court of International Justice.'],

  // l2 — peacekeeping in the 1920s
  ['l2', 'Vilna, 1920 — what happened?', 'Polish forces under Żeligowski seized Vilna from Lithuania. The League protested but did nothing effective; Poland kept it. Failure.'],
  ['l2', 'Åland Islands, 1920–21 — outcome?', 'The League awarded them to Finland, demilitarised, with protection for the Swedish-speaking islanders; Sweden accepted. Success.'],
  ['l2', 'Upper Silesia, 1921?', 'A plebiscite was held and the League partitioned the area between Germany and Poland; both accepted. Success, but resented by Germans.'],
  ['l2', 'Corfu, 1923 — what happened?', 'Italian general Tellini was murdered in Greece (27 August); Mussolini bombarded and occupied Corfu. The Conference of Ambassadors made Greece pay 50 million lire. Failure.'],
  ['l2', 'Greece and Bulgaria, 1925?', 'Greece invaded Bulgaria after a border incident; the League ordered a withdrawal; Greece complied and was fined £45,000. Success.'],
  ['l2', 'Why did the League succeed with Bulgaria but fail at Corfu?', 'Greece was a small power without a Council seat; Italy was a great power that sat on the Council.'],
  ['l2', 'Why do Locarno (1925) and Kellogg–Briand (1928) weaken the “League success” argument?', 'Major powers made these agreements outside the League, showing they did not trust it for their own security.'],
  ['l2', 'Mosul, 1924–26?', 'The League awarded Mosul to British-mandated Iraq rather than Turkey; Turkey accepted in 1926.'],

  // l3 — humanitarian work
  ['l3', 'What did Nansen achieve for refugees and prisoners of war?', 'About 425,000 prisoners returned home (1920–22); the Nansen passport gave stateless refugees an identity document.'],
  ['l3', 'What did the Health Organisation do?', 'Under Rajchman it fought typhus epidemics in eastern Europe and worked on leprosy and malaria; it became the basis of the WHO.'],
  ['l3', 'Slavery — a key statistic?', 'The League freed about 200,000 slaves in Sierra Leone.'],
  ['l3', 'Tanganyika railway?', 'League pressure cut the death rate among workers from 50% to 4%.'],
  ['l3', 'Give one ILO success and one failure.', 'Success: a 1921 convention banning white lead paint. Failure: most members would not adopt a 48-hour week or an 8-hour day.'],
  ['l3', 'Why is humanitarian work important for a (c) judgement?', 'It succeeded because states’ interests were not in conflict — showing the League worked where co-operation was cheap, and failed where it was costly.'],

  // l4 — the Depression and the 1930s
  ['l4', 'When was the Wall Street Crash?', 'October 1929.'],
  ['l4', 'How did the Depression make the League’s work harder?', 'Trade collapsed, so members would not risk sanctions; unemployment helped extremists win power (Japan, Germany); Britain and France looked inward.'],
  ['l4', 'What was the Mukden Incident?', '18 September 1931: Japanese officers blew up part of the South Manchurian Railway and blamed China, then occupied Manchuria.'],
  ['l4', 'What was Manchukuo?', 'A Japanese puppet state created in Manchuria in 1932, with Puyi as nominal ruler.'],
  ['l4', 'Lytton Report — what happened next?', 'Published October 1932, it condemned Japan. The Assembly accepted it 42–1 (February 1933) and Japan left the League in March 1933.'],
  ['l4', 'Why did the League not act over Manchuria?', 'Far away; Britain and France lacked forces there and were hit by the Depression; the USA, Japan’s main trading partner, was not a member.'],
  ['l4', 'What was the Wal Wal incident?', 'December 1934: a clash between Italian and Abyssinian troops at an oasis, which Mussolini used as an excuse to prepare invasion.'],
  ['l4', 'When did Italy invade Abyssinia?', '3 October 1935.'],
  ['l4', 'What did the Abyssinia sanctions leave out?', 'Oil, coal and steel were not banned, and Britain kept the Suez Canal open to Italian ships.'],
  ['l4', 'What was the Hoare–Laval Plan?', 'December 1935: Britain and France secretly proposed giving Italy about two-thirds of Abyssinia. It leaked, causing outrage; Hoare resigned.'],
  ['l4', 'Why were Britain and France reluctant to act against Mussolini?', 'They wanted him as an ally against Hitler (Stresa Front, April 1935).'],
  ['l4', 'What did Haile Selassie warn the League in June 1936?', '“It is us today. It will be you tomorrow.”'],
  ['l4', 'Consequences of the Abyssinian crisis?', 'Sanctions lifted July 1936; Hitler remilitarised the Rhineland (March 1936) during the crisis; Italy moved towards Germany (Rome–Berlin Axis, 1936).'],
  ['l4', 'What happened to the World Disarmament Conference?', 'It met from 1932; Germany walked out in October 1933 and left the League. Conference collapsed in 1934.']
];
