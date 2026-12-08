/* Paper 2 materials. */
const dysonImage = 'assets/dyson-1919.jpg';

const manchuriaPractice = {
  provenance: 'League of Nations, Lytton Commission, Report of the Commission of Enquiry · 1 October 1932, chapter VI, p. 97',
  excerpt: 'For this reason, the present regime cannot be considered to have been called into existence by a genuine and spontaneous independence movement.',
  url: 'https://en.wikisource.org/wiki/Page:League_of_Nations-Appeal_by_the_Chinese_Government.pdf/95',
  question: 'What is the commission’s main message about the creation of Manchukuo? Explain your answer using a detail from the source and your knowledge of the crisis.',
  model: 'The commission argues that Manchukuo owed its existence to Japanese intervention. By rejecting the idea of a “genuine and spontaneous” movement, it challenges the claim that the people of Manchuria created the state on their own. After the Mukden Incident in September 1931, Japanese troops occupied Manchuria. Manchukuo was then established under Japanese control in 1932, which supports the commission’s judgement.'
};

/* Abyssinia source pack: [letter, provenance, text]. */
const sources = [
  [
    "A",
    "Haile Selassie, address to the League Assembly, 30 June 1936 · textbook Source 6",
    "I thought it to be impossible that fifty-two nations, including the most powerful in the world, should be successfully opposed by a single aggressor. ... This is not a case of the impossibility of stopping an aggressor but of the refusal to stop an aggressor."
  ],
  [
    "B",
    "Covenant of the League of Nations, Article 16 · textbook Source 1",
    "Should any Member of the League resort to war in disregard of its covenants ... it shall be deemed to have committed an act of war against all other Members of the League, which hereby undertake immediately to subject it to the severance of all trade or financial relations. ... It shall be the duty of the Council in such case to recommend ... what effective military, naval or air force the Members of the League shall severally contribute to the armed forces to be used to protect the covenants of the League."
  ],
  [
    "C",
    "The Lytton Report, 1932 · textbook Source 4",
    "It is a fact that, without declaration of war, a large area of what was indisputably the Chinese territory has been forcibly seized and occupied by the armed forces of Japan ..."
  ],
  [
    "D",
    "R. J. and J. Owen, The United Nations and Its Agencies (1985) · textbook Source 7",
    "In the 1930s the League failed to stop Italian aggression in Abyssinia and German aggression in Europe because the members would not agree to combine their armed forces against Italy and Germany."
  ],
  [
    "E",
    "Jack Watson, Success in Twentieth Century World Affairs (1974) · textbook Source 8",
    "The Ethiopian [Abyssinian] war was a disaster for collective security through the League of Nations. The League had failed miserably, undermined by the feebleness of Britain and France, although the absence from the League of important states such as Germany and the USA was a contributory factor."
  ],
  [
    "F",
    "Martin Cannon et al, 20th Century World History (2009) · textbook Source 3",
    "The Great Depression exposed the weakness of the post-Versailles settlements and is regarded by some as the greatest cause of the Second World War. It encouraged Japanese aggression and the rise of Hitler and exposed the inability of the League to maintain peace."
  ]
];

/* Abyssinia question types: [type, question, model answer, levels]. */
const p2 = [
  [
    "Message",
    "Study Source A. What is Selassie’s main message? Explain your answer using a detail of the source.",
    "Source A argues that the members of the League chose to let aggression succeed. Selassie contrasts fifty-two powerful nations with a single aggressor, so he claims the failure was a refusal to stop an aggressor rather than an inability to act.",
    [
      [
        "3–4",
        "Main message supported by a specific detail.",
        "Source A blames the League’s members for a refusal to act. Its contrast between one aggressor and fifty-two powerful states shows Selassie thought action was possible."
      ],
      [
        "2",
        "Valid but narrower inference or inference without support.",
        "Source A suggests member states let Abyssinia down."
      ],
      ["1", "Repeats content without drawing a message.", "Source A refers to many nations."],
      ["0", "No creditable inference.", "A is about a war somewhere."]
    ]
  ],
  [
    "Comparison",
    "Study Sources A and E. How far do these sources agree about why the League failed to stop Italy?",
    "Sources A and E both suggest that the members’ own choices lay behind the failure. A says fifty-two powerful nations could have stopped one aggressor and refused to do so, while E says the members would not agree to combine their armed forces. They differ in emphasis: A places the blame on a moral refusal by the powers present, whereas E also notes that the absence of Germany and the USA was a contributory factor.",
    [
      [
        "6",
        "Compares overall views, with evidence on both sides.",
        "A and E both see member choice behind the failure: A says the powers refused to act and E says they would not combine forces. A stresses moral refusal, while E adds the absence of Germany and the USA."
      ],
      [
        "4–5",
        "Develops an evidenced agreement or disagreement.",
        "A and E agree the members chose not to act. A says they refused; E says they would not combine their forces."
      ],
      ["2–3", "Matches a narrow point or an unsupported comparison.", "They agree that members held back."],
      ["1", "Writes about the sources separately.", "A is a speech. E mentions Britain and France."],
      ["0", "No relevant comparison.", "They are different documents."]
    ]
  ],
  [
    "Purpose",
    "Study Source A. Why did Selassie deliver this speech in June 1936? Explain using the source and your knowledge.",
    "Selassie delivered Source A in June 1936 to press the Assembly to act and to make its delegates answer publicly for their inaction. Addis Ababa had fallen in May. By contrasting fifty-two powerful nations with one aggressor, he wanted delegates to feel that their governments could still choose to act. As the displaced ruler pleading for help, he stressed moral responsibility, and his speech gives less insight into the risks British and French officials weighed.",
    [
      [
        "5–6",
        "Uses content and context to explain the intended effect on a specific audience.",
        "In Source A Selassie contrasts many powerful members with one aggressor to shame delegates into action after Addis Ababa fell in May."
      ],
      [
        "3–4",
        "Explains the message or timing with relevant support.",
        "In Source A he says many countries could have stopped Italy. He was speaking after his capital had fallen."
      ],
      ["2", "Identifies a broad purpose without support.", "He wanted to criticise the League."],
      ["1", "Simple provenance or paraphrase.", "It was a speech in 1936."],
      ["0", "No creditable response.", "He had something to say."]
    ]
  ],
  [
    "Usefulness",
    "Study Source E. How useful is it as evidence of why the League failed over Abyssinia? Explain using the source and your knowledge.",
    "Source E is useful for apportioning blame: it argues the League failed because members would not combine their forces, which fits the refusal to use oil sanctions or close Suez. As a 1974 historian’s overview it is reliable for the general judgement, but it is limited for the specific 1935 decisions because it also concedes that the absence of Germany and the USA contributed and it does not mention the Hoare–Laval plan.",
    [
      [
        "6",
        "Uses provenance and content to explain usefulness and a specific limit.",
        "E is useful for the members’ refusal to combine forces. Its status as a later overview limits its value for the specific 1935 choices."
      ],
      [
        "4–5",
        "Explains a substantial use or limitation and supports it.",
        "E shows the members would not combine their armed forces, which explains the failure."
      ],
      [
        "2–3",
        "Identifies a general use or limit with some relevance.",
        "E is useful because it says the League failed."
      ],
      ["1", "Simple content or generic assertion.", "E is about Abyssinia."],
      ["0", "No creditable response.", "Old books are useful."]
    ]
  ],
  [
    "Synthesis",
    "Study all the sources. How far do they provide convincing evidence that the League failed because powerful members chose to hold back? [9]",
    "Sources A, D and E support the claim. A says fifty-two powerful nations refused to stop one aggressor; D says the members would not combine their armed forces; E calls the war a disaster undermined by the feebleness of Britain and France. A is the victim’s plea and E a later judgement, so both are strong on members’ choices but weaker on which measures would have worked.\n\nB, C and F qualify the claim. B shows the Council could only recommend what forces members should contribute, an institutional limit before any choice. C proves an earlier inquiry condemned a powerful aggressor in Manchuria without undoing occupation, and F links the failures to the Depression. A 1932 report and a 2009 overview cannot by themselves establish British and French motives in 1935.\n\nOverall the sources strongly support the claim: B shows the system’s weakness, but A, D and E give direct evidence that members held back when options short of a League army existed.",
    [
      [
        "Level 4 · 6–9",
        "Uses specific source content to test both sides.",
        "D supports the claim because members would not combine forces. B qualifies it because the Council could only recommend contributions."
      ],
      [
        "Level 3 · 3–5",
        "Uses the sources to make a case on one side.",
        "A supports the claim because fifty-two powers refused to act. E also supports it as a disaster caused by Britain and France."
      ],
      [
        "Level 2 · 2",
        "Refers to source content without linking it to the claim.",
        "A mentions many nations. E mentions Britain and France."
      ],
      [
        "Level 1 · 1",
        "Writes about the topic without using the sources.",
        "Italy invaded Abyssinia in 1935."
      ],
      ["Level 0 · 0", "No creditable response.", "I agree completely."]
    ]
  ]
];

/* PRICY / WHIRL step drills: [skill, source letter, prompt, model]. */
const drills = [
  [
    "PRICY · Purpose",
    "A",
    "What did the speaker want the delegates to do?",
    "A was meant to shame delegates into taking stronger action after Addis Ababa fell. Selassie contrasts fifty-two powerful countries with one aggressor to make collective inaction look inexcusable."
  ],
  [
    "PRICY · Reliability",
    "C",
    "What does the status of the document make it reliable for?",
    "C is reliable evidence that Japan seized Chinese territory. As an inquiry report it is weak evidence for why Britain and France later acted as they did in Abyssinia."
  ],
  [
    "PRICY · Interpretation",
    "E",
    "Give a careful second reading of the judgement.",
    "E can be read as blame on the feebleness of Britain and France. It can also show that the absence of Germany and the USA mattered, so the failure was partly structural."
  ],
  [
    "PRICY · Context",
    "F",
    "Which development helps explain why this mattered?",
    "F’s reference to the Depression helps explain why sanctions were costly and aggression attractive, which is the context for the 1930s failures."
  ],
  [
    "PRICY · Audience",
    "A",
    "Identify the audience and the intended reaction.",
    "A addresses League delegates after the capture of the capital. The contrast between their combined power and Italy alone is meant to make them feel responsible for acting."
  ],
  [
    "WHIRL · What",
    "A",
    "Give the main message in one sentence.",
    "A accuses the League powers of a refusal to stop aggression."
  ],
  [
    "WHIRL · How much",
    "C",
    "What does this tell you with confidence, and where does it stop?",
    "C tells you the inquiry judged the seizure of Chinese territory unjustified. It gives no direct evidence of British and French motives in Abyssinia."
  ],
  [
    "WHIRL · Is it reliable?",
    "B",
    "What can a covenant establish, and what can it not establish?",
    "B can establish the obligations members accepted. Actual enforcement must be checked against evidence of what members did."
  ],
  [
    "WHIRL · Link",
    "D",
    "Link it to another source using specific points from both.",
    "D and E both blame the members: D says they would not combine forces and E calls it a disaster undermined by Britain and France. One is a later overview and the other a historian’s judgement."
  ]
];

/* Versailles source pack (prescribed topic). */
const versaillesSources = [
  [
    "A",
    "Georges Clemenceau to the Paris Peace Conference, 16 June 1919 · textbook Source 1",
    "The conduct of Germany is almost unexampled in human history ... not less than seven million dead lie buried in Europe, while more than twenty million others carry upon them the evidence of wounds and sufferings, because Germany saw fit to gratify her lust for tyranny by resort to war. ... Justice, therefore, is the only possible basis for the settlement of the accounts of this terrible war."
  ],
  [
    "B",
    "David Lloyd George to the House of Commons, 16 April 1919 · textbook Source 4",
    "We want a peace which will be just, but not vindictive. We want a stern peace because the occasion demands it. The crime demands it. But its severity must be designed, not to gratify vengeance, but to vindicate justice. ... Above all, we want to protect the future against a repetition of the horrors of this War."
  ],
  [
    "C",
    "Will Dyson, Daily Herald, 13 May 1919 · textbook Fig. 1.13, description of the cartoon",
    "Clemenceau and other leaders stand together. A small child is crying beside a pillar. Clemenceau remarks that he thinks he can hear a child weeping."
  ],
  [
    "D",
    "President Raymond Poincaré, memorandum to the Paris Peace Conference, 1919 · textbook Source 11",
    "Germany is supposedly going to undertake to have neither troops nor fortresses on the left bank and within a zone extending 50 kilometres east of the Rhine. But the Treaty does not provide for any permanent supervision of troops and armaments on the left bank any more than elsewhere in Germany. ... We can thus have no guarantee that after ... fifteen years and the evacuation of the left bank, the Germans will not filter troops by degrees into this district."
  ],
  [
    "E",
    "Edward M. House, private diary, June 1919 · textbook Source 12",
    "To those who are saying that the Treaty is bad ... I feel like admitting it. But I would also say in reply that empires cannot be shattered and new states raised upon their ruins without disturbance. To create new boundaries is always to create new troubles. The one follows the other. While I should have preferred a different peace, I doubt whether it could have been made."
  ],
  [
    "F",
    "German member of the Reichstag, 1919 · textbook Source 8",
    "The criminal madness of this peace will drain Germany’s national life-blood. It is a shameless blow in the face of common sense. It is inflicting the deepest wounds on us Germans as our world lies in wreckage about us."
  ]
];

/* Versailles practice paper: [part, marks, question, model, levels]. */
const versaillesMock = [
  [
    "a",
    7,
    "Study Sources A and B. How far do these two sources agree? Explain your answer using details of the sources.",
    "A and B agree that the scale of wartime suffering justified a firm settlement. A points to the numbers killed or wounded and argues that justice requires consequences; B also thinks the wartime crimes call for a severe peace. They differ in their emphasis. A makes answering for what Germany did the starting point, whereas B expressly warns against making revenge the object of the treaty and puts the prevention of another war first. The difference is in the test each leader applies to severity.",
    [
      [
        "Level 5 · 7",
        "Compares the main messages and supports the comparison.",
        "A justifies severity as justice for deaths and injuries, while B measures severity against preventing the next war and warns against revenge."
      ],
      [
        "Level 4 · 5–6",
        "Compares relevant similarities and differences of detail.",
        "Both refer to the suffering of the war. A gives deaths and injuries as reasons for justice, whereas B speaks of preventing a repeat of the horrors."
      ],
      [
        "Level 3 · 3–4",
        "Compares a relevant similarity or difference of detail.",
        "Both say the damage caused by the war matters when setting the terms."
      ],
      [
        "Level 2 · 2",
        "Compares origins or claims a difference based only on a detail appearing in one source.",
        "A is a French speech to the conference and B is a British speech to MPs."
      ],
      [
        "Level 1 · 1",
        "Attempts a comparison without making a valid match.",
        "One is about Britain and the other is about Parliament."
      ],
      ["Level 0 · 0", "No creditable response.", "Both have dates."]
    ]
  ],
  [
    "b",
    8,
    "Study Source C. Why was this cartoon published in May 1919? Explain using details of the source and your knowledge.",
    "C was published while the proposed German terms were becoming public and before the treaty was signed. Dyson wanted Daily Herald readers to question the peacemakers’ claim that a severe treaty would make Europe safe. The child represents a generation that might have to fight again and is left crying while the negotiators walk away. Clemenceau notices the sound without responding to the child’s predicament. That makes the leaders look careless about future consequences. The cartoon was a warning that terms imposed on Germany could create resentment and make another conflict more likely.",
    [
      [
        "Level 5 · 8",
        "Explains the intended effect on contemporary readers, connecting content to the moment of publication.",
        "Dyson used the child in C to persuade readers in May 1919 to question draft terms that could leave a new generation facing war."
      ],
      [
        "Level 4 · 6–7",
        "Explains the author’s purpose using evidence from what appears in the source.",
        "By showing the leaders walk away from a crying child, Dyson wants readers to doubt how much they care about the next generation."
      ],
      [
        "Level 3 · 4–5",
        "Explains an appropriate message using source detail.",
        "The cartoon suggests the settlement carries a future danger because the child representing the next generation is crying."
      ],
      [
        "Level 2 · 2–3",
        "Gives relevant circumstances or a surface reading without connecting them to the publication’s purpose.",
        "The Allies were negotiating terms for Germany in Paris."
      ],
      ["Level 1 · 1", "Copies or describes a feature.", "There is a crying child."],
      ["Level 0 · 0", "No creditable response.", "It looks old."]
    ]
  ],
  [
    "c",
    8,
    "Study Sources D and E. Does Source D make Source E surprising? Explain using details of the sources and your knowledge.",
    "D makes E seem surprising at first because Poincaré sees a serious weakness in a particular safeguard, while House thinks that trying to negotiate a better peace might not have worked. Poincaré fears Germany could send troops into the Rhineland after the occupation ended. House focuses on the practical problem of drawing new boundaries after empires collapsed. The apparent difference is understandable. As president of a country invaded in 1870 and 1914, Poincaré had reason to press negotiators for lasting military protection. In a private diary House could acknowledge faults while judging the settlement as a whole. D makes House’s acceptance of the compromise striking, but it does not make it surprising that he regarded compromise as necessary.",
    [
      [
        "Level 6 · 8",
        "Tests whether the difference is surprising through contextual evaluation of both sources.",
        "D’s demand for durable protection reflects France’s exposed frontier. E is a private assessment of the practical alternatives, so its acceptance of flawed terms is compatible with knowing their weaknesses."
      ],
      [
        "Level 5 · 7",
        "Explains surprise or lack of surprise by evaluating one source in context.",
        "Poincaré was pressing negotiators to protect a country invaded in 1914. His focus on future occupation therefore makes House’s broader outlook less surprising."
      ],
      [
        "Level 4 · 5–6",
        "Compares relevant messages and links them to surprise.",
        "D sees a serious weakness over Rhineland enforcement. E says better terms might not have been possible, which initially makes it surprising that House was willing to accept the treaty."
      ],
      [
        "Level 3 · 3–4",
        "Explains surprise from one source or sounds a comparison without resolving it.",
        "D is worrying because it says German troops could return."
      ],
      [
        "Level 2 · 2",
        "Simple assertion about surprise or comparison of provenance.",
        "A memorandum and a diary will be different."
      ],
      ["Level 1 · 1", "Simple content only.", "House wrote about boundaries."],
      ["Level 0 · 0", "No creditable response.", "I can’t tell."]
    ]
  ],
  [
    "d",
    8,
    "Study Sources C and F. How far would Dyson and the Reichstag speaker have agreed about the treaty? Explain using the sources and your knowledge.",
    "C and F would agree that the peace endangered the future. C makes the crying child stand for the generation that might fight again, while F claims the terms would drain Germany’s ability to recover. The warning in F is about what Germany would lose immediately. Dyson’s warning is about how the peacemakers’ choices might endanger Europe over time. In the context of a treaty imposing financial liability and a loss of industrial resources, the German speaker has an immediate reason to object. Dyson, writing for British readers before the signing, was asking the victors to recognise their responsibility for the future. They agree on danger while emphasising different victims and time scales.",
    [
      [
        "Level 6 · 8",
        "Compares both overall views and supports a qualified judgement.",
        "Both warn of future harm. F argues the settlement weakens Germany itself, while the child in C signals a danger to an entire generation and Europe’s peace."
      ],
      [
        "Level 5 · 7",
        "Makes a supported comparison of their attitudes towards the treaty.",
        "Both view the proposed settlement critically: F sees a drain on German resources and C portrays unhappy consequences through its child figure."
      ],
      [
        "Level 4 · 5–6",
        "Compares a supported feature or narrower interpretation.",
        "C’s child represents future suffering. F talks about present suffering, so the emphasis differs."
      ],
      [
        "Level 3 · 3–4",
        "Interprets one or both sources without a direct comparison.",
        "F suggests hardship in Germany. C’s child could have to fight in a future war."
      ],
      ["Level 2 · 2", "Compares origins only.", "C is British and F is German."],
      ["Level 1 · 1", "Misreads or merely describes source details.", "C is about looking after children."],
      ["Level 0 · 0", "No creditable response.", "They have different labels."]
    ]
  ],
  [
    "e",
    9,
    "Study all the sources. How far do these sources provide convincing evidence that the Treaty of Versailles was too harsh? Use the sources to explain your answer.",
    "C and F support the claim. C uses the crying child to suggest that an apparently strong peace could store up suffering for the next generation. F warns that the terms would drain a country already damaged by war. Losing valuable resources while accepting reparations gives that concern substance. F is a parliamentary protest by a representative of the defeated country, so it is direct evidence of anger but cannot by itself show how much Germany could afford. E also concedes that the treaty had faults and that new borders brought problems, although its argument that a better outcome may not have been possible limits how far it supports the claim.\n\nA, B and D supply reasons to question the claim. A uses the scale of losses to justify punishment as justice. B accepts that punishment can be severe while still arguing it should be limited by the need to prevent another war. D worries that there is too little lasting enforcement in the Rhineland. His position as French president helps explain why he judged terms against future safety. That concern had a concrete basis after two invasions but is less direct evidence about German ability to pay.\n\nOverall the sources give moderately convincing evidence that the terms were too harsh. C and F make a strong case about likely consequences and immediate burdens. A and D help explain why restrictions were reasonable, and E shows why recognising faults does not settle whether a better compromise was then achievable.",
    [
      [
        "Level 4 · 6–9",
        "Uses source detail to explain evidence for and against.",
        "F supports the claim because it says terms would drain an already weakened country. D challenges it because it argues the Rhineland provisions were too easy to evade after fifteen years."
      ],
      [
        "Level 3 · 3–5",
        "Uses evidence on one side to test the claim.",
        "F supports it because it argues the terms further weaken Germany. C also supports it: the child suggests peace terms could bring another war."
      ],
      [
        "Level 2 · 2",
        "Refers to source detail without testing the claim.",
        "C shows a child and D mentions the Rhineland."
      ],
      [
        "Level 1 · 1",
        "Writes about the topic without using sources.",
        "Germany signed the treaty in June 1919."
      ],
      ["Level 0 · 0", "No creditable response.", "It depends."]
    ]
  ]
];

/* Per-question guidance for the Abyssinia question types above (same order as p2). */
const p2Instructions = [
  'State the source’s main message — what the author wants you to believe — and prove it with a detail. Then go one step further: what is the message ABOUT the issue in the question?',
  'Compare like with like: match a point in A with the equivalent point in B, for agreement AND disagreement. The top level compares the sources’ overall messages, not just details.',
  'Purpose = the effect the author wanted on a specific audience at that moment. Message + context (what was happening when it was produced) + intended impact.',
  'Useful FOR WHAT? State what it can tell you (content), then test it: cross-reference with another source or your knowledge, and ask how provenance (who, when, why, for whom) affects what it can show.',
  'Group the sources for and against the claim. For each, explain how its content supports or challenges the claim, then evaluate it (provenance, cross-reference) to decide how convincing it is. Finish with a judgement.'
];

/* The Paper 2 question types. [type, what it tests, how to reach the top, sentence frame, trap] */
const p2Types = [
  ['Message / “What is the cartoonist saying?”', 'Inference: reading beyond the surface to the author’s point of view.',
    'Give the big message (the author’s opinion) — not a description of what is shown. Support it with two details from the source, and use context to explain what the details refer to.',
    '“The cartoonist’s message is that [opinion about the issue]. This is shown by [detail], which represents [what it stands for], suggesting [message].”',
    'Describing the picture (“there is a child crying”) is the lowest level. Every detail must be interpreted.'],
  ['Comparison / “How far do Sources A and B agree?”', 'Matching points across two sources, then comparing their overall views.',
    'Find matched agreements AND matched disagreements of detail (each supported from both sources), then compare the overall messages and judge “how far”.',
    '“A and B agree that … : A says ‘…’ and B says ‘…’. However, they disagree about … : A … whereas B … Overall they agree/disagree because A’s main message is … while B’s is …”',
    'Summarising A, then summarising B, with no direct comparison. Comparing provenance only (“one is French, one is British”) earns little.'],
  ['Purpose / “Why was this source published at this time?”', 'Understanding the source as an act — someone trying to change what an audience thinks or does.',
    'Message + context of the date + purpose: the intended impact on the specific audience. Use your knowledge of what was happening that month.',
    '“This was published in [date] when [context]. Its message is … The author wanted [audience] to [think/do] … in order to …”',
    'Giving the message without a purpose, or a generic purpose (“to inform people”, “to show the treaty was bad”).'],
  ['Usefulness / “How useful is this source as evidence about …?”', 'Weighing what a source can and cannot show.',
    'Say what the content tells you about the issue, then EVALUATE it: cross-reference with other sources or your knowledge, and explain how provenance makes it useful (e.g. evidence of a view) or limited.',
    '“Source X is useful because it shows … This is supported by [cross-reference]. However, as [provenance], it is limited because … It is most useful as evidence of [whose attitude].”',
    'Undeveloped stock phrases: “it is biased”, “it is primary so it is reliable”, “it doesn’t tell us everything”. Every claim about reliability must be explained from THIS source.'],
  ['Reliability / Surprise / “Does Source X prove Source Y wrong?”', 'Testing a source against others and against context.',
    'Compare the two sources’ claims, then explain whether the difference can be explained by who wrote them, when and why. Reach a verdict: surprised or not, proved wrong or not, and why.',
    '“At first X seems to contradict Y because … However, this is not surprising, because X was written by … for … at a time when … , so …”',
    'Saying “I am surprised because they say different things” without explaining why the difference exists.'],
  ['Synthesis / “How far do these sources provide convincing evidence that …?”', 'Using all the sources to test a claim. The highest-tariff question.',
    'Group the sources: which support the claim and which challenge it. Explain each by letter with a detail. Evaluate at least some (is the support convincing, given provenance?). Conclude with a judgement.',
    '“Sources C and F support the claim: C … F … However, F’s evidence is less convincing because … Sources A, B and D challenge it: … Overall the evidence is [strongly/partly] convincing because …”',
    'Using only some of the sources, or writing about the topic from own knowledge without using the sources.']
];

/* Contextual knowledge to deploy on Versailles sources (prescribed topic Nov 2027 and India March 2027). */
const versaillesContext = [
  ['11 Nov 1918', 'Armistice. The Allied naval blockade of Germany stays in force until after the treaty is signed (lifted July 1919).'],
  ['Dec 1918', 'British “khaki” election: Lloyd George’s coalition wins; candidates promise to make Germany pay (“squeeze the German lemon until the pips squeak” — Eric Geddes).'],
  ['18 Jan 1919', 'Paris Peace Conference opens. Germany and Russia are not invited.'],
  ['Jan 1919', 'Spartacist rising in Berlin crushed — fear of communism spreading west.'],
  ['Mar 1919', 'Lloyd George’s Fontainebleau Memorandum warns that an unjust peace would drive Germany towards revenge or Bolshevism.'],
  ['7 May 1919', 'Draft terms handed to the German delegation. Public outrage in Germany follows.'],
  ['29 May 1919', 'German counter-proposals rejected; only minor changes (e.g. a plebiscite for Upper Silesia).'],
  ['16 Jun 1919', 'Allied ultimatum: sign or the war resumes. 20 June: Chancellor Scheidemann resigns rather than sign.'],
  ['21 Jun 1919', 'German fleet scuttled at Scapa Flow rather than handed over.'],
  ['28 Jun 1919', 'Treaty signed in the Hall of Mirrors — where the German Empire was proclaimed in 1871, five years to the day after Sarajevo.'],
  ['Nov 1919 / Mar 1920', 'US Senate rejects the treaty; the USA never joins the League and the guarantee to France lapses.'],
  ['Dec 1919', 'Keynes publishes The Economic Consequences of the Peace, attacking reparations as unpayable and dangerous.'],
  ['Jan 1920', 'Clemenceau defeated in the French presidential election — many French people thought the treaty too lenient. Foch: “This is not peace. It is an armistice for twenty years.”'],
  ['Mar 1920', 'Kapp Putsch in Berlin.'],
  ['Apr 1921', 'Reparations fixed at £6.6 billion (132 billion gold marks).'],
  ['Jan–Nov 1923', 'Ruhr occupation, passive resistance, hyperinflation; Stresemann ends resistance (Sept) and introduces the Rentenmark (Nov).']
];

/* Questions to ask of any Versailles source before answering. */
const provenanceChecks = [
  'WHO — nationality matters most: French sources usually judge the treaty against security; British sources against trade, fairness and stability; German sources against national honour and the Fourteen Points; American sources against Wilson’s ideals.',
  'WHEN — before 7 May 1919 (terms unknown), 7 May–28 June (terms known, signature uncertain), after signing, or with hindsight (after 1923)? The date often explains the purpose.',
  'PUBLIC or PRIVATE — a speech to a parliament or a newspaper cartoon is trying to persuade; a private diary or memorandum may be more candid (compare House’s private diary with Wilson’s public defence).',
  'WHY — what did the author want this audience to think or do at this moment (accept the treaty, reject it, demand changes, blame someone)?',
  'CARTOONS — name the newspaper and its politics (e.g. the Daily Herald was a left-wing Labour paper critical of a vindictive peace), identify every symbol and label, then state the opinion.'
];
