/* Event cards. Each card: id, title, topic, themes, sort (ISO date for ordering), date, place, pages (textbook), people, summary, facts[], significance, change, terms[[term,definition]], angles[(a),(b),(c)], source (Paper 2 angle). */
const cards = [
  {
    id: "armistice",
    title: "The November Armistice",
    topic: "peace",
    themes: ["military", "political"],
    sort: "1918-11-11",
    date: "11 November 1918",
    place: "Compiègne, France; Europe",
    pages: "2–6",
    people: "Allied and Central Powers; German delegates",
    summary: "The Allies and Germany signed an armistice ending the fighting on the Western Front. The Central Powers’ defeat left Britain, France and the United States in the strongest position to shape the peace.",
    facts: [
      "Germany fought with Austria-Hungary, the Ottoman Empire and Bulgaria. The wartime Allies included Britain, France, the United States, Italy and Japan.",
      "France had been invaded in 1870 and August 1914. It lost Alsace-Lorraine in the Franco-Prussian War and faced destruction of mines, bridges, railways and settlements during Germany’s retreat in 1918.",
      "The textbook’s casualty estimates in millions (military dead, civilian dead, wounded) are France 1.4, 0.3, 4.3; Britain 0.9, 0.1, 1.7; United States 0.1, about 0.001, 0.2; Italy 0.6, 0.6, 0.9. Figures are rounded.",
      "Britain experienced German naval raids on the east coast, including Scarborough and Whitby, in 1914 and Zeppelin raids in 1915–18, including London and Edinburgh. US territory escaped comparable invasion; wartime business had increased."
    ],
    significance: "The different wartime experiences explain why the Allies could agree to end the war but disagree about what peace should look like.",
    change: "Fighting ended in November. The blockade and the Allies’ leverage continued while the terms were negotiated.",
    terms: [
      ["Armistice", "Agreement to stop fighting"],
      ["Reparations", "Compensation for damage or costs caused by war"]
    ],
    angles: [
      "Describe the damage France suffered during the war.",
      "Why did the Allies take the lead in making peace?",
      "How far did differing wartime experiences explain the Allies’ disagreements at Paris?"
    ],
    source: "The 1918 San Francisco Examiner front page (Fig. 1.1) presents German surrender to American readers. Compare the news headline with the aerial image of ruined Albert (Fig. 1.2): one reports a military outcome, the other shows the kind of damage behind French demands."
  },
  {
    id: "brest",
    title: "Brest-Litovsk",
    topic: "peace",
    themes: ["military", "economic"],
    sort: "1918-03-03",
    date: "3 March 1918",
    place: "Brest-Litovsk",
    pages: "13–16",
    people: "Bolsheviks; Soviet Russia; Central Powers",
    summary: "Russia signed the Treaty of Brest-Litovsk after the October 1917 Bolshevik Revolution and withdrew from the war. Its territorial and resource losses provided a comparison for later German protests about Versailles.",
    facts: [
      "The treaty removed large areas and valuable resources from Russian control. A later 1918 agreement imposed payments on Russia.",
      "The Allies overturned Brest-Litovsk in the Versailles settlement. Estonia, Latvia and Lithuania emerged as independent states after the collapse of German and Russian imperial control."
    ],
    significance: "Brest-Litovsk shows that harsh terms were used by Germany itself, a useful test of the claim that Versailles was uniquely severe.",
    change: "Power in eastern Europe shifted sharply in 1918. The question of who would govern former imperial lands remained open.",
    terms: [["Bolsheviks", "Revolutionary socialist party that took power in Russia in October 1917"]],
    angles: [
      "Describe the effects of Brest-Litovsk on Russia.",
      "Why did Germans see Versailles differently from Brest-Litovsk?",
      "How far does Brest-Litovsk justify the harshness of Versailles?"
    ],
    source: "Test a German complaint about territorial punishment by asking what Germany itself demanded of Russia in 1918. A comparison can expose selective argument without proving that either treaty was fair."
  },
  {
    id: "points",
    title: "Wilson’s Fourteen Points",
    topic: "peace",
    themes: ["ideological", "political"],
    sort: "1918-01-08",
    date: "8 January 1918",
    place: "Washington, DC",
    pages: "4–5, 12, 16",
    people: "Woodrow Wilson; US Congress",
    summary: "Wilson set out Fourteen Points as a basis for a lasting peace. His programme proposed open diplomacy, general arms reduction and an association of nations.",
    facts: [
      "Points 1–4 called for open agreements, freedom of navigation, fewer economic barriers and arms reduced to what was needed for security.",
      "Point 5 proposed fair settlement of colonial claims with the populations’ interests weighed alongside governments’ claims. Points 6–8 dealt with evacuation of Russia, Belgian independence and Alsace-Lorraine’s return.",
      "Points 9–11 called for Italian frontiers based on nationality, autonomous development for peoples of Austria-Hungary, and restoration of invaded Balkan countries. Point 12 addressed the Turkish part of the Ottoman Empire and autonomy for other nationalities, with the straits open.",
      "Point 13 proposed an independent Poland with access to the sea. Point 14 proposed a general association of nations.",
      "Wilson (1856–1924) was a lawyer and political scientist, headed Princeton, governed New Jersey in 1911–13 and was president in 1913–21. The United States entered the war in April 1917 and mobilised at scale later."
    ],
    significance: "The points give you a clear way to measure Wilson’s success: the League and Poland went ahead, while free seas and general disarmament did not.",
    change: "Wilson gave public diplomacy and self-government a larger role. The Allies still defended their empires and strategic interests.",
    terms: [
      ["Self-determination", "The right of a people to decide its political future"],
      ["Open diplomacy", "Negotiating on terms that can be publicly known"]
    ],
    angles: [
      "Describe Wilson’s proposals for peace.",
      "Why did Wilson propose general disarmament?",
      "How far did Versailles put Wilson’s Fourteen Points into practice?"
    ],
    source: "Chapter 1 Source 2 is a 2 April 1917 address to Congress seeking US entry into the war. Its language about democracy is evidence of his public case, while the Fourteen Points were a later programme."
  },
  {
    id: "france",
    title: "Clemenceau’s aims",
    topic: "peace",
    themes: ["political", "military"],
    sort: "1919-01-18",
    date: "January–June 1919",
    place: "Paris; France’s eastern frontier",
    pages: "3–4, 10–11, 20",
    people: "Georges Clemenceau; Raymond Poincaré; Marshal Ferdinand Foch",
    summary: "Clemenceau wanted France protected from a recovering Germany. He demanded severe military restrictions, reparations, Alsace-Lorraine, former colonies, the Saar and a separate Rhineland.",
    facts: [
      "Clemenceau (1841–1929), the Tiger, had worked as a doctor, teacher, journalist and newspaper owner. He was Interior Minister in 1906, prime minister in 1906–09 and 1917–20, and chaired the conference.",
      "President Raymond Poincaré favoured breaking Germany into smaller states. He warned that restrictions would be hard to enforce after the Allied occupation ended.",
      "France got Alsace-Lorraine and use of Saar coal mines, but the Rhineland remained German. The army ceiling and demilitarisation helped defend the border."
    ],
    significance: "French security explains why clauses Germans saw as punitive could appear insufficient to French leaders.",
    change: "French borders and economic claims improved. France still depended on enforcement for long-term security.",
    terms: [["Security guarantee", "A pledge by another power to help if a country is attacked"]],
    angles: [
      "Describe Clemenceau’s aims at Paris.",
      "Why did Clemenceau want a separate Rhineland?",
      "How far did Clemenceau achieve his main aim?"
    ],
    source: "In Chapter 1 Sources 1 and 11, compare Clemenceau addressing negotiators on 16 June 1919 with Poincaré warning about enforcement. Test both against the actual occupation and demilitarisation terms."
  },
  {
    id: "britain",
    title: "Lloyd George’s aims",
    topic: "peace",
    themes: ["economic", "political"],
    sort: "1918-12-11",
    date: "11 December 1918–21 July 1919",
    place: "Bristol; Paris; House of Commons, London",
    pages: "6–7, 12–13",
    people: "David Lloyd George; British voters; British exporters",
    summary: "Lloyd George publicly demanded that Germany pay the war’s full cost in the December 1918 election campaign. In Paris he sought punishment within limits, because Britain needed Germany able to trade and to resist the spread of communism.",
    facts: [
      "Lloyd George (born 1863) trained as a lawyer, entered Parliament as a Liberal in 1890, held Cabinet posts from 1906, including Chancellor and Minister of Munitions, and was prime minister in 1916–22.",
      "His Bristol speech came on 11 December 1918 and the general election was on 14 December. His Commons speeches on 16 April and 21 July 1919 justified a stern but workable peace.",
      "He opposed an independent Rhineland, permanent transfer of the Saar to France, handing Danzig straight to Poland and a fixed high reparations figure in the treaty.",
      "British priorities included naval supremacy, colonial gains, the balance of power, export recovery and preventing a German grievance severe enough to threaten the settlement. The textbook describes France’s eastern frontier as part of Britain’s outer defence."
    ],
    significance: "British moderation was chiefly about British interests. Lloyd George thought economic recovery and strategic balance would make peace more secure.",
    change: "His public emphasis shifted from payment to future security. The wish to weaken Germany’s ability to fight and expand British influence persisted.",
    terms: [["Balance of power", "Distribution of strength intended to prevent any one state dominating"]],
    angles: [
      "Describe Lloyd George’s aims at Paris.",
      "Why did Lloyd George oppose a very harsh settlement?",
      "How far did Lloyd George get what he wanted?"
    ],
    source: "Chapter 1 Sources 3 and 4 have different audiences: voters in Bristol and MPs at Westminster. Compare the extent of punishment supported and look for the shared desire for a stern peace. Check Source 7 against actual British gains."
  },
  {
    id: "paris",
    title: "Paris Peace Conference",
    topic: "peace",
    themes: ["political", "ideological"],
    sort: "1919-01-18",
    date: "18 January 1919–1920",
    place: "Paris; Palace of Versailles",
    pages: "2–3, 9–13, 20–22",
    people: "Big Three; Italy; Japan; 32 participating states",
    summary: "The Paris Peace Conference opened in January 1919. The defeated powers and Bolshevik Russia did not take part in negotiating the terms.",
    facts: [
      "The five principal victorious powers included Italy and Japan. Clemenceau, Wilson and Lloyd George had the greatest influence over the German terms. The textbook puts the combined population of the 32 participating states at more than two-thirds of the world.",
      "The Versailles Settlement comprises Versailles, Saint-Germain, Neuilly, Trianon, Sèvres and Lausanne, covering 1919–23. The Treaty of Versailles itself deals with Germany.",
      "France won a degree of protection but no independent Rhineland. Wilson secured a League and some new states but not free seas or equal treatment of all peoples. Britain preserved naval leverage, acquired mandates and kept Germany economically viable in Lloyd George’s view."
    ],
    significance: "The Big Three’s choices look different if judged against national security, economic recovery or self-determination. State which test you are using.",
    change: "The settlement created new states and a new peacekeeping body. The great powers kept much control over the terms.",
    terms: [
      ["Versailles Settlement", "The group of treaties that made up the 1919–23 peace settlement"],
      ["Big Three", "Clemenceau, Wilson and Lloyd George"]
    ],
    angles: [
      "Describe how the Paris Peace Conference was organised.",
      "Why did the victors have to compromise?",
      "How far were the Big Three satisfied with the outcome?"
    ],
    source: "The Hall of Mirrors photograph (Fig. 1.4) shows the formal act of signing. Chapter 1 Sources 5 and 6 present later historical interpretations of Clemenceau being restrained and Wilson having to compromise. Compare each interpretation with specific terms."
  },
  {
    id: "versailles",
    title: "Treaty of Versailles",
    topic: "peace",
    themes: ["military", "political"],
    sort: "1919-06-28",
    date: "28 June 1919; effective 10 January 1920",
    place: "Hall of Mirrors, Versailles; Germany; Rhineland",
    pages: "7–11, 14–16",
    people: "German delegation; Allied negotiators; Reparations Commission",
    summary: "Germany signed the Treaty of Versailles under threat of renewed war and continued blockade. It accepted military and territorial restrictions, liability for wartime losses and the League Covenant.",
    facts: [
      "Army limited to 100,000 men without conscription. Tanks, military aircraft, submarines and heavy artillery were banned. Naval limits included six battleships, six light cruisers, twelve destroyers and twelve torpedo boats.",
      "The Rhineland was demilitarised; Allied occupation on the west bank could last 15 years. The Saar was League-administered for 15 years, with France entitled to the coal mines before a vote.",
      "Alsace-Lorraine went to France; Eupen, Malmédy and Moresnet to Belgium; North Schleswig to Denmark; Hultschin to Czechoslovakia; West Prussia, Posen and eastern Upper Silesia to Poland. Memel was detached and taken by Lithuania in 1923.",
      "Danzig became a Free City under League protection with Polish access. The Polish Corridor provided access to the sea and separated East Prussia from most of Germany. Union with Austria was forbidden.",
      "Article 231 placed responsibility on Germany and its allies for loss and damage arising from the war, supplying a basis for reparations. The treaty did not fix the amount. Germany lost all colonies and initially had no League seat.",
      "Textbook Table 1.6 reports losses of 13% of European land, 10% of population, 26% of coal resources and 75% of iron ore deposits. Treat resource totals as textbook estimates."
    ],
    significance: "A strong answer distinguishes felt humiliation, measurable restrictions and the ability to enforce them.",
    change: "Germany lost men, land and military options. It stayed a united state and retained much of its industrial capacity.",
    terms: [
      ["Article 231", "Treaty clause establishing responsibility for loss and damage"],
      ["Diktat", "An imposed settlement with little chance to negotiate"],
      ["Demilitarised", "Without military forces or fortifications"],
      ["Conscription", "Compulsory military service"]
    ],
    angles: [
      "Describe the military restrictions on Germany.",
      "Why did Germany call Versailles a diktat?",
      "How far were the terms of Versailles justified in 1919?"
    ],
    source: "The 3 June German guillotine cartoon (Fig. 1.8) signals destruction in the eyes of critics before the treaty was signed. A Munich scrapyard photograph (Fig. 1.9) can establish some physical disarmament, but one image cannot prove that every clause was enforced."
  },
  {
    id: "borders",
    title: "Plebiscites, Danzig and the Saar",
    topic: "peace",
    themes: ["political", "social"],
    sort: "1920-02-10",
    date: "1920–21 votes; Saar vote 13 January 1935",
    place: "Schleswig; East Prussia; Upper Silesia; Danzig; Saar Basin",
    pages: "8–9, 12, 16, 34",
    people: "Local voters; League commissions; Germany; Denmark; Poland; France",
    summary: "Plebiscites settled some disputed borders. Schleswig was divided, Allenstein and Marienwerder stayed German, and the division of Upper Silesia gave parts of the industrial district to Poland.",
    facts: [
      "The League protected the Free City of Danzig because a predominantly German population and Poland’s need for a port pointed in different directions.",
      "Voters in the Saar chose to return to Germany in January 1935. The transfer took effect on 1 March. Voters could choose France, Germany or continued League administration.",
      "Wilson’s principle was applied selectively. The Sudeten Germans were placed in Czechoslovakia, Alsace-Lorraine went to France without a vote and Austria could not unite with Germany."
    ],
    significance: "Plebiscites made some borders more legitimate. The interests of minorities, neighbouring states and strategic access could still clash.",
    change: "Some populations actively chose who would govern them. Several significant borders continued to be shaped by the victors.",
    terms: [
      ["Plebiscite", "Direct vote on a particular issue"],
      ["Free City", "Self-governing city with a special international status"],
      ["Polish Corridor", "Strip of territory giving Poland a Baltic outlet"]
    ],
    angles: [
      "Describe how the Saar and Danzig were dealt with.",
      "Why was Danzig made a Free City?",
      "How far did border decisions follow self-determination?"
    ],
    source: "Use the map (Fig. 1.3) to locate transfers, plebiscites and the military occupation area. Check which marks show actual transfers and which show a vote or temporary League administration."
  },
  {
    id: "mandates",
    title: "Mandates and British gains",
    topic: "peace",
    themes: ["political", "ideological"],
    sort: "1919-06-28",
    date: "1919–23 settlement; mandate arrangements from 1920",
    place: "Africa; Pacific; Middle East",
    pages: "8, 11–13, 17–19, 24",
    people: "Britain; France; Japan; British Dominions; League Mandates Commission",
    summary: "The victors took control of former German colonies and several Ottoman territories under League mandate arrangements. They were expected to report on how they governed the territories.",
    facts: [
      "Britain and France divided Togoland and Cameroon. South Africa administered former German South West Africa. Britain chiefly administered Tanganyika; other parts of former German East Africa went to Belgium and Portugal.",
      "Japan received the former German islands north of the equator including the Marianas (excluding Guam), Carolines and Marshalls. Australia administered former German New Guinea; the British Empire’s allocations included territories administered by Dominions.",
      "Britain took mandates in Iraq and Palestine and administered Transjordan separately within the Palestine mandate framework. France administered Syria and Lebanon.",
      "Scuttling of Germany’s interned fleet at Scapa Flow on 21 June 1919 removed the vessels as a future threat. Britain saw colonial gains and naval security as important successes. The textbook estimates that the British Empire gained 1.8 million square miles and 13 million subjects in the settlement."
    ],
    significance: "The mandate system is strong evidence that Wilson’s principles and imperial ambitions lived alongside each other.",
    change: "International oversight introduced a reporting duty. The main imperial powers continued to govern former colonies.",
    terms: [
      ["Mandate", "Territory administered by a power under League supervision"],
      ["Scuttling", "The deliberate sinking of one’s own ships"]
    ],
    angles: [
      "Describe how former German colonies were distributed.",
      "Why were mandates controversial?",
      "How far did mandates differ from older forms of empire?"
    ],
    source: "Compare the textbook’s distribution table (Table 1.5) with the League’s Mandates Commission. A table can show which power administered which territory. It cannot tell you whether the local population agreed."
  },
  {
    id: "guarantee",
    title: "The failed guarantee to France",
    topic: "peace",
    themes: ["political", "military"],
    sort: "1919-11-19",
    date: "1919–20; US Senate votes November 1919 and March 1920",
    place: "Washington; London; Paris",
    pages: "10–13, 25–27",
    people: "Wilson; US Senate Republicans; Britain; Clemenceau",
    summary: "Britain and the United States offered France a security guarantee. The US Senate refused to ratify Versailles, and Britain would not supply the promised guarantee alone.",
    facts: [
      "Republicans had gained control of the Senate in the November 1918 elections. Senators disagreed over US obligations and feared being drawn into European wars.",
      "Wilson suffered a stroke in October 1919. Ratification required two-thirds of senators voting. The US stayed out of the League.",
      "Clemenceau lost his bid for the French presidency and left office in January 1920. The British Commons strongly approved the treaty."
    ],
    significance: "One change in US domestic politics affected both French security and the League’s ability to act.",
    change: "The treaty set new rules for Germany. France still had to seek protection when the promised backing fell through.",
    terms: [
      ["Ratification", "Formal approval making an international treaty binding"],
      ["Isolationism", "Preference for limiting involvement in foreign disputes and commitments"]
    ],
    angles: [
      "Describe the guarantee offered to France.",
      "Why did the United States fail to join the League?",
      "How far did US refusal damage what the peacemakers achieved?"
    ],
    source: "Fig. 1.6 helps pose a question about the role of Congress. Compare Wilson’s public defence of the settlement with Senate concerns about obligations before inferring what Americans as a whole believed."
  },
  {
    id: "germans",
    title: "German objections to Versailles",
    topic: "peace",
    themes: ["political", "social"],
    sort: "1919-05-07",
    date: "May–June 1919 and immediate reactions",
    place: "Berlin; Versailles",
    pages: "13–16, 20–22",
    people: "Weimar Government; German public; Allied lawyers; Reichstag",
    summary: "German delegates received a draft and submitted objections in writing. The limited changes included a vote in Upper Silesia, but Germany signed under threat of renewed fighting.",
    facts: [
      "Many Germans objected to paying reparations while losing coal, iron ore and taxable resources. They blamed the lack of equivalent Allied disarmament, the army ceiling and exclusion from the League.",
      "Article 231 felt like moral humiliation. Critics pointed, for example, to Russia’s mobilisation in July 1914 to contest the idea of sole responsibility.",
      "Some Germans believed the armistice committed the Allies to Wilson’s points. Restrictions on union with Austria, and the absence of votes in some territories, gave that charge force; the Allies had accepted the points with qualifications.",
      "Workers, industrialists, Saar miners, Danzig shopkeepers and Rhine farmers had different reasons for worrying about the agreement."
    ],
    significance: "German reactions help explain why the republic’s acceptance of Versailles damaged its popularity. Separate German perceptions from what the clauses actually required.",
    change: "A new elected government signed the peace. The blockade threat and wartime losses still shaped its choices.",
    terms: [
      ["Weimar Republic", "The German republic established after the First World War"],
      ["Reichstag", "The German national parliament"]
    ],
    angles: [
      "Describe German objections to Versailles.",
      "Why was Article 231 unpopular?",
      "How far was the amount of reparations the main source of resentment?"
    ],
    source: "Berlin protest photographs (Fig. 1.7) and the Reichstag speech (Source 8) show how anger was expressed. Test claims of universal opinion against who attended the protest or spoke in parliament."
  },
  {
    id: "unrest",
    title: "Threats to the Weimar Republic",
    topic: "peace",
    themes: ["political", "military"],
    sort: "1920-03-13",
    date: "March 1920–November 1923",
    place: "Berlin; Ruhr; Munich",
    pages: "14–15",
    people: "Wolfgang Kapp; Freikorps; Weimar Government; Walter Rathenau; Matthias Erzberger; Adolf Hitler",
    summary: "The Kapp Putsch challenged the republic in March 1920 when right-wing forces seized Berlin. A general strike stopped government and services from functioning and the coup collapsed.",
    facts: [
      "Army cuts helped swell the Freikorps, armed anti-communist groups. Army leaders did not intervene against the Kapp forces; left-wing workers rebelled in the Ruhr after the putsch.",
      "Right-wing extremists murdered former finance minister Matthias Erzberger in 1921 and foreign minister Walter Rathenau in 1922. Hitler’s Munich Putsch failed in November 1923."
    ],
    significance: "Versailles damaged the republic’s legitimacy, but armed opposition from left and right had its own aims. Avoid making the treaty the cause of every revolt.",
    change: "Governments changed and faced repeated threats. The elected republic survived these challenges by the end of 1923.",
    terms: [
      ["Putsch", "An attempt to seize government by force"],
      ["Freikorps", "Volunteer paramilitary units active after the war"],
      ["General strike", "A stoppage across many trades or industries"]
    ],
    angles: [
      "Describe the Kapp Putsch.",
      "Why was the new German republic politically vulnerable?",
      "How far did Versailles cause the threats to Weimar by 1923?"
    ],
    source: "A nationalist account may portray civilian politicians as having freely surrendered. Check the Allied ultimatum, the army’s assessment and the role of the strike before accepting that claim."
  },
  {
    id: "reparations",
    title: "The reparations bill",
    topic: "peace",
    themes: ["economic", "political"],
    sort: "1921-05-05",
    date: "1921 liability; 1924 Dawes Plan; 1929 Young Plan",
    place: "Germany; Allied Reparations Commission",
    pages: "7, 14–16, 31",
    people: "Reparations Commission; Germany; France; Belgium; Charles Dawes; Owen Young",
    summary: "The 1921 London schedule set reparations at 132 billion gold marks, usually given as £6.6 billion. Germany made payments in 1921 and defaulted on some deliveries in 1922.",
    facts: [
      "Payments could be in cash or kind, including coal and timber; the Allies also included war pensions among their claims.",
      "The Dawes Plan of 1924 reorganised annual payments and brought American loans. The Young Plan of 1929 reduced and rescheduled obligations. The textbook gives about £2 billion for the revised bill.",
      "American lending supported German recovery, and the textbook notes that Germany received more in US loans in the 1920s than it paid in reparations."
    ],
    significance: "Reparations were both an economic burden and a political grievance. Separate the headline sum from what was paid and from what it cost to finance payments.",
    change: "The amount and schedule changed. The legal obligation and political bitterness outlasted the 1923 emergency.",
    terms: [
      ["Dawes Plan", "1924 agreement rescheduling reparations and opening access to US loans"],
      ["Young Plan", "1929 agreement reducing and rescheduling reparations"]
    ],
    angles: [
      "Describe how Germany’s reparations arrangements changed.",
      "Why did reparations cause tension with France?",
      "How far did reparations cause Germany’s economic problems by 1923?"
    ],
    source: "The British journalist in Chapter 1 Source 9 called the burden impractical in 1922. Test the criticism against defaults and distinguish the evidence then available from the later loans and renegotiations."
  },
  {
    id: "ruhr",
    title: "Ruhr occupation and hyperinflation",
    topic: "peace",
    themes: ["economic", "military"],
    sort: "1923-01-11",
    date: "January–November 1923",
    place: "Ruhr, Germany",
    pages: "15–16, 31",
    people: "French and Belgian troops; German workers; Weimar Government; Gustav Stresemann",
    summary: "French and Belgian troops occupied the Ruhr in January 1923 to extract goods following German defaults. Berlin backed passive resistance and financed payments by printing money while production and tax receipts fell.",
    facts: [
      "The occupation hit Germany’s key industrial district. The textbook reports more than 100,000 people expelled and over 130 killed.",
      "The falling value of the mark destroyed savings. Unemployment, poverty and homelessness were already problems. Eggs, cigarettes and sugar could serve as barter goods.",
      "Stresemann became chancellor in August and ended passive resistance in September. The temporary Rentenmark was introduced in November with a limited issue, and reparations resumed."
    ],
    significance: "Reparations were the trigger for occupation. The scale of hyperinflation also depended on wartime debts, lost output and the government’s decision to finance resistance by issuing money.",
    change: "Resistance ended and the currency stabilised. Reparations and the political costs of compromise remained.",
    terms: [
      ["Passive resistance", "Refusal to cooperate through methods such as strikes"],
      ["Hyperinflation", "An extremely rapid rise in prices that destroys money’s purchasing power"],
      ["Rentenmark", "Temporary German currency introduced in November 1923"],
      ["Barter", "Exchange of goods without money"]
    ],
    angles: [
      "Describe what happened during the Ruhr occupation.",
      "Why did the occupation lead to hyperinflation?",
      "How far was Versailles responsible for the 1923 hyperinflation?"
    ],
    source: "A picture of money or a claim about inflation shows the impact more directly than the cause. Cross-check the timing of payment defaults, strikes, lost taxes and currency issue."
  },
  {
    id: "saint",
    title: "Treaty of Saint-Germain",
    topic: "peace",
    themes: ["political", "social"],
    sort: "1919-09-10",
    date: "10 September 1919",
    place: "Saint-Germain-en-Laye; Austria; former Habsburg lands",
    pages: "16–19",
    people: "Austria; Allied powers; Czechoslovakia; Yugoslavia; Poland; Italy; Romania",
    summary: "Saint-Germain required Austria to accept the end of the Austro-Hungarian Empire and recognise new or restored states. Austria became a small landlocked republic and union with Germany was barred.",
    facts: [
      "Czechoslovakia included Bohemia and Moravia, with around three million Sudeten Germans in the new state. Italy received South Tyrol and Trieste. Poland gained Galicia.",
      "Yugoslavia grew around Serbia with Croatia, Dalmatia, Bosnia and other South Slav lands including Montenegro. The treaty used the contemporary name Kingdom of the Serbs, Croats and Slovenes.",
      "The defeated states faced variations on four shared features: war responsibility, reparations, arms restrictions and the League Covenant."
    ],
    significance: "The treaty shows the difficulty of making secure new countries while respecting every nationality within old imperial borders.",
    change: "Austria lost imperial power and access to the sea. German-speaking communities remained outside its new borders.",
    terms: [
      ["Anschluss", "Union of Austria and Germany"],
      ["Successor state", "A state formed or restored from part of a former empire"]
    ],
    angles: [
      "Describe the terms of Saint-Germain.",
      "Why did Austrians object to Saint-Germain?",
      "How far did the treaty follow self-determination?"
    ],
    source: "Fig. 1.10 gives geographic evidence about borders. Compare a Viennese official’s loss of imperial influence with a Czech writer’s view of independence."
  },
  {
    id: "neuilly",
    title: "Treaty of Neuilly",
    topic: "peace",
    themes: ["political", "military"],
    sort: "1919-11-27",
    date: "27 November 1919",
    place: "Neuilly-sur-Seine; Bulgaria; Western Thrace",
    pages: "18–19",
    people: "Bulgaria; Greece; Yugoslavia; Romania; Allied powers",
    summary: "Neuilly reduced Bulgaria’s territory and required recognition of the South Slav state. Loss of Western Thrace ended Bulgaria’s direct Aegean outlet.",
    facts: [
      "Greece received Western Thrace through the post-war settlement, including Dedeagach (Alexandroupoli). Yugoslavia gained western border areas; Neuilly confirmed Romanian possession of Southern Dobruja.",
      "Bulgarian critics regarded the settlement as the failure of a four-decade campaign to unite Bulgarian-populated lands."
    ],
    significance: "For evaluation, compare the small change in map area with the larger impact on trade access and nationalist aims.",
    change: "The borders changed and Bulgaria lost Aegean access. The ambition to unite Bulgarian communities remained.",
    terms: [["Western Thrace", "Region between the lower Maritsa River and the Aegean now in Greece"]],
    angles: [
      "Describe the territorial terms affecting Bulgaria.",
      "Why did Bulgarians oppose Neuilly?",
      "How far were Neuilly’s territorial terms more damaging than its other terms?"
    ],
    source: "Use Fig. 1.11 to locate Western Thrace. Consider what a Bulgarian army officer in Dedeagach would fear, then check whether their experience represents all Bulgarians."
  },
  {
    id: "trianon",
    title: "Treaty of Trianon",
    topic: "peace",
    themes: ["political", "social"],
    sort: "1920-06-04",
    date: "4 June 1920",
    place: "Grand Trianon, Versailles; Hungary; Carpathian Basin",
    pages: "17–19",
    people: "Hungary; Romania; Czechoslovakia; Kingdom of Serbs, Croats and Slovenes",
    summary: "Trianon confirmed the break-up of the Hungarian half of the Austro-Hungarian Empire. Hungary recognised the new states and lost over two-thirds of its former territory by common estimates.",
    facts: [
      "Transylvania went to Romania; Slovakia and Ruthenia went to Czechoslovakia; Croatia and other southern areas went to the South Slav kingdom.",
      "About a third of ethnic Hungarians lived outside the new borders. Hungary became landlocked; Fiume was no longer its outlet. The textbook map also shows Austria and the Adriatic."
    ],
    significance: "Trianon provides a clear example of greater independence for some peoples alongside minority problems for others.",
    change: "Imperial Hungary shrank sharply. Hungarian communities continued to live outside the new state.",
    terms: [
      ["Transylvania", "Former Hungarian-governed region transferred mainly to Romania"],
      ["Landlocked", "Without a sea coast"]
    ],
    angles: [
      "Describe the territorial terms of Trianon.",
      "Why did Hungarians consider Trianon harsh?",
      "How far did Trianon resolve the nationalities problem?"
    ],
    source: "Use the map (Fig. 1.10) to explain why an export agent in Budapest would focus on ports and routes. Contrast that viewpoint with independence movements."
  },
  {
    id: "sevres",
    title: "Treaty of Sèvres",
    topic: "peace",
    themes: ["political", "military"],
    sort: "1920-08-10",
    date: "10 August 1920",
    place: "Sèvres; Ottoman Empire; Anatolia; Dardanelles",
    pages: "18–19",
    people: "Ottoman government; Allies; Greece; nationalist movement; Hejaz; Armenia",
    summary: "Sèvres proposed a severe reduction of Ottoman power. It recognised Hejaz (in western Arabia) and Armenia, provided for international control of the straits and proposed extensive territorial losses.",
    facts: [
      "Britain and France gained influence or mandates in former Ottoman Arab provinces. Greece gained Eastern Thrace under the terms and administered Smyrna pending a decision; Italy had interests in the area and retained the Dodecanese under the eventual settlement.",
      "The map (Fig. 1.11) locates Smyrna, Chanak, Constantinople, Adrianople, Eastern and Western Thrace, Athens, Crete, Rhodes, the Black Sea and Aegean Sea."
    ],
    significance: "Sèvres is useful in a judgement about enforceability: demanding terms depended on defeating resistance on the ground.",
    change: "On paper, the Ottoman state lost power. The nationalists’ ability to challenge that loss survived.",
    terms: [
      ["Smyrna", "Port now named İzmir"],
      ["Dardanelles", "Strait connecting the Aegean to the Sea of Marmara"]
    ],
    angles: [
      "Describe the main terms of Sèvres.",
      "Why did Turkish nationalists oppose Sèvres?",
      "How far did the terms reflect self-determination?"
    ],
    source: "Compare Allied maps and nationalist statements. A map of intended borders proves what negotiators planned, while military events show whether they could enforce it."
  },
  {
    id: "lausanne",
    title: "Turkish resistance and Lausanne",
    topic: "peace",
    themes: ["military", "political"],
    sort: "1923-07-24",
    date: "1919–23 war; 24 July 1923 treaty",
    place: "Anatolia; Smyrna; Lausanne, Switzerland",
    pages: "18–19, 29",
    people: "Mustafa Kemal; Turkish nationalists; Greece; Allied powers",
    summary: "Mustafa Kemal’s nationalist forces drove Greek troops from Smyrna in 1922. The Allies accepted a new treaty at Lausanne on 24 July 1923.",
    facts: [
      "Turkey recovered Eastern Thrace and secured sovereignty over its core territory. It accepted the loss of the former Arab provinces. Lausanne removed Sèvres’ arms restrictions and reparations for Turkey.",
      "The straits remained subject to an international navigation and demilitarisation regime at Lausanne. The Montreux Convention revised this in July 1936, restoring Turkish control of fortification.",
      "More than a million Greeks were displaced in the upheaval associated with the war and population exchange. The League’s refugee work helped resettlement."
    ],
    significance: "Lausanne shows that a defeated state could revise a treaty when it had effective leadership and control on the ground.",
    change: "Turkey restored control over territory in Europe and Anatolia. The loss of Middle Eastern provinces continued.",
    terms: [
      ["Sovereignty", "Authority of a state over its own territory"],
      ["Population exchange", "Movement of groups between states, often compulsory"]
    ],
    angles: [
      "Describe how Lausanne changed the terms for Turkey.",
      "Why did the Allies renegotiate the Turkish settlement?",
      "How far did Lausanne reverse Sèvres?"
    ],
    source: "The 1919 British cartoon The Reckoning (Fig. 1.12) reflects an Allied case for imposing terms before the Turkish outcome was settled. Compare it with evidence about Turkish control after the fighting."
  },
  {
    id: "fairness",
    title: "Was the settlement fair?",
    topic: "peace",
    themes: ["ideological", "political"],
    sort: "1919-06-28",
    date: "1919–23 contemporary debate",
    place: "Germany; France; Britain; United States",
    pages: "19–22",
    people: "Foch; Poincaré; Edward M. House; Wilson; German Reichstag member; British press",
    summary: "Critics argued that the treaty was too harsh, insufficiently secure, or the best available compromise. The three views rested on different tests of fairness and different expectations about enforcement.",
    facts: [
      "A German Reichstag speaker in 1919 warned of national ruin; a British journalist in 1922 argued that revenge and unrealistic payments threatened peace.",
      "Marshal Foch saw only a temporary truce. Poincaré doubted whether Germany could be kept out of the Rhineland once Allied supervision ended.",
      "US diplomat Edward M. House wrote privately in June 1919 that redrawing borders inevitably caused problems. Wilson publicly defended punishment as earned and necessary in September during his US ratification campaign.",
      "The French newspaper image (Fig. 1.5) depicts revenge for 1870. Will Dyson’s Daily Herald cartoon of 13 May 1919 (Fig. 1.13), with the crying child and Clemenceau, warns of future war."
    ],
    significance: "For Part (c), declare your standard of fairness, such as wartime damage, rights of the defeated or whether the terms could be enforced.",
    change: "The debate moved from setting terms to defending or challenging them. The parties kept different ideas of justice.",
    terms: [
      ["Compromise", "An agreement in which parties give up some demands"],
      ["Provenance", "Who produced a source, when, where and for whom"]
    ],
    angles: [
      "Describe contemporary objections to the settlement.",
      "Why did Foch think the treaty was too lenient?",
      "How far was the settlement justifiable at the time?"
    ],
    source: "Chapter 1 Sources 8–13 support three positions. Compare House’s private diary with Wilson’s public ratification speech. Pair the 1919 British cartoons: a demand for accountability can coexist with a warning about future consequences."
  },
  {
    id: "founding",
    title: "Founding of the League",
    topic: "league",
    themes: ["political", "ideological"],
    sort: "1920-01-10",
    date: "10 January 1920; first Assembly November 1920",
    place: "Geneva, Switzerland",
    pages: "23–24, 41–42",
    people: "Jan Smuts; Woodrow Wilson; Lloyd George; member governments",
    summary: "The League of Nations began in January 1920. Its Covenant set out collective action to preserve peace and cooperation on economic and social problems.",
    facts: [
      "Three alternatives were debated: a forum for disputes, an organisation with an army to enforce the peace, and a body that also dealt with wider social and economic problems. Smuts and Wilson favoured the broad option.",
      "The Covenant had 26 articles. The Assembly first met in Geneva in November 1920. A photograph of delegates does not establish how much power they were willing to give it."
    ],
    significance: "The League provided a regular forum for international action and aimed to make an attack a concern for all members.",
    change: "States had a standing forum for cooperation. National governments still controlled their own armies and foreign policies.",
    terms: [
      ["Covenant", "The League’s charter of rules and responsibilities"],
      ["Collective security", "The idea that members act together against aggression"]
    ],
    angles: [
      "Describe the League’s aims.",
      "Why did Wilson support an international peace organisation?",
      "How far was the League a new way of keeping peace?"
    ],
    source: "Use the first Assembly and early Council photographs (Figs. 2.1 and 2.3) to see the institution taking shape. Compare formal participation with what governments were willing to enforce."
  },
  {
    id: "organs",
    title: "Assembly, Council, Court and Secretariat",
    topic: "league",
    themes: ["political", "social"],
    sort: "1920-11-15",
    date: "1920–36",
    place: "Geneva; The Hague",
    pages: "24, 27, 42",
    people: "Assembly; Council; Secretariat; Permanent Court of International Justice; ILO",
    summary: "The Assembly dealt with general policy, budgets, new members and Council elections. The Council handled urgent disputes and executive business, while the Secretariat handled administration.",
    facts: [
      "The Assembly met annually, with one vote per state. The Council usually met four or five times a year and in crises. Britain, France, Italy and Japan were the original permanent Council members. Non-permanent seats rose from four in 1920 to eleven in 1936.",
      "The Secretariat organised conferences, agendas, budgets and reports. The Permanent Court in The Hague provided advisory opinions and arbitration, with eleven judges and four deputies elected for nine years in its original arrangement.",
      "Diagram 2.2 includes the Saar, Danzig, Disarmament, Mandates and Reparations commissions and committees for health, refugees, child welfare, women's rights and drug traffic. The Reparations Commission for Germany was created by Versailles and operated separately from the League proper."
    ],
    significance: "The Institutional split let routine work proceed separately from security crises. Decisions on force still required governments to cooperate.",
    change: "Specialist bodies improved expertise. Sovereign states retained the power to decide how far to act.",
    terms: [
      ["Secretariat", "Administrative service of the League"],
      ["Arbitration", "Settlement of a dispute by referring it to an agreed third party"]
    ],
    angles: [
      "Describe the work of the Council and the Permanent Court.",
      "Why did the League create specialist bodies?",
      "How far did its structure make the League ineffective?"
    ],
    source: "Fig. 2.2 is useful for who did what. Separate an organisational chart from evidence about outcomes, such as Corfu or the Saar vote."
  },
  {
    id: "members",
    title: "League membership",
    topic: "league",
    themes: ["political", "ideological"],
    sort: "1920-01-10",
    date: "1920–36; Germany joins 1926, gives notice in 1933; USSR joins 1934",
    place: "Geneva; United States; Europe; Japan",
    pages: "25–27, 34, 36, 41–42",
    people: "United States; Britain; France; Germany; Japan; Italy; Soviet Union",
    summary: "The United States never joined. Germany and Soviet Russia were initially excluded; Germany joined in 1926 and the USSR joined in 1934.",
    facts: [
      "Britain and France were original members but had commitments beyond the League. Britain wanted to protect its empire; France was chiefly concerned about Germany.",
      "Britain, France and Japan supported opponents of the Bolsheviks in the Russian Civil War. Anti-communism and mistrust initially kept Soviet Russia outside.",
      "Japan and Germany announced withdrawal in 1933. Italy was a founding member and was still a member during Abyssinia. Germany and Japan’s departures became effective in 1935."
    ],
    significance: "Most former enemy territories had joined the League by the late 1920s. Its credibility still depended on the cooperation of major powers.",
    change: "Germany’s admission briefly made membership more representative. US absence persisted, and later departures reduced the League’s reach.",
    terms: [["Great power", "A state with unusually strong military, political or economic influence"]],
    angles: [
      "Describe changes to League membership by 1936.",
      "Why did US absence weaken the League?",
      "How far was US absence the main weakness?"
    ],
    source: "Figs. 2.4–2.6 frame the League differently. Use the December 1919 British cartoon to ask what the USA was meant to contribute, the January 1919 Australian cartoon to test confidence in the plan, and the May 1919 German cartoon with the Big Three standing over Germany to test the idea of a victors’ club."
  },
  {
    id: "enforcement",
    title: "Collective security and enforcement",
    topic: "league",
    themes: ["military", "political"],
    sort: "1920-01-10",
    date: "1920–36",
    place: "Geneva; member states",
    pages: "26–27, 41–42",
    people: "Council; Assembly; League member governments",
    summary: "The Council could condemn an aggressor, organise economic sanctions and recommend military action. The League relied on members to deliver economic and military measures.",
    facts: [
      "Article 16 envisaged cutting trade and financial ties and recommending military, naval or air contributions. An aggressor’s vote did not count in certain dispute decisions; unanimity otherwise often slowed agreement.",
      "Equal votes and unanimity offered smaller members such as Belgium a voice alongside major powers such as France. One dissenting member could still hold up many decisions.",
      "There was no League army. Contributions would take time to assemble and states could refuse to risk troops or trade."
    ],
    significance: "Enforcement was weakest when an aggressor had economic alternatives or when major members valued other commitments more than the dispute.",
    change: "The Covenant created a procedure for sanctions. National control of resources and decisions continued.",
    terms: [
      ["Moral condemnation", "Public disapproval of aggression"],
      ["Economic sanctions", "Trade or financial restrictions to pressure a government"],
      ["Unanimity", "Agreement by all members whose votes count"]
    ],
    angles: [
      "Describe the stages of collective security.",
      "Why did the lack of a League army matter?",
      "How far did weaknesses in enforcement make failure inevitable?"
    ],
    source: "Chapter 2 Source 1 sets out Article 16 obligations. It establishes expectations but needs cross-checking against actual sanctions or military commitments."
  },
  {
    id: "earlycases",
    title: "Teschen and the Polish–Soviet conflict",
    topic: "league",
    themes: ["political", "military"],
    sort: "1919-01-23",
    date: "1919–20",
    place: "Teschen; Poland; Czechoslovakia; Soviet borderlands",
    pages: "27–28",
    people: "Poland; Czechoslovakia; Soviet Russia; Allied diplomats",
    summary: "The map labels Teschen in 1919 and a Polish–Russian dispute in 1920. The conflicts illustrate that some important settlements were made outside the League.",
    facts: [
      "Teschen was an industrial district claimed by both Poland and Czechoslovakia. Allied diplomats divided it in 1920. The Polish–Soviet War was later settled by the Treaty of Riga in 1921.",
      "The textbook map contrasts these cases with League arbitration and shows how many territorial problems followed the break-up of empires."
    ],
    significance: "Use these cases to test claims of League success: an end to a dispute is only a League success if the League helped bring it about.",
    change: "New borders were negotiated. Competition over industrial regions and security continued.",
    terms: [["Teschen", "Industrial border region divided between Poland and Czechoslovakia"]],
    angles: [
      "Describe the territorial dispute over Teschen.",
      "Why were Allied officials involved in the Teschen settlement?",
      "How far did 1920s border settlements depend on the League?"
    ],
    source: "Use Fig. 2.7 for the locations and the book’s classifications. Treat the map’s shorthand “Poland v South Russia” as a label requiring context, not as proof of League involvement."
  },
  {
    id: "vilna",
    title: "Vilna",
    topic: "league",
    themes: ["political", "military"],
    sort: "1920-10-09",
    date: "October 1920 and subsequent settlement",
    place: "Vilna (Vilnius); Lithuania; Poland",
    pages: "27, 31",
    people: "Lithuania; Polish forces; League; Conference of Ambassadors",
    summary: "Polish forces seized Vilna, claimed by Lithuania as its capital. The League called for withdrawal and considered a vote, but troops stayed and the proposal failed.",
    facts: [
      "Vilna had a large Polish population as well as a substantial Jewish community. The Allied Conference of Ambassadors recognised Polish control in 1923.",
      "The Conference of Ambassadors was an Allied diplomatic body from 1920, overlapped with the League and faded after 1925 before dissolution in 1931."
    ],
    significance: "The failure exposes a limit also visible at Corfu: a government could resist League pressure and get a decision through a different body.",
    change: "The city’s control changed by force. The League could mediate but could not compel withdrawal.",
    terms: [["Conference of Ambassadors", "Allied body supervising aspects of the post-war settlement"]],
    angles: [
      "Describe what happened at Vilna.",
      "Why did the League fail to settle Vilna on its original terms?",
      "How far was Vilna evidence that the League favoured powerful states?"
    ],
    source: "Compare Lithuanian and Polish accounts of the city’s identity. Distinguish an internationally recognised claim, actual control and population makeup."
  },
  {
    id: "aland",
    title: "Åland Islands",
    topic: "league",
    themes: ["political", "social"],
    sort: "1921-06-24",
    date: "June 1921",
    place: "Åland Islands, Baltic Sea",
    pages: "27–28",
    people: "Sweden; Finland; Åland islanders; League Council",
    summary: "Sweden and Finland disputed ownership of the Swedish-speaking Åland Islands. The League awarded sovereignty to Finland with protection for the islanders and demilitarisation.",
    facts: [
      "Many islanders preferred Sweden. Sweden nevertheless accepted the decision, so the safeguards helped Finland and Sweden avoid escalation."
    ],
    significance: "The League could settle disputes when parties would accept investigation and compromise.",
    change: "Sovereignty was clarified. Swedish language and local identity received protection.",
    terms: [["Safeguards", "Specific protections attached to a settlement"]],
    angles: [
      "Describe the League’s decision over the Åland Islands.",
      "Why was the Åland settlement accepted?",
      "How far does Åland show the League was effective in the 1920s?"
    ],
    source: "A local petition would establish the preferences of its signatories. Test a claim that the League ignored the islanders by checking the language and autonomy protections."
  },
  {
    id: "silesia",
    title: "Upper Silesia",
    topic: "league",
    themes: ["economic", "political"],
    sort: "1921-03-20",
    date: "20 March 1921 plebiscite; partition later in 1921",
    place: "Upper Silesia",
    pages: "8, 16, 27–28",
    people: "Germany; Poland; League; local voters",
    summary: "A plebiscite produced an overall German majority and strong Polish support in several districts. After unrest the League recommended partition; both states accepted.",
    facts: [
      "Eastern Upper Silesia, including much of the industry, went to Poland. Western Upper Silesia stayed with Germany."
    ],
    significance: "Choosing partition responded to the local spread of votes and the industrial geography rather than applying a simple all-or-nothing result.",
    change: "The border and control of industry changed. Minorities remained on both sides.",
    terms: [["Partition", "Division of territory between states or authorities"]],
    angles: [
      "Describe the Upper Silesia settlement.",
      "Why did a partition follow the plebiscite?",
      "How far did Upper Silesia show the League could settle difficult disputes?"
    ],
    source: "Compare the region-wide vote with the district pattern and industrial map. A majority can support one side while local results provide evidence for a split."
  },
  {
    id: "refugees",
    title: "Nansen and refugees",
    topic: "league",
    themes: ["social", "political"],
    sort: "1920-01-10",
    date: "1920–23 early relief; figures for 1920–22",
    place: "Europe; Soviet Russia; Turkey; Greece",
    pages: "24, 29–30",
    people: "Fridtjof Nansen; refugees; prisoners of war; Red Cross",
    summary: "Nansen and the Red Cross helped about 425,000 stranded or displaced people get home or resettle between 1920 and 1922, according to the textbook. The League helped organise transport, camps, settlements, training and identity papers.",
    facts: [
      "The textbook estimates 250,000 Russians in German or French camps and 300,000 Germans and former Austro-Hungarians in Soviet Russia. Poland and Turkey were also affected.",
      "More than a million Greeks were displaced during and around the Turkish War of Independence. League refugee work dealt with the practical problems of return and settlement."
    ],
    significance: "This work is evidence of success even when high-profile attempts to stop aggression failed.",
    change: "Refugees gained routes home, papers or new homes. Displacement persisted while wars and border changes continued.",
    terms: [
      ["Repatriation", "Return to one’s country"],
      ["Nansen passport", "International identity document issued to stateless refugees"]
    ],
    angles: [
      "Describe the work of Nansen and the Refugee Organisation.",
      "Why could the League help refugees effectively?",
      "How far were the League’s agencies more successful than its peacekeeping?"
    ],
    source: "Use the photograph of Nansen (Fig. 2.8) for identification. Figures, transport records and testimony are stronger evidence of what the programme achieved."
  },
  {
    id: "health",
    title: "Rajchman and public health",
    topic: "league",
    themes: ["social", "economic"],
    sort: "1921-01-01",
    date: "1920s–36",
    place: "Geneva; Siberia; London; Copenhagen; Singapore",
    pages: "24, 29–30",
    people: "Ludwik Rajchman; Health Organisation; member and non-member countries",
    summary: "The League’s Health Organisation shared public health information and expertise even with non-members. In Soviet Russia it helped fight typhus through steps including public education and sanitation.",
    facts: [
      "It supported work on leprosy, mosquito control for malaria and yellow fever, and links among research institutions in London, Copenhagen and Singapore. Vaccine research and standardisation covered diseases such as diphtheria, tetanus and tuberculosis.",
      "It worked with Germany, Russia and the United States even when those countries were absent from League membership."
    ],
    significance: "Governments could benefit from cooperation on disease without yielding control of armies or borders. That helps explain the gap with the League’s security record.",
    change: "Regular international exchange expanded. Public health measures still depended on local implementation.",
    terms: [
      ["Sanitation", "Measures to maintain hygiene and prevent disease"],
      ["Public health", "Action to protect the health of communities"]
    ],
    angles: [
      "Describe the Health Organisation’s work.",
      "Why could the League reach non-members through health work?",
      "How far was health cooperation one of the League’s strongest achievements?"
    ],
    source: "A report describing technical assistance is useful for what was planned and carried out. Check local disease statistics before claiming the report alone proves how much illness fell."
  },
  {
    id: "finance",
    title: "Financial rescues",
    topic: "league",
    themes: ["economic", "social"],
    sort: "1922-10-04",
    date: "1922 Austrian rescue; further 1920s programmes",
    place: "Austria; Hungary; Greece; Bulgaria",
    pages: "24, 29",
    people: "League Economic and Financial Organisation; Austrian government; lenders",
    summary: "The League helped Austria secure a substantial loan and restore financial stability after the Habsburg Empire broke up. Its programme involved budget control, currency stabilisation and changes to credit.",
    facts: [
      "Austria faced reduced revenues and a new landlocked economy with disrupted trade. Trade revived, unemployment fell and the budget improved, according to the textbook.",
      "Hungary, Greece and Bulgaria also received assistance."
    ],
    significance: "The League could use technical advice and access to loans as practical tools when the state receiving assistance cooperated.",
    change: "Finance and trade began to stabilise. Austria still had to make a small post-imperial economy work.",
    terms: [["Credit", "Money made available to borrow"], ["Budget balance", "When income and spending match"]],
    angles: [
      "Describe the League’s help to Austria.",
      "Why did Austria need a rescue plan?",
      "How far do financial rescues show that the League addressed threats to peace?"
    ],
    source: "Compare an official rescue report with employment and budget results. Claims of recovery need a measure and a date."
  },
  {
    id: "ilo",
    title: "International Labour Organisation",
    topic: "league",
    themes: ["social", "economic"],
    sort: "1919-10-29",
    date: "Established 1919; 1920s–36 work",
    place: "Geneva; member countries",
    pages: "24, 30",
    people: "Albert Thomas; governments; employers; workers",
    summary: "The International Labour Organisation collected evidence about working conditions and promoted standards. It had representatives from governments, employers and workers.",
    facts: [
      "Recommendations included an eight-hour day, 48-hour week, paid holidays, trade union rights and a minimum employment age of 15. Work also covered women's rights, child labour, employer liability and hazards such as white lead.",
      "The ILO publicised standards on wages, pensions and sickness and unemployment insurance. Governments and employers were uneven in applying them, including US employers resisting union rights into the 1930s."
    ],
    significance: "The ILO could influence expectations even where it had little power to enforce a recommendation.",
    change: "International standards became easier to compare. Governments controlled local labour laws.",
    terms: [
      ["ILO", "International Labour Organisation, a body that promotes labour standards"],
      ["Trade union", "Group formed to defend workers’ interests"]
    ],
    angles: [
      "Describe the ILO’s recommendations.",
      "Why could the ILO make progress without enforcing its rules?",
      "How far was setting labour standards a real success?"
    ],
    source: "A chart of recommended hours shows what reformers aimed at. Compare it with national legislation or workplace evidence before claiming that hours changed."
  },
  {
    id: "welfare",
    title: "Slavery, minorities and welfare",
    topic: "league",
    themes: ["social", "ideological"],
    sort: "1924-01-01",
    date: "1920s–36",
    place: "Geneva; Sierra Leone; Tanganyika; Iraq; Transjordan; Nepal",
    pages: "24, 30–31",
    people: "Slavery Commission; Special Committee for Drug Traffic; Minorities Commission; intellectual cooperation bodies",
    summary: "League bodies investigated slavery, forced prostitution, exploitation and drug trafficking. They publicised conditions and pressed governments for action.",
    facts: [
      "The textbook credits campaigns with freeing 200,000 enslaved people in Sierra Leone and gives a fall in death rates on a Tanganyikan railway from 50% to 4%. Use these as attributed textbook figures. It lists moves to abolish slavery in Iraq, Transjordan and Nepal.",
      "Minorities work sought better treatment for vulnerable populations. Intellectual cooperation linked academics, artists and writers, while other bodies dealt with women’s rights, child welfare and drug misuse."
    ],
    significance: "Pressure, reporting and publicity could improve some conditions. Continued exploitation exposed limits to the League’s influence on domestic affairs.",
    change: "International attention increased. Enforcement still relied on local authorities.",
    terms: [
      ["Forced labour", "Work extracted through coercion"],
      ["Minority", "A group with a distinct identity that has less power or is smaller than the majority"]
    ],
    angles: [
      "Describe two areas of the League’s welfare work.",
      "Why did investigators rely on reports and publicity?",
      "How far did the League make headway against exploitation?"
    ],
    source: "Campaign reports may highlight gains to persuade governments to cooperate. Cross-check claims using a separate report on local conditions or enforcement."
  },
  {
    id: "naval",
    title: "Washington naval limits",
    topic: "league",
    themes: ["military", "political"],
    sort: "1921-11-12",
    date: "November 1921–February 1922",
    place: "Washington, DC",
    pages: "30, 36–37",
    people: "United States; Britain; Japan; France; Italy; League Disarmament Commission",
    summary: "The US convened the Washington Naval Conference, and five powers agreed limits on capital ships. It was a real but narrow example of negotiated arms limitation outside the League.",
    facts: [
      "Article 8 of the Covenant supported arms reductions consistent with national security. The League’s preparatory work later ran into disputes over how to define and count weapons.",
      "The treaty covered Britain, the USA, Japan, France and Italy. Before the First World War, rivalry between Britain and Germany had driven a naval arms race."
    ],
    significance: "This shows that limited disarmament could work when the powers shared an interest in a specific agreement.",
    change: "Some naval limits were accepted. General disarmament remained unresolved.",
    terms: [
      ["Capital ship", "A major warship such as a battleship"],
      ["Arms race", "Competition to build up military strength"]
    ],
    angles: [
      "Describe the plans to reduce armaments after the war.",
      "Why was the Washington agreement easier than general disarmament?",
      "How far was naval limitation evidence of a wider commitment to disarm?"
    ],
    source: "Compare Article 8, which sets an aim, with the treaty, which establishes actual limits. Keep League preparatory work separate from US-led negotiation."
  },
  {
    id: "corfu",
    title: "Corfu",
    topic: "league",
    themes: ["military", "political"],
    sort: "1923-08-27",
    date: "27 August–September 1923",
    place: "Greek–Albanian frontier; Corfu",
    pages: "27, 31–32",
    people: "Benito Mussolini; General Enrico Tellini; Greece; Italy; Conference of Ambassadors",
    summary: "After Tellini and colleagues were killed on Greek territory, Mussolini demanded compensation and punishment. Italy bombarded and occupied Corfu when its ultimatum was not met.",
    facts: [
      "Mussolini demanded 50 million lire. Greece appealed to the League; Italy insisted that the Conference of Ambassadors handle the dispute. Greece paid compensation and Italy withdrew.",
      "The textbook uses the photo of Italian troops landing (Fig. 2.10) and compares Greek compensation after Corfu with Greece’s treatment in the Bulgaria dispute."
    ],
    significance: "Corfu matters because a major power gained much of what it wanted through pressure, even though its troops eventually left.",
    change: "The island was evacuated. The League’s vulnerability to great-power pressure remained.",
    terms: [["Ultimatum", "A final demand backed by a threat"]],
    angles: [
      "Describe what happened at Corfu.",
      "Why did the League fail to assert its authority at Corfu?",
      "How far was Corfu a defeat for the League?"
    ],
    source: "A landing photograph shows Italian troops on the island. It cannot show who killed Tellini or how diplomats decided compensation. Compare it with records of the arbitration."
  },
  {
    id: "geneva",
    title: "Geneva Protocol",
    topic: "league",
    themes: ["political", "military"],
    sort: "1924-10-02",
    date: "1924",
    place: "Geneva; London; Paris",
    pages: "32",
    people: "Ramsay MacDonald; Édouard Herriot; incoming British government; Permanent Court",
    summary: "MacDonald and Herriot supported a protocol proposing compulsory arbitration, with collective economic or military backing for decisions. The new British government declined to approve it.",
    facts: [
      "The Permanent Court could help settle disputes when states could not agree. British opposition showed that governments could resist binding commitments even after seeing the League struggle."
    ],
    significance: "The proposal shows that politicians recognised practical weaknesses and had an option to strengthen enforcement.",
    change: "A clearer enforcement system was proposed. Governments retained the ability to reject stronger obligations.",
    terms: [
      [
        "Geneva Protocol",
        "1924 proposal for compulsory settlement of disputes backed by collective sanctions"
      ]
    ],
    angles: [
      "Describe the proposals of the Geneva Protocol.",
      "Why did the Geneva Protocol fail?",
      "How far would the Protocol have solved the League’s problems?"
    ],
    source: "A statement by MacDonald or Herriot would show a sponsor’s intentions. Test feasibility against the incoming British government’s refusal and the continuing need for troops."
  },
  {
    id: "mosul",
    title: "Mosul",
    topic: "league",
    themes: ["political", "economic"],
    sort: "1924-09-01",
    date: "1924 claim; 1925 decision; 1926 treaty",
    place: "Mosul; Iraq; Turkey",
    pages: "27–28",
    people: "Turkey; British-mandated Iraq; League commission; Kurdish inhabitants",
    summary: "Turkey claimed Mosul, a largely Kurdish province, during boundary negotiations. A League inquiry recommended that it stay with Iraq under the British mandate, and Turkey accepted the final boundary in 1926.",
    facts: [
      "Mosul’s strategic and economic value made it more than a local dispute. Acceptance ended the international boundary dispute without giving the Kurdish population its own state."
    ],
    significance: "The settlement shows the League could handle valuable territory if governments accepted the process, while still raising questions about imperial interests.",
    change: "Iraq’s border was settled. The political future of Kurdish communities remained disputed.",
    terms: [["Boundary inquiry", "Investigation to establish facts and recommend a border"]],
    angles: [
      "Describe the outcome of the Mosul dispute.",
      "Why was Britain interested in Mosul?",
      "How far was Mosul a fair settlement?"
    ],
    source: "Compare the report’s criteria with the fact that Britain held the Iraq mandate and had a Council role. Different forms of evidence can reveal different interests."
  },
  {
    id: "bulgaria",
    title: "Greece and Bulgaria",
    topic: "league",
    themes: ["military", "political"],
    sort: "1925-10-19",
    date: "October 1925",
    place: "Greek–Bulgarian border near Petrich",
    pages: "27–28, 32",
    people: "Greece; Bulgaria; League Council",
    summary: "After a border shooting in which a Greek sentry was killed, Greece invaded Bulgarian territory. The League demanded withdrawal and ordered Greece to pay about £45,000 in compensation.",
    facts: [
      "Greece complied but compared its treatment with Italy’s at Corfu. The textbook uses the pairing to test whether the League applied the same pressure across states."
    ],
    significance: "The incident shows it could act quickly where neither country was a leading power.",
    change: "The troops withdrew and compensation was ordered. Unequal treatment remained a concern.",
    terms: [["Compensation", "Payment intended to make up for damage or loss"]],
    angles: [
      "Describe how the League dealt with Greece and Bulgaria in 1925.",
      "Why did Greece object to the ruling?",
      "How far did this case prove the League had learned from Corfu?"
    ],
    source: "A Greek statement may stress the first death or the Corfu comparison. Cross-check those claims with the scale of Greek military action."
  },
  {
    id: "pacts",
    title: "Locarno and Kellogg–Briand",
    topic: "league",
    themes: ["political", "military"],
    sort: "1925-10-16",
    date: "1920s alliances; Locarno 1925; Kellogg–Briand 1928",
    place: "Locarno; London; Paris; central and western Europe",
    pages: "32, 41",
    people: "Germany; France; Belgium; Britain; Italy; Poland; Czechoslovakia; Aristide Briand; Frank Kellogg",
    summary: "The Locarno Treaties guaranteed Germany’s western frontiers with France and Belgium, with Britain and Italy as guarantors. In 1928 the Kellogg–Briand Pact renounced war as an instrument of national policy.",
    facts: [
      "Locarno confirmed Rhineland demilitarisation and did not offer eastern frontiers the same guarantee; eastern arbitration arrangements were made. France also had ties with Poland and Czechoslovakia.",
      "Briand proposed a pact to US Secretary of State Kellogg in 1927. The 1928 agreement eventually gained more than sixty parties, including Germany, Italy and Japan, but had no strong enforcement mechanism."
    ],
    significance: "Treaties outside the League could ease tensions and act as a safety net. They also reveal doubts about relying on collective security alone.",
    change: "Germany gained acceptance as a negotiating partner and joined the League in 1926. France still sought extra protection.",
    terms: [
      ["Guarantor", "State promising to uphold part of an agreement"],
      ["Renunciation of war", "Commitment to give up war as a policy tool"]
    ],
    angles: [
      "Describe the terms of Locarno.",
      "Why did France seek agreements outside the League?",
      "How far did Locarno strengthen the League?"
    ],
    source: "Distinguish public hopes for a new era from exactly which borders were guaranteed. Compare the content of the Kellogg–Briand pact with its means of enforcement."
  },
  {
    id: "depression",
    title: "Wall Street Crash and the Depression",
    topic: "league",
    themes: ["economic", "ideological"],
    sort: "1929-10-24",
    date: "October 1929; slump strongest in early 1930s",
    place: "New York; global economy; Germany; Japan",
    pages: "33–34, 40–42",
    people: "US investors; governments; unemployed workers; Nazi Party; Japanese military",
    summary: "Shares collapsed on Wall Street in October 1929 as investors sold. A wider world slump reduced production, trade and jobs, making governments less willing to sacrifice trade or spend on overseas military action.",
    facts: [
      "Germany reached roughly six million unemployed in 1932. The Nazi Party had won under 3% in 1928 and gained support as unemployment rose. Japan lost markets for exports such as silk.",
      "Certain governments sought new markets and materials through expansion. Others cut expenditure or resisted sanctions for fear of losing trade."
    ],
    significance: "The Crash signalled and deepened a downturn with wider causes. The slump affected both the incentives of aggressors and the willingness of League members to act.",
    change: "Protection and military expansion became more attractive to some governments. The League still depended on the same national decisions.",
    terms: [
      ["Recession", "A substantial fall in economic activity"],
      ["Annexation", "Taking control of territory and claiming it as one’s own"]
    ],
    angles: [
      "Describe the Depression’s effects on the League.",
      "Why did the Depression make sanctions harder to use?",
      "How far did the Depression cause the League’s failures?"
    ],
    source: "Figs. 2.11–2.12 distinguish a causal diagram from a photograph of panic at the exchange on 24 October. A picture shows the immediate scene; unemployment, trade and election figures test the later effects."
  },
  {
    id: "southamerica",
    title: "Chaco and Leticia",
    topic: "league",
    themes: ["political", "military"],
    sort: "1932-06-15",
    date: "1932–35 Chaco fighting; 1932–34 Leticia dispute",
    place: "Gran Chaco; Leticia on the Amazon",
    pages: "34",
    people: "Bolivia; Paraguay; Peru; Colombia; League; American mediators",
    summary: "The League took part in efforts to settle disputes in South America. It took temporary responsibility at Leticia before an agreement returned the area to Colombia, and contributed to inquiries and mediation over the Chaco. The textbook spells Colombia as “Columbia” in this passage.",
    facts: [
      "The Chaco war between Bolivia and Paraguay ended in a 1935 ceasefire brokered through regional diplomacy. At Leticia a settlement negotiated with League participation ended the armed dispute."
    ],
    significance: "These cases qualify any claim that the League became incapable of useful work after 1929.",
    change: "Efforts to resolve local disputes continued. Major-power crises still exposed a gap in enforcement.",
    terms: [["Mediation", "Helping parties negotiate a settlement"]],
    angles: [
      "Describe the League’s work in South America.",
      "Why could mediation help at Leticia?",
      "How far do the South American cases qualify the League’s poor 1930s record?"
    ],
    source: "Compare a statement from a League commission with a regional mediator’s account. Give credit for the specific stage each helped achieve."
  },
  {
    id: "manchuria",
    title: "Mukden and the invasion of Manchuria",
    topic: "league",
    themes: ["military", "economic"],
    sort: "1931-09-18",
    date: "18 September 1931; Manchukuo established March 1932",
    place: "Mukden (Shenyang); Manchuria; South Manchurian Railway",
    pages: "33–36, 40",
    people: "Japanese Kwantung Army; Japanese civilian government; China; League",
    summary: "Japanese army officers staged an explosion near Mukden and used it as a pretext to occupy Manchuria. China appealed, but civilian promises from Japan did not stop the army. In 1932 Japan set up Manchukuo.",
    facts: [
      "Japan gained a dominant position in Korea in 1905, later annexing it, and held railway and trading rights in southern Manchuria. It had guards along the railway to protect its interests.",
      "Northeast China offered food, farmland, forest and minerals as well as markets and land for settlement. Falling silk demand threatened the Japanese earnings needed to pay for imports.",
      "Fig. 2.14 shows Korea, Tokyo, Mongolia, China, the USSR, Peking, Shanghai and Vladivostok. These locations help explain the distance from Europe and the nearness of Soviet and Japanese territory."
    ],
    significance: "The Depression intensified Japan’s motives, but the military’s freedom to act and prior presence explain how it could move so quickly.",
    change: "Occupation changed China’s control of the province. Japanese influence on the railway had already existed.",
    terms: [
      ["Pretext", "A reason put forward to justify an action taken for another purpose"],
      ["Puppet state", "A nominally independent state controlled by another power"]
    ],
    angles: [
      "Describe the Mukden Incident and its outcome.",
      "Why did Japan invade Manchuria?",
      "How far was the Depression responsible for Japan’s invasion?"
    ],
    source: "The patrol and invasion images (Figs. 2.13 and 2.15) show a military presence. Use the railway and China’s appeal to test a claim of legitimate defence."
  },
  {
    id: "lytton",
    title: "The Lytton inquiry and Japan’s exit",
    topic: "league",
    themes: ["political", "military"],
    sort: "1932-04-01",
    date: "1932 inquiry and report; Assembly vote 24 February 1933",
    place: "Manchuria; Geneva; East Asia",
    pages: "35–36, 40–42",
    people: "Lord Lytton; China; Japan; League Assembly; US commissioner",
    summary: "The Lytton Commission investigated and concluded that Japan’s actions could not be justified as self-defence. The Assembly endorsed the report in February 1933 by 42 votes to one. Japan walked out and gave notice of withdrawal.",
    facts: [
      "The five-person commission included a US representative. It visited the region in 1932 after much of the territory had already been occupied.",
      "Britain and France feared for trade and for colonies such as Hong Kong and Singapore. A naval expedition faced long distances and uncertain support. The USA and USSR were both outside the League."
    ],
    significance: "The delay made the occupation a settled reality by the time members voted. Even faster recognition of aggression would not by itself have produced effective sanctions.",
    change: "The League reached a firm verdict. Japan’s hold over Manchuria continued.",
    terms: [
      ["Commission of inquiry", "Group appointed to investigate and report"],
      ["Fait accompli", "An accomplished action that is hard to reverse"]
    ],
    angles: [
      "Describe the League’s response to the invasion of Manchuria.",
      "Why were sanctions avoided?",
      "How far was delay the main reason for the League’s failure?"
    ],
    source: "Chapter 2 Source 4 is the League’s published inquiry. Its investigation supports claims about the occupation; its date and remit limit what it can tell us about decisions taken in Tokyo or how sanctions might have worked."
  },
  {
    id: "disarm",
    title: "World Disarmament Conference",
    topic: "league",
    themes: ["military", "political"],
    sort: "1932-02-02",
    date: "February 1932–1934; German rearmament declared 1935",
    place: "Geneva; Germany; France",
    pages: "30, 36–37, 41",
    people: "France; Britain; United States; Germany; Adolf Hitler; Poland; Czechoslovakia",
    summary: "About 54 states met at Geneva to discuss disarmament. France wanted security guarantees, while Germany demanded equality of military status. Negotiations broke down.",
    facts: [
      "Poland and Czechoslovakia also feared German revival. Britain and the United States did not give France the guarantees it sought. Earlier technical disputes had delayed the conference.",
      "Hitler withdrew Germany from the conference and announced its departure from the League in October 1933. In 1935 Germany openly announced rearmament measures that violated Versailles."
    ],
    significance: "France’s security and German equality collided because neither side trusted others to protect it if it reduced its weapons.",
    change: "Agreement on the value of arms reduction remained widespread in principle. In practice governments increasingly chose national rearmament.",
    terms: [
      ["Disarmament", "Reduction or removal of weapons and armed forces"],
      ["Rearmament", "Building up armed forces again"]
    ],
    angles: [
      "Describe what happened at the Disarmament Conference.",
      "Why did the Disarmament Conference fail?",
      "How far did German policy cause the failure of disarmament?"
    ],
    source: "Use the opening photograph (Fig. 2.16) as evidence of participation. The 1934 British cartoon (Fig. 2.17) and March 1935 French cartoon (Fig. 2.18) invite you to compare public criticism with evidence of what governments agreed."
  },
  {
    id: "stresa",
    title: "The Stresa Front",
    topic: "league",
    themes: ["political", "military"],
    sort: "1935-04-11",
    date: "11–14 April 1935",
    place: "Stresa, Italy",
    pages: "37–39",
    people: "Britain; France; Italy; Mussolini; German government",
    summary: "Britain, France and Italy agreed at Stresa to oppose German treaty violations after Hitler announced conscription. They hoped to present a united diplomatic position against German rearmament.",
    facts: [
      "Their governments had fought on the same side in the First World War and cooperated at Paris, although Italy thought its territorial gains disappointing."
    ],
    significance: "Valuing Italy’s cooperation made Britain and France reluctant to put decisive pressure on Mussolini over Abyssinia.",
    change: "German rearmament prompted an attempt at unity. Each of the three governments pursued its own interests.",
    terms: [
      [
        "Stresa Front",
        "Agreement by Britain, France and Italy in April 1935 opposing German treaty violations"
      ]
    ],
    angles: [
      "Describe the Stresa Front.",
      "Why did Britain and France value Italian cooperation?",
      "How far did Stresa explain the later failures over Abyssinia?"
    ],
    source: "A public statement of unity shows what leaders wanted Germany to hear. Compare that purpose with the private compromises over sanctions and the Hoare–Laval plan."
  },
  {
    id: "walwal",
    title: "Adowa, Wal Wal and Mussolini’s aims",
    topic: "league",
    themes: ["military", "ideological"],
    sort: "1934-12-05",
    date: "1 March 1896 Adowa; 5 December 1934 Wal Wal; build-up in 1935",
    place: "Adowa; Wal Wal oasis; Eritrea; Italian Somaliland",
    pages: "37–38",
    people: "Benito Mussolini; Haile Selassie; Italian and Abyssinian forces",
    summary: "An Italian invasion had been defeated at Adowa in 1896. A clash at Wal Wal in December 1934 gave Mussolini a pretext for preparing another invasion of Abyssinia.",
    facts: [
      "Abyssinia, today Ethiopia, was an independent African state and a League member from 1923. It lay between Italy’s holdings in Eritrea and Italian Somaliland. The map shows Sudan, Kenya, British and French Somaliland, Lake Rudolf (Lake Turkana), the Red Sea and Indian Ocean.",
      "Mussolini (born 1883) had worked as a teacher, labourer, trade unionist and journalist, moved from socialism to nationalism, formed the Fascist movement in 1919, took office in 1922 and established his dictatorship by 1925–26. He promoted a new Roman Empire.",
      "Haile Selassie (born 1892) grew up around the imperial court in Addis Ababa, took on provincial duties, became regent in 1916, secured League entry and became emperor in 1930."
    ],
    significance: "The long-term motives of prestige, empire and domestic support explain why a border dispute became a much larger war.",
    change: "Italian preparations changed a frontier dispute into an invasion threat. Mussolini’s imperial aims predated the clash.",
    terms: [
      ["Fascism", "Authoritarian nationalist politics that rejects liberal democracy"],
      ["Adowa", "Battle in which Ethiopian forces defeated Italy in 1896"]
    ],
    angles: [
      "Describe Italy’s reasons for wanting Abyssinia.",
      "Why did Mussolini use Wal Wal as a pretext for war?",
      "How far was revenge for Adowa the main reason for invading?"
    ],
    source: "Compare a border account with the length and scale of Italy’s military build-up. Check maps for the disputed location and the two colonial bases."
  },
  {
    id: "invasion",
    title: "Italy invades Abyssinia",
    topic: "league",
    themes: ["military", "political"],
    sort: "1935-10-03",
    date: "3 October 1935; sanctions from November",
    place: "Abyssinia; Eritrea; Italian Somaliland; Suez Canal",
    pages: "38–39",
    people: "Italy; Abyssinia; League members; Britain; France; Haile Selassie",
    summary: "Italy invaded from Eritrea and Italian Somaliland without a formal declaration of war. The League condemned the aggression and imposed economic sanctions, but oil and coal were left out and the Suez Canal stayed open.",
    facts: [
      "The textbook estimates that the invasion initially involved about a quarter of a million men. Italian aircraft, tanks and poison gas gave Italy a major advantage over many defending forces with older weapons.",
      "Britain feared Italian retaliation affecting Mediterranean positions such as Malta and Gibraltar. Britain and France also hoped to keep Italy on their side against Germany."
    ],
    significance: "Abyssinia tested whether members would apply effective sanctions against an aggressor where Europe had more influence than in East Asia.",
    change: "The League moved beyond condemnation to sanctions. It still depended on members to make those restrictions effective.",
    terms: [
      ["Suez Canal", "Waterway linking the Mediterranean and the Red Sea"],
      ["Oil embargo", "Ban on selling or shipping oil to a target"]
    ],
    angles: [
      "Describe League sanctions against Italy.",
      "Why did sanctions fail to stop the invasion?",
      "How far did the League learn from Manchuria in its response to Italy?"
    ],
    source: "Figs. 2.20–2.21 show an Italian camp and a propaganda postcard. Compare the image selected for public consumption with evidence of the two invasion routes and the effects on civilians."
  },
  {
    id: "hoare",
    title: "Hoare–Laval plan",
    topic: "league",
    themes: ["political", "military"],
    sort: "1935-12-08",
    date: "December 1935",
    place: "Paris; London; Abyssinia",
    pages: "39",
    people: "Sir Samuel Hoare; Pierre Laval; Mussolini; British and French press",
    summary: "Hoare and Laval privately proposed giving Italy control or special rights over much of Abyssinia in exchange for ending the war. A leak in the French press provoked public protest and the plan was dropped.",
    facts: [
      "The proposal included leaving a smaller Abyssinian state with a route to the sea and granting Italy large territorial and economic concessions. The textbook describes the concessions as roughly two-thirds of the country.",
      "Mussolini showed interest but the plan never took effect. The two governments’ public support for collective security lost credibility."
    ],
    significance: "The pact reveals what Britain and France were prepared to trade away to keep Italy friendly.",
    change: "The leak ended the specific proposal. The reluctance to use decisive pressure continued.",
    terms: [
      [
        "Hoare–Laval plan",
        "Secret British–French proposal to end the war by conceding substantial Abyssinian land and rights to Italy"
      ]
    ],
    angles: [
      "Describe the proposals of the Hoare–Laval plan.",
      "Why was the plan dropped?",
      "How far does the plan explain the failure of collective security?"
    ],
    source: "A draft agreement directly reveals intentions that public speeches could obscure. Test claims about what it did by remembering that it was never implemented."
  },
  {
    id: "abyssinia",
    title: "Abyssinia falls",
    topic: "league",
    themes: ["political", "military"],
    sort: "1936-07-15",
    date: "Addis Ababa falls 5 May; appeal 30 June; sanctions lifted July 1936",
    place: "Addis Ababa; Geneva; Abyssinia",
    pages: "39–42",
    people: "Haile Selassie; Mussolini; Britain; France; League Assembly",
    summary: "Italian troops captured Addis Ababa in May 1936. Haile Selassie left the country and appealed at Geneva on 30 June. League sanctions were lifted in July, with Italy still in control of the capital.",
    facts: [
      "Selassie argued that members chose not to use the means available to stop aggression. The survival of Abyssinian resistance and the failure to protect its government are separate facts.",
      "Earlier weaknesses included incomplete membership, absence of a standing army, unanimity and reluctance to sacrifice trade. In this crisis the choices over oil, Suez and the secret pact show how priorities affected enforcement."
    ],
    significance: "Abyssinia was the final major test in this course: the League had declared aggression and used sanctions, yet did not protect a member from conquest.",
    change: "The League’s credibility as a system of collective security fell sharply. Its agencies and the machinery for cooperation still existed in 1936.",
    terms: [
      [
        "Collective security failure",
        "Failure of members to act together strongly enough to protect a victim of aggression"
      ],
      ["Exile", "Period spent away from one’s country for political or safety reasons"]
    ],
    angles: [
      "Describe how the Abyssinian crisis ended by July 1936.",
      "Why was Abyssinia such a severe blow to the League?",
      "How far did the Abyssinian crisis destroy the League’s credibility by 1936?"
    ],
    source: "Chapter 2 Source 6 is Selassie’s speech to the Assembly. Contrast his position as the leader of an invaded state with the sanctions actually used. Chapter 2’s historian extracts can be compared for emphasis on military cooperation, leading members’ choices and absent powers."
  }
];
