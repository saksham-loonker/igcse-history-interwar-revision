/* Manchuria source pack: [letter, provenance, extract, original document]. */
const manchuriaSources = [
  [
    'A',
    'Lytton Commission, Report of the Commission of Enquiry · circulated 1 October 1932, chapter VI, p. 97',
    'For this reason, the present regime cannot be considered to have been called into existence by a genuine and spontaneous independence movement.',
    'https://en.wikisource.org/wiki/Page:League_of_Nations-Appeal_by_the_Chinese_Government.pdf/95'
  ],
  [
    'B',
    'Protocol signed by Japan and Manchukuo · 15 September 1932',
    'Manchoukuo, in accordance with the free will of its inhabitants, has organized and established itself as an independent territory',
    'https://history.state.gov/historicaldocuments/frus1932v04/d271'
  ],
  [
    'C',
    'Chinese government, note to Japan protesting its recognition of Manchukuo · 16 September 1932',
    'Japan contrived and established therein the puppet organization entitled Manchukuo with Pu Yi posing as its head',
    'https://history.state.gov/historicaldocuments/frus1932v04/d280'
  ],
  [
    'D',
    'Henry Stimson, US Secretary of State, diplomatic note to Japan and China · 7 January 1932',
    'it does not intend to recognize any situation, treaty or agreement … contrary to the covenants and obligations of the Pact of Paris',
    'https://history.state.gov/historicaldocuments/frus1931-41v01/d57'
  ],
  [
    'E',
    'League of Nations Assembly, report adopted on 24 February 1933 · p. 76',
    'They will continue not to recognise this regime either de jure or de facto.',
    'https://www.hamamoto.law.kyoto-u.ac.jp/kogi/siryo/1933LN_19Report_Manchuria.pdf#page=21'
  ],
  [
    'F',
    'Yōsuke Matsuoka, Japan’s delegate, speaking to the League Assembly · 24 February 1933, p. 23',
    'finds it impossible to accept the report adopted by the Assembly',
    'https://www.hamamoto.law.kyoto-u.ac.jp/kogi/2012/2012kiko/1933LNA_19Report_adoption.pdf#page=2'
  ]
];

const manchuriaContext = [
  ['18 September 1931', 'The Mukden Incident was followed by Japanese army operations that extended across Manchuria. China appealed to the League.'],
  ['December 1931', 'The League appointed the Lytton Commission to investigate. The inquiry’s timetable gave the situation on the ground time to change.'],
  ['January–March 1932', 'The US announced its policy of non-recognition in January. Manchukuo was established in March with Pu Yi as its head. This explains why Source D states a general policy without naming the new state.'],
  ['15–16 September 1932', 'Japan recognised Manchukuo and signed the protocol. China protested the next day. The protocol also allowed Japanese troops to be stationed in Manchukuo.'],
  ['October 1932', 'The League circulated the Lytton Report. The commission concluded that Japanese troops and officials had made the creation of Manchukuo possible.'],
  ['24 February 1933', 'The League Assembly adopted its report by 42 votes to one, with one abstention. Japan voted against it, and its delegation walked out after Matsuoka’s statement.'],
  ['March 1933', 'Japan gave formal notice of withdrawal from the League. Japan retained control of Manchuria.']
];

/* Each question uses [type, prompt, model answer, practice bands, guidance]. */
const manchuriaQuestions = [
  [
    'Message',
    'Study Source A. What is the commission’s main message about the creation of Manchukuo? Explain your answer using a detail from the source.',
    'The commission challenges the claim that Manchukuo arose from a popular demand for independence. Its rejection of a “genuine and spontaneous” movement suggests that the new regime depended on outside intervention. In context, Japan’s army was already occupying Manchuria when the new state was formed in March 1932. This makes the passage an argument against treating Manchukuo as the freely chosen government of the region.',
    [
      ['Strong', 'Explains the overall message and interprets a detail.', 'By questioning whether the movement arose spontaneously, the commission challenges the claim that local people freely created Manchukuo.'],
      ['Developing', 'Makes a relevant inference with limited explanation.', 'The commission was doubtful that Manchukuo was independent.'],
      ['Starting', 'Repeats a detail without explaining what it suggests.', 'The report mentions an independence movement.']
    ],
    'State the conclusion the author wants the reader to draw. Explain what the wording suggests about who brought the new state into being.'
  ],
  [
    'Comparison',
    'Study Sources B and C. How far do these sources agree about who brought Manchukuo into existence?',
    'The sources agree that a new administration called Manchukuo had been established, but disagree about who made it happen. B presents its creation as an act of local choice, attributing it to the will of the inhabitants. C explicitly attributes it to Japan, describing Pu Yi as a figurehead and the regime as a puppet. The disagreement concerns the main issue, who exercised power, so the agreement that a new administration existed is narrow. B is the agreement by which Japan recognised Manchukuo, while C is China’s protest against that act a day later. Each document has a reason to present the origin of the regime differently.',
    [
      ['Strong', 'Weighs a limited agreement against the main disagreement using both sources.', 'Both acknowledge the new administration. B credits the inhabitants with creating it, while C credits Japan and presents Pu Yi as its figurehead.'],
      ['Developing', 'Supports one direct comparison using both sources.', 'B attributes the state to local choice, while C calls it a Japanese creation.'],
      ['Starting', 'Describes each source separately.', 'B is an agreement. C was written by China.']
    ],
    'Compare the sources on the same point in each sentence. Judge how much their limited common ground matters beside their opposing explanations.'
  ],
  [
    'Purpose',
    'Study Source C. Why did the Chinese government send this note to Japan on 16 September 1932? Explain using the source and your knowledge.',
    'China sent the note to put its formal objection on record and press the Japanese government to reverse its recognition of Manchukuo. Japan had signed the recognition protocol the previous day, as Source B shows, and the Lytton Report had yet to circulate. Calling the administration a puppet and presenting Pu Yi as a figurehead challenged the idea that Tokyo was dealing with an independently constituted government. The wording made clear to Japan that China continued to claim sovereignty over the region and held Tokyo responsible for creating the new regime.',
    [
      ['Strong', 'Uses wording, timing and audience to explain the intended effect.', 'By calling the regime a puppet the day after Japan recognised it, China challenged Tokyo’s justification and formally reserved its claim to Manchuria.'],
      ['Developing', 'Explains the timing or the message with support.', 'China objected because Japan had just recognised Manchukuo. The note calls the new government a puppet.'],
      ['Starting', 'Identifies a broad purpose or restates provenance.', 'China wanted to complain to Japan.']
    ],
    'Explain what China wanted Tokyo to understand or do. Connect that aim to what happened on 15 September and the language of the protest.'
  ],
  [
    'Usefulness',
    'Study Source E. How useful is it as evidence of what the League achieved in Manchuria? Explain using the source and your knowledge.',
    'E is useful evidence of a diplomatic achievement. The Assembly recorded a collective policy of withholding both legal and practical recognition of Manchukuo. The formal report is strong evidence of the position members adopted after the Lytton inquiry. Its value is narrower for judging results in Manchuria. It records a policy, without showing that it was enforced or that Japan withdrew its troops. F shows Japan’s delegate rejecting the report at the same meeting. Japan subsequently gave notice of withdrawal from the League and retained control of Manchuria. E therefore helps establish what the League agreed to, while the outcome requires other evidence.',
    [
      ['Strong', 'Distinguishes an official commitment from its practical effect and checks that distinction.', 'E establishes collective non-recognition. F shows Japan rejected the report, and continued occupation shows the commitment did not restore Chinese control.'],
      ['Developing', 'Develops a specific use or limit.', 'E shows that the Assembly agreed to withhold recognition, so it identifies one diplomatic step.'],
      ['Starting', 'Makes a generic claim without testing it.', 'It is useful because it is an official source.']
    ],
    'Decide what “achieved” means. Separate the Assembly’s decision from what changed on the ground, then check your answer against another source or an event.'
  ],
  [
    'Reliability and surprise',
    'Study Sources D and E. Are you surprised that the League took the position shown in E? Explain using both sources and your knowledge.',
    'I am not surprised by the shared policy of non-recognition. In January 1932, D shows the United States warning that it would withhold recognition from outcomes imposed in breach of the Pact of Paris. E shows the League applying a similar principle to the specific regime in Manchuria in February 1933. The timing explains the difference. Stimson wrote before Manchukuo was established and spoke for a country outside the League. The Assembly made its decision after Manchukuo’s creation, Japan’s recognition of it and the inquiry’s findings in A. The agreement between D and E is therefore convincing evidence of a shared diplomatic principle, though it cannot establish that the United States and the League coordinated every step or that their policy forced a withdrawal.',
    [
      ['Strong', 'Explains both the agreement and why the sources differ in scope.', 'Both reject recognition of gains made by force. D states a US principle before Manchukuo was founded. E applies it after the League investigated the new regime.'],
      ['Developing', 'Supports a clear verdict with the content of both sources.', 'I am not surprised. In D the US warns it will withhold recognition, and E says the League will withhold it from Manchukuo.'],
      ['Starting', 'Gives a verdict without testing the sources.', 'I am surprised because the dates are different.']
    ],
    'Give a verdict, compare the policies, then use the dates and the authors’ different roles to explain why the policies were expressed differently.'
  ],
  [
    'Synthesis',
    'Study all six sources. How far do these sources provide convincing evidence that the international response to Japan in Manchuria was ineffective?',
    'The sources are convincing if effectiveness means undoing Japan’s control. B records Japan recognising Manchukuo as independent even though C immediately protested that Japan had created a puppet government. The two documents are strong evidence of the two governments’ positions. The competing claims about who created the state are better tested against A, which resulted from an international inquiry and rejected the claim of spontaneous independence. F shows Japan’s delegate rejecting the Assembly’s report, evidence that a formal finding and vote failed to secure Japan’s compliance. Japan remained in control of Manchuria.\n\nThere was still a diplomatic response. C put China’s objection on record, A subjected Japan’s preferred account to scrutiny, D announced a US policy against recognising outcomes imposed in breach of the Pact of Paris, and E recorded the League’s collective refusal to recognise Manchukuo. D and E are strong evidence of public policy across countries inside and outside the League. Neither document records an enforcement mechanism that could make Japan withdraw.\n\nOverall, the sources are strongest in showing a failure to reverse the occupation. The international response did achieve a common diplomatic position, visible in D and E, but F and the continuing occupation show why diplomatic agreement was insufficient.',
    [
      ['Strong', 'Uses all six sources to weigh both sides and evaluates the quality of the evidence.', 'D and E show a genuine policy of non-recognition. F records Japan’s refusal to accept the League’s decision. Policy is well evidenced, but political compliance is not.'],
      ['Developing', 'Uses several sources to explain one side of the claim.', 'B and C show recognition despite China’s protest, and F records Japan’s refusal to accept the League’s report.'],
      ['Starting', 'Mentions source details or background without testing the claim.', 'Japan recognised Manchukuo in B, and F is a speech by Matsuoka.']
    ],
    'Group the sources by what they show about diplomatic action and practical results. Use every letter, test the strongest evidence on each side and give a judgement.'
  ]
];

const manchuriaDrills = [
  ['PRICY · Purpose', 'C', 'What did the Chinese government want Japan to understand by calling Manchukuo a puppet?', 'China wanted Tokyo to understand that it rejected Japan’s recognition of the regime and still claimed sovereignty over Manchuria.'],
  ['PRICY · Reliability', 'B', 'What can the protocol establish about Japan’s position? What would you check separately?', 'The signed text establishes Japan’s recognition and its stated justification. Test the claim of popular independence against the commission’s findings in A.'],
  ['PRICY · Interpretation', 'A', 'What does the commission imply about the creation of Manchukuo?', 'By questioning the claim of spontaneous independence, the commission implies that outside intervention made the new regime possible.'],
  ['PRICY · Context', 'D', 'Why does Stimson express a general principle without naming Manchukuo?', 'The note appeared in January 1932, before Manchukuo was established in March. It warned against recognising agreements or situations created in breach of the Pact of Paris.'],
  ['PRICY · Audience', 'F', 'Who was listening, and what did Matsuoka want them to understand?', 'Matsuoka addressed the League delegates just after they adopted the report. Speaking for Japan, he declared that his government would reject their decision.'],
  ['WHIRL · What', 'E', 'What did the League commit to doing?', 'The League recorded that members would continue to withhold both legal and practical recognition of Manchukuo.'],
  ['WHIRL · How much', 'E', 'What can E tell you about the League’s decision and its effect?', 'E establishes non-recognition as an official policy. To assess its effect, look for evidence about whether Japan accepted the decision or withdrew its troops.'],
  ['WHIRL · Is it reliable?', 'C', 'Which part of C’s claim can you check against A?', 'C accuses Japan of creating Manchukuo. A supports that claim by rejecting a spontaneous independence movement, although it uses less accusatory language than the Chinese protest.'],
  ['WHIRL · Relate and evaluate', 'F', 'Use E and F to judge whether the League secured Japan’s cooperation.', 'E shows that the League adopted a policy of non-recognition. F records Japan’s immediate rejection of the report, so agreement in the Assembly did not secure Japanese cooperation.']
];
