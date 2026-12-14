/* ==========================================================================

   Neoromantyczny.pl — Kalkulator Synastrii PRO Texts Bundle (Autorski v10)

   ========================================================================== */

// 1. Pary planetarne (A + B)
(function () {
  window.__SYN_PAIR_TEXTS__ = window.__SYN_PAIR_TEXTS__ || {};
  const P = window.__SYN_PAIR_TEXTS__;
  const isAnon = (nom) => !nom || nom === 'Ona' || nom === 'On';
  const roleWord = (person) => (person && person.gender === 'f') ? 'partnerka' : 'partner';
  const u = (ctx) => {
    if (!ctx.reactor.nom) return 'po drugiej stronie';
    if (isAnon(ctx.reactor.nom)) return ctx.reactor.gender === 'f' ? 'u partnerki' : 'u partnera';
    return `u ${ctx.reactor.gen}`;
  };
  const aN = (ctx) => !ctx.actor.nom ? 'pierwszej osoby' : (isAnon(ctx.actor.nom) ? roleWord(ctx.actor) : ctx.actor.nom);
  const rN = (ctx) => !ctx.reactor.nom ? 'druga osoba' : (isAnon(ctx.reactor.nom) ? roleWord(ctx.reactor) : ctx.reactor.nom);
  const aGen = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerki' : 'partnera') : ctx.actor.gen;
  const aAcc = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerkę' : 'partnera') : ctx.actor.acc;
  const aIns = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerką' : 'partnerem') : ctx.actor.ins;
  const aLoc = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerce' : 'partnerze') : ctx.actor.loc;
  const rGen = (ctx) => !ctx.reactor.nom ? 'drugiej osoby' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerki' : 'partnera') : ctx.reactor.gen);
  const rDat = (ctx) => !ctx.reactor.nom ? 'drugiej osobie' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerce' : 'partnerowi') : ctx.reactor.dat);
  const rAcc = (ctx) => !ctx.reactor.nom ? 'drugą osobę' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerkę' : 'partnera') : ctx.reactor.acc);
  const rIns = (ctx) => !ctx.reactor.nom ? 'drugą osobą' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerką' : 'partnerem') : ctx.reactor.ins);
  const rLoc = (ctx) => !ctx.reactor.nom ? 'drugiej osobie' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerce' : 'partnerze') : ctx.reactor.loc);

  P['sun-sun'] = (ctx, h) => h
    ? `Dwa wyraziste charaktery, które idą obok siebie bez ciągłej walki o decydujący głos. Pewność ${aGen(ctx)} wzmacnia u ${rGen(ctx)} odwagę do własnych decyzji.`
    : `Dwa mocne ego pod jednym dachem zaczynają mierzyć, czyje zdanie waży więcej. Pomaga jasny podział ról: każde z Was potrzebuje pola, na którym prowadzi bez kontroli drugiego.`;

  P['moon-sun'] = (ctx, h) => h
    ? `Zgodność wspólnych zamiarów z emocjonalnymi potrzebami. Kierunek obrany przez ${aAcc(ctx)} daje ${rDat(ctx)} spokój nawet w cięższych chwilach.`
    : `Plany ${aGen(ctx)} pędzą do przodu, a uczucia ${rGen(ctx)} potrafią zostać z boku. Rozmowa o wspólnym kierunku i potrzebach rozbraja ryzyko napięć.`;

  P['mercury-sun'] = (ctx, h) => h
    ? `Słowa ${aGen(ctx)} porządkują to, co u ${rGen(ctx)} dopiero dojrzewa w myślach. Wspólna rozmowa skraca niepewność i pozwala osiągnąć wspólne cele.`
    : `Uwagi ${aGen(ctx)} brzmią surowo i oceniająco, choć są podyktowane troską. Warto najpierw zapytać, czy druga osoba chce rozwiązania, czy tylko wysłuchania.`;

  P['sun-venus'] = (ctx, h) => h
    ? `Naturalna serdeczność bez udawania niczego. Przy ${aLoc(ctx)} ${rN(ctx)} łatwiej rozluźnia się, chętniej okazuje czułość i mówi o uczuciach.`
    : `Pokusa utrzymania pozorów, że wszystko jest w porządku, kosztem przemilczanych drobiazgów. Krótka uwaga powiedziana od razu kosztuje mniej niż tygodnie tłumionego gniewu.`;

  P['mars-sun'] = (ctx, h) => h
    ? `Ożywcza iskra, która popycha do działania. Entuzjazm ${aGen(ctx)} budzi u ${rGen(ctx)} zapał do działania.`
    : `Temperatura między Wami rośnie błyskawicznie i łatwo zmienia rozmowę w spory o racje. Dobrze robi wspólna aktywność fizyczna, która spala nadmiar napięcia.`;

  P['jupiter-sun'] = (ctx, h) => h
    ? `Przy ${aLoc(ctx)} rośnie rozmach i wiara w śmielsze plany. Wiara ${aGen(ctx)} pomaga ${rDat(ctx)} przestać zaniżać własne ambicje.`
    : `Obietnice bywają bez pokrycia. Wspólne plany wymagają dokładnego wyliczenia i dopilnowania wszystkich szczegółów.`;

  P['saturn-sun'] = (ctx, h) => h
    ? `Słowo dane w tym układzie ma wagę złota. Konsekwencja ${aGen(ctx)} daje ${rDat(ctx)} oparcie przy wyzwaniach stawianych przez życie.`
    : `Surowa rzeczowość ${aGen(ctx)} szybko studzi zapał u ${rGen(ctx)}. Ten układ wymaga szacunku do innego tempa i wstrzymania się od krzywdzących ocen.`;

  P['node-sun'] = (ctx, h) => h
    ? `Kontakt, który wpływa na Wasze wybory na lata. Przy boku ${aGen(ctx)} łatwiej porzucić wygodne wymówki i wybrać dojrzały kurs.`
    : `Relacja z ${aIns(ctx)} wybija ze starych nawyków szybciej, niż się spodziewacie. Związek, który wymusza porzucenie strefy komfortu.`;

  P['pluto-sun'] = (ctx, h) => h
    ? `Więź posiadająca ogromny potencjał transformacji. Obecność ${aGen(ctx)} pozwala ${rDat(ctx)} odkryć wewnętrzną siłę, po którą trudno było sięgnąć wcześniej.`
    : `Intensywność ${aGen(ctx)} naciska na ${rGen(ctx)} mocniej, niż jest to w stanie przyznać. Zamiast zmieniania siebie na siłę potrzebujecie otwartej umowy o granicach.`;

  P['lilith-sun'] = (ctx, h) => h
    ? `Łączy Was wspólna niechęć do odgrywania ról pod publikę. Razem stajecie się tym, kim naprawdę jesteście, nawet gdy otoczenie kręci nosem.`
    : `Podprogowe prowokowanie i sprawdzanie, ile druga osoba wytrzyma, zanim wybuchnie. Nazwanie tego, co Was gryzie, jest kluczem do przetrwania.`;

  P['moon-moon'] = (ctx, h) => h
    ? `Podobny rytm ciszy i regeneracji po pracy. Bez długich wstępów wyczuwacie, kiedy pora porozmawiać, a kiedy lepiej razem pomilczeć.`
    : `Dwa różne sposoby radzenia sobie ze stresem: ${aN(ctx)} chce wyjaśniać wszystko od razu, a ${rN(ctx)} potrzebuje czasu. Gdy to zrozumiecie, unikniecie setki jałowych sporów.`;

  P['mercury-moon'] = (ctx, h) => h
    ? `Rzadka umiejętność nazywania swoich uczuć bez ranienia się. Słowa ${aGen(ctx)} trafiają prosto w to, co czuje ${rN(ctx)}, bez długich wyjaśnień.`
    : `Logika ${aGen(ctx)} szuka szybkich rozwiązań, podczas gdy ${rN(ctx)} potrzebuje najpierw zwykłego wysłuchania. Proste pytanie „czego teraz potrzebujesz?” pozwala wejść rozmowie na właściwe tory.`;

  P['moon-venus'] = (ctx, h) => h
    ? `Ciepło, przy którym można poczuć się naprawdę sobą. Czułość ${aGen(ctx)} daje ${rDat(ctx)} poczucie emocjonalnego zaopiekowania.`
    : `Rozbieżne potrzeby: jedno pragnie prostego przytulenia, drugie osobistej przestrzeni. Pomaga spokojne określenie potrzeb i szanowanie swoich granic.`;

  P['mars-moon'] = (ctx, h) => h
    ? `Silne pożądanie splecione z gotowością do obrony w każdej sytuacji. Energia ${aGen(ctx)} daje ${rDat(ctx)} pewność wsparcia w trudnej chwili.`
    : `Ostre słowo rzucone w nerwach przez ${aAcc(ctx)} zostaje u ${rGen(ctx)} dłużej, niż się spodziewasz. Chwila oddechu przed wyładowaniem frustracji oszczędza dni cichego żalu.`;

  P['jupiter-moon'] = (ctx, h) => h
    ? `Wielkie zrozumienie wzajemnych emocji. Przy ${aLoc(ctx)} łatwiej odpuścić napięcie z całego dnia i odpocząć. Aspekt wybitnie szczęśliwy.`
    : `Emocje rozdmuchane i pełne przesady. Konieczny jest umiar i dojrzała komunikacja wolna od dramatów.`;

  P['moon-saturn'] = (ctx, h) => h
    ? `Jesteście dla siebie oparciem w trudnych chwilach. Gdy wokół robi się nerwowo, spokój ${aGen(ctx)} daje ${rDat(ctx)} poczucie bezpieczeństwa.`
    : `Obowiązki potrafią tu wygrywać z czułością, a potrzeba bliskości ${rGen(ctx)} potrafi się odbijać od chłodu ${aGen(ctx)}. Dystans maleje, gdy mówicie o potrzebach bez irytacji.`;

  P['moon-node'] = (ctx, h) => h
    ? `Poczucie, jakbyście się znali od dziecka. Ta relacja wyraźnie popycha Was ku dojrzalszym decyzjom.`
    : `Dawne nawyki wyniesione z rodzinnego domu wracają z całą mocą. Aspekt wymusza naukę innego podejścia, lecz wyjście ze starego schematu przynosi ulgę.`;

  P['moon-pluto'] = (ctx, h) => h
    ? `Wyczuwanie nastroju drugiej osoby jest błyskawiczne. Rozumiecie swoje emocje, zanim zdążą obrać destrukcyjną formę.`
    : `Pragnienie pełnej wyłączności popycha ${aAcc(ctx)} ku podejrzliwości zamiast szczerej rozmowy. Bezpieczeństwo daje szczere zaufanie, a nie próby kontroli.`;

  P['lilith-moon'] = (ctx, h) => h
    ? `Swoboda mówienia o trudnych uczuciach i słabościach. Przy sobie nie musicie obawiać się, że to, co sobie wyznajecie, zostanie użyte przeciwko Wam.`
    : `Potrzeba autentyczności ściera się z dawną obawą przed odrzuceniem. Wypowiedzenie tego lęku na głos od razu odbiera mu moc.`;

  P['mercury-mercury'] = (ctx, h) => h
    ? `Podobne poczucie humoru i rozmowy ciągnące się bez patrzenia na zegar. Rozumiecie się bez słów.`
    : `W sporze przerzucacie się złośliwymi szpilami, a ostrość tonu maskuje prawdziwy żal. Mówienie wprost o tym, co się czuje, bez agresji chroni przed niepotrzebnymi zranieniami.`;

  P['mercury-venus'] = (ctx, h) => h
    ? `Słowa niosące ciepło, które zostają długo po spotkaniu. Sposób mówienia ${aGen(ctx)} od razu rozładowuje napięcie ${u(ctx)}.`
    : `Trudne tematy bywają owijane w bawełnę, żeby nie psuć atmosfery. Takt działa tu dobrze tylko wtedy, gdy idzie z nim w parze szczerość.`;

  P['mars-mercury'] = (ctx, h) => h
    ? `Wspólne pomysły zamieniane w czyny bez zwlekania. Zapał ${aGen(ctx)} szybko włącza u ${rGen(ctx)} ochotę do działania.`
    : `Kąśliwe uwagi ${aGen(ctx)} ranią mocniej niż krzyk. Drobne uszczypliwości na co dzień mogą niszczyć między Wami bliskość.`;

  P['jupiter-mercury'] = (ctx, h) => h
    ? `Rozmowy otwierają szeroki horyzont planów i pomysłów. Przy ${aLoc(ctx)} łatwiej jest uwierzyć w świetlaną przyszłość.`
    : `Wielkie słowa z łatwością rzucane na wiatr. Konieczna jest odpowiedzialność za dane słowo.`;

  P['mercury-saturn'] = (ctx, h) => h
    ? `Dane słowo jest tu na wagę złota. Rzeczowa analiza ${aGen(ctx)} wzmacnia zaufanie do wspólnych planów.`
    : `Chłodne wytykanie pomyłek przez ${aAcc(ctx)} gasi zapał ${rGen(ctx)}. Wspólny rozwój może zaistnieć tylko wtedy, gdy istnieje między Wami przestrzeń na błędy.`;

  P['mercury-node'] = (ctx, h) => h
    ? `Jedna celna uwaga ${aGen(ctx)} potrafi całkowicie zmienić perspektywę. Wasze rozmowy otwierają zupełnie nowe drogi myślenia.`
    : `Słowa ${aGen(ctx)} początkowo budzą opór, bo naruszają strefę komfortu. To napięcie ma potencjał Was rozwinąć, gdy uszanujecie swoje granice.`;

  P['venus-venus'] = (ctx, h) => h
    ? `Harmonia gustu, smaku i potrzeby czułości. Od pierwszego spotkania łapiecie wspólny język.`
    : `Odmienne gusta i języki czułości. Zamiast zgadywać, lepiej nazwać wprost to, co lubicie, i to, czego nie.`;

  P['mars-venus'] = (ctx, h) => h
    ? `Silna chemia i przyciąganie. Styl bycia ${aGen(ctx)} i otwartość ${rGen(ctx)} podkręcają wzajemne pożądanie od pierwszych chwil.`
    : `Czasami trudno Wam się porozumieć w kwestii bliskości fizycznej i wzajemnych oczekiwań. Jest między Wami coś, co Was równocześnie wkurza i pociąga.`;

  P['jupiter-venus'] = (ctx, h) => h
    ? `Czujecie się razem szczęśliwi i pełno między Wami hojnych gestów. Przy ${aLoc(ctx)} ${rN(ctx)} łatwo zapomina o zmartwieniach i cieszy się chwilą. Możliwa wspólna rozrzutność na przyjemności.`
    : `Możliwa rozrzutność na wspólne przyjemności. Jasny limit chroni przed późniejszymi konsekwencjami.`;

  P['saturn-venus'] = (ctx, h) => h
    ? `Więź na lata. Stałość w uczuciach ${aGen(ctx)} daje poczucie spokoju o wspólną przyszłość.`
    : `Ciężkość z wyrażaniem uczuć ${aGen(ctx)} z zewnątrz przypomina chłód, przez co ${rDat(ctx)} może brakować czułości. Warto omówić kwestię tego, jak okazujecie sobie uczucia, by uniknąć nieporozumień.`;

  P['node-venus'] = (ctx, h) => h
    ? `Zetknięcie Wenus z Węzłem daje poczucie, że jesteście sobie pisani. Przy ${aLoc(ctx)} ${rN(ctx)} staje się tym, kim naprawdę jest.`
    : `Czasami ciężko może być Wam pogodzić to, czego chcecie od życia. Dojrzała i szczera rozmowa może przynieść ulgę.`;

  P['pluto-venus'] = (ctx, h) => h
    ? `Intensywne pragnienie burzące dotychczasowy porządek w życiu. Transformujący związek.`
    : `Duża wrażliwość na punkcie wyłączności i możliwa zazdrość. Namiętność buduje tu więź dopiero wtedy, gdy stoją przy niej jasne granice.`;

  P['lilith-venus'] = (ctx, h) => h
    ? `W życiu, jak i podczas zbliżenia, nie boicie się spełniać swoich nawet najbardziej skrywanych pragnień.`
    : `Czasami warto nie forsować swoich pragnień na siłę, jeśli druga strona wyraźnie czegoś nie chce. Szczere granice w sypialni i wzajemny szacunek są tutaj kluczem.`;

  P['mars-mars'] = (ctx, h) => h
    ? `Jesteście niebywale zgrani. Świetnie się wzajemnie uzupełniacie i razem możecie osiągnąć naprawdę wiele, jeśli nie pokłócicie się o to, czyje musi być zawsze na wierzchu.`
    : `Dwa uparte temperamenty idą na czołowe zderzenie. Ten aspekt wymaga jasnego wyznaczenia przestrzeni, gdzie jedna strona uszanuje prymat drugiej, żeby nie obracało się to przeciw Wam.`;

  P['jupiter-mars'] = (ctx, h) => h
    ? `Razem macie więcej odwagi. We dwoje śmielej podejmujecie ryzyko i osiągacie sukces.`
    : `Możecie mieć skłonność do impulsywnych decyzji; warto też uważać, by Wasze zachowanie nie przytłaczało którejś ze stron.`;

  P['mars-saturn'] = (ctx, h) => h
    ? `Wasza wspólna odwaga i determinacja mogą przenosić góry. Razem dowozicie sprawy, przy których inni odpadają po tygodniu.`
    : `Zapał ${aGen(ctx)} zderza się z hamulcem ${rGen(ctx)}, co budzi irytację obu stron. Jeśli macie się wzajemnie hamować, lepiej róbcie pewne rzeczy osobno.`;

  P['mars-node'] = (ctx, h) => h
    ? `Wasza relacja pomaga przełamać życiowy impas. Energia ${aGen(ctx)} pomaga ${rDat(ctx)} wreszcie ruszyć naprzód.`
    : `Ostre starcia uczą stawiać wyraźne „nie” bez chowania urazy. Po każdej uczciwej konfrontacji rośnie tu szacunek.`;

  P['mars-pluto'] = (ctx, h) => h
    ? `Mocne pożądanie i żelazna odporność w trudnych chwilach. Pod presją zachowujecie zimną krew tam, gdzie inni się poddają.`
    : `Możliwa walka o dominację. Bez otwartej rozmowy i wyznaczenia granic trudno o spokój.`;

  P['lilith-mars'] = (ctx, h) => h
    ? `Olbrzymia wzajemna chemia. Wiecie, czego chcecie, i nikt nie gra grzeczniejszego, niż jest.`
    : `Sprzeciw ze strony ${aGen(ctx)} wybucha wtedy, gdy sztywne zasady formułowane są tylko przez jedną stronę.`;

  P['jupiter-jupiter'] = (ctx, h) => h
    ? `Zbieżna skala życiowych ambicji i możliwości. Przynosicie sobie wzajemnie szczęście.`
    : `Każde broni własnego światopoglądu z poczuciem nieomylności. Spojrzenie na sprawę z innej perspektywy hamuje spory i wraca radość.`;

  P['jupiter-saturn'] = (ctx, h) => h
    ? `Jedno działa z rozmachem, drugie pilnuje fundamentów. Rzadka równowaga śmiałej wizji oraz trzeźwego spojrzenia.`
    : `Przeciąganie liny między rozmachem a ostrożnością może Was męczyć. Najlepiej działa jeden odważny krok na kwartał zabezpieczony finansowym buforem.`;

  P['jupiter-node'] = (ctx, h) => h
    ? `Obecność ${aGen(ctx)} przyciąga przed ${rAcc(ctx)} nowych ludzi oraz lepsze okazje. Szczęście przychodzi tu przez wspólne kontakty.`
    : `Pokusa zdania się na łut szczęścia bez konsekwentnej pracy. Dobre szanse tego układu wymagają konkretnego wysiłku, inaczej uciekają.`;

  P['saturn-saturn'] = (ctx, h) => h
    ? `Jednakowy szacunek dla tego, kim jesteście, i swojego czasu. Budujecie dla siebie bardzo trwałe oparcie.`
    : `Wasze wzajemne obowiązki mogą wchodzić ze sobą w konflikt i pozbawiać czasu dla siebie. Warto wziąć razem dłuższy urlop i nacieszyć się sobą.`;

  P['node-saturn'] = (ctx, h) => h
    ? `Więź zahartowana przez czas i konsekwencję. Lata wyraźnie oddzielają tu przelotne emocje od prawdziwej wierności.`
    : `Ciężar starych zobowiązań zmusza do dorosłych wyborów. By być w pełni szczęśliwymi razem, trzeba odciąć ciągnącą w dół przeszłość.`;

  P['node-node'] = (ctx, h) => h
    ? `Podobne doświadczenie i wspólny kierunek zmian. Bez długich wyjaśnień czujecie, od czego chcecie odejść i dokąd iść.`
    : `To, co dla jednej osoby jest bezpiecznym nawykiem, dla drugiej staje się progiem rozwoju. Warto uczyć się siebie nawzajem zamiast ciągnąć w przeciwne strony.`;

  P['lilith-pluto'] = (ctx, h) => h
    ? `Szczerość bez zasłon i udawania. Możecie otwarcie rozmawiać o najgłębszych pragnieniach bez strachu przed oceną.`
    : `Jedna strona może czuć się silniejsza i próbować narzucić drugiej swoją wolę. Nie każdego da się ujarzmić. Czasami trzeba dać komuś przestrzeń, w której nas nie ma, by związek mógł kwitnąć.`;
})();

// 2. Kompozyt, Werdykt i Domy (Rozdzial III & IV-C)
(function () {
  const COMPOSITE_ARCHETYPES = [
    "Działacie impulsywnie i mówicie wprost, bez kręcenia. Gdy brakuje Wam wspólnego celu, napięcie szybko przeradza się w sprzeczki o drobiazgi.",
    "Siła tej relacji opiera się na zmysłowości, spokojnym tempie i lojalności. Nic tu nie dzieje się na siłę, ale raz zbudowane zaufanie trzyma bardzo mocno.",
    "Łączy Was ciągła ciekawość siebie i rozmowy bez końca. Humor chroni bliskość, dopóki błyskotliwość nie zastępuje prawdziwych uczuć.",
    "Tworzycie własną, bezpieczną przystań z dala od zgiełku świata. Najmocniej wiąże Was pamięć o gestach i czułość, dopóki nie chowacie urazy w milczeniu.",
    "Ten związek rozkwita przez dumę z bycia razem, szczodrość i wsparcie przy innych ludziach. Działa świetnie, dopóki okazujecie sobie podziw i nie skąpicie uwagi na co dzień.",
    "Uczucie okazujecie przez konkretną pomoc i uważność na detale. Uważajcie tylko, żeby ciągłe poprawianie szczegółów nie zgasiło spontaniczności i bliskości.",
    "Relacja oparta na takcie, równej wymianie starań i spokojnej rozmowie. Harmonia utrzymuje się tak długo, jak długo żadne z Was nie dusi pretensji pod uprzejmością.",
    "Związek bez półprawd i udawania. Zaufanie buduje się tu przez bezwzględną szczerość w cztery oczy, a niszczą je ciche testy wierności i zazdrość.",
    "Ten związek potrzebuje przestrzeni większej niż rutyna dnia. Ożywiają Was wspólne wyjazdy, humor i odkrywanie nowych miejsc.",
    "Relacja budowana na lata, bez pustych obietnic na pokaz. Najważniejsza jest tu zgodność słów z czynami i oparcie w trudniejszych chwilach.",
    "Fundamentem jest tu przyjaźń, własny styl i szacunek do niezależności. Oddychacie swobodnie wtedy, gdy żadne nie próbuje kontrolować ani zmieniać drugiego.",
    "Wyczuwacie swoje emocje bez słów. Dajecie sobie głębokie zrozumienie i ukojenie, jeśli tylko pilnujecie własnych granic."
  ];
  function getVerdict(d, dos) {
    return window.__SYNASTRY_FREE_TEXTS__ ? window.__SYNASTRY_FREE_TEXTS__.getVerdict(d, dos) : { title: '', summary: '' };
  }
  const MIDPOINT_SIGN_DESCRIPTIONS = {
    compSun: [
      'Środek ciężkości pary domaga się odważnego ruchu — w zbyt ostrożnym grafiku temperatura szybko opada.',
      'Wspólny kurs wyznacza dotyk, stabilny budżet i powtarzalne przyjemności tygodnia, nie wielkie deklaracje.',
      'Wspólna tożsamość opiera się na rozmowach do późna — pilnujcie tylko, by błyskotliwość nie zakryła prostych uczuć.',
      'Najmocniejszym spoiwem duetu pozostaje prywatny dom, w którym można zrzucić maskę siły.',
      'Jako para lubicie wspólne wyjścia, wyraźny styl i dodawanie sobie odwagi przed ważnymi wyzwaniami.',
      'Kurs relacji widać w konkretnej pomocy na co dzień, porządkowaniu spraw i uważności na szczegóły.',
      'Duet stale szuka równej miary: wspólnego rytmu wieczoru i uczciwego kompromisu bez dominacji.',
      'Środek Waszej więzi odrzuca grzeczne uniki — łatwiej przetrwacie trudną prawdę w oczy niż półsłówka.',
      'Wspólną energię nakręca droga, nowy projekt i dystans z humorem podczas trudniejszych tygodni.',
      'Ten układ zyskuje z każdym rokiem: bez fajerwerków pierwszego dnia, za to ze spokojnym oparciem w kryzysie.',
      'Na zewnątrz tworzycie zgrany duet przyjaciół, którzy cenią swobodę i nie znoszą sztywnych konwenansów.',
      'Rdzeń pary spaja ciche wyczucie nastroju i łagodność, którą najłatwiej zranić chłodnym cynizmem.'
    ],
    compMoon: [
      'Domowe napięcie najzdrowiej spala krótka, prosta wymiana zdań od razu zamiast wielodniowej ciszy.',
      'Po ciężkim dniu wracacie do siebie przez spokojną kolację, dotyk oraz ciepło fizycznej obecności.',
      'Klimat w mieszkaniu poprawia szybki żart, lekka rozmowa albo wspólne wyjście na pół godziny.',
      'Emocje drugiej osoby odbieracie w progu, zanim padnie pytanie o miniony dzień.',
      'W domu robi się cieplej wtedy, gdy chwalicie drobne starania zamiast wytykać błędy w zmęczeniu.',
      'Ukojenie przynosi przewidywalny rytm tygodnia, porządek i dotrzymane małe obietnice.',
      'Równowaga wraca pod dach wtedy, gdy rozmowa toczy się spokojnym tonem bez krzyku i presji.',
      'Wspólne próby zbliżają Was głębiej, o ile po zgodzie nie wracacie do starych rozliczeń.',
      'Domowa atmosfera potrzebuje ruchu, zmiany otoczenia i śmiechu odrywającego od samych rachunków.',
      'Poczucie bezpieczeństwa w mieszkaniu dojrzewa powoli, opierając się na niezawodnym wsparciu.',
      'Oboje regenerujecie siły najlepiej tam, gdzie nikt nie stoi nad drugim z zegarkiem w ręku.',
      'Wystarczy spokojny wieczór z muzyką bez zbędnych słów, by zrzucić z ramion cały ciężar tygodnia.'
    ],
    compVenus: [
      'Czułość wybucha u Was odruchowo: nagły wyjazd, mocny uścisk i spontaniczny gest bez długiego planowania.',
      'Bliskość budują smak, miękka tkanina, cierpliwy dotyk i wieczór spędzony bez zegarka.',
      'Uwodzicie się inteligentnym żartem, wiadomością w dzień oraz upominkami z ciekawą historią.',
      'Najdłużej trzymają Was wspomnienia chwil z dala od cudzych oczu i drobne pamiątki z ważnych dat.',
      'Lubicie rozpieszczać się z rozmachem i okazywać uczucie gestem niepozostawiającym wątpliwości.',
      'Czułość ujawnia się w celnych detalach: właściwa rzecz załatwiona lub podarowana w punkt.',
      'Zmysły budzi kultura słowa, staranna oprawa wyjścia i spokojne dopasowanie rytmu.',
      'Bliskość ma tu prywatny, głęboki ciężar — liczy się pełne oddanie bez gry na pół gwizdka.',
      'Namiętność rośnie w podróży, kiedy znika rutynowy kalendarz i odkrywacie nieznane miejsca.',
      'Stawiacie na rzeczy oraz uczucia na długie lata zamiast sezonowych błyskotek.',
      'Największą radość dają Wam nieoczywiste pomysły na randkę wyłamujące się ze schematu.',
      'Późny wieczór przynosi Wam prawdziwe ukojenie — w dotyku i muzyce znikają dzienne naciski.'
    ],
    compMars: [
      'Działacie z rozmachem i nie unikacie ostrej wymiany zdań — najważniejsze, żeby spór kończył się przed snem.',
      'Macie ogromną cierpliwość do wspólnych planów, choć w nerwach każde równie twardo zapiera się przy swoim.',
      'Napięcie spalacie przez cięty żart oraz dyskusję zamiast chować urazę w ciszy.',
      'Wspólna mobilizacja przychodzi natychmiast wtedy, gdy trzeba osłonić dom lub bliską osobę.',
      'W obronie wspólnej sprawy stajecie odważnie przy ludziach, tylko w sporze między sobą żadne nie chce ustąpić pierwsze.',
      'Wykonujecie zadania metodycznie, pilnując porządku i konkretnych terminów bez zbędnego hałasu.',
      'W konflikcie wolicie negocjować i gasić iskry taktem, dopóki nie pęknie cierpliwość.',
      'Zarówno w namiętności, jak i w decyzjach idziecie na całość, szybko wyłapując każdy fałsz.',
      'Wspólny napęd pcha Was ku przygodzie, podróżom i odważnym projektom poza utartym torem.',
      'Pod dużym naciskiem zachowujecie zimną krew i umiecie rozłożyć siły na trudniejszy rok.',
      'Najlepiej współpracuje się Wam tam, gdzie każde ma swobodę własnej ścieżki bez sztywnego nadzoru.',
      'Reagujecie miękko i z wyczuciem chwili, bez głośnego wymuszania swojego zdania.'
    ],
    marriage: [
      'Długie przymierze utrzymuje tu wyłącznie otwarta szczerość zamiast grzecznego przytakiwania.',
      'Oś małżeństwa opiera się na wierności w zwykłym dniu, dotyku oraz pewnym zapleczu finansowym.',
      'Związek trzyma przez lata żywa rozmowa i przyjacielska ciekawość siebie poza obowiązkami.',
      'Dom staje się prawdziwym oparciem wtedy, gdy żadna uraza nie zostaje zamiatana pod dywan.',
      'Przymierze wzmacnia wzajemne wsparcie przy świecie i duma z tego, co razem tworzycie.',
      'Trwałość cementuje nie obietnica bez pokrycia, lecz słowność sprawdzona w drobiazgach tygodnia.',
      'Więź utrzymuje uczciwy podział ciężaru oraz rozmowa, w której nikt nie traci godności.',
      'Stałość wymaga tu czystych kart w trudnych sprawach — bez sekretów kruszących zaufanie.',
      'Relacja rośnie zdrowo wtedy, gdy wyznaczacie dalekie plany razem, zostawiając sobie powietrze.',
      'Wierność buduje się tutaj powoli na dotrzymanym słowie i spokojnej konsekwencji przez lata.',
      'Na długim odcinku wygrywa równy sojusz dwóch suwerennych osób bez ciasnych schematów.',
      'Razem trzyma Was czułość i wyrozumiałość, dopóki nie uciekacie przed twardymi decyzjami.'
    ],
    desire: [
      'Namiętność odpala od pierwszej iskry — liczy się śmiałe spojrzenie i brak wahania na starcie.',
      'Pożądanie dojrzewa przez wolny dotyk, zapach skóry oraz wieczór bez patrzenia na zegar.',
      'Chemia zaczyna się w głowie: od półsłówek, dowcipu i napięcia rzucanego w rozmowie.',
      'Zmysły otwierają się najpełniej tam, gdzie jest zaufanie i prawdziwe poczucie prywatności.',
      'Żar rośnie wtedy, gdy nie skąpicie sobie podziwu oraz wyłącznej uwagi.',
      'Pociąga Was uważność na cichy sygnał ciała i dyskretna klasa bez głośnego popisu.',
      'Bliskość budzi się przy spokojnym uwodzeniu, estetyce wieczoru i dopasowanym tempie.',
      'Przyciąganie jest tu głębokie i wyłączne — zaufanie i wzrok otwierają więcej niż gra.',
      'Iskra wraca najszybciej w drodze, na wyjeździe albo poza powtarzalnym grafikiem tygodnia.',
      'Spokojny wygląd skrywa silny temperament zmysłowy, który odsłania się przy pełnym zaufaniu.',
      'Nakręca Was element zaskoczenia, szczerość i odwaga łamania nudnych przyzwyczajeń.',
      'Pragnienie rozbudza miękki nastrój z dala od dziennego hałasu oraz presji obowiązków.'
    ]
  };
  const HOUSE_MEANINGS = {
    "1": "Od pierwszych minut działa wyraźne przyciąganie osobiste: obecność tej osoby od razu skupia uwagę i wzmacnia pewność siebie.",
    "2": "Dotyka poczucia własnej wartości, komfortu zmysłów oraz wspólnego podejścia do wydatków i bezpieczeństwa.",
    "3": "Rozmowy płyną tu swobodnie i bez wysiłku — jest między Wami dużo lekkości, żartów i ciekawości siebie.",
    "4": "Budzi poczucie bezpieczeństwa i spokoju; przy tej osobie łatwiej zrzucić pancerz i być sobą.",
    "5": "Podkręca flirt, spontaniczność i namiętność — między Wami długo utrzymuje się iskra.",
    "6": "Przekłada się na wzajemną pomoc, wsparcie na co dzień i realne odciążanie się w obowiązkach.",
    "7": "Wyraźny znak poważnego partnerstwa — naturalnie szukacie tu równego głosu i stałej deklaracji.",
    "8": "Sięga głęboko w sypialnię, wspólny majątek i pełne zaufanie; nic ważnego nie zostaje na powierzchni.",
    "9": "Poszerza horyzonty przez wspólne wyjazdy, rozmowy o sensie i odwagę wychodzenia ze schematów.",
    "10": "Łączy ambicje przed światem — wzajemnie wspieracie swój rozwój, status i wspólne cele.",
    "11": "Wzmacnia przyjaźń, wspólne towarzystwo oraz śmiałe plany na kolejne lata przy dużej swobodzie.",
    "12": "Działa głęboko pod powierzchnią: wyostrza intuicję wobec nastroju partnera, ale wymaga szczerości, żeby nie uciekać w domysły."
  };
  window.__SYN_COMPOSITE_TEXTS__ = { COMPOSITE_ARCHETYPES, getVerdict, MIDPOINT_SIGN_DESCRIPTIONS, HOUSE_MEANINGS };
})();

// 3. Profile prezentowe (Rozdzial VII)
(function () {
  window.__SYN_GIFT_PROFILES__ = [
    { sign: 'Baran',
      m: {
        conflict: 'Wybucha od razu i woli krótką, głośną wymianę zdań niż dwa dni chłodnej ciszy. Mówi prosto z mostu, bo długie podchody tylko podbijają w nim złość.',
        venusGift: 'Prezent ma mieć rozmach i szybki impuls. Praktyczny, wyliczony drobiazg szybko go nudzi — liczy się spontaniczny wyjazd o zmierzchu.',
        openKey: 'Mów mu od razu, o co chodzi, bez aluzji i długiego wstępu. Otwiera się wtedy, gdy widzi jasne stanowisko zamiast obrażonego milczenia.',
        secretGift: 'Godzina jazdy na zamkniętym torze albo ekstrakt z czarnego pieprzu, skóry i kadzidła.'
      },
      f: {
        conflict: 'Reaguje w ułamku sekundy, kiedy wyczuje zlekceważenie. Odkładanie trudnej rozmowy na potem odbiera za zbycie sprawy, lecz szybko odpuszcza przy odważnej odpowiedzi.',
        venusGift: 'Ceni śmiałość widoczną w geście. Ujmuje ją ktoś, kto zachowuje zimną krew, przejmuje stery wieczoru i stawia na żywe tempo bez wahania.',
        openKey: 'Wyłóż sprawę jasno od pierwszego zdania i nie cofaj się przed jej pierwszym wybuchem. Odwaga natychmiast buduje u niej szacunek.',
        secretGift: 'Niszowy zapach z różowym pieprzem i drzewem albo dwa bilety podane przed samą północą.'
      }
    },
    { sign: 'Byk',
      m: {
        conflict: 'Pod naciskiem zapiera się jak mur i nie ruszy ani o krok. Zamyka rozmowę, aż kurz opadnie, a potem wraca znacznie spokojniejszy.',
        venusGift: 'Przekonują go rzeczy solidne i prawdziwe: długa kolacja, gruby kaszmir i przedmiot starzejący się z klasą. Pośpiech niszczy cały efekt.',
        openKey: 'Obniż ton głosu, dotrzymaj drobnej obietnicy z minionego tygodnia i nie poganiaj decyzji. Ufa wyłącznie czynom sprawdzonym w czasie.',
        secretGift: 'Gruby szlafrok z czesanego kaszmiru albo rzemieślnicza woda z nutą figi i drzewa sandałowego.'
      },
      f: {
        conflict: 'Gdy zabraknie jej taktu i oparcia, chowa się za chłodną uprzejmością. Nie podnosi głosu — po prostu cofa bliskość i czeka na Twój ruch.',
        venusGift: 'Ufa zmysłom: miękki jedwab, stare drewno, kieliszek dobrego wina przy spokojnym stole. Piękno, które broni się bez modnych sloganów.',
        openKey: 'Zdejmij z jej barków jedną konkretną sprawę w tygodniu bez chwalenia się i nie żałuj fizycznego ciepła. Czyn przywraca u niej zaufanie od razu.',
        secretGift: 'Koszula nocna z ciężkiego jedwabiu albo rzemieślnicza świeca z figą i cedrem.'
      }
    },
    { sign: 'Bliźnięta',
      m: {
        conflict: 'Zanim padnie ciężki zarzut, zamienia go w żart lub ripostę. Im mocniej naciskasz na poważne wyznanie, tym szybciej ucieka w ironię.',
        venusGift: 'Pociąga go prezent z historią, podwójnym dnem i inteligentnym mrugnięciem oka. Banalna rzecz z witryny traci urok po minucie.',
        openKey: 'Wyjdźcie na krótki spacer zamiast rozliczać go w czterech ścianach. Bez poczucia przesłuchania sam zaczyna słuchać.',
        secretGift: 'Rzadki album fotograficzny w płótnie albo bilety na nocny spektakl w innym mieście.'
      },
      f: {
        conflict: 'Gdy w rozmowie robi się ciężko od wyrzutów i nudy, rzuca ostrą dygresją albo odpływa myślami do własnych spraw.',
        venusGift: 'Zdobywa ją dowcip, gra skojarzeń i drobiazg z niespodzianką w środku. Katalogowy prezent powtarzany u setek osób nie robi wrażenia.',
        openKey: 'Rozmawiaj lekko i nie pilnuj każdej minuty jej grafiku. Przyciąga ją partner, który zaciekawia zamiast kontrolować.',
        secretGift: 'Antykwaryczna księga o sztuce albo koperta z zagadką prowadząca do kameralnej kolacji.'
      }
    },
    { sign: 'Rak',
      m: {
        conflict: 'Milknie i obserwuje zmianę tonu. Szorstkie słowo nosi w pamięci tygodniami, bo najbardziej obawia się odrzucenia w słabszym momencie.',
        venusGift: 'Chce ciepła domu oraz rzeczy potwierdzających uważną pamięć. Liczy się znak, że pamiętasz o tym, co dla niego ważne.',
        openKey: 'Nie podnoś głosu przy obcych i nie kpij z jego wrażliwości. Otwiera się wtedy, gdy w gorszy dzień może na Tobie spokojnie oprzeć głowę.',
        secretGift: 'Spinki z wygrawerowanymi współrzędnymi Waszego spotkania albo ciężki pled z wełny merynosa.'
      },
      f: {
        conflict: 'Cichnie wśród zwykłych zajęć i sprawdza, czy dostrzeżesz jej zranienie bez krzyku. Przemilczany żal potrafi trzymać głęboko przez wiele dni.',
        venusGift: 'Ceni czułość z dala od gwaru. Liczą się osobiste drobiazgi budzące wspomnienie wspólnych poranków i dające poczucie spokoju.',
        openKey: 'Pokaż w zwykłym geście, że pamiętasz detale jej tygodnia i nie bagatelizuj jej obaw. Kiedy znika lęk przed kpiną, wraca pełne zaufanie.',
        secretGift: 'Złoty medalik z datą wyrytą od środka albo pościel z gęstego jedwabiu morwowego.'
      }
    },
    { sign: 'Lew',
      m: {
        conflict: 'Gdy wyczuje chłód lub lekceważenie, chowa ból za sztywną dumą. Najciężej znosi zepchnięcie na dalszy plan pośród innych spraw.',
        venusGift: 'Potrzebuje rozmachu, światła i gestu, po którym nikt nie ma wątpliwości, jak wysoko jest ceniony.',
        openKey: 'Doceń go przy innych za konkretny sukces i odłóż telefon podczas ważnej rozmowy. Przy szczerym szacunku duma ustępuje natychmiast.',
        secretGift: 'Ręcznie kuty sygnet ze złota albo prywatna degustacja starej whisky.'
      },
      f: {
        conflict: 'Kiedy spada na koniec listy priorytetów, jej ton natychmiast zamarza. Nie będzie prosić o uwagę — odsuwa się z godnością.',
        venusGift: 'Pragnie pełnego gestu i klasy bez oszczędzania na szczegółach. Dar ma mówić wprost, że została wybrana ponad tłum.',
        openKey: 'Oddaj jej niepodzielną uwagę bez telefonu pod ręką i przygotuj coś z rozmachem. Gdy czuje się pierwsza, złość znika od razu.',
        secretGift: 'Rzeźbiona złota broszka albo kolacja przy świecach z widokiem na nocne dachy miasta.'
      }
    },
    { sign: 'Panna',
      m: {
        conflict: 'Zamiast krzyczeć, wyciąga rejestr potknięć punkt po punkcie. Chłodna lista pomaga mu opanować zamęt, kiedy emocje rosną.',
        venusGift: 'Uczucie poznaje po precyzyjnych detalach. Ujmuje go dobre rzemiosło, czysta forma i przedmiot usprawniający zwykły dzień.',
        openKey: 'Szanuj punktualność, dotrzymuj małych umów i zauważ konkretną rzecz, którą ogarnął w domu. Wtedy odpuszcza czepianie się drobiazgów.',
        secretGift: 'Japońskie pióro wieczne o prostej linii albo skórzana teczka szyta ręcznie.'
      },
      f: {
        conflict: 'Gdy zmęczenie odbiera cierpliwość, zaczyna poprawiać każdy detal wokół. Krytykowanie drobiazgów jest sygnałem, że zbyt długo dźwiga wszystko sama.',
        venusGift: 'Koi ją naturalna prostota: len, surowe drewno, dobra wełna oraz gest zdejmujący z niej ciężar bez proszenia.',
        openKey: 'Załatw pilną sprawę z jej listy od początku do końca, bez pytania co chwilę o wskazówki. Realna ulga zdejmuje z niej całe napięcie.',
        secretGift: 'Aptekarski flakon czystych olejków albo minimalistyczny pierścionek z surowym kamieniem.'
      }
    },
    { sign: 'Waga',
      m: {
        conflict: 'Krzyk i sceny odbierają mu ochotę na dalszą rozmowę. Cofa się w uprzejmy dystans, waży w myślach wkład obu stron i wraca dopiero przy spokojnym głosie.',
        venusGift: 'Wierzy w miarę, smak i właściwy kontekst. Przypadkowy drobiazg bez klasy gasi w nim zapał w sekundę.',
        openKey: 'Zacznij trudną rozmowę bez podniesionego głosu i zostaw wyjście pozwalające zachować twarz. Taktowna konkretność otwiera go szybciej niż presja.',
        secretGift: 'Niszowa woda z paryskiej pracowni albo bogato wydany album o dawnej architekturze.'
      },
      f: {
        conflict: 'Przy ludziach trzyma nienaganną formę, choć pod spodem zbiera się żal. Długo znosi drobne zgrzyty, aż pewnego dnia zamyka temat bez dyskusji.',
        venusGift: 'Ceni harmonię dotyku, proporcji oraz miękkiego głosu. Nerwowe tempo i brak ogłady zniechęcają ją, zanim podadzą kolację.',
        openKey: 'Przyznaj się do braku wyczucia bez wymówek i zaproponuj rozmowę w cichym miejscu. Otwiera się tam, gdzie czuje równe zasady.',
        secretGift: 'Rzeźbiony wazon ze szkła z Murano albo klasyczny flakon z francuskiej perfumerii.'
      }
    },
    { sign: 'Skorpion',
      m: {
        conflict: 'Wyłapuje każdą półprawdę w locie. W sporze milknie, słucha intonacji i od razu wyczuwa moment, w którym ktoś coś pominął.',
        venusGift: 'Omija puste błyskotki. Chce rzeczy o osobistym znaczeniu, tajemnicę i wspomnienie wspólnych nocy.',
        openKey: 'Nie kręć w drobiazgach i wyłóż niewygodną prawdę prosto w oczy zamiast zasłaniać ją ogólnikiem. Uczciwość rozbraja jego czujność natychmiast.',
        secretGift: 'Gęsty ekstrakt oudu, skóry i kadzidła albo kolekcjonerskie wydanie powieści o namiętności.'
      },
      f: {
        conflict: 'Nawet drobna nieszczerość włącza u niej cichy dystans. Odbiera ciepło i patrzy z boku, sprawdzając, czy wybierzesz prawdę zamiast wymówki.',
        venusGift: 'Szuka intensywności i prawdziwych emocji. Upominek powinien nieść zmysłowe napięcie, sekret albo jasny sygnał wyłączności.',
        openKey: 'Wytrzymaj jej pytania bez odwracania wzroku i daj wyraźny dowód wyłączności. Odwaga działa tu mocniej niż gładkie komplementy.',
        secretGift: 'Nocna koszula z czarnego jedwabiu albo perfumy z ciemną różą, oudem i żywicą.'
      }
    },
    { sign: 'Strzelec',
      m: {
        conflict: 'Kiedy dusi go pilnowanie zegarka albo ciągłe wyrzuty, rzuca zbyt szczere słowo i wychodzi przewietrzyć głowę.',
        venusGift: 'Kocha otwarty horyzont, ruch i śmiech w biegu. Prezent ma zapowiadać przygodę, dobrą książkę w pociągu albo smak nowego miasta.',
        openKey: 'Daj mu godzinę dla siebie po sprzeczce i wróć do tematu lekko, bez wykładu. Bez nacisku sam wyciąga rękę do zgody.',
        secretGift: 'Podróżna torba z grubej skóry z biletem w środku albo rzadka butelka przywieziona ze szlaku.'
      },
      f: {
        conflict: 'Gdy jednostajność tygodnia zabiera jej oddech, szybko traci cierpliwość. W nerwach potrafi powiedzieć o dwa zdania za dużo, ale urazy nie nosi do rana.',
        venusGift: 'Budzi ją ruch, przestrzeń i śmiały pomysł. Najmocniej trafia to, co otwiera nową drogę i wyrywa z utartego tygodnia.',
        openKey: 'Zaskocz ją krótkim wyjazdem albo zmianą planu i nie gaś jej zapału narzekaniem. Rozkwita przy kimś, z kim można iść naprzód.',
        secretGift: 'Szyty ręcznie dziennik podróży z biletem pod okładką albo kolczyki z motywem dawnych map nieba.'
      }
    },
    { sign: 'Koziorożec',
      m: {
        conflict: 'Zamyka się w pracy i mówi coraz chłodniej. Odsuwa bliskość, bo za obowiązkami kryje lęk przed zawodem i pokazaniem słabszej strony.',
        venusGift: 'Wybiera cichą klasę bez krzykliwych metek. Ciężki metal, stara skóra i rzecz na dwadzieścia lat ważą więcej niż chwilowa moda.',
        openKey: 'Nie wyciągaj z niego emocji krzykiem — dotrzymaj umowy i przejmij jedną sprawę logistyczną. Kiedy nie dźwiga wszystkiego sam, dystans znika.',
        secretGift: 'Płaski zegarek na skórzanym pasku, aktówka z włoskiej skóry albo rocznikowa butelka z prywatnej piwnicy.'
      },
      f: {
        conflict: 'Chowa poruszenie za nienagannym spokojem i milknie bez awantury. Pod jej samowystarczalnością leży obawa, że w trudnym roku zostanie bez wsparcia.',
        venusGift: 'Ceni precyzję formy i przedmioty odporne na czas. Głośne nowinki omija z daleka — liczy się spokojne rzemiosło.',
        openKey: 'Załatw ważną sprawę przed trzecim przypomnieniem i szanuj jej wysiłek. Konsekwencja buduje tu zaufanie szybciej niż czułe deklaracje.',
        secretGift: 'Gruby szal z czystego kaszmiru, prosta torba bez logo albo pierścionek z matowego onyksu.'
      }
    },
    { sign: 'Wodnik',
      m: {
        conflict: 'W sekundę odcina gorące emocje i przygląda się kłótni z dystansu. Im mocniej ktoś wymusza łzy, tym dalej ucieka we własny świat.',
        venusGift: 'Szuka rzeczy osobnych, spoza masowego katalogu. Zwykła sieciówka nudzi go od pierwszego rzutu oka.',
        openKey: 'Zrezygnuj z szantażu emocjonalnego, uszanuj pół godziny osobno i porozmawiaj jak równy kumpel. Bez przymusu sam wraca do rozmowy.',
        secretGift: 'Gramofon o czystym brzmieniu, rzadki sprzęt audio albo numerowana grafika młodego twórcy.'
      },
      f: {
        conflict: 'Zachowuje chłodną uprzejmość, lecz myślami dawno odchodzi, gdy ktoś wciska ją w sztywny schemat oczekiwań.',
        venusGift: 'Otwiera ją rzecz nieoczywista i wolna od szablonu. Chce widzieć dowód, że rozumiesz jej odrębność.',
        openKey: 'Nie pouczaj jej, co „wypada”, i zostaw swobodę dla jej przyjaciół. Gdy oddycha po swojemu, daje z siebie dużo serdeczności.',
        secretGift: 'Autorska biżuteria z małej pracowni, zapach z nutą mineralną albo archiwalny winyl.'
      }
    },
    { sign: 'Ryby',
      m: {
        conflict: 'Chłonie całe napięcie domu, po czym znika w muzykę, sen albo milczenie. Szorstki ton zamyka go na długo, bo nie umie walczyć ostrością.',
        venusGift: 'Wyłapuje znaki między zdaniami i nastrój wieczoru. Najmocniej działają rzeczy działające na zmysły i budzące osobiste wspomnienia.',
        openKey: 'Mów ciszej, nie dociskaj go w gorszej chwili i okaż wsparcie bez wytykania pomyłek. Łagodność otwiera go szybciej niż najmądrzejszy argument.',
        secretGift: 'Winyl ze ścieżką filmową, porządne słuchawki albo żywiczne kadzidło z cedrem i dymem.'
      },
      f: {
        conflict: 'Cudzą złość odczuwa całym ciałem, dlatego cichnie albo wycofuje się za zasłoną niedomówień. Twardy ton rani ją głębiej niż sama przyczyna sporu.',
        venusGift: 'Pragnie poezji w drobnym geście i miękkości po zmroku. Prezent ma wyciszyć tempo dnia i stworzyć ciepły nastrój.',
        openKey: 'Przytul ją i wysłuchaj do końca, zanim zaczniesz bronić swojej racji. Gdy nie musi osłaniać się przed chłodem, zaufanie wraca błyskawicznie.',
        secretGift: 'Zestaw kąpielowy z solą morską i różą damasceńską albo jedwabna opaska na oczy.'
      }
    }
  ];
})();

// 4. Planety zewnetrzne, domy, skrypty i tranzyty
(function () {
  'use strict';
  const EL_GEN = { Ogień: 'Ognia', Ziemia: 'Ziemi', Powietrze: 'Powietrza', Woda: 'Wody' };
  const COMP_GEN = { sun: 'Słońca', moon: 'Księżyca', venus: 'Wenus', mars: 'Marsa', Słońce: 'Słońca', Księżyc: 'Księżyca', Wenus: 'Wenus', Mars: 'Marsa' };
  const COMP_INS = { sun: 'ze Słońcem', moon: 'z Księżycem', venus: 'z Wenus', mars: 'z Marsem', Słońce: 'ze Słońcem', Księżyc: 'z Księżycem', Wenus: 'z Wenus', Mars: 'z Marsem' };

  const OUTER_PAIRS = {
    'sun-uranus': { h: 'Przy sobie łatwiej zrzucić cudze scenariusze i pójść własną drogą bez poczucia winy.', c: 'Decyzje zmieniają się nagle w pół kroku, a bunt wybucha od razu pod naciskiem.' },
    'moon-uranus': { h: 'Czułość zaskakuje w nieoczekiwanej chwili, a celny żart zdejmuje napięcie w domu jak ręką odjął.', c: 'Nagle rośnie głód dystansu i każde z Was chowa się we własnych zajęciach, gdy robi się zbyt ciasno.' },
    'uranus-venus': { h: 'Magnetyzm pojawia się od pierwszego spotkania, więc ciężka nuda nie ma tu czego szukać.', c: 'Odruch ucieczki w wolność budzi się akurat wtedy, gdy druga osoba czeka na jasną obietnicę.' },
    'mars-uranus': { h: 'Gorące pożądanie w sypialni i odwaga działania od razu, bez długiego ważenia za i przeciw.', c: 'Wybuch trwa chwilę, lecz rozmowa potrafi urwać się nagle razem z trzaśnięciem drzwiami.' },
    'mercury-uranus': { h: 'Błyskawiczne skojarzenia, świeże pomysły i dowcip wyciągający z gorszego nastroju.', c: 'Przerywanie sobie nawzajem i przeskakiwanie wątków w chwili, gdy potrzeba spokojnego wysłuchania.' },
    'neptune-sun': { h: 'Głęboka wrażliwość, czucie klimatu chwili oraz gotowość wybaczenia drobnych potknięć.', c: 'Mgła w ustaleniach i pokusa patrzenia przez marzenia zamiast sprawdzania zwykłych faktów.' },
    'moon-neptune': { h: 'Nastrój drugiej osoby rozpoznajesz na progu, zanim padnie pierwsze zdanie.', c: 'Granice między Wami łatwo się zacierają, a żal narasta o rzeczy nigdy niepowiedziane na głos.' },
    'neptune-venus': { h: 'Miękki urok wspólnych wieczorów, muzyki oraz czułości oderwanej od zgiełku dnia.', c: 'Łatwo ulec wyidealizowanemu obrazowi na starcie i rozczarować się w zwykły poniedziałkowy poranek.' },
    'mars-neptune': { h: 'Zmysłowy, cierpliwy dotyk bez pośpiechu, w którym najważniejszy jest nastrój.', c: 'Unikanie twardej odpowiedzi oraz ciche krążenie wokół tematu zamiast prostego „tak” lub „nie”.' },
    'mercury-neptune': { h: 'Rozmowy o snach, muzyce i aluzjach rozumianych bez długich wyjaśnień.', c: 'Ważne terminy i umowy łatwo ulatują w powietrzu — konkrety warto powtarzać głośno.' }
  };

  const PLANET_HOUSE = {
    sun: {
      1: 'Obok tej osoby prostują się plecy — czujesz wyraźne zauważenie i większą pewność we własnym kroku.',
      4: 'Wieczory pod wspólnym dachem zdejmują napięcie po pracy szybciej niż samotny odpoczynek.',
      5: 'Flirt, śmiech i naturalna radość pokazywania się razem między ludźmi.',
      7: 'Uwaga partnera mocno przyciąga; naturalnie szukacie tu stałego przymierza i równego głosu.',
      8: 'Głębokie zaufanie, intymność oraz wspólne finanse — ten kontakt nie zostaje na powierzchni.',
      10: 'Wasze ambicje splatają się w jeden kierunek i każde dodaje drugiemu śmiałości przed światem.',
      12: 'Pod powierzchnią krążą silne przeczucia, łatwo tu jednak zamiatać drobne pretensje pod dywan.'
    },
    moon: {
      1: 'Nastrój partnera wyczuwasz rano w minutę, zanim padnie pierwsze słowo przy stole.',
      4: 'Mieszkanie staje się prawdziwym azylem — przy sobie nie musicie grać silniejszych niż jesteście.',
      5: 'Czułość łączy się tu z zabawą i lekkim dotykiem bez sztywnej powagi.',
      7: 'Klimat całego dnia zależy od zgody między Wami; rośnie potrzeba bliskości oraz wspólnych decyzji.',
      8: 'Najgłębsze tęsknoty i obawy wychodzą w sypialni, gdzie opadają wszelkie pozory.',
      10: 'Dobre oparcie wyniesione z domu wzmacnia pewność w sprawach zawodowych i publicznych.',
      12: 'Cudze zmęczenie przenika błyskawicznie; pilnujcie granic, by nie dźwigać obcego stresu.'
    },
    venus: {
      1: 'Sympatia i fizyczne przyciąganie od pierwszej chwili w jednym pokoju.',
      4: 'Dbałość o ciepło mieszkania, estetykę wieczorów i spokojną atmosferę w środku.',
      5: 'Płomień randek utrzymuje się mimo upływu lat, a ciekawość zmysłów nie stygnie.',
      7: 'Ostre krawędzie łagodnieją — wspólne prowadzenie spraw układa się wyjątkowo płynnie.',
      8: 'Intensywne pożądanie idzie w parze z głodem wyłączności i pełnego zaufania bez zasłon.',
      10: 'Naturalny takt przy ludziach i bardzo dobre wrażenie, jakie zostawiacie jako para.',
      12: 'Cicha czułość przeżywana sam na sam wiąże mocniej niż głośne wyznania na pokaz.'
    },
    mars: {
      1: 'Iskra przeskakuje natychmiast, przynosząc pożądanie oraz chęć rywalizacji o inicjatywę.',
      4: 'Wspólne prace w domu idą błyskawicznie, ale zmęczenie łatwo wyzwala ostrą wymianę zdań.',
      5: 'Śmiała namiętność i bezpośrednia inicjatywa w sypialni bez zbędnego czekania.',
      7: 'Otwarta sprzeczka czyści powietrze zdrowiej niż wielodniowe obrażanie się w ciszy.',
      8: 'Silne napięcie erotyczne potrafi ponieść, a wokół pieniędzy i zazdrości łatwo o zwarcie.',
      10: 'Wspólne cele zyskują napęd, dopóki nie walczycie o to, czyje nazwisko idzie pierwsze.',
      12: 'Zatajona irytacja wraca bokiem; lepiej wypowiedzieć zarzut od razu, zanim przejdzie w dystans.'
    },
    lilith: {
      1: 'Szczerość bez pozy i niechęć do grania grzecznych ról na zawołanie.',
      4: 'Stare nawyki z domu rodzinnego wracają ze zdwojoną mocą i wymuszają prawdę między domownikami.',
      5: 'Bezpośredni flirt oraz apetyt na namiętność wolną od sztywnych reguł.',
      7: 'Błyskawicznie wychodzi na jaw, ile prawdziwej swobody bez kontroli mieści Wasza relacja.',
      8: 'Zazdrość, tabu i magnetyzm bez hamulców odsłaniają w łóżku to, o czym rzadko się mówi.',
      10: 'Otoczenie potrafi komentować Wasz styl, a Wy uczycie się stać za sobą bez tłumaczeń.',
      12: 'Skrywane pragnienia rzadko wybrzmiewają w dzień, lecz wieczorem dochodzą do głosu z pełną siłą.'
    }
  };
  const FALLBACK_SPHERE = {
    2: 'poczucie własnej wartości, dotyk oraz rozmowy o wspólnym budżecie.',
    3: 'wymianę zdań przy porannej kawie, wiadomości i spory o drobiazgi.',
    6: 'wzajemną pomoc w tygodniu, podział obowiązków i troskę o ciało.',
    9: 'plany dalekich podróży, światopogląd i odwagę wyjścia poza stare przyzwyczajenia.',
    11: 'grono znajomych, przyjaźń oraz wspólne zamysły na kolejne lata.'
  };
  const FALLBACK_ACT = {
    sun: 'Wyraźnie oświetla', moon: 'Rozmiękcza i pogłębia', venus: 'Wnosi ciepło oraz urok w',
    mars: 'Mocno rozpędza, choć czasem zaostrza', lilith: 'Zrywa pozory i sprawdza'
  };
  const COMP_SATURN = {
    Ogień: 'Saturn w tym żywiole utrzymuje trwałość wtedy, gdy duma ustępuje miejsca szacunkowi i odpuszczaniu drobnych starć.',
    Ziemia: 'Wspólne zobowiązania, mieszkanie i finanse z każdym rokiem nabierają tu twardszego gruntu oraz spokoju.',
    Powietrze: 'Więź trzyma się na jasnych umowach i rozmowie; chłód wkrada się wtedy, gdy omijacie konkrety.',
    Woda: 'Dojrzałość uczuć domaga się nazywania lęków wprost, bo milczenie tylko nakręca nieufność.'
  };
  const DISARM_12 = [
    ['„Dobra, bez krzyku — powiedz krótko, o co dokładnie poszło.”', '„Nigdzie nie wychodzę. Zróbmy pięć minut przerwy i załatwmy to przy stole.”', '„Powiedz otwarcie, czego teraz potrzebujesz, bez grymasów i zgadywania.”', '„Zostawmy podniesiony ton na boku. Ustalmy, co zmieniamy od rana.”'],
    ['„Nie musimy rozstrzygać tego przed snem. Wrócimy do sprawy jutro z czystą głową.”', '„Racja, zawaliłem tamten termin — zamknę tę sprawę jeszcze dziś wieczorem.”', '„Możesz na mnie liczyć, nawet gdy w jednej kwestii stoimy po przeciwnych stronach.”', '„Odłóżmy spór do rana, zamiast mielić to samo o pierwszej w nocy.”'],
    ['„Chodźmy na kwadrans z domu, bo między ścianami tylko kręcimy się w miejscu.”', '„Nie szukam winnego. Powiedz po kolei, od którego słowa zaczęło uwierać.”', '„Każde z nas powie trzy zdania bez przerywania, zgoda?”', '„Złapmy dziesięć minut powietrza i wróćmy do tematu bez uszczypliwości.”'],
    ['„Nie odwracam się plecami. Powiedz spokojnie, co Cię w tym tak ukłuło.”', '„Zostawmy ostre riposty — nie stoimy tu przeciwko sobie.”', '„Przesadziłem z tonem i nie chcę zostawiać Cię z tym ciężarem na noc.”', '„Pamiętam, jak bardzo Ci zależało. Wrócimy do tego jutro bez nerwów.”'],
    ['„Widzę, ile wysiłku w to wkładasz. Sprawdźmy razem, gdzie nam się to rozjechało.”', '„Nie mówię tego przeciwko Tobie — chcę tylko domknąć tę jedną sprawę.”', '„Odkładam telefon i słucham. Co w tym tygodniu okazało się najtrudniejsze?”', '„Oboje chcemy spokoju w domu, więc załatwmy to między sobą bez unoszenia się dumą.”'],
    ['„W tym jednym punkcie masz słuszność. Przejmuję tę rzecz i załatwię ją dziś.”', '„Nie wracajmy do potknięć sprzed miesiąca. Wybierzmy jeden konkret do poprawy od razu.”', '„Widzę, ile dźwigasz od poniedziałku — zakupy i przelewy biorę dziś w całości.”', '„Zamiast punktować stare błędy, zapiszmy trzy proste zasady na ten tydzień.”'],
    ['„Wyszło za ostro, przepraszam. Pogadajmy tak, żeby żadne z nas nie musiało krzyczeć.”', '„Zatrzymajmy tę wymianę ciosów, zanim padnie o dwa zdania za dużo.”', '„Nie proszę o sztuczny uśmiech pod publikę — powiedz wprost, co Cię uwiera.”', '„Zacznijmy jeszcze raz, ciszej, i poszukajmy wyjścia uczciwego dla nas dwojga.”'],
    ['„Powiem wprost, bez kluczenia i półsłówek, jak widzę tę sytuację.”', '„Nie uciekam od trudnego pytania i niczego przed Tobą nie chowam.”', '„Wiem, że wyłapujesz każdy fałsz, więc wykładam karty na stół od razu.”', '„Nie testujmy się milczeniem — zapytaj wprost, a usłyszysz całą prawdę.”'],
    ['„Dajmy sobie godzinę na przewietrzenie głowy i wróćmy bez kazań.”', '„Nie stoję nad Tobą z zegarkiem — daj tylko znać, kiedy planujesz wrócić.”', '„Nie ma sensu psuć całego wieczoru wyścigiem o to, kto miał rację.”', '„Powiedz otwarcie, co Cię dusi w tym układzie, zamiast znikać bez uprzedzenia.”'],
    ['„Doceniam Twój czas i pracę. Ustalmy jedną twardą zasadę, której pilnujemy wspólnie.”', '„Nie musisz ciągnąć wszystkiego sam — podzielmy te obowiązki uczciwie.”', '„Powiem krótko: zawiodłem w tej sprawie i naprawiam ją bez wymówek.”', '„Zostawmy domowe rachunki na dwadzieścia minut — reszta poczeka do rana.”'],
    ['„Daję Ci pół godziny ciszy, a potem wrócimy do rozmowy bez presji.”', '„Nie wciskam Cię w żaden sztywny schemat — powiedz po swojemu, co przestało grać.”', '„Zejdźmy z tonu pretensji i ustalmy warunki wygodne dla nas obojga.”', '„Nikt nikomu nie pisze tu roli. Poszukajmy układu, w którym oddychamy swobodnie.”'],
    ['„Nie naciskam i nie podnoszę tonu. Powiedz tylko, co przygniotło Cię najbardziej.”', '„Widzę, ile Cię to kosztowało — posiedźmy chwilę cicho, nie musisz tłumaczyć wszystkiego od razu.”', '„Traktuję to, co czujesz, zupełnie poważnie. Odpocznij chwilę, jestem tuż obok.”', '„Zatrzaskiwanie się w ciszy nie pomoże, ale też nie musimy naprawiać świata w pięć minut.”']
  ];
  const DISARM = { Ogień: DISARM_12[0].slice(0, 3), Ziemia: DISARM_12[1].slice(0, 3), Powietrze: DISARM_12[2].slice(0, 3), Woda: DISARM_12[3].slice(0, 3) };
  const TRIGGERS_12 = [
    ['Obrażanie się bez wyjaśnienia zamiast otwartego zdania.', 'Hamowanie każdego ruchu i duszenie zapału już na progu.', 'Wyciąganie starych win w środku zwykłej wymiany zdań.', 'Przerywanie wpół słowa z kpiącym uśmiechem.'],
    ['Poganianie nerwowo po nocy i groźby rzucane tuż przy wyjściu.', 'Niedotrzymywanie drobnych umów i lekka ręka do wspólnych pieniędzy.', 'Wywracanie ustalonego planu w ostatniej chwili.', 'Śmiech z potrzeby spokoju i przewidywalnego wieczoru.'],
    ['Zaglądanie przez ramię w każdą wiadomość na ekranie.', 'Kamienna powaga bez cienia luzu i dystansu.', 'Rozliczanie co do minuty z każdej nieobecności.', 'Wchodzenie w zdanie, zanim wybrzmi pierwsza myśl.'],
    ['Krzyk w zwykłym domowym zmęczeniu.', 'Rzucanie groźby odejścia w pierwszym odruchu złości.', 'Lekceważenie troski o dom i najbliższych.', 'Karanie chłodem i brakiem dotyku przez kilka dni.'],
    ['Kwestionowanie decyzji przy obcych lub znajomych.', 'Prychanie z wyższością i przeoczanie włożonego wysiłku.', 'Stawianie za wzór innych ludzi w krytycznym momencie.', 'Chłodna obojętność wobec sukcesu, który miał cieszyć oboje.'],
    ['Notoryczne spóźnienia bez jednego sygnału.', 'Gładkie obietnice składane bez planu na wykonanie.', 'Zostawianie rozgrzebanych spraw w połowie roboty.', 'Chaos we wspólnych terminach i lekceważenie ustaleń.'],
    ['Kłótnia na pełny regulator, trzaskanie drzwiami i brak ogłady.', 'Stawianie przed faktem dokonanym bez pytania o zdanie.', 'Kąśliwe uwagi rzucane w towarzystwie.', 'Zamykanie dyskusji wyższościowym wzruszeniem ramion.'],
    ['Kręcenie i niedopowiedzenia w błahych sprawach.', 'Głupie aluzje o lojalności przy wspólnym stole.', 'Zbywanie ważnych pytań gładkim frazesem.', 'Przyklejony uśmiech pod publikę, gdy w środku wrze.'],
    ['Przesłuchania przy drzwiach o dokładną porę powrotu.', 'Czepianie się pojedynczego słowa zamiast sensu rozmowy.', 'Zrzędzenie przed każdym wyjazdem i zmianą otoczenia.', 'Zamykanie związku w sztywnych zasadach.'],
    ['Łamanie wspólnie zatwierdzonych zasad.', 'Głośny teatr emocji zamiast trzeźwej propozycji.', 'Podcinanie autorytetu w sprawach pracy i finansów.', 'Wracanie do dawnych długów przy świeżym problemie.'],
    ['Zazdrosne zakazy i próba przypięcia do jednego miejsca.', 'Szantaż winą zamiast krótkiego komunikatu.', 'Wymuszanie zwierzeń na siłę.', 'Cenzurowanie grona znajomych i prywatnych wyjść.'],
    ['Zimny cynizm w chwili osłabienia.', 'Szydzenie z przeczuć i lęków bliskiej osoby.', 'Nacisk na wielkie deklaracje przy skrajnym wyczerpaniu.', 'Wypominanie każdej słabości bez odrobiny czułości.']
  ];
  const TRIGGERS = { Ogień: TRIGGERS_12[0].slice(0, 3), Ziemia: TRIGGERS_12[1].slice(0, 3), Powietrze: TRIGGERS_12[2].slice(0, 3), Woda: TRIGGERS_12[3].slice(0, 3) };
  function getConflictScripts(pos, shiftMoon, shiftMars) {
    const mArr = DISARM_12[pos.moon.idx] || DISARM_12[0];
    const rArr = TRIGGERS_12[pos.mars.idx] || TRIGGERS_12[0];
    const altD = DISARM_12[(pos.mercury && typeof pos.mercury.idx === 'number' && pos.mercury.idx !== pos.moon.idx) ? pos.mercury.idx : (pos.moon.idx + 3) % 12];
    const altT = TRIGGERS_12[(pos.sun && typeof pos.sun.idx === 'number' && pos.sun.idx !== pos.mars.idx) ? pos.sun.idx : (pos.mars.idx + 3) % 12];
    return {
      disarm: shiftMoon ? [mArr[3], altD[0], altD[1]] : mArr.slice(0, 3),
      triggers: shiftMars ? [rArr[3], altT[0], altT[1]] : rArr.slice(0, 3)
    };
  }
  const RITUALS = [
    'Niespodziewany wyjazd za miasto albo kolacja w nieznanej dzielnicy jeszcze przed powrotem do mieszkania.',
    'Wieczór bez patrzenia na zegarek: telefony w drugim pokoju, ciepłe światło przy łóżku, wytrawne wino i niespieszny dotyk.',
    'Nocna rozmowa przy stoliku w rogu lokalu o sprawach, na które w tygodniu zabrakło czasu.',
    'Zasłonięte okna, wspólna kuchnia bez przepisu, ulubiona płyta w tle i spokój tylko dla dwojga.',
    'Wyjście bez pretekstu w dobrze skrojonym ubraniu, uważny wzrok przez stół i zero patrzenia w ekran aż do rachunku.',
    'Przejęcie jednego znienawidzonego obowiązku partnera i długi poranek w pościeli bez budzika.',
    'Półmrok widowni, jazz na żywo albo kameralny spektakl, a potem spacer w ciszy z telefonem głęboko w kieszeni.',
    'Szczera rozmowa przy zgaszonym świetle, bez telefonu w dłoni.',
    'Sobota w obcym mieście bez mapy i listy muzeów — tylko boczne ulice i przypadkowa kawiarnia.',
    'Godzina bez żadnych rozpraszaczy poświęcona jednemu konkretnemu planowi na najbliższy rok.',
    'Niespodziewany wypad w środku tygodnia, ogłoszony dopiero przy drzwiach z kluczykami w ręku.',
    'Płyta w tle i zero zbędnych słów: sama fizyczna obecność koi wtedy lepiej niż najdłuższy wykład.'
  ];
  function getSaturnMilestones(score, satA, satB, karmaHits) {
    const kTxt = karmaHits === 0 ? 'bez ścisłych kontaktów z Węzłami' : (karmaHits === 1 ? 'z jednym ścisłym kontaktem z Węzłem' : `z ${karmaHits} kontaktami z Węzłami`);
    const satTxt = satA === satB ? `Saturn dzielący ten sam znak (${satA})` : `para Saturnów (${satA} i ${satB})`;
    return [
      score >= 65 ? 'Rok 1 (gdy opada pierwsza gorączka): zaufanie trzyma się bez kontroli; uważajcie jedynie, żeby nie zamienić się w cichych współlokatorów.' : 'Rok 1 (gdy opada pierwsza gorączka): różnica temperamentów wychodzi przy zwykłych decyzjach, więc nazywajcie granice od razu zamiast zgadywać intencje.',
      `Rok 3 (test zwykłego tygodnia): ${satTxt} sprawdza podział rachunków, domowe obowiązki i to, czy bronicie własnego azylu przed naciskiem z zewnątrz.`,
      `Rok 7 (dojrzały związek): bilans lojalności (${kTxt}) rozstrzyga, czy wspólny kierunek wciąż wygrywa ze zmęczeniem i przyzwyczajeniem.`
    ];
  }
  function getTransitNote(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const target = w.aspect === 'Koniunkcja' ? (COMP_INS[w.cKey] || COMP_INS[w.cLabel] || `z ${w.cLabel}`) : `do ${COMP_GEN[w.cKey] || COMP_GEN[w.cLabel] || w.cLabel}`;
    const map = {
      jupiter: h ? 'sprzyjające okno na wspólną podróż, ważną decyzję mieszkaniową lub śmiały ruch naprzód' : 'pokusa składania obietnic na wyrost i lekkiej ręki do wydatków pod wpływem euforii',
      saturn: h ? 'solidny grunt pod poważne zobowiązania, umowę i jasne reguły wspólnego domu' : 'próba cierpliwości — cięższy nastrój wymusza uczciwe przeorganizowanie obowiązków',
      uranus: h ? 'nagła zmiana, która wyrywa z przyzwyczajeń' : 'gwałtowny opór wobec ograniczeń — zostawcie sobie więcej prywatnego czasu',
      pluto: h ? 'oczyszczenie starych przemilczeń i głębsze zaufanie' : 'tarcie wokół zazdrości albo kontroli, które trzeba przeciąć otwartą rozmową'
    };
    return `${w.tLabel} (${w.aspect} ${w.sym} ${target} kompozytu) — ${map[w.tKey] || 'wyraźna zmiana tempa'}.`;
  }
  function getTransitSummary(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const map = {
      jupiter: h ? 'Korzystny okres na dalszy wyjazd, wspólny projekt i odważniejszą rozmowę o przyszłości.' : 'Pilnujcie dyscypliny budżetu i deklaracji rzucanych w przypływie dobrego humoru.',
      saturn: h ? 'Czas porządkowania wspólnych spraw, trwałych decyzji i krzepnięcia wzajemnego szacunku.' : 'Chłodniejszy etap domaga się wytrwałości oraz sprawiedliwego rozkładu ciężarów.',
      uranus: h ? 'Nieoczekiwana zmiana nawyków budzi ciekawość i wybija związek z jałowego biegu.' : 'Nasilony głód wolności — zamiast kontrolować zegarek, zostawcie sobie swobodę ruchu.',
      pluto: h ? 'Gry i pozory tracą sens; szczera rozmowa daje teraz najmocniejsze oparcie.' : 'Skrywana nieufność szuka ujścia — lepiej zapytać prosto w oczy niż badać nastrój półsłówkami.'
    };
    return map[w.tKey] || 'Wyraźna korekta kursu między Wami.';
  }
  function getCoupleRitual(venIdx, moonEl) {
    const anchor = moonEl === 'Woda' ? 'ciepło i wyłączna obecność' : moonEl === 'Ziemia' ? 'niespieszny dotyk i cisza' : moonEl === 'Powietrze' ? 'lekka wymiana myśli' : 'śmiały pierwszy krok';
    return `${RITUALS[venIdx % 12]} Najbardziej pomaga Wam wtedy ${anchor}.`;
  }
  function getPlanetHouseText(key, h) {
    if (PLANET_HOUSE[key] && PLANET_HOUSE[key][h]) return PLANET_HOUSE[key][h];
    if (FALLBACK_SPHERE[h] && FALLBACK_ACT[key]) return `${FALLBACK_ACT[key]} ${FALLBACK_SPHERE[h]}`;
    return 'Wyraźnie porusza ten obszar już od pierwszych spotkań.';
  }
  window.__SYN_EXPAND_DATA__ = { OUTER_PAIRS, COMP_SATURN, DISARM, TRIGGERS, getConflictScripts, getSaturnMilestones, getTransitNote, getTransitSummary, getCoupleRitual, getPlanetHouseText };
})();

// 5. Porownanie 1:1 (Merkury, Mars, Wenus)
(function () {
  'use strict';

  const MERC_12 = [
  "Mówi krótko i decyduje od razu, często zanim rozmówca skończy zdanie. Długie wykłady i wracanie do starych pomyłek szybko odbierają chęć do rozmowy.",
  "Słowa waży długo i z namysłem. Zanim złoży obietnicę, sprawdza grunt pod nogami — pod presją czasu zapiera się i milknie.",
  "Przeskakuje z myśli na myśl w sekundę. Gdy rozmowa robi się zbyt poważna, rozładowuje ją żartem albo zmienia temat.",
  "Najpierw słyszy ton, dopiero potem argumenty. Jeden ostry przytyk zamyka rozmowę na dłużej niż poważna różnica zdań.",
  "Mówi głośno, pewnie i z rozmachem. Złośliwej uwagi rzuconej przy świadkach nie zapomina długo po powrocie do domu.",
  "Układa fakty w porządku, zanim padnie pierwsza konkluzja. Wyłapuje każdą dziurę w planie, ale równie surowo ocenia własne pomyłki.",
  "Szuka miary i wyczucia nawet pośród nerwów. Wymuszanie decyzji na gorąco wywołuje tu opór — potrzebuje chwili na zważenie obu racji.",
  "Wyłapuje to, czego nikt nie powiedział wprost. Jedna wykryta półprawda potrafi zamknąć zaufanie na długo.",
  "Rzuca myśli szeroko i otwarcie, gubiąc cierpliwość przy drobnym druku. Czepianie się pojedynczego słowa odbiera tu cały rozmach rozmowy.",
  "Najpierw ma plan i policzone koszty, dopiero potem zabiera głos. Rozmowa bez żadnego wniosku męczy już po pięciu minutach.",
  "Myśli po swojemu i często jest o krok przed rozmówcą. Gotowa teza narzucona z góry ucina dyskusję, zanim padnie pytanie.",
  "Mówi obrazami i potrzebuje czasu, żeby nazwać to, co czuje. Szorstki ton w chwili zmęczenia kończy rozmowę długim milczeniem."
];
  const MARS_12 = [
  {
    "m": "Działa impulsywnie. W kryzysie przejmuje inicjatywę, wybucha nagle i równie szybko wraca do rozmowy, zapominając o sprawie.",
    "f": "Działa impulsywnie. W kryzysie przejmuje inicjatywę, wybucha nagle i równie szybko wraca do rozmowy, zapominając o sprawie."
  },
  {
    "m": "Rozpędza się powoli. Raz obrany cel dowozi jednak uparcie do końca, a przekroczenie granic pamięta długo.",
    "f": "Rozpędza się powoli. Raz obrany cel dowozi jednak uparcie do końca, a przekroczenie granic pamięta długo."
  },
  {
    "m": "Ciągnie kilka wątków równolegle, rozładowując złość ostrą wymianą zdań. Po godzinie złość mija i myśli już o czymś innym.",
    "f": "Ciągnie kilka wątków równolegle, rozładowując złość ostrą wymianą zdań. Po godzinie złość mija i myśli już o czymś innym."
  },
  {
    "m": "Rzadko uderza otwarcie. Swojego domu i bliskich broni zawzięcie, lecz pod presją ucieka w wymowną ciszę albo rzuca coś mimochodem.",
    "f": "Rzadko uderza otwarcie. Swojego domu i bliskich broni zawzięcie, lecz pod presją ucieka w wymowną ciszę albo rzuca coś mimochodem."
  },
  {
    "m": "Działa z rozmachem, dumą i mocą. Zaatakowany broni swojej godności, a złość stygnie natychmiast, gdy podkreślisz, ile dla Ciebie znaczy.",
    "f": "Działa z rozmachem, dumą i mocą. Zaatakowana broni swojej godności, a złość stygnie natychmiast, gdy podkreślisz, ile dla Ciebie znaczy."
  },
  {
    "m": "Problem rozkłada na listę małych zadań. W stresie staje się kąśliwy i czepialski, aż do czasu, gdy odzyska kontrolę.",
    "f": "Problem rozkłada na listę małych zadań. W stresie staje się kąśliwa i czepialska, aż do czasu, gdy odzyska kontrolę."
  },
  {
    "m": "Zanim wykona ruch, bada nastrój i szuka równowagi. Unika wrzasku, wybiera spokojną rozmowę, lecz zwykłe chamstwo zamyka go na amen.",
    "f": "Zanim wykona ruch, bada nastrój i szuka równowagi. Unika wrzasku, wybiera spokojną rozmowę, lecz zwykłe chamstwo zamyka ją na amen."
  },
  {
    "m": "Pracuje po cichu i na pełnych obrotach. Gniew kumuluje w sobie i nie wybucha od razu. Wyprowadzony z równowagi bywa przykry dla otoczenia.",
    "f": "Pracuje po cichu i na pełnych obrotach. Gniew kumuluje w sobie i nie wybucha od razu. Wyprowadzona z równowagi bywa przykra dla otoczenia."
  },
  {
    "m": "Pakuje torbę i rusza w nieznane bez ociągania. Kiedy napięcie rośnie, pomaga trening, długi spacer albo wyjście z domu.",
    "f": "Pakuje torbę i rusza w nieznane bez ociągania. Kiedy napięcie rośnie, pomaga trening, długi spacer albo wyjście z domu."
  },
  {
    "m": "Idzie po swoje miarowym krokiem i nie zawraca po pierwszym potknięciu. Gdy mu ciężko, rzuca się w wir pracy i ma problem z odpoczywaniem.",
    "f": "Idzie po swoje miarowym krokiem i nie zawraca po pierwszym potknięciu. Gdy jej ciężko, rzuca się w wir pracy i ma problem z odpoczywaniem."
  },
  {
    "m": "Często reaguje inaczej, niż wszyscy się spodziewają. Na próby nacisku odpowiada chłodnym dystansem i wraca dopiero wtedy, gdy przestaje się go do tego zmuszać.",
    "f": "Często reaguje inaczej, niż wszyscy się spodziewają. Na próby nacisku odpowiada chłodnym dystansem i wraca dopiero wtedy, gdy przestaje się ją do tego zmuszać."
  },
  {
    "m": "Działa intuicyjnie, często na przekór otoczeniu, które uważa to za nieracjonalne. Prawdziwa sprawczość budzi się po odrzuceniu społecznych oczekiwań.",
    "f": "Działa intuicyjnie, często na przekór otoczeniu, które uważa to za nieracjonalne. Prawdziwa sprawczość budzi się po odrzuceniu społecznych oczekiwań."
  }
  ];
  const VENUS_12 = [
  {
    "m": "Uczucie okazuje śmiało i bez ceregieli. Przewidywalność i rutyna potrafią gasić zapał.",
    "f": "Uczucie okazuje śmiało i bez ceregieli. Przewidywalność i rutyna potrafią gasić zapał."
  },
  {
    "m": "Bliskość buduje spokojem, zmysłowością i brakiem pośpiechu. Rozkosz rozłożona na raty sprzyja intensywności doznań.",
    "f": "Bliskość buduje spokojem, zmysłowością i brakiem pośpiechu. Rozkosz rozłożona na raty sprzyja intensywności doznań."
  },
  {
    "m": "Zakochuje się w rozmowie: dowcip, szybka riposta i krótka wiadomość w środku dnia działają mocniej niż komplementy. Sztywna powaga gasi ciekawość szybciej niż sprzeczka.",
    "f": "Zakochuje się w rozmowie: dowcip, szybka riposta i krótka wiadomość w środku dnia działają mocniej niż komplementy. Sztywna powaga gasi ciekawość szybciej niż sprzeczka."
  },
  {
    "m": "Potrzebuje bezpiecznego domu z dala od cudzych spojrzeń. Drwina z emocjonalnej natury potrafi przekreślić długie starania.",
    "f": "Potrzebuje bezpiecznego domu z dala od cudzych spojrzeń. Drwina z emocjonalnej natury potrafi przekreślić długie starania."
  },
  {
    "m": "Lubi czuć się w centrum uwagi. Okazany podziw i kilka przemyślanych komplementów otwierają drogę do jego namiętnego, ognistego temperamentu.",
    "f": "Lubi czuć się w centrum uwagi. Okazany podziw i kilka przemyślanych komplementów otwierają drogę do jej namiętnego, ognistego temperamentu."
  },
  {
    "m": "Uczucie okazuje czynem, pamięcią o drobiazgach i szczerym oddaniem. Puste obietnice oraz bałagan wokół gaszą ochotę na zbliżenie.",
    "f": "Uczucie okazuje czynem, pamięcią o drobiazgach i szczerym oddaniem. Puste obietnice oraz bałagan wokół gaszą ochotę na zbliżenie."
  },
  {
    "m": "Szuka taktu, ładu i kultury w każdym wspólnym wyjściu. Krzyk i prostackie zachowanie gaszą pożądanie szybciej niż sam powód kłótni.",
    "f": "Szuka taktu, ładu i kultury w każdym wspólnym wyjściu. Krzyk i prostackie zachowanie gaszą pożądanie szybciej niż sam powód kłótni."
  },
  {
    "m": "Chce wyłączności, szczerego spojrzenia i bliskości bez uników. Intensywność pragnień otwiera się tylko przy całkowitej szczerości.",
    "f": "Chce wyłączności, szczerego spojrzenia i bliskości bez uników. Intensywność pragnień otwiera się tylko przy całkowitej szczerości."
  },
  {
    "m": "Łączy czułość ze śmiechem, podróżami i wspólną ciekawością świata. Zazdrość i pilnowanie zegarka od razu wywołują odruch ucieczki.",
    "f": "Łączy czułość ze śmiechem, podróżami i wspólną ciekawością świata. Zazdrość i pilnowanie zegarka od razu wywołują odruch ucieczki."
  },
  {
    "m": "Przywiązanie okazuje lojalnością, spokojem i wsparciem w cięższych chwilach. Lekkomyślne traktowanie wspólnych planów szybko podkopuje zaufanie.",
    "f": "Przywiązanie okazuje lojalnością, spokojem i wsparciem w cięższych chwilach. Lekkomyślne traktowanie wspólnych planów szybko podkopuje zaufanie."
  },
  {
    "m": "W miłości szuka wspólnej myśli, swobody i rozmowy bez cenzury. Narzucona rola i wymuszone wyznania mrożą bliskość natychmiast.",
    "f": "W miłości szuka wspólnej myśli, swobody i rozmowy bez cenzury. Narzucona rola i wymuszone wyznania mrożą bliskość natychmiast."
  },
  {
    "m": "Buduje bliskość nastrojem, łagodnością i głębokim połączeniem dusz. Chłodny pragmatyzm bez odrobiny czułości szybko gasi pragnienie.",
    "f": "Buduje bliskość nastrojem, łagodnością i głębokim połączeniem dusz. Chłodny pragmatyzm bez odrobiny czułości szybko gasi pragnienie."
  }
  ];

  const pick12 = (arr, idx, g) => { const v = arr[idx]; return typeof v === 'string' ? v : (v && (v[g] || v.m || v.f)) || ''; };

  function pairBridge(dos, key, sameMsg, mixMsg) {
    const pA = dos.posA[key], pB = dos.posB[key];
    const asp = (dos.fullAspects || []).find((a) => a.bA.key === key && a.bB.key === key);
    const orbWord = asp ? (asp.orb <= 1.5 ? 'bardzo ścisły' : (asp.orb <= 3.5 ? 'wyraźny' : 'lekki')) : '';
    const hit = asp ? ` Między Wami pracuje dodatkowo ${orbWord} ${asp.name.toLowerCase()}.` : '';
    if (pA.element === pB.element) return `${sameMsg}${hit}`;
    return `${mixMsg}${hit}`;
  }

  function buildOneToOneData(d, dos) {
    const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
    const gA = M ? M.inferGender(d.nameA, d.genderA) : (d.genderA || 'f');
    const gB = M ? M.inferGender(d.nameB, d.genderB) : (d.genderB || 'm');
    const pairWord = (g1, g2) => (g1 === 'f' && g2 === 'f') ? 'obie' : ((g1 === 'm' && g2 === 'm') ? 'obaj' : 'oboje');
    const both = pairWord(gA, gB);
    const mA = dos.posA.mercury, mB = dos.posB.mercury;
    const rA = dos.posA.mars, rB = dos.posB.mars;
    const vA = dos.posA.venus, vB = dos.posB.venus;

    return [
      {
        glyph: '☿',
        title: 'Rozmowa i temperatura sporu',
        signA: mA.name,
        signB: mB.name,
        textA: pick12(MERC_12, mA.idx, gA),
        textB: pick12(MERC_12, mB.idx, gB),
        bridge: pairBridge(
          dos,
          'mercury',
          `Zgodny żywioł (${mA.element}) skraca drogę do porozumienia: ${both} wyłapujecie sens w pół zdania i rzadko gubicie główną myśl.`,
          `Odmienne tempa myślenia (${mA.element} i ${mB.element}) wymagają prostej dyscypliny: zostawcie pięć sekund pauzy przed odpowiedzią zamiast przerywać sobie w pół słowa.`
        )
      },
      {
        glyph: '♂',
        title: 'Impuls działania i granica gniewu',
        signA: rA.name,
        signB: rB.name,
        textA: pick12(MARS_12, rA.idx, gA),
        textB: pick12(MARS_12, rB.idx, gB),
        bridge: pairBridge(
          dos,
          'mars',
          `Zbliżony zapłon (${rA.element}) daje Wam siłę do dużych kroków, dopóki ${both} umiecie odłożyć broń, gdy rośnie napięcie.`,
          `Kontrast żywiołów (${rA.element} i ${rB.element}) układa naturalny podział zadań: jedno przyspiesza rozruch, drugie pilnuje tchu na długim dystansie.`
        )
      },
      {
        glyph: '♀',
        title: 'Czułość i prywatny kod bliskości',
        signA: vA.name,
        signB: vB.name,
        textA: pick12(VENUS_12, vA.idx, gA),
        textB: pick12(VENUS_12, vB.idx, gB),
        bridge: pairBridge(
          dos,
          'venus',
          `Ten sam żywioł Wenus (${vA.element}) sprawia, że gesty bliskości są od razu czytelne i nie wymagają ciągłego tłumaczenia intencji.`,
          `Odmienne języki czułości (${vA.element} i ${vB.element}) proszą o jasną umowę: nazwijcie wprost, jaki drobiazg w ciągu tygodnia naprawdę daje Wam ciepło.`
        )
      }
    ];
  }

  window.__SYN_ONE_TO_ONE_DATA__ = { buildOneToOneData };
})();

// 6. Codzienne zycie pary: finanse, mieszkanie, wspolpraca + 5 pytan
(function () {
  'use strict';

  function buildMaturityLesson(d, dos) {
    return window.__SYNASTRY_FREE_TEXTS__ ? window.__SYNASTRY_FREE_TEXTS__.buildMaturityLesson(d, dos) : { title: '', body: '', meta: '' };
  }

  function resolveLifePair(d, M) {
    const gA = M ? M.inferGender(d.nameA, d.genderA) : (d.genderA || 'f');
    const gB = M ? M.inferGender(d.nameB, d.genderB) : (d.genderB || 'm');
    const sameG = gA === gB;
    const hasNames = d.nameA && d.nameB && d.nameA !== 'Ona' && d.nameB !== 'On' && d.nameA !== 'Osoba A' && d.nameB !== 'Osoba B';
    const role = (g, isFirstSame) => {
      if (isFirstSame) return { nom: 'pierwsza osoba', gen: 'pierwszej osoby', ins: 'pierwszą osobą' };
      return g === 'f' ? { nom: 'partnerka', gen: 'partnerki', ins: 'partnerką' } : { nom: 'partner', gen: 'partnera', ins: 'partnerem' };
    };
    const make = (name, g, isFirstSame) => hasNames ? {
      nom: name,
      gen: M ? M.inflectName(name, g).gen : name,
      ins: M ? M.inflectName(name, g).ins : name
    } : role(g, isFirstSame);
    const a = make(d.nameA, gA, false), b = make(d.nameB, gB, sameG && !hasNames);
    const both = (gA === 'f' && gB === 'f') ? 'obie' : ((gA === 'm' && gB === 'm') ? 'obaj' : 'oboje');
    const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
    const pick = (elA, elB) => {
      const pair = [elA, elB].sort();
      const key = pair[0] + '+' + pair[1];
      const aFirst = elA === pair[0];
      return { key, lead: aFirst ? a : b, follow: aFirst ? b : a, both, bothCap: cap(both), cap };
    };
    return { a, b, both, bothCap: cap(both), cap, pick };
  }

  const LIFE_MONEY_PROSE = {
    'Ogień+Ogień': (p) => `${p.bothCap} płacicie chętnie za przeżycie i dobry stół, a arkusze z wydatkami szybko Was nużą. Osobne kieszonkowe przy jednym wspólnym rachunku na dom ucina tarcia przy kasie.`,
    'Ziemia+Ziemia': () => `Spokój budują tu konkretna rezerwa, porządna rzecz na lata i brak długów na karcie. Kiedy fundusz awaryjny jest pełny, zostawcie też osobną pulę na przyjemności bez skrupulatnego przeliczania.`,
    'Powietrze+Powietrze': () => `Środki krążą u Was między biletami, książkami i nagłymi wyjazdami. Jedna krótka rozmowa na początku miesiąca porządkuje wspólny cel lepiej niż śledzenie każdego paragonu.`,
    'Woda+Woda': () => `Stan konta natychmiast odbija się na atmosferze w domu, dlatego niepewność finansowa potrafi zepsuć cały wieczór. Automatyczny przelew na bezpieczną rezerwę daje Wam lekkość na co dzień.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} podejmuje decyzję zakupową w mgnieniu oka, a ${p.follow.nom} dopisuje kolejne wyjścia i podróże. Własne pule obok wspólnego konta na opłaty chronią przed nerwowością pod koniec miesiąca.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} stawia na rozmach i gest, podczas gdy ${p.follow.nom} najpierw pilnuje dachu nad głową. Jasny podział między rezerwą a budżetem na przyjemności gasi lęk o jutro.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} wybiera sercem i impulsem, kiedy ${p.follow.nom} sprawdza koszty utrzymania na pięć lat do przodu. Stała rata na mieszkanie i osobna kwota na spontaniczność godzą oba podejścia.`,
    'Powietrze+Woda': (p) => `Dla ${p.lead.gen} pieniądze oznaczają ruch i wolny wybór, a dla ${p.follow.gen} spokojną noc bez zmartwień. Gdy rachunki schodzą pierwszego dnia miesiąca, znika podejrzliwość przy drobnych wydatkach.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} traktuje portfel swobodnie i płaci za wygodę, a ${p.follow.nom} pilnuje terminów i zapasu gotówki. Ustalona kwota progowa, od której pytacie się o zdanie, utrzymuje zaufanie.`,
    'Woda+Ziemia': (p) => `${p.bothCap} szanujecie stabilny grunt i rzadko ulegacie chwilowym pokusom. Pilnujcie tylko, by ostrożność nie zamieniła randek w ciągłe odkładanie radości na później.`
  };

  const LIFE_HOME_PROSE = {
    'Ogień+Ogień': () => `W czterech ścianach temperatura podnosi się błyskawicznie, ale równie szybko rozbraja ją wspólny śmiech. Po pracy lepiej robi Wam ruch na mieście niż krążenie bez celu po pokoju.`,
    'Ziemia+Ziemia': () => `Mieszkanie stanowi solidną twierdzę: ciepły stół, cisza w nocy i znajomy ład. Wychodźcie czasem między ludzi, zanim wygoda zamknie Was w zbyt ciasnym kręgu przyzwyczajeń.`,
    'Powietrze+Powietrze': () => `Lubicie otwarte okna, gości przy stole i długie dyskusje po północy. Zarezerwujcie choć jeden wieczór bez telefonów i obcych twarzy, żeby naprawdę usłyszeć siebie nawzajem.`,
    'Woda+Woda': () => `Każde z Was czyta nastrój od progu, zanim jeszcze padnie pierwsze zdanie. Mówcie od razu otwarcie, czy potrzebujecie objęć, czy kwadransa samotności w drugim pokoju.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} wnosi energię do działania, a ${p.follow.nom} zasypuje pokój dziesięcioma pomysłami naraz. W dni dużego zmęczenia pół godziny osobno chroni przed niepotrzebnym ukłuciem.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} zrzuca napięcie w ruchu i mocnym słowie, gdy ${p.follow.nom} potrzebuje łagodnego wejścia po całym dniu. Krótki oddech po powrocie z pracy ocala niejeden wieczór.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} dusi się przy identycznych wieczorach z rzędu, natomiast ${p.follow.nom} odpoczywa przy porządku i spokojnym planie. Uszanowanie tego podziału sprawia, że wspólne wyjścia smakują dwa razy mocniej.`,
    'Powietrze+Woda': (p) => `Już od drzwi ${p.lead.nom} relacjonuje pół dnia, podczas gdy ${p.follow.nom} musi najpierw zrzucić miejski hałas. Chwila na szklankę wody i przebranie otwiera później dobrą rozmowę.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} przekłada plany i wpuszcza świeży zamęt, a ${p.follow.nom} łapie spokój dopiero przy czystym stole w kuchni. Odmienny rytm weekendu służy Wam dopóty, dopóki nikt nie narzuca swojego tempa siłą.`,
    'Woda+Ziemia': (p) => `${p.bothCap} strzeżecie prywatności przed światem i tworzycie ciche zaplecze. Uważajcie jedynie, by niewypowiedziany żal nie narastał wieczorami w ciszy.`
  };

  const LIFE_WORK_PROSE = {
    'Ogień+Ogień': (p) => `${p.bothCap} rzucacie się na wyzwanie od pierwszej minuty, łatwo jednak zacząć rywalizować o kierownicę. Gdy jedno bierze strategię, a drugie tempo wykonania, robota pali się w rękach.`,
    'Ziemia+Ziemia': () => `Pracujecie równo, rzetelnie i bez fuszerki od szkicu aż po finał. Pozwalajcie sobie raz na jakiś czas na odważniejszy skok, by ostrożność nie zamroziła najlepszej okazji.`,
    'Powietrze+Powietrze': () => `Macie mnóstwo trafnych pomysłów i szybkich rozwiązań. Największy zysk dają trzy twarde terminy zapisane na papierze, żeby błyskotliwe pomysły wyszły poza etap rozmów.`,
    'Woda+Woda': () => `Świetnie sprawdzacie się tam, gdzie liczy się wyczucie ludzi i sens zadania, za to bezduszna gonitwa za słupkami wyczerpuje szybko. Jasny podział ról zdejmuje poczucie krzywdy, kto dźwiga więcej.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} daje odważny impuls startowy, a ${p.follow.nom} otwiera kontakty i podsuwa świeże warianty. Żeby zapał nie wyparował w połowie drogi, w każdy piątek sprawdzajcie jeden dowieziony efekt.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} idzie naprzód bez wahania, gdy ${p.follow.nom} bezbłędnie wyczuwa ukryte zamiary ludzi. Spokojna narada bez unoszenia głosu zamienia ten kontrast w bardzo skuteczny tandem.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} otwiera nowe możliwości i przyspiesza decyzje, a ${p.follow.nom} spina budżet, umowy i kalendarz. Dopóki szanujecie wzajemne kompetencje, żadne z Was nie ciągnie wozu w pojedynkę.`,
    'Powietrze+Woda': (p) => `${p.cap(p.lead.nom)} układa argumenty i negocjuje z ludźmi, podczas gdy ${p.follow.nom} wychwytuje niuanse oraz nastroje po drugiej stronie stołu. Twardy termin oddania zadań chroni przed rozmyciem odpowiedzialności.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} wyszukuje nowe ścieżki i sojuszników, a ${p.follow.nom} stawia solidny fundament i dopina szczegóły. Krótka odprawa raz w tygodniu trzyma kurs równo.`,
    'Woda+Ziemia': () => `Budujecie po cichu, cierpliwie i z dbałością o jakość, bez zbędnego rozgłosu. Pamiętajcie docenić zamknięty etap, zanim weźmiecie na barki kolejne wielkie zadanie.`
  };

  function buildLifeDomains(d, dos, houseHits) {
    const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
    const lp = resolveLifePair(d, M);
    const has = (num) => (houseHits || []).some((h) => h.house === num);

    const mp = lp.pick(dos.posA.venus.element, dos.posB.venus.element);
    let money = LIFE_MONEY_PROSE[mp.key](mp);
    if (has(2) || has(8)) money += ' Mocny 2. lub 8. dom wyraźnie podkreśla, że wspólny majątek i zaufanie przy finansach są tu ważnym testem dojrzałości.';

    const hp = lp.pick(dos.posA.moon.element, dos.posB.moon.element);
    let home = LIFE_HOME_PROSE[hp.key](hp);
    if (has(4)) home += ' Silnie obsadzony 4. dom przenosi ciężar rozmów prosto pod własny dach — to tu rozstrzyga się klimat całego związku.';

    const wp = lp.pick(dos.posA.mars.element, dos.posB.mars.element);
    let work = LIFE_WORK_PROSE[wp.key](wp);
    if (has(10) || has(6)) work += ' Aktywny 6. lub 10. dom wyraźnie sprzyja wspólnym przedsięwzięciom, logistyce i budowaniu silnej pozycji razem.';

    const homeH = [has(4) ? '4.' : '', has(6) ? '6.' : ''].filter(Boolean).join('/');
    return [
      {
        title: 'Portfel, rezerwa i styl wydawania',
        tag: 'WENUS • SATURN' + (has(2) ? ' • 2. DOM' : has(8) ? ' • 8. DOM' : ''),
        meta: `♀ ${d.nameA}: ${dos.posA.venus.name} (♄ ${dos.posA.saturn.name}) • ♀ ${d.nameB}: ${dos.posB.venus.name} (♄ ${dos.posB.saturn.name})`,
        body: money
      },
      {
        title: 'Domowy azyl i odpoczynek po pracy',
        tag: 'KSIĘŻYCE' + (homeH ? ` • ${homeH} DOM` : ''),
        meta: `☽ ${d.nameA}: ${dos.posA.moon.name} • ☽ ${d.nameB}: ${dos.posB.moon.name}`,
        body: home
      },
      {
        title: 'Wspólna inicjatywa i podział zadań',
        tag: 'MARS • MERKURY' + (has(10) ? ' • 10. DOM' : has(3) ? ' • 3. DOM' : ''),
        meta: `♂ ${d.nameA}: ${dos.posA.mars.name} (☿ ${dos.posA.mercury.name}) • ♂ ${d.nameB}: ${dos.posB.mars.name} (☿ ${dos.posB.mercury.name})`,
        body: work
      }
    ];
  }

  function buildFiveQuestions(d, dos) {
    const out = [], seen = new Set(), add = (id, tag, q) => { if (!seen.has(id) && out.length < 5) { seen.add(id); out.push({ tag, q }); } };
    const moonTense = (dos.fullAspects || []).some((a) => a.bA.key === 'moon' && a.bB.key === 'moon' && (a.tone === 'friction' || a.tone === 'polar'));
    if (moonTense || d.syn.security < 58) add('moon', 'PRÓG DOMU I EMOCJE', 'Po ciężkim dniu czego naprawdę potrzebujesz w pierwszej chwili za drzwiami — dwudziestu minut ciszy, uścisku bez rad czy krótkiej wymiany zdań od razu?');
    if (dos.obsessionFinal >= 68 || (dos.tabooAspects && dos.tabooAspects.length > 0)) add('taboo', 'GRANICE I JAWNOŚĆ', 'Jakie jedno moje przemilczenie albo zachowanie najszybciej budzi w Tobie nieufność — i jaki prosty gest gasi ten niepokój natychmiast?');
    if (d.syn.friction >= 55) add('fric', 'BEZPIECZNIK W SPORZE', 'Na jakie krótkie słowo albo gest zatrzymujemy rozmowę na kwadrans, zanim gniew podyktuje nam o dwa zdania za dużo?');
    if (dos.commFinal <= 55 || dos.posA.mercury.element !== dos.posB.mercury.element) add('comm', 'KOD ROZMOWY', 'Kiedy opowiadasz o trudnej sprawie, po czym mam poznać, czy potrzebujesz tylko uważnego wysłuchania, czy gotowego planu wyjścia?');
    if (dos.saturnFinal < 60) add('sat_low', 'CIĘŻAR OBOWIĄZKÓW', 'W której domowej sprawie masz wrażenie, że niesiesz ponad połowę ciężaru — i co dokładnie mam przejąć na stałe od tego tygodnia?');
    else add('sat_hi', 'WIERNOŚĆ I ODDECH', 'Który nasz stały rytuał daje Ci najwięcej oparcia, a co zmienimy w tym miesiącu, żeby życie nie sprowadziło się do samego grafiku?');
    if (dos.posA.venus.element !== dos.posB.venus.element) add('ven', 'JĘZYK CZUŁOŚCI', 'Jaki mały, konkretny gest w środku tygodnia od razu pokazuje Ci moją bliskość i troskę, a nie odruch z przyzwyczajenia?');
    add('money', 'PIENIĄDZE I PRIORYTETY', 'Na co nigdy nie chcemy żałować wspólnych środków ani wolnego czasu, nawet gdy trafi się chudszy miesiąc?');
    add('proud', 'LOJALNOŚĆ NA ZEWNĄTRZ', 'Kiedy przy znajomych lub rodzinie czujesz moje pełne oparcie, a kiedy brakuje Ci mojego wsparcia?');
    return out;
  }

  const oneToOne = (typeof window !== 'undefined' && window.__SYN_ONE_TO_ONE_DATA__) || {};
  window.__SYN_EXPAND_LIFE_DATA__ = {
    buildMaturityLesson,
    buildOneToOneData: oneToOne.buildOneToOneData || (() => []),
    buildLifeDomains,
    buildFiveQuestions
  };
})();

// 7. Rozszerzony modul Saturna i Wezlow Ksiezycowych (Rozdzial VI)
(function () {
  'use strict';
  const NODE_AXES_12 = [
  {
    "northSign": "Baran",
    "southSign": "Waga",
    "southTrap": "Wycofywanie własnego zdania pod pretekstem zgody, aż pod spodem narasta ciche zgorzknienie.",
    "northGrowth": "Nazwanie własnej potrzeby wprost tu i teraz, zanim zdecyduje za Ciebie przypadek."
  },
  {
    "northSign": "Byk",
    "southSign": "Skorpion",
    "southTrap": "Wietrzenie podstępu pod każdym zdaniem i sprawdzanie wierności przez napięcie.",
    "northGrowth": "Trzymanie się faktów, ciepły dotyk i zwykły dzień bez ciągłego egzaminowania partnera."
  },
  {
    "northSign": "Bliźnięta",
    "southSign": "Strzelec",
    "southTrap": "Rzucanie gotowych kazań zamiast sprawdzenia, jak partner naprawdę widzi sprawę.",
    "northGrowth": "Uważność w żywej rozmowie i krótkie pytania zadawane bez poczucia wyższości."
  },
  {
    "northSign": "Rak",
    "southSign": "Koziorożec",
    "southTrap": "Zamykanie serca w chłodnym grafiku obowiązków, gdzie na czułość nigdy nie starcza czasu.",
    "northGrowth": "Okazanie miękkości przy stole i proszenie o bliskość w zwykły, zmęczony wieczór."
  },
  {
    "northSign": "Lew",
    "southSign": "Wodnik",
    "southTrap": "Chowanie się za chłodnym dystansem towarzystwa, kiedy trzeba okazać serce jednej bliskiej osobie.",
    "northGrowth": "Odwaga własnego wyboru, szczodrego gestu i otwartej dumy z tego, co budujecie."
  },
  {
    "northSign": "Panna",
    "southSign": "Ryby",
    "southTrap": "Odwracanie wzroku od drobnych długów i obietnic z nadzieją, że chaos rozwieje się sam.",
    "northGrowth": "Uczciwy podział spraw na jutro i realne odciążenie partnera zamiast mglistych deklaracji."
  },
  {
    "northSign": "Waga",
    "southSign": "Baran",
    "southTrap": "Działanie na własną rękę i traktowanie różnicy zdań za zamach na swobodę.",
    "northGrowth": "Umiejętność dogadywania się i liczenia ze zdaniem partnera."
  },
  {
    "northSign": "Skorpion",
    "southSign": "Byk",
    "southTrap": "Kurczowe pilnowanie starego układu rzeczy, nawet gdy więź dawno domaga się prawdy.",
    "northGrowth": "Głębokie zaufanie bez muru obronnego, w którym nawet twarde wyznanie umacnia lojalność."
  },
  {
    "northSign": "Strzelec",
    "southSign": "Bliźnięta",
    "southTrap": "Rozbijanie uwagi na dziesięć drobnych wątków bez domknięcia jednej ważnej decyzji.",
    "northGrowth": "Wspólne planowanie na rok do przodu zamiast sporów o drobiazgi."
  },
  {
    "northSign": "Koziorożec",
    "southSign": "Rak",
    "southTrap": "Czekanie na bezsłowną opiekę zamiast wzięcia odpowiedzialności za własne granice.",
    "northGrowth": "Jasne reguły, dotrzymane słowo i oparcie odporne na chwilowe skoki nastroju."
  },
  {
    "northSign": "Wodnik",
    "southSign": "Lew",
    "southTrap": "Ciągłe dopominanie się o oklaski i branie odmiennego gustu za osobisty przytyk.",
    "northGrowth": "Równa przyjaźń i szacunek dla prywatnej przestrzeni każdego z Was."
  },
  {
    "northSign": "Ryby",
    "southSign": "Panna",
    "southTrap": "Wytykanie każdej drobnej skazy zamiast dostrzeżenia ludzkiego zmęczenia pod spodem.",
    "northGrowth": "Ciepła wyrozumiałość, odpuszczenie nadmiernej kontroli i wiara w dobrą wolę partnera."
  }
];
  const SATURN_SIGNS_12 = [
  {
    "trustStyle": "Wierność potwierdza odważnym ruchem w trudnym momencie, choć z początku pilnuje własnej niezależności.",
    "fearInLove": "Boi się utraty sprawczości i narzuconego cudzego tempa."
  },
  {
    "trustStyle": "Ufa powoli, lecz raz złożoną obietnicę i wspólne zobowiązania traktuje z pełnym ciężarem.",
    "fearInLove": "Źle znosi huśtawkę finansową oraz psucie spokojnego wieczoru bez zapowiedzi."
  },
  {
    "trustStyle": "Lojalność sprawdza przez zgodność słów z faktami i gotowość do trzeźwej rozmowy.",
    "fearInLove": "Męczą tu półsłówka oraz uniki w chwili, gdy trzeba nazwać problem po imieniu."
  },
  {
    "trustStyle": "Oddanie wyraża troską o bezpieczny dom i chronieniem najbliższych przed światem.",
    "fearInLove": "Pod twardą rezerwą kryje wielką wrażliwość na chłód, szyderstwo i odrzucenie."
  },
  {
    "trustStyle": "Po wyborze staje za ukochaną osobą murem i otwarcie broni godności Waszego domu.",
    "fearInLove": "Dotkliwie rani tu obojętność oraz sytuacje, w których włożony wysiłek znika bez śladu."
  },
  {
    "trustStyle": "Zaufanie buduje stałą rzetelnością, naprawianiem usterek i pamięcią o konkretach.",
    "fearInLove": "Obawia się bałaganu w słowach i lekkomyślności, która zwala cały ciężar na barki partnera."
  },
  {
    "trustStyle": "Relację traktuje poważnie: ceni równy układ, jasne zasady, takt i uczciwe ustalenia.",
    "fearInLove": "Odpychają tu wrzask, szantaż emocjami i stawianie przed faktem dokonanym."
  },
  {
    "trustStyle": "Gdy już otworzy drzwi do zaufania, dochowuje wierności głęboko i nie ucieka przed kryzysem.",
    "fearInLove": "Błyskawicznie wyłapuje półprawdy oraz gry pozorów podkopujące wiarę w intencje."
  },
  {
    "trustStyle": "Więź buduje na wspólnym kierunku, zaufaniu w lojalność i swobodzie bez ciągłej kontroli.",
    "fearInLove": "Dusi się, gdy musi tłumaczyć się z każdej godziny i nie czuje zaufania na odległość."
  },
  {
    "trustStyle": "Najpewniejszym dowodem uczucia jest tu konsekwencja przez lata i dzielenie ciężaru w słabszym czasie.",
    "fearInLove": "Niepokoi tu lekkość wobec wspólnych zobowiązań oraz zmienianie zasad z tygodnia na tydzień."
  },
  {
    "trustStyle": "Lojalność wiąże z przyjaźnią i szacunkiem dla prywatności każdego z Was bez narzucania gotowej roli.",
    "fearInLove": "Zatrzaskuje się pod naciskiem zazdrości, zakazów i prób przerabiania charakteru na siłę."
  },
  {
    "trustStyle": "Wierność wyrasta tu z cichej empatii, wyrozumiałości i gotowości niesienia wsparcia bez rozgłosu.",
    "fearInLove": "Rani tu chłodny cynizm i bezlitosne rozliczanie gorszego dnia bez odrobiny łagodności."
  }
];

  function getSaturnPhase(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return 'Czas kształtowania własnych granic i dojrzałych wyborów';
    const [y, m, d] = dateStr.split('-').map(Number);
    const age = (Date.now() - Date.UTC(y, m - 1, d)) / (365.2425 * 86400000);
    if (age < 27.5) return 'Przed pierwszym Powrotem Saturna — szukanie własnego głosu ponad oczekiwaniami innych';
    if (age <= 30.8) return 'Faza pierwszego Powrotu Saturna — twarda próba priorytetów i trwałości obietnic';
    if (age < 43.0) return 'Umacnianie własnego fundamentu oraz porządkowanie lekcji z wczesnych zobowiązań';
    if (age <= 46.0) return 'Opozycja połowy cyklu Saturna — przegląd więzi, które naprawdę dają oparcie na przyszłość';
    if (age < 57.5) return 'Dojrzałe zobowiązania i spokojna ochrona własnych granic';
    if (age <= 60.8) return 'Drugi Powrót Saturna — bilans wierności i świadomy wybór spokoju ponad hałasem';
    return 'Późny etap cyklu Saturna — cicha lojalność oraz jasne zasady ważniejsze niż pozory';
  }

  function buildExpandedMilestones(d, dos) {
    const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
    const gA = M ? M.inferGender(d.nameA, d.genderA) : (d.genderA || 'f');
    const gB = M ? M.inferGender(d.nameB, d.genderB) : (d.genderB || 'm');
    const both = M ? M.pairBoth(gA, gB) : 'oboje';
    const satA = dos.posA.saturn, satB = dos.posB.saturn;
    const score = dos.saturnFinal, chem = d.syn.chemistry, sec = d.syn.security;
    const earthWater = ['Ziemia', 'Woda'];
    const stableMix = earthWater.includes(satA.element) && earthWater.includes(satB.element);

    const y1 = score >= 68
      ? `Pierwszy rok płynie bez ciągłego sprawdzania swojej pozycji — gdy opada startowa gorączka, zaufanie nie słabnie, choć łatwo zsunąć się za wcześnie w układ cichych współlokatorów. ${chem >= 72 ? 'Przy tak wysokim temperamencie uważajcie jedynie, by ze zmęczenia nie strzelać ostrymi uwagami dla samego rozładowania napięcia.' : 'Pilnujcie osobnych wieczorów poza grafikiem obowiązków, aby bliskość nie zmieniła się w czystą administrację.'}`
      : `Pierwszy rok szybko odsłania różnice tempa i granic pod wspólnym dachem. Zamiast połykać drobne zgrzyty dla pozornego spokoju, ustalcie zasady wydatków i czasu wolnego od razu, zanim rozjadą się oczekiwania.`;

    const y3 = stableMix
      ? `Saturn w znakach ${satA.gen} oraz ${satB.gen} sprzyja konkretnym decyzjom o mieszkaniu, wspólnym majątku i rezerwie finansowej bez nerwowego szarpania. ${sec >= 68 ? 'Nawet chudszy miesiąc w pracy nie kruszy tu zaufania, dopóki o pieniądzach mówicie otwarcie.' : 'Dzielcie obowiązki na bieżąco, żeby żadne z Was nie czuło, że dźwiga cały dom w pojedynkę.'}`
      : `Para Saturnów (${satA.name} i ${satB.name}) sprawdza, kto naprawdę pilnuje słowa, gdy wchodzą rachunki, obowiązki i zwykłe zmęczenie. Jeśli ${both} spiszecie proste reguły zamiast liczyć na domyślność, wyjdziecie z tej próby dużo mocniejsi.`;

    const y7 = dos.karmaHits >= 2
      ? `Ścisłe kontakty z osią Węzłów wskazują więź, która z czasem wyraźnie zmienia Wasze podejście do wierności i granic. Największym wyzwaniem po siedmiu latach przestaje być świat z zewnątrz — staje się nim niedopuszczenie, by przyzwyczajenie zgasiło wzajemną ciekawość.`
      : `Po siedmiu latach zostaje czysty bilans zwykłych dni: dotrzymywanie małych obietnic, szacunek przy zmęczeniu oraz pamięć o tym, żeby nie spychać bliskości na mityczne „później, jak skończymy robotę”.`;

    return [
      { tag: 'ROK 1 • PO PIERWSZYM OGNIU', body: y1 },
      { tag: 'ROK 3 • PRÓBA WSPÓLNEGO DOMU', body: y3 },
      { tag: 'ROK 7 • DOJRZAŁE PRZYMIERZE', body: y7 }
    ];
  }

  function buildNodeAxisContacts(d, dos, getSignName, getEl) {
    const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
    const norm = (x) => ((x % 360) + 360) % 360;
    const sep = (a, b) => { const df = Math.abs(norm(a) - norm(b)); return df > 180 ? 360 - df : df; };
    const JUPITER_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:-2px;" xmlns="http://www.w3.org/2000/svg"><g transform="translate(12,12)"><path d="M-5,-4 C-5,-8 1,-8 1,-4 C1,1 -5,1 -5,4 L7,4 M3,-4 L3,10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g></svg>';
    const bodyKeys = [
      { k: 'sun', l: 'Słońce', g: '☉' }, { k: 'moon', l: 'Księżyc', g: '☽' },
      { k: 'mercury', l: 'Merkury', g: '☿' }, { k: 'venus', l: 'Wenus', g: '♀' },
      { k: 'mars', l: 'Mars', g: '♂' }, { k: 'jupiter', l: 'Jowisz', g: JUPITER_SVG },
      { k: 'saturn', l: 'Saturn', g: '♄' }, { k: 'pluto', l: 'Pluton', g: '♇' }, { k: 'lilith', l: 'Lilith', g: '⚸' }
    ];
    const hits = [];
    const scan = (pOwner, nOwner, pPos, nPos) => {
      const nnLon = nPos.node.lon;
      bodyKeys.forEach((bk) => {
        const sp = sep(pPos[bk.k].lon, nnLon);
        const cand = [
          { orb: sp, sym: '☌', aspName: 'Koniunkcja', color: '#C9A96E', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Koniunkcja ☊', note: 'Mocny impuls popychający ku odważnej zmianie zamiast powielania starych schematów.' },
          { orb: Math.abs(sp - 180), sym: '☍', aspName: 'Opozycja', color: '#F59E0B', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Opozycja ☊', note: 'Natychmiastowe wrażenie dawnej znajomości; pilnujcie tylko, by nie osuwać się w stare nawyki obronne.' },
          { orb: Math.abs(sp - 120), sym: '△', aspName: 'Trygon', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Trygon ☊', note: 'Ciche wsparcie przy najważniejszych decyzjach — łatwiej wybrać wspólny kierunek.' },
          { orb: Math.abs(sp - 60), sym: '⚹', aspName: 'Sekstyl', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Sekstyl ☊', note: 'Dobra wola podczas trudnych decyzji; kolejne drobne kroki budują wzajemne zaufanie.' },
          { orb: Math.abs(sp - 90), sym: '□', aspName: 'Kwadratura', color: '#FB7185', nodeGlyph: '☊', nodeLabel: 'Oś Węzłów', type: 'Kwadratura ☊☋', note: 'Ostry punkt zwrotny wymuszający konkretną decyzję zamiast odkładania sprawy na święty nigdy.' }
        ];
        cand.forEach((c) => {
          if (c.orb <= 5.5) hits.push({ pOwner, nOwner, glyph: bk.g, pLabel: bk.l, pSign: pPos[bk.k].name, nSign: nPos.node.name, type: c.type, sym: c.sym, aspName: c.aspName, color: c.color, nodeGlyph: c.nodeGlyph, nodeLabel: c.nodeLabel, orb: c.orb, note: c.note });
        });
      });
    };
    scan(d.nameA, d.nameB, dos.posA, dos.posB);
    scan(d.nameB, d.nameA, dos.posB, dos.posA);
    hits.sort((a, b) => a.orb - b.orb);
    const nElA = getEl(dos.posA.node.name), nElB = getEl(dos.posB.node.name);
    const elGenA = M ? M.elemGen(nElA) : nElA, elGenB = M ? M.elemGen(nElB) : nElB;
    const fallback = `Brak ścisłych kontaktów planet z osią Węzłów — kierunek tej więzi wyznacza spotkanie żywiołu ${elGenA} z żywiołem ${elGenB} oraz Wasze świadome wybory.`;
    return { hits: hits.slice(0, 6), fallback };
  }

  function buildSaturnBalanceNote(d, dos) {
    const satHits = (dos.fullAspects || []).filter((a) => a.bA.key === 'saturn' || a.bB.key === 'saturn');
    const harm = satHits.filter((a) => a.tone === 'harmony' || a.tone === 'intense').length;
    const tense = satHits.filter((a) => a.tone === 'friction' || a.tone === 'polar').length;
    if (harm > 0 && tense === 0) return 'W siatce Saturna dominuje solidne oparcie — słowność i konsekwencja bez wysiłku podtrzymują zaufanie w cięższych tygodniach.';
    if (tense > harm) return 'W układzie Saturna zarysowuje się wyraźne tarcie wymagające cierpliwości, dlatego liczy się spokojny ton zamiast zamykania się w chłodzie.';
    if (harm > 0 && tense > 0) return 'Kontakty Saturna łączą głęboką lojalność z próbami granic; jasne zasady szybko rozbrajają chłód i nieufność.';
    return 'Brak ścisłych powiązań Saturna z planetami osobistymi daje dużo oddechu na starcie — trwałość zależy więc wprost od Waszej słowności i konsekwencji.';
  }

  window.__SYN_SATURN_NODES__ = { NODE_AXES_12, SATURN_SIGNS_12, getSaturnPhase, buildExpandedMilestones, buildNodeAxisContacts, buildSaturnBalanceNote };
})();
