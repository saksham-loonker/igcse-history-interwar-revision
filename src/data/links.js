/* Causal links between cards: [fromId, toId, mechanism, significance]. Rendered as causes/consequences on cards, arrows on the mindmap and chains on Link maps. */
const edges = [
  [
    "points",
    "paris",
    "Wilson arrived with a published programme that gave him terms, such as a League and Polish access to the sea, to press in negotiations.",
    "The programme supplies a benchmark for measuring the eventual compromise."
  ],
  [
    "armistice",
    "paris",
    "Military defeat left Germany without the leverage to demand a seat as an equal in Paris.",
    "The victors could shape the settlement before asking Germany to sign."
  ],
  [
    "armistice",
    "france",
    "The French experienced invasion and destruction of mines, towns and railways, so protection and payment were concrete priorities.",
    "French demands came from exposure as well as anger."
  ],
  [
    "armistice",
    "britain",
    "Wartime losses and the December election encouraged Lloyd George to promise payment, while disrupted exports made post-war trade recovery important.",
    "The pressure from voters and the needs of exporters pulled policy in different directions."
  ],
  [
    "brest",
    "fairness",
    "Germany had imposed severe losses on Russia, so Allied defenders could point to a recent example of the defeated power’s own terms.",
    "A comparison tests claims of exceptional harshness."
  ],
  [
    "brest",
    "borders",
    "Allied annulment of the treaty removed Germany’s claim to control areas taken from Russia.",
    "The reversal helped reopen the question of independence on the Baltic."
  ],
  [
    "france",
    "versailles",
    "French pressure kept a low German army ceiling and a demilitarised Rhineland in the treaty.",
    "The clauses reduced the immediate danger of a surprise attack on France."
  ],
  [
    "britain",
    "versailles",
    "Lloyd George opposed detaching industrial land because a weaker German economy could buy fewer British exports.",
    "The Rhineland stayed German and no final reparations sum appeared in the treaty."
  ],
  [
    "paris",
    "versailles",
    "The need for agreement among the victors produced a single package of territorial, military and financial terms.",
    "Its compromises explain why each leader could claim gains and point to shortcomings."
  ],
  [
    "paris",
    "saint",
    "The victors accepted the break-up of the Habsburg monarchy and insisted that Austria recognise the successor states.",
    "New borders and minority problems followed from that decision."
  ],
  [
    "paris",
    "neuilly",
    "The victors awarded disputed border regions to neighbouring countries after Bulgaria’s defeat.",
    "Bulgaria’s loss of Aegean access sharpened opposition to the settlement."
  ],
  [
    "saint",
    "trianon",
    "Austria’s acceptance of the imperial break-up still left the Hungarian half of the monarchy to be settled separately.",
    "Hungary faced much larger reductions than a mere adjustment of its existing borders."
  ],
  [
    "paris",
    "sevres",
    "Allied control after Ottoman defeat gave negotiators the opportunity to propose partition and international supervision of the straits.",
    "Enforcing those plans depended on power on the ground."
  ],
  [
    "sevres",
    "lausanne",
    "The proposed losses helped rally Turkish nationalists, whose military victory made the earlier terms unenforceable.",
    "The Allies accepted a renegotiated settlement."
  ],
  [
    "lausanne",
    "refugees",
    "War and the population exchange displaced large numbers, creating an immediate need for transport, papers and resettlement.",
    "The refugee programme became a practical test of international cooperation."
  ],
  [
    "versailles",
    "borders",
    "Disputed populations and trade routes made direct transfers risky, so the treaty used votes and League administration in some places.",
    "The mixed approach shows both the appeal and the limits of self-determination."
  ],
  [
    "borders",
    "silesia",
    "The vote showed an overall German majority but differing local results, and violence made a simple award harder to enforce.",
    "The League used partition to secure agreement."
  ],
  [
    "versailles",
    "mandates",
    "The treaty removed German colonial control, allowing victors to govern the territories with League oversight.",
    "The change accommodated imperial interests inside a new international system."
  ],
  [
    "paris",
    "guarantee",
    "The proposed guarantee helped induce French acceptance of compromises over the Rhineland.",
    "Senate rejection left France with less protection than expected."
  ],
  [
    "guarantee",
    "members",
    "The Senate’s refusal prevented the United States from ratifying the treaty that incorporated the Covenant.",
    "The League began without an important source of trade and financial pressure."
  ],
  [
    "guarantee",
    "pacts",
    "With the Anglo-American guarantee unavailable, France sought extra commitments from neighbours and other European powers.",
    "Its diplomacy ran alongside collective security."
  ],
  [
    "versailles",
    "germans",
    "Excluded from negotiation, Germans were asked to accept losses and open-ended financial liability under an ultimatum.",
    "The process itself added to anger over the terms."
  ],
  [
    "germans",
    "unrest",
    "Opponents used the republic’s signature to associate civilian leaders with humiliation; disarmament also created angry former soldiers.",
    "Grievance gave armed opponents both a political argument and recruits."
  ],
  [
    "versailles",
    "reparations",
    "Article 231 created liability, while a commission was left to set the figure.",
    "The gap between the signature and the bill encouraged fears of an unlimited obligation."
  ],
  [
    "reparations",
    "ruhr",
    "French and Belgian governments responded to default by trying to collect goods from the industrial district directly.",
    "The occupation triggered resistance and made Germany’s fiscal crisis worse."
  ],
  [
    "ruhr",
    "reparations",
    "Stopping resistance and restoring a stable currency made rescheduled payments and foreign lending more feasible.",
    "Dawes dealt with the immediate payment problem through finance rather than occupation."
  ],
  [
    "germans",
    "fairness",
    "Protests about the process and the distribution of loss kept the fairness of the treaty in public debate.",
    "German views were one position among distinct contemporary arguments."
  ],
  [
    "france",
    "fairness",
    "French memories of invasion and fear of German recovery encouraged criticism that the treaty was insufficiently strong.",
    "A clause could look punitive from Germany and temporary from France."
  ],
  [
    "points",
    "founding",
    "The association in Point 14 gave Wilson a proposal to press into the peace treaties.",
    "The Covenant turned a political idea into an institution."
  ],
  [
    "founding",
    "organs",
    "Disputes, budgets and welfare work required different types of work, so the Covenant distributed functions across bodies.",
    "Policy and administration could continue even when crisis decisions stalled."
  ],
  [
    "founding",
    "enforcement",
    "Members promised joint action rather than leaving each victim to fend for itself.",
    "Whether promises translated into sanctions depended on governments."
  ],
  [
    "organs",
    "welfare",
    "Specialist committees could gather information and publicise standards without requiring a security vote each time.",
    "The structure allowed sustained work between crises."
  ],
  [
    "organs",
    "finance",
    "The economic specialists could design loan conditions and advise countries that requested help.",
    "Financial expertise gave the League influence even without troops."
  ],
  [
    "founding",
    "refugees",
    "The new organisation took on post-war humanitarian needs that neither prisoners nor displaced populations could solve individually.",
    "Repatriation and resettlement gave the League early credibility."
  ],
  [
    "organs",
    "health",
    "A specialist agency could maintain regular technical contacts across national borders.",
    "Shared health interests enabled cooperation even with governments outside the League."
  ],
  [
    "organs",
    "ilo",
    "Recognising labour problems as an international concern gave the ILO a place alongside the League’s governing bodies.",
    "It could publish comparisons and recommendations even if compliance varied."
  ],
  [
    "mandates",
    "mosul",
    "Because Iraq was under a British mandate, the League had a role in examining Turkey’s claim to the province.",
    "The decision protected Iraqi territorial control while also serving British interests."
  ],
  [
    "members",
    "enforcement",
    "US trade and credit remained outside League obligations and Britain and France had competing priorities.",
    "An embargo could leak and armed action could lack contributors."
  ],
  [
    "saint",
    "earlycases",
    "Imperial collapse left industrial areas and mixed populations claimed by new neighbouring states.",
    "The resulting disputes could be settled by Allied diplomats outside the League."
  ],
  [
    "enforcement",
    "vilna",
    "The League could demand troop withdrawal but could not compel it without committed governments.",
    "Polish control persisted until recognised through other diplomacy."
  ],
  [
    "earlycases",
    "vilna",
    "Contested borders and armed forces in the former imperial territories made control of Vilna an immediate political objective.",
    "A local seizure could move faster than international arbitration."
  ],
  [
    "enforcement",
    "aland",
    "Both states accepted mediation, so the League could preserve Finland’s sovereignty while protecting the islanders.",
    "Voluntary compliance made coercion unnecessary."
  ],
  [
    "vilna",
    "corfu",
    "Having an Allied body with overlapping authority gave major powers another route when League decisions were unwelcome.",
    "The Conference of Ambassadors again took the final decision."
  ],
  [
    "enforcement",
    "corfu",
    "A leading member could resist League pressure while others hesitated to confront it.",
    "Italy’s ability to shift the dispute reduced the Council’s authority."
  ],
  [
    "corfu",
    "geneva",
    "Italy’s use of outside arbitration showed the cost of leaving dispute settlement voluntary.",
    "MacDonald and Herriot proposed compulsory arbitration to close that gap."
  ],
  [
    "corfu",
    "bulgaria",
    "Corfu supplied a comparison once the League demanded withdrawal and compensation from Greece.",
    "Greek complaints exposed how pressure could vary with the aggressor’s strength."
  ],
  [
    "enforcement",
    "bulgaria",
    "Greece and Bulgaria accepted the Council’s role and Greece complied with the withdrawal demand.",
    "A quick ruling worked because enforcement did not require a fight with a major power."
  ],
  [
    "geneva",
    "pacts",
    "Britain rejected broad compulsory arbitration, leaving governments interested in limited commitments they could choose.",
    "Locarno’s regional guarantee fitted that preference."
  ],
  [
    "pacts",
    "members",
    "Locarno improved relations by treating Germany as a negotiating partner.",
    "This made Germany’s League admission easier in 1926."
  ],
  [
    "points",
    "naval",
    "The peace programme made arms reduction a diplomatic priority, while states could agree more readily on a narrow category of weapon.",
    "The Washington limits gave concrete effect to only part of the aspiration."
  ],
  [
    "naval",
    "disarm",
    "A limited naval agreement left broad questions of weapons, equality and national security unanswered.",
    "Those issues had to be confronted at the larger Geneva conference."
  ],
  [
    "depression",
    "manchuria",
    "Collapsing silk revenues and vulnerability over food imports made Manchuria’s resources and markets more attractive.",
    "Economic strain reinforced an opportunity the Japanese army could act on."
  ],
  [
    "depression",
    "lytton",
    "States facing a slump feared forfeiting trade to competitors if they sanctioned Japan.",
    "An inquiry looked cheaper than enforcement."
  ],
  [
    "manchuria",
    "lytton",
    "China appealed when Japanese forces moved beyond the railway zone, giving the League a dispute to investigate.",
    "The occupation became entrenched while the commission worked."
  ],
  [
    "lytton",
    "disarm",
    "Japan’s withdrawal and the visible weakness of collective security made reciprocal arms cuts harder to trust.",
    "Governments such as France kept asking for other guarantees."
  ],
  [
    "enforcement",
    "southamerica",
    "Where parties accepted mediation, League involvement could help organise a settlement without military sanctions.",
    "Leticia shows political cooperation continued during the slump."
  ],
  [
    "disarm",
    "stresa",
    "Germany declared rearmament after leaving the conference, prompting Britain, France and Italy to make a joint stand.",
    "The value placed on that stand affected policy towards Mussolini."
  ],
  [
    "depression",
    "walwal",
    "Unemployment and economic strain gave Mussolini a motive to seek popularity through a quick conquest.",
    "The frontier clash supplied a public justification for preparations."
  ],
  [
    "walwal",
    "invasion",
    "The clash gave Italy a pretext and the neighbouring colonies provided bases for the military build-up.",
    "Italy turned a limited border confrontation into a two-front invasion."
  ],
  [
    "lytton",
    "invasion",
    "Failure to stop Japanese occupation made it important for the League to do more than appoint another inquiry.",
    "It imposed sanctions against Italy but left major gaps."
  ],
  [
    "stresa",
    "hoare",
    "Keeping Italy friendly against Germany gave Britain and France a reason to offer concessions in private.",
    "The proposed bargain undercut their public commitment to Abyssinia."
  ],
  [
    "invasion",
    "hoare",
    "The war continued under limited sanctions, so Hoare and Laval sought a negotiated stop through concessions to Italy.",
    "Their proposal exposed how unevenly they valued Abyssinia’s rights and Italian cooperation."
  ],
  [
    "invasion",
    "abyssinia",
    "Italy could still receive key supplies and move through Suez, so limited sanctions did not stop its advance.",
    "The capital’s capture made the failure of deterrence visible."
  ],
  [
    "hoare",
    "abyssinia",
    "Withdrawal of the plan ended one proposed bargain but produced no firmer collective action.",
    "Italy continued fighting and the League abandoned sanctions after conquest."
  ]
];

/* Per-topic metadata: comparison pairs [a,b,similarity,difference], causal chains (ordered card ids) and the thematic web paragraph. */
const topics = {
  peace: {
    title: "The Treaty of Versailles",
    period: "1918–23",
    question: "Key question 1: Was the Treaty of Versailles fair?",
    summary: "The Big Three’s aims, the terms, the impact on Germany to 1923 and contemporary opinion — plus the other treaties as context.",
    outline: [
      "Wartime experience and the Big Three",
      "Military, financial and territorial terms",
      "German objections, Weimar and the Ruhr",
      "The other treaties and successor states",
      "Contemporary views and fairness"
    ],
    pairs: [
      [
        "france",
        "britain",
        "Both wanted a Germany less able to wage war.",
        "Clemenceau wanted a physical buffer against invasion, while Lloyd George also wanted a viable British customer."
      ],
      [
        "versailles",
        "brest",
        "Both settlements took territory and economic resources from a defeated power.",
        "Brest-Litovsk was imposed by Germany on Russia and was annulled by the victors, while Versailles imposed military and financial restrictions on Germany."
      ],
      [
        "sevres",
        "lausanne",
        "Both accepted the loss of Ottoman Arab provinces.",
        "Sèvres tried to impose extensive losses in Europe and Anatolia, while Lausanne recognised the territory Kemal’s forces had helped secure."
      ],
      [
        "reparations",
        "germans",
        "Both concern Germany’s treatment under the treaty.",
        "Reparations is the financial term; the Germans card is the political reaction to the whole settlement."
      ],
      [
        "saint",
        "trianon",
        "Both dismantled the former Austro-Hungarian Empire.",
        "Saint Germain dealt with Austria and forbade union with Germany; Trianon was far harsher, stripping Hungary of about 70% of its territory."
      ]
    ],
    chains: [
      ["armistice", "paris", "versailles", "germans", "unrest"],
      ["versailles", "reparations", "ruhr"],
      ["paris", "sevres", "lausanne", "refugees"],
      ["armistice", "paris", "versailles", "reparations", "ruhr"],
      ["points", "paris", "versailles", "germans", "unrest"],
      ["britain", "versailles", "reparations", "ruhr"]
    ],
    web: "Politically, peace meant reshaping states and borders: the Big Three turned national interest into clauses, and the Rhineland became both a frontier and a safeguard. Militarily, French fear of a repeat invasion produced demilitarisation and a 100,000-man army, while Wilson’s Point 4 promised general disarmament that never came. Economically, Lloyd George’s need for a British customer and German recovery collided with French reparations, and the Ruhr occupation of 1923 turned a financial dispute into hyperinflation. Socially and ideologically, the border plebiscites (Schleswig, Upper Silesia, the Saar) showed that a national majority in one district could leave a minority on the other side of a new border. Versailles spans politics and defence because its borders were also safeguards; the Ruhr spans economics and politics because foreign occupation damaged revenue while making compromise harder to defend; the successor-state treaties span ideology and social policy because self-determination created new minorities. The highest-value cross-theme cards are Versailles, the Ruhr and the successor-state treaties, because each links at least three themes and so answers both “how far” and “which was more important” prompts."
  },
  league: {
    title: "The League of Nations",
    period: "1920–36",
    question: "Key question 2: To what extent was the League of Nations a success?",
    summary: "Its structure, 1920s record, the Depression, Manchuria and Abyssinia.",
    outline: [
      "Aims, organisation and membership",
      "Collective security and 1920s crises",
      "Health, refugees, labour and finance",
      "The Depression, Manchuria and disarmament",
      "Stresa and the Abyssinian crisis"
    ],
    pairs: [
      [
        "aland",
        "silesia",
        "Both became settlements the governments accepted after investigation.",
        "Åland stayed whole with protections, while Upper Silesia was divided to recognise different district votes and economic interests."
      ],
      [
        "corfu",
        "bulgaria",
        "Both began with killings and produced a demand for compensation.",
        "Italy took Corfu and secured arbitration elsewhere, while Greece complied with League demands over Bulgaria."
      ],
      [
        "manchuria",
        "invasion",
        "Both involved aggression by a major member whose forces established control on the ground.",
        "The League investigated Japan and later condemned its occupation, while it tried limited economic sanctions on Italy without cutting access to oil or Suez."
      ],
      [
        "depression",
        "manchuria",
        "Both were economic shocks that pushed a state toward aggression and made collective action harder.",
        "The Depression was a worldwide slump; Manchuria was Japan’s expansionist response to it."
      ],
      [
        "lytton",
        "disarm",
        "Both were League efforts that failed to change the outcome on the ground.",
        "The Lytton verdict condemned Japan but was ignored; the Disarmament Conference collapsed under mutual mistrust."
      ]
    ],
    chains: [
      ["founding", "enforcement", "corfu", "geneva", "pacts", "members"],
      ["depression", "manchuria", "lytton", "disarm", "stresa", "hoare", "abyssinia"],
      ["walwal", "invasion", "abyssinia"],
      ["stresa", "hoare", "abyssinia"],
      ["depression", "manchuria", "lytton"]
    ],
    web: "Politically, decisions depended on who joined and how much authority they would give Geneva: the USA stayed out, Germany and the USSR joined late, and unanimity plus the lack of an army limited every response. Militarily, pressure worked at Corfu only by being passed to the Conference of Ambassadors, and it failed at Abyssinia where members would not combine force. Economically, the Depression made sanctions costly and aggression attractive, while refugee, health, labour and finance work showed what technical cooperation could achieve. Ideologically, communism divided the powers and fascist expansion exploited their caution. Manchuria spans economics and military policy because the slump increased the pressure for resources while army officers supplied the means; Stresa spans diplomacy and defence because British and French fear of German rearmament shaped what they would do to Italy; Abyssinia spans economics, military and diplomacy because oil, Suez and the Hoare–Laval plan were all economic and diplomatic choices with military consequences. The highest-value cross-theme cards are Manchuria, Abyssinia and the Depression, because each links at least three themes and so supports the strongest “how far” judgements."
  }
};

/* Judgement bank: [question, sideA point, evidence, explanation, sideB point, evidence, explanation, judgement]. */
const judgements = {
  peace: [
    [
      "Was Versailles too harsh?",
      "Financial terms were severe.",
      "Article 231 created liability before a final sum was set.",
      "Germany had to accept an obligation it could not yet assess while losing productive territory.",
      "Military safeguards were justified.",
      "France had been invaded in 1870 and 1914 and remained exposed along the frontier.",
      "Demilitarising the Rhineland reduced the immediate threat without breaking Germany up.",
      "To a moderate extent, the treaty was too harsh, because the open-ended financial burden was harder to justify than specific measures to protect France."
    ],
    [
      "Were Wilson’s aims achieved?",
      "Two major principles became reality.",
      "A League was created, and Poland regained independence and access to the sea.",
      "The settlement incorporated some international cooperation and self-government.",
      "Other key principles were used unevenly.",
      "Austria could not unite with Germany and the victors took mandates.",
      "Strategic and imperial interests took precedence where they conflicted with local choice.",
      "To a moderate extent, Wilson succeeded, because the League was a major achievement, although uneven self-determination and US absence limited the result."
    ],
    [
      "Did reparations cause the 1923 crisis?",
      "They triggered the occupation.",
      "Defaults brought French and Belgian troops into the Ruhr.",
      "Occupation stopped production and prompted strikes in the most valuable industrial area.",
      "Policy choices aggravated inflation.",
      "Berlin financed support during passive resistance by printing money.",
      "The increase in currency while output fell turned existing inflation into hyperinflation.",
      "To a large extent, reparations set off the crisis, because default provoked occupation, although money creation explains the scale of hyperinflation."
    ],
    [
      "Did Lloyd George fare better than Clemenceau?",
      "His key interests survived.",
      "The Rhineland remained German and Britain gained mandates.",
      "He protected prospects for export recovery and strengthened British influence.",
      "France gained significant protection.",
      "France recovered Alsace-Lorraine and gained a demilitarised Rhineland.",
      "The treaty gave France better immediate security than in 1914.",
      "To a large extent, Lloyd George was more satisfied, because British gains were more secure, although France did gain real safeguards."
    ],
    [
      "Was the settlement fair in 1919?",
      "It was a practical compromise.",
      "The Big Three’s aims were incompatible, so no perfect peace was possible.",
      "A settlement had to be signed and enforced.",
      "It was harsh and resented.",
      "Germany was excluded and made to accept blame and open-ended reparations.",
      "To a moderate extent the treaty was fair in the circumstances, because a compromise was unavoidable, although its punitive core created lasting grievance."
    ]
  ],
  league: [
    [
      "Did US absence doom the League?",
      "It weakened sanctions.",
      "The United States remained outside the Covenant.",
      "Members could lose trade while the aggressor kept access to important alternative suppliers.",
      "Political will still mattered most in some crises.",
      "Britain kept Suez open in 1935–36.",
      "An important way of increasing pressure was available without US membership.",
      "To a moderate extent, US absence weakened the League, because it reduced economic reach, although members still chose whether to use the powers they had."
    ],
    [
      "Was the League successful in the 1920s?",
      "It solved disputes and helped civilians.",
      "Åland was settled and Nansen helped hundreds of thousands of displaced people.",
      "Investigation and expertise had measurable benefits where states accepted them.",
      "It struggled against coercive states.",
      "Italy secured a favourable decision through the Conference of Ambassadors at Corfu.",
      "A leading power could bypass the League when cooperation was inconvenient.",
      "To a moderate extent, it succeeded, because its humanitarian and smaller dispute record was strong, although Corfu exposed a serious security weakness."
    ],
    [
      "Was the Depression the main reason for failure in the 1930s?",
      "It changed incentives.",
      "Silk exports fell in Japan while European members feared losing trade if they imposed sanctions.",
      "Aggression grew more attractive as enforcement grew more costly.",
      "Other government choices mattered.",
      "Britain and France valued Stresa and offered Italy concessions through Hoare–Laval.",
      "Strategic fears about Germany help explain gaps in sanctions that economic conditions alone cannot.",
      "To a moderate extent, the Depression drove failure, because it raised the costs of collective action, although policy over Italy shows the importance of military and diplomatic priorities."
    ],
    [
      "Was the lack of an army the main reason for failure in Abyssinia?",
      "Military threats lacked force.",
      "The League had no standing troops.",
      "Responding required governments to accept the risk of war and contribute forces.",
      "Existing tools were underused.",
      "Oil was excluded and Suez stayed open.",
      "Members could increase pressure without first creating a League army.",
      "To a limited extent, the lack of an army explains failure, because political decisions had already weakened economic pressure, although the military option was always uncertain."
    ],
    [
      "Was Abyssinia more damaging than Manchuria?",
      "Abyssinia exposed an avoidable failure.",
      "Leading European members applied incomplete sanctions and discussed concessions in the Hoare–Laval plan.",
      "They had greater influence in the region and still failed to protect a member.",
      "Manchuria exposed the problem earlier.",
      "Japan remained in Manchuria after the Lytton report.",
      "The precedent showed that a major state could ignore a League verdict.",
      "To a large extent, Abyssinia did greater damage by 1936, because failure with sanctions in place exposed reluctant enforcement, although Manchuria had already damaged deterrence."
    ],
    [
      "Was the League doomed from the start?",
      "Its structure was weak.",
      "The USA was absent, unanimity was required and it had no army.",
      "These flaws crippled every response to aggression.",
      "It had real successes.",
      "The 1920s disputes and agency work show it could function.",
      "To a limited extent it was doomed from the start, because the Depression and the 1930s crises, not inevitability, destroyed it."
    ]
  ]
};
