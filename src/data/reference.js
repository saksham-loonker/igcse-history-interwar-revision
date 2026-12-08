/* Reference tables. */
const pricyFull = [
  [
    "P",
    "Purpose",
    "What did the author want the audience to think, feel or do? Name the intended effect, not the topic."
  ],
  [
    "R",
    "Reliability",
    "Can we trust it for this enquiry? Tie trust to who wrote it, when, where and why, and note the bias that follows."
  ],
  [
    "I",
    "Interpretation",
    "Can it be read in more than one way? Note ambiguity or a careful alternative reading."
  ],
  [
    "C",
    "Context",
    "What was happening when it was produced? Use your own knowledge to confirm, explain or challenge it."
  ],
  [
    "Y",
    "Your knowledge / Audience",
    "Who was it for and how should they react, and what do you know that tests the source?"
  ]
];

const whirlFull = [
  [
    "W",
    "What does it show",
    "Identify the central message in one sentence, not a description of the content."
  ],
  [
    "H",
    "How much information",
    "Judge the depth and specificity: does it give precise detail or only a general impression?"
  ],
  ["I", "Is it reliable", "Assess provenance (who, when, why) and the bias or limitation that follows."],
  ["R", "Relate", "Link it to another source or to your own contextual knowledge."],
  [
    "L",
    "Link (evaluate)",
    "State what the source is useful for and what limits its usefulness for the enquiry."
  ]
];

const fourteenPoints = [
  ["1", "Open diplomacy", "No more secret treaties; covenants of peace openly arrived at."],
  [
    "2",
    "Freedom of the seas",
    "Absolute freedom of navigation on the seas, in peace and war, outside territorial waters."
  ],
  ["3", "Free trade", "Removal of economic barriers and equality of trade conditions."],
  ["4", "Disarmament", "National armaments reduced to the lowest point consistent with domestic safety."],
  [
    "5",
    "Colonial claims",
    "Impartial adjustment of colonial claims, weighing the interests of the peoples concerned."
  ],
  ["6", "Russia", "Evacuation of Russian territory and a welcome for Russia among free nations."],
  ["7", "Belgium", "Belgium evacuated and restored, with its independence and sovereignty guaranteed."],
  [
    "8",
    "Alsace-Lorraine",
    "All French territory freed and returned, and Alsace-Lorraine returned to France."
  ],
  ["9", "Italy", "Frontiers of Italy readjusted along recognisable lines of nationality."],
  [
    "10",
    "Austria-Hungary",
    "The peoples of Austria-Hungary given the freest opportunity of autonomous development."
  ],
  [
    "11",
    "The Balkans",
    "Evacuation of Romania, Serbia and Montenegro; Serbia given free and secure access to the sea."
  ],
  [
    "12",
    "The Ottoman Empire",
    "Secure sovereignty for the Turkish portions; autonomous development for other nationalities; the Dardanelles permanently open."
  ],
  [
    "13",
    "Poland",
    "An independent Polish state with indisputably Polish territory and free, secure access to the sea."
  ],
  [
    "14",
    "League of Nations",
    "A general association of nations guaranteeing the independence and territorial integrity of great and small states."
  ]
];

const versaillesClauses = [
  [
    "War Guilt Clause (Article 231)",
    "Germany and her allies accept total responsibility for starting the war — the legal basis for reparations."
  ],
  [
    "Reparations",
    "Germany accepts liability; the amount is fixed by a Reparations Commission (set at £6.6 billion in 1921)."
  ],
  ["Army", "The German army is limited to 100,000 men and conscription is forbidden."],
  ["Weapons", "No tanks, armoured vehicles or heavy artillery are permitted."],
  ["Air force", "No military or naval air force is permitted."],
  [
    "Navy",
    "Limited to 6 battleships, 12 destroyers, 6 light cruisers and 12 torpedo boats, with no submarines."
  ],
  [
    "Rhineland",
    "Demilitarised, with no German troops or fortifications; an Allied army occupies the west bank for 15 years."
  ],
  ["Colonies", "Germany loses all colonies in Africa and the Far East, governed as mandates."],
  ["Alsace-Lorraine", "Returned to France."],
  ["Eupen, Malmédy and Moresnet", "Transferred to Belgium."],
  ["North Schleswig", "Transferred to Denmark after a plebiscite."],
  [
    "West Prussia, Posen and Upper Silesia",
    "Transferred to Poland (Upper Silesia partitioned after a plebiscite)."
  ],
  ["Hultschin", "Transferred to Czechoslovakia."],
  ["Saar Basin", "Administered by the League for 15 years, with coal profits to France, then a plebiscite."],
  ["Memel", "Transferred to Lithuania."],
  ["Danzig", "Made a Free City under the League, with Poland given access to the port."],
  ["Brest-Litovsk", "Cancelled; Estonia, Latvia and Lithuania set up as independent states."],
  ["Union with Austria", "Forbidden."],
  [
    "League Covenant",
    "Germany must accept the Covenant of the League, though excluded from original membership."
  ]
];

const sentenceStarters = {
  a: ["One term was …", "In addition, …", "A further feature was …", "As a result of the ruling, …"],
  b: ["One reason was … This meant that … so …", "This was important because …", "As a direct consequence, …", "A second, different reason was …"],
  c: ["Whether X depends on what is meant by …", "I agree only to a limited extent, because …", "There is a strong case that … However, …", "This suggests that … , which matters more because …", "Overall, although … , the more important factor was … because …"]
};

/* The facts that most often decide whether an answer is precise. Learn them cold. */
const mustKnow = [
  "Fourteen Points: January 1918. Armistice: 11 November 1918. Conference opens 18 January 1919; treaty signed 28 June 1919",
  "Article 231 (War Guilt) — the legal basis for reparations; reparations set at £6.6 billion (132 billion gold marks) in April 1921",
  "Army 100,000, no conscription; no tanks, air force or submarines; six battleships; Rhineland demilitarised, Allied occupation for 15 years",
  "Germany lost 13% of its European land, 10% of its population, 26% of its coal, 75% of its iron ore (textbook figures) and all its colonies",
  "Saar: League rule for 15 years, French use of its coal, plebiscite 1935. Danzig a Free City. Anschluss forbidden",
  "Kapp Putsch March 1920; Erzberger murdered 1921, Rathenau 1922; Ruhr occupied January 1923; Rentenmark November 1923; Dawes Plan 1924",
  "US Senate rejects the treaty: November 1919 and March 1920",
  "League: 42 founding members; Council permanent members Britain, France, Italy, Japan (Germany 1926); unanimity; Article 16 sanctions",
  "Vilna 1920 (fail) · Åland 1920–21 (success) · Upper Silesia 1921 · Corfu 1923 (fail; 50 million lire) · Bulgaria 1925 (success; £45,000)",
  "Nansen: about 425,000 refugees helped (1920–22) · 200,000 slaves freed in Sierra Leone · Tanganyika railway deaths 50% → 4%",
  "Locarno 1925; Germany joins the League 1926; Kellogg–Briand Pact 1928",
  "Wall Street Crash October 1929; about 6 million unemployed in Germany by 1932",
  "Mukden 18 September 1931; Manchukuo 1932; Lytton Report 1932; Assembly vote 42–1 February 1933; Japan leaves March 1933",
  "World Disarmament Conference 1932–34; Germany leaves the Conference and the League October 1933",
  "Wal Wal December 1934; Stresa Front April 1935; invasion 3 October 1935; sanctions November (no oil; Suez open); Hoare–Laval December 1935; Addis Ababa falls May 1936; sanctions lifted July 1936"
];

const examChecklist = [
  "Read the question twice. Underline the command word AND the key word (fair, success, main, inevitable, at the time).",
  "Answer the command word: describe in (a), explain in (b), argue and judge in (c).",
  "Make every point precise — a date, name or number in every paragraph.",
  "In (b), check that each paragraph says HOW the reason caused the outcome.",
  "In (c), plan for 2 minutes, write both sides, and end with a conclusion that weighs — not one that summarises.",
  "Keep to the period in the question (the Versailles impact focus point stops at the end of 1923).",
  "Paper 2: read every source and its provenance first; cite sources by letter; use your knowledge to test sources, never to replace them.",
  "Watch the clock: about 6 / 11 / 20 minutes per Paper 1 part; about 1 minute per mark on Paper 2 after reading."
];
