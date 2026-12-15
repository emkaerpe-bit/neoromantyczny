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
    "compSun": [
      "Wasz związek domaga się odważnych decyzji i ciągłego zdobywania nowych szczytów. Kardynalna jakość Barana wskazuje silną potrzebę wspólnej ekspansji. Waszym powołaniem jest razem rzucać sobie świat do stóp.",
      "Wspólny kurs wyznaczają zmysłowość, spokój i konsekwencja, a nie górnolotne deklaracje bez pokrycia. Waszym powołaniem jest wspólne budowanie majątku i czerpanie z niego zmysłowych przyjemności.",
      "Wspólna bliskość opiera się na swobodnej komunikacji i wymianie myśli — pilnujcie tylko, by pielęgnować uczucie między Wami, a nie je intelektualizować. Świat wzywa Was do wspólnego poszerzania horyzontów.",
      "Najmocniejszym spoiwem jest potrzeba zbudowania domu i rodziny. Kultywowanie tych wartości w Waszym związku przyniesie Wam spełnienie.",
      "Waszym zadaniem jako pary jest kultywowanie wspólnej autoekspresji i dumy z tego, kim jesteście. Lwia energia dodaje Wam godności, czyniąc z Was niemalże królewską parę.",
      "Archetyp Panny uczy Was, że prawdziwa miłość wyraża się w trosce i drobnych gestach, które zamieniają codzienność w bezpieczną przystań.",
      "Stale szukacie równej miary: harmonii, taktu i uczciwego kompromisu bez dominacji. Świat wzywa Was do stworzenia związku opartego na sprawiedliwym podziale ról.",
      "Centrum Waszej więzi odrzuca grzeczne uniki — łatwiej przetrwacie trudną prawdę w oczy niż półsłówka. Archetyp Skorpiona wskazuje, że Waszym zadaniem jako pary jest wspólna eksploracja Waszej głębi.",
      "Wspólną energię napędza ruch, nowe wyzwania i wspólne poznawanie świata. Zmienna natura Strzelca nie znosi stagnacji — Waszym powołaniem jest wspólna podróż, rozwój i nieustanne przekraczanie własnych horyzontów.",
      "Ten związek zyskuje z każdym rokiem jak dobre wino. Waszym powołaniem jest zbudowanie razem czegoś trwałego, co przetrwa próbę czasu.",
      "Tworzycie zgrany duet ludzi, którzy cenią swobodę i nie znoszą narzuconych ról. Waszym zadaniem jako pary jest pokazanie, że prawdziwa bliskość może iść w parze z pełną wolnością i w zgodzie ze sobą.",
      "Rdzeń Waszej więzi spaja głębokie połączenie i bezwarunkowa miłość. Waszym powołaniem jest stworzenie przestrzeni pełnej empatii i ukojenia."
    ],
    "compMoon": [
      "Napięcie spala u Was krótka, szczera wymiana zdań od razu — bez cichych dni.",
      "Po ciężkim dniu ukojenie przynoszą spokój, dotyk i fizyczna bliskość.",
      "Napięcie szybko rozładowuje żart, lekka rozmowa albo spontaniczne wyjście.",
      "Swoje emocje wyczuwacie od razu, zanim padnie pierwsze słowo.",
      "W domu robi się cieplej, gdy okazujecie sobie uznanie zamiast wytykać błędy.",
      "Spokój przynoszą przewidywalny rytm, ład i dotrzymane obietnice.",
      "Równowaga wraca przy spokojnym tonie rozmowy — bez krzyku i presji.",
      "Kryzysy zbliżają Was głębiej, o ile po zgodzie nie wracacie do starych rozliczeń.",
      "Wasze emocje potrzebują ruchu, przestrzeni i śmiechu odrywającego od rutyny.",
      "Poczucie bezpieczeństwa dojrzewa powoli, opierając się na niezawodnym wsparciu.",
      "Najlepiej odpoczywacie wtedy, gdy nikt nikogo nie pilnuje i nie kontroluje.",
      "Wystarczy spokojny wieczór z muzyką bez zbędnych słów, by zrzucić cały ciężar dnia."
    ],
    "compVenus": [
      "Namiętność wybucha nagle: nagłość, gorące uczucie i robienie razem nowych rzeczy cementuje Waszą relację.",
      "Bliskość budują zmysłowość, cierpliwy dotyk i brak pośpiechu.",
      "Uwodzicie się inteligentnym żartem, słowem i lekkością w ciągu dnia.",
      "Najmocniej wiążą Was chwile z dala od innych i sentyment do wspólnych wspomnień.",
      "Okazujecie uczucie z rozmachem, dumą i gestem niepozostawiającym wątpliwości.",
      "Czułość ujawnia się w celnych detalach i konkretnej trosce na co dzień.",
      "Zmysły budzą takt, estetyka spotkania i spokojne dopasowanie rytmu.",
      "Bliskość ma tu głęboki ciężar wyłączności — liczy się pełne oddanie bez półśrodków.",
      "Namiętność rośnie w podróży, kiedy zostawiacie codzienną rutynę za sobą.",
      "Stawiacie na trwałe uczucia i konkretne gesty zamiast pustych deklaracji.",
      "Największą radość dają Wam nieoczywiste pomysły wyłamujące się ze schematu.",
      "Wieczory przynoszą Wam ukojenie — w dotyku i bliskości znikają dzienne naciski."
    ],
    "compMars": [
      "Działacie z rozmachem i nie unikacie starć — konflikty łatwo przeradzają się w namiętność.",
      "Macie cierpliwość do wspólnych celów, choć w nerwach każde twardo broni swego.",
      "Napięcie spalacie przez cięty żart i dyskusję zamiast chować urazę w ciszy.",
      "Mobilizujecie się natychmiast wtedy, gdy trzeba obronić dom lub bliskich.",
      "Przy ludziach stoicie za sobą murem, tylko między sobą trudno ustąpić pierwszemu.",
      "Działacie metodycznie, pilnując porządku i konkretnych terminów bez zbędnego hałasu.",
      "W sporze wolicie merytoryczną dyskusję, pragniecie sprawiedliwego podziału ról.",
      "Zarówno w namiętności, jak i w działaniu idziecie na całość, podstawą dla Was jest szczerość.",
      "Wspólny napęd pcha Was ku przygodzie, podróżom i odważnym projektom.",
      "Pod presją zachowujecie zimną krew i potraficie przetrwać cięższe okresy.",
      "Najlepiej współpracujecie tam, gdzie każde ma swobodę działania bez sztywnej kontroli.",
      "Reagujecie miękko i z wyczuciem chwili, bez głośnego wymuszania swojego zdania."
    ],
    "marriage": [
      "Trwałość utrzymuje tu wyłącznie otwarta szczerość zamiast grzecznego przytakiwania.",
      "Oś małżeństwa opiera się na lojalności, zmysłowości i stabilnym gruncie.",
      "Związek trzyma przez lata żywa rozmowa i przyjacielska ciekawość siebie.",
      "Więź staje się prawdziwym oparciem wtedy, gdy żadna uraza nie zostaje w milczeniu.",
      "Przymierze wzmacniają wzajemne wsparcie i duma z tego, co razem tworzycie.",
      "Trwałość buduje słowność sprawdzona w zwykłych, codziennych sytuacjach.",
      "Więź utrzymuje uczciwy podział ról oraz rozmowa z szacunkiem.",
      "Stałość wymaga tu czystych kart — bez sekretów kruszących zaufanie.",
      "Relacja rośnie zdrowo, gdy wyznaczacie wspólne cele i zostawiacie sobie tlen.",
      "Wierność buduje się tu powoli na dotrzymanym słowie i konsekwencji przez lata.",
      "Na długim dystansie wygrywa partnerski układ dwóch niezależnych osób.",
      "Razem trzyma Was czułość i wyrozumiałość, dopóki nie uciekacie przed decyzjami."
    ],
    "desire": [
      "Namiętność odpala od pierwszej iskry — liczą się śmiałe gesty i brak wahania.",
      "Pożądanie dojrzewa przez powolny dotyk, zmysłowość i brak pośpiechu.",
      "Chemia zaczyna się w głowie: od flirtu, dowcipu i napięcia w rozmowie.",
      "Zmysły otwierają się najpełniej tam, gdzie jest zaufanie i prywatność.",
      "Żar rośnie wtedy, gdy nie skąpicie sobie podziwu i wyłącznej uwagi.",
      "Pociąga Was uważność na sygnał ciała i dyskretna klasa.",
      "Bliskość budzi się przy spokojnym uwodzeniu, estetyce i dopasowanym tempie.",
      "Przyciąganie jest tu głębokie i wyłączne — zaufanie otwiera więcej niż cokolwiek innego.",
      "Iskra wraca najszybciej w podróży, w ruchu i poza codzienną rutyną.",
      "Pociąga Was sprawczość, status i siła wpływania na rzeczywistość.",
      "Nakręca Was element zaskoczenia, szczerość i łamanie nudnych przyzwyczajeń.",
      "Pragnienie rozbudza miękki nastrój z dala od hałasu i presji obowiązków."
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
  "sun-uranus": {
    "h": "Przy sobie łatwiej wam zrzucić cudze oczekiwania i pójść własną drogą, bez poczucia winy.",
    "c": "Ciężko masz wybrać jeden wspólny kierunek. Zamiast na siłę naginać się do swojej woli zostawcie sobie przestrzeń gdzie każdy decyduje sam za siebie."
  },
  "moon-uranus": {
    "h": "Czułość zaskakuje w najmniej oczekiwanej chwili, a celny żart zdejmuje nerwowość jak ręką odjął.",
    "c": "Gdy robi się zbyt duszno, rośnie potrzeba izolacji. Każde z Was chowa się we własnym świecie."
  },
  "uranus-venus": {
    "h": "Magnetyzm pojawia się od pierwszego spotkania. Nuda nie ma tu czego szukać.",
    "c": "Lęk przed zobowiązaniami budzi się dokładnie wtedy, gdy druga osoba czeka na ustalenie na czym stoicie."
  },
  "mars-uranus": {
    "h": "Pożądanie wybucha gorąco, a odwaga do działania przychodzi od razu, bez ważenia za i przeciw.",
    "c": "Wybuch trwa chwilę, ale rozmowa potrafi urwać się z trzaskiem drzwi."
  },
  "mercury-uranus": {
    "h": "Błyskawiczne skojarzenia, świeże pomysły i dowcip, który wyciąga z gorszego nastroju.",
    "c": "Przerywacie sobie i skaczecie z wątku na wątek, gdy jedno z Was potrzebuje, żeby ktoś je wreszcie wysłuchał."
  },
  "neptune-sun": {
    "h": "Głęboka wrażliwość, wyczucie chwili i gotowość wybaczenia drobnych potknięć.",
    "c": "Mglistość wspólnych ustaleń i pokusa patrzenia przez marzenia zamiast na fakty."
  },
  "moon-neptune": {
    "h": "Nastrój drugiej osoby czujesz, zanim cokolwiek powie.",
    "c": "Granice się zacierają. Żal rośnie o rzeczy, których nigdy nie powiedzieliście na głos."
  },
  "neptune-venus": {
    "h": "Czułość bez udawania. Wspólne wieczory, po których świat przestaje uwierać.",
    "c": "Zakochujecie się w wyobrażeniu, nie w człowieku. Rozczarowanie przychodzi, gdy opadnie mgła."
  },
  "mars-neptune": {
    "h": "Zmysłowy, cierpliwy dotyk bez pośpiechu. Łączy was nastrój wspólnie spędzonych chwil.",
    "c": "Unikacie jasnej odpowiedzi i krążycie wokół tematu zamiast powiedzieć po prostu „tak” albo „nie”."
  },
  "mercury-neptune": {
    "h": "Rozmowy o snach, muzyce i aluzje, które rozumiecie bez tłumaczenia.",
    "c": "Ustalenia ulatują, bo każde z Was rozumie je po swojemu. Ważne rzeczy mówcie wprost i powtarzajcie."
  }
};

  const PLANET_HOUSE = {
  "sun": {
    "1": "Obok tej osoby wzrastasz. Czujesz się zauważony i pewniej stawiasz kroki.",
    "2": "Partner podbija Twoje poczucie wartości. Łatwiej Wam rozmawiać o pieniądzach i o tym, co jest dla Was ważne.",
    "3": "Rozmowy płyną same. Partner pobudza Twój umysł, a Wy lubicie wymieniać się pomysłami i żartami.",
    "4": "Bliskość tej osoby daje poczucie, że wreszcie jesteś u siebie. Macie szansę stworzyć spokojny dom.",
    "5": "Śmiejecie się i flirtujecie. Lubicie być razem widziani.",
    "6": "Partner angażuje się w Twoją codzienność, zdrowie i pracę. Łatwo o wspólne nawyki i pomoc w obowiązkach.",
    "7": "Ta osoba przyciąga Twoją uwagę. Chcecie stałego związku i równego głosu.",
    "8": "Szybko robi się głęboko: zaufanie, intymność, sekrety. Powierzchowność nie ma tu racji bytu.",
    "9": "Partner poszerza Twoje horyzonty. Inspirujecie się w poglądach i ciągnie Was we wspólną podróż.",
    "10": "Wspieracie swój rozwój i dodajecie sobie odwagi.",
    "11": "Partner staje się Twoim przyjacielem i wspiera Twoje plany na przyszłość. Dobrze wpasowuje się w Twoje grono.",
    "12": "Dużo zostaje niewypowiedziane. Drobne pretensje chowacie w sobie zamiast je powiedzieć."
  },
  "moon": {
    "1": "Nastrój partnera czytasz z twarzy, zanim się odezwie.",
    "2": "Przy partnerze czujesz się bezpiecznie. Jego nastrój wpływa na Twoje poczucie wartości i podejście do pieniędzy.",
    "3": "Dogadujecie się intuicyjnie. Przy partnerze łatwo mówisz o codziennych sprawach i obawach.",
    "4": "Przy sobie możecie odpuścić. Nie musicie udawać, że jesteście silniejsi, niż jesteście.",
    "5": "Czułość miesza się z zabawą. Dotykacie się lekko, bez powagi.",
    "6": "Nastrój partnera wpływa na Twój rytm dnia i samopoczucie. Gdy trzeba, potrafi się Tobą zaopiekować.",
    "7": "Humor jednego od razu przenosi się na drugie. Potrzebujecie bliskości i wspólnych decyzji.",
    "8": "Najgłębsze lęki i tęsknoty wychodzą, kiedy opadają pozory.",
    "9": "Łączy Was emocjonalne podejście do świata. Wspólne podróże i rozmowy o życiu zbliżają Was.",
    "10": "Wsparcie partnera daje Ci pewność w pracy i przy ludziach.",
    "11": "Partner jest dla Ciebie jak przyjaciel z rodziny. Wspiera Twoje marzenia i dobrze czuje się wśród Twoich bliskich.",
    "12": "Łatwo przejmujesz cudze zmęczenie. Pilnuj, żeby nie nosić jego stresu jak własnego."
  },
  "venus": {
    "1": "Sympatia i przyciąganie od pierwszej chwili.",
    "2": "Partner sprawia, że czujesz się doceniony. Macie podobne wartości i lubicie razem wydawać na przyjemności.",
    "3": "Czułe słowa, miłe wiadomości i lekkie rozmowy. Partner uspokaja Twój umysł.",
    "4": "Razem łatwo o spokój. Dajecie sobie miejsce, do którego chce się wracać.",
    "5": "Randki nie wygasają z latami. Ciekawość siebie zostaje.",
    "6": "Partner uprzyjemnia Ci codzienność. Wspólna praca i drobne gesty troski przychodzą naturalnie.",
    "7": "Ostre kanty się wygładzają. Wspólne decyzje przychodzą łatwo.",
    "8": "Pożądanie idzie w parze z potrzebą wyłączności i pełnego zaufania.",
    "9": "Łączy Was ciekawość świata i miłość do podróży. Najmocniej przyciągacie się, gdy odkrywacie coś nowego.",
    "10": "Przy ludziach dobrze razem wyglądacie. Macie wyczucie i takt.",
    "11": "Partner jest dla Ciebie kimś więcej niż kochankiem: jest przyjacielem. Dobrze Wam razem w towarzystwie i przy wspólnych planach.",
    "12": "Cicha czułość sam na sam trzyma Was mocniej niż wyznania na pokaz."
  },
  "mars": {
    "1": "Iskra przeskakuje od razu. Jest pożądanie i walka o to, kto prowadzi.",
    "2": "Partner pobudza Cię do zarabiania i bronienia swojej wartości. Uważajcie na kłótnie o pieniądze i impulsywne wydatki.",
    "3": "Rozmowy są żywe, ale łatwo o ostry ton. Partner prowokuje Cię do obrony własnych poglądów.",
    "4": "Razem szybko działacie, ale zmęczenie kończy się kłótnią.",
    "5": "Śmiała namiętność. Nie czekacie, aż ktoś zrobi pierwszy krok.",
    "6": "Partner mobilizuje Cię do działania i porządku w codzienności. Za dużo krytyki i pośpiechu rodzi stres.",
    "7": "Otwarta kłótnia oczyszcza lepiej niż dni obrażania się w ciszy.",
    "8": "Napięcie erotyczne bywa silne. Zazdrość i spory o pieniądze łatwo je psują.",
    "9": "Partner wyrywa Cię ze strefy komfortu, ale spory o poglądy łatwo zamieniają się w kłótnie.",
    "10": "Wspólne cele dają Wam napęd, dopóki nie zaczynacie walczyć o to, kto ma ostatnie słowo.",
    "11": "Partner nakręca Twoje plany i życie towarzyskie. W grupie może rywalizować z Twoimi znajomymi.",
    "12": "Zdławiona złość wraca ze zdwojoną siłą. Powiedz o żalu od razu, zanim zamieni się coś co Was przerośnie."
  },
  "lilith": {
    "1": "Nieujarzmiona samoekspresja. Nie chcecie grać grzecznych ról.",
    "2": "Partner uruchamia Twoje pragnienia i poczucie wartości. Sporem bywa kontrola nad pieniędzmi i posiadaniem.",
    "3": "Rozmowy dotykają tego, co zakazane. Słowa potrafią uwodzić, ale też ranić i manipulować.",
    "4": "Wzorce z domu rodzinnego wracają mocniej, niż chcecie. Prawda wychodzi sama.",
    "5": "Flirtujecie wprost i chcecie namiętności bez zasad.",
    "6": "Partner budzi w Tobie opór wobec rutyny i narzuconych zasad. Codzienność bywa naznaczona napięciem.",
    "7": "Szybko widać, ile swobody naprawdę znosi Wasz związek.",
    "8": "Zazdrość, tabu i przyciąganie bez hamulców. Wychodzi to, o czym się nie mówi.",
    "9": "Partner podważa Twoje przekonania i uczy patrzeć szerzej. Łatwo o spór o wartości i światopogląd.",
    "10": "Ludzie komentują Wasz styl. Uczycie się stać za sobą bez tłumaczenia się.",
    "11": "Przyciąganie jest silne, ale zostaje poza grupą. Znajomi mogą nie rozumieć Waszej relacji.",
    "12": "Ukryte pragnienia milczą za dnia. Wieczorem biorą górę."
  }
};
  const FALLBACK_SPHERE = {
  "2": "poczucie własnej wartości, dotyk i rozmowy o wspólnych pieniądzach.",
  "3": "codzienne rozmowy, wiadomości i drobne spory.",
  "6": "wzajemną pomoc, podział obowiązków i troskę o ciało.",
  "9": "marzenia o podróżach, poglądy i odwagę wyjścia poza stare schematy.",
  "11": "znajomych, przyjaźnie i wspólne plany na przyszłość."
};
  const FALLBACK_ACT = {
  "sun": "Wyraźnie oświetla",
  "moon": "Uspokaja i pogłębia",
  "venus": "Zmiękcza i ociepla",
  "mars": "Mocno rozpędza, choć czasem zaostrza",
  "lilith": "Zrywa pozory i sprawdza"
};
  const COMP_SATURN = {
  "Ogień": "Ta więź przetrwa, jeśli duma ustąpi miejsca szacunkowi. Nie każdą kłótnię trzeba wygrać.",
  "Ziemia": "Wspólne zobowiązania z każdym rokiem stają się trwalsze i spokojniejsze.",
  "Powietrze": "Trzymają Was jasne umowy i rozmowa. Chłód wchodzi, gdy unikacie konkretów.",
  "Woda": "Dojrzałość wymaga nazywania lęków wprost. Milczenie tylko karmi nieufność."
};
  const DISARM_12 = [
  [
    "„Dobra, bez krzyku. Powiedz krótko, o co poszło.”",
    "„Nigdzie nie idę. Zróbmy pięć minut przerwy i załatwmy to.”",
    "„Powiedz wprost, czego teraz potrzebujesz. Bez zgadywania.”",
    "„Przestańmy podnosić głos. Ustalmy, co zmieniamy od jutra.”"
  ],
  [
    "„Nie musimy tego rozstrzygać dziś. Wrócimy do sprawy jutro, na spokojnie.”",
    "„Masz rację, tego terminu nie dopilnowałem. Zamknę sprawę jeszcze dziś.”",
    "„Możesz na mnie liczyć, nawet gdy w jednej sprawie się nie zgadzamy.”",
    "„Odłóżmy spór do rana. Nie ma sensu mielić tego samego w środku nocy.”"
  ],
  [
    "„Wyjdźmy na kwadrans na spacer. Tu tylko kręcimy się w kółko.”",
    "„Nie szukam winnego. Powiedz po kolei, od jakiego słowa zrobiło się źle.”",
    "„Każde powie trzy zdania i nikt nikomu nie przerywa. Zgoda?”",
    "„Weźmy dziesięć minut przerwy i wróćmy do tematu bez złośliwości.”"
  ],
  [
    "„Nie ucieknę. Powiedz spokojnie, co Cię tak zabolało.”",
    "„Odpuśćmy riposty. Jesteśmy w tym razem, nie przeciwko sobie.”",
    "„Przesadziłem z tonem i nie chcę zostawiać Cię z tym na noc.”",
    "„Wiem, jak bardzo Ci na tym zależało. Wrócimy do tego jutro, bez nerwów.”"
  ],
  [
    "„Widzę, ile wysiłku w to wkładasz. Sprawdźmy razem, w którym miejscu się rozjechaliśmy.”",
    "„Nie mówię tego przeciwko Tobie. Chcę tylko zamknąć jedną sprawę.”",
    "„Odkładam telefon i słucham. Co było w tym tygodniu najtrudniejsze?”",
    "„Oboje chcemy spokoju. Załatwmy to między sobą, bez udowadniania, kto ma rację.”"
  ],
  [
    "„W tym jednym masz rację. Biorę to na siebie i zrobię to dziś.”",
    "„Nie wracajmy do potknięć sprzed miesiąca. Wybierzmy jedną rzecz do poprawy od razu.”",
    "„Widzę, ile na Ciebie spadło. Dziś biorę to wszystko na siebie.”",
    "„Zamiast punktować stare błędy, ustalmy trzy proste zasady na ten tydzień.”"
  ],
  [
    "„Wyszło za ostro, przepraszam. Pogadajmy tak, żeby żadne z nas nie musiało krzyczeć.”",
    "„Stop. Zanim powiemy o dwa zdania za dużo.”",
    "„Nie proszę o uśmiech dla zasady. Powiedz wprost, co Cię uwiera.”",
    "„Zacznijmy jeszcze raz, ciszej. Poszukajmy rozwiązania uczciwego dla nas obojga.”"
  ],
  [
    "„Powiem wprost, bez kluczenia, jak to widzę.”",
    "„Nie uciekam od trudnego pytania i niczego przed Tobą nie ukrywam.”",
    "„Wiem, że wyczuwasz każdy fałsz, więc od razu mówię, jak jest.”",
    "„Nie testujmy się milczeniem. Zapytaj wprost, usłyszysz całą prawdę.”"
  ],
  [
    "„Weź godzinę, żeby ochłonąć. Wrócimy do tego bez kazań.”",
    "„Nie pilnuję Cię z zegarkiem. Daj tylko znać, kiedy wrócisz.”",
    "„Nie psujmy całego wieczoru walką o to, kto miał rację.”",
    "„Powiedz wprost, co Cię w tym dusi, zamiast znikać bez słowa.”"
  ],
  [
    "„Doceniam Twoją pracę i czas. Ustalmy jedną twardą zasadę i trzymajmy się jej oboje.”",
    "„Nie musisz wszystkiego dźwigać sam. Podzielmy obowiązki uczciwie.”",
    "„Powiem krótko: zawiodłem w tej sprawie i naprawiam to bez wymówek.”",
    "„Odłóżmy obowiązki na dwadzieścia minut. Reszta poczeka do rana.”"
  ],
  [
    "„Daję Ci pół godziny ciszy. Potem wrócimy do rozmowy, bez presji.”",
    "„Nie wciskam Cię w żaden schemat. Powiedz po swojemu, co przestało działać.”",
    "„Odpuśćmy pretensje. Ustalmy warunki dobre dla nas obojga.”",
    "„Nikt nikomu nie narzuca ról. Znajdźmy układ, w którym obojgu jest swobodnie.”"
  ],
  [
    "„Nie naciskam i nie podnoszę głosu. Powiedz tylko, co Cię przytłoczyło najbardziej.”",
    "„Widzę, ile Cię to kosztowało. Posiedźmy chwilę w ciszy, nie musisz tłumaczyć wszystkiego od razu.”",
    "„To, co czujesz, traktuję poważnie. Odpocznij, jestem obok.”",
    "„Zamykanie się w ciszy nie pomoże, ale nie musimy też naprawiać wszystkiego w pięć minut.”"
  ]
];
  const DISARM = { Ogień: DISARM_12[0].slice(0, 3), Ziemia: DISARM_12[1].slice(0, 3), Powietrze: DISARM_12[2].slice(0, 3), Woda: DISARM_12[3].slice(0, 3) };
  const TRIGGERS_12 = [
  [
    "Focha bez wyjaśnienia, zamiast powiedzieć wprost, o co chodzi.",
    "Hamowanie każdego pomysłu i gaszenie zapału na starcie.",
    "Wyciąganie starych win w środku zwykłej rozmowy.",
    "Przerywanie w pół słowa z kpiącym uśmiechem."
  ],
  [
    "Poganianie i ultimatum w ostatniej chwili.",
    "Łamanie drobnych umów i beztroska ze wspólnymi pieniędzmi.",
    "Zmiana ustalonego planu w ostatniej chwili.",
    "Śmiech z potrzeby spokoju i przewidywalności."
  ],
  [
    "Zaglądanie przez ramię w każdą wiadomość.",
    "Sztywna powaga, bez luzu i dystansu.",
    "Rozliczanie z każdej minuty nieobecności.",
    "Wchodzenie w słowo, zanim druga osoba skończy myśl."
  ],
  [
    "Krzyk na kogoś, kto jest po prostu zmęczony.",
    "Groźba odejścia rzucona w pierwszej złości.",
    "Lekceważenie troski o bliskich.",
    "Karanie chłodem i brakiem dotyku przez kilka dni."
  ],
  [
    "Podważanie decyzji przy innych ludziach.",
    "Prychanie z wyższością i niezauważanie włożonego wysiłku.",
    "Stawianie za wzór innych ludzi w trudnej chwili.",
    "Obojętność wobec sukcesu, który miał cieszyć Was oboje."
  ],
  [
    "Ciągłe spóźnienia bez jednego sygnału.",
    "Piękne obietnice bez planu, jak je spełnić.",
    "Zostawianie spraw w połowie.",
    "Bałagan we wspólnych terminach i lekceważenie ustaleń."
  ],
  [
    "Krzyk, trzaskanie drzwiami i brak kultury w sporze.",
    "Stawianie przed faktem dokonanym, bez pytania o zdanie.",
    "Złośliwe uwagi rzucane przy ludziach.",
    "Kończenie rozmowy wzruszeniem ramion."
  ],
  [
    "Kręcenie i niedopowiedzenia nawet w drobnych sprawach.",
    "Aluzje o lojalności rzucone przy innych.",
    "Zbywanie ważnych pytań ogólnikiem.",
    "Uśmiech na pokaz, gdy w środku się gotuje."
  ],
  [
    "Przesłuchania o dokładną godzinę powrotu.",
    "Czepianie się jednego słowa zamiast sensu rozmowy.",
    "Narzekanie przed każdym wyjazdem i zmianą planów.",
    "Zamykanie związku w sztywnych zasadach."
  ],
  [
    "Łamanie wspólnie ustalonych zasad.",
    "Teatr emocji zamiast rzeczowej propozycji.",
    "Podważanie autorytetu w sprawach pracy i pieniędzy.",
    "Wracanie do dawnych długów przy nowym problemie."
  ],
  [
    "Zazdrosne zakazy i próby przypięcia do jednego miejsca.",
    "Wpędzanie w poczucie winy zamiast powiedzenia wprost, o co chodzi.",
    "Wymuszanie zwierzeń na siłę.",
    "Kontrolowanie znajomych i prywatnych wyjść."
  ],
  [
    "Zimny cynizm, gdy ktoś jest osłabiony.",
    "Wyśmiewanie przeczuć i lęków bliskiej osoby.",
    "Żądanie wielkich deklaracji od kogoś, kto jest wyczerpany.",
    "Wypominanie każdej słabości bez odrobiny czułości."
  ]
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
  "Spontaniczny wyjazd za miasto albo kolacja w miejscu, w którym jeszcze nie byliście.",
  "Wieczór bez zegarka: telefony w innym pokoju, ciepłe światło i niespieszny dotyk.",
  "Długa rozmowa w kawiarni o rzeczach, na które w tygodniu zabrakło czasu.",
  "Wspólne gotowanie bez przepisu, ulubiona muzyka w tle i spokój tylko dla Was.",
  "Wyjście bez okazji, tylko we dwoje. Patrzycie na siebie, nie w ekran.",
  "Przejęcie jednego znienawidzonego obowiązku partnera i poranek bez budzika.",
  "Koncert albo spektakl, a potem spacer w ciszy z telefonem w kieszeni.",
  "Szczera rozmowa przy zgaszonym świetle, bez telefonu w dłoni.",
  "Sobota w obcym mieście bez mapy i listy zabytków. Tylko boczne ulice i przypadkowa kawiarnia.",
  "Godzina bez rozpraszaczy na jeden konkretny plan na najbliższy rok.",
  "Niespodziewany wypad w środku tygodnia, ogłoszony dopiero przy drzwiach.",
  "Muzyka w tle i zero zbędnych słów. Sama bliskość koi lepiej niż najdłuższa rozmowa."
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
    'Ogień+Ogień': (p) => `${p.bothCap} chętnie wydajecie na przeżycia i nie lubicie rozliczać każdej złotówki. Własny budżet na swoje potrzeby i jedno wspólne konto na stałe wydatki ucinają kłótnie o pieniądze.`,
    'Ziemia+Ziemia': () => `Spokój dają Wam rezerwa, solidne rzeczy na lata i brak długów. Gdy poduszka finansowa jest pełna, odłóżcie pulę na przyjemności i nie liczcie jej co do grosza.`,
    'Powietrze+Powietrze': () => `Pieniądze idą u Was na bilety, książki i spontaniczne wyjazdy. Krótka rozmowa na początku miesiąca o wspólnym celu działa lepiej niż pilnowanie każdego paragonu.`,
    'Woda+Woda': () => `Stan konta od razu wpływa na Wasz nastrój, a niepewność finansowa potrafi zepsuć cały wieczór. Regularne odkładanie daje Wam spokój na co dzień.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} kupuje szybko, pod wpływem chwili, a ${p.follow.nom} dokłada kolejne wyjścia i wyjazdy. Osobne pule obok wspólnego konta na stałe opłaty chronią przed nerwami pod koniec miesiąca.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} lubi rozmach i gest, a ${p.follow.nom} najpierw chce czuć się bezpiecznie. Jasny podział na rezerwę i pieniądze na przyjemności uspokaja lęk o jutro.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} wydaje z serca i z impulsu, a ${p.follow.nom} liczy koszty na pięć lat do przodu. Stała kwota na mieszkanie i osobna na spontaniczność godzą oba podejścia.`,
    'Powietrze+Woda': (p) => `Dla ${p.lead.gen} pieniądze oznaczają swobodę wyboru, a dla ${p.follow.gen} spokojny sen. Gdy opłaty są załatwione na początku miesiąca, znika niepewność przy drobnych wydatkach.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} wydaje swobodnie i płaci za wygodę, a ${p.follow.nom} pilnuje terminów i oszczędności. Ustalcie kwotę, od której pytacie się nawzajem o zdanie. To buduje zaufanie.`,
    'Woda+Ziemia': (p) => `${p.bothCap} cenicie stabilność i rzadko ulegacie chwilowym pokusom. Uważajcie tylko, żeby ostrożność nie zamieniła się w ciągłe odkładanie radości na potem.`
  };

  const LIFE_HOME_PROSE = {
    'Ogień+Ogień': () => `Napięcie rośnie u Was błyskawicznie, ale wspólny śmiech szybko je rozbraja. Po pracy lepiej robi Wam ruch na mieście niż kiszenie się w mieszkaniu.`,
    'Ziemia+Ziemia': () => `Dom to Wasza twierdza: ład, cisza i wspólne rytuały. Wychodźcie czasem do ludzi, zanim wygoda zamknie Was w wąskim kręgu przyzwyczajeń.`,
    'Powietrze+Powietrze': () => `Lubicie otwarte drzwi, gości i długie rozmowy po północy. Zarezerwujcie jeden wieczór bez telefonów i innych ludzi, żeby naprawdę usłyszeć siebie nawzajem.`,
    'Woda+Woda': () => `Każde z Was wyczuwa nastrój od progu, zanim padnie jakiekolwiek słowo. Mówcie wprost, czy potrzebujecie przytulenia, czy kwadransa w samotności.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} wnosi energię do działania, a ${p.follow.nom} zasypuje rozmowę dziesięcioma pomysłami naraz. W dni dużego zmęczenia pół godziny osobno chroni przed niepotrzebną kłótnią.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} rozładowuje napięcie ruchem i mocnym słowem, a ${p.follow.nom} po całym dniu potrzebuje łagodnego wejścia. Krótki oddech po powrocie ratuje niejeden wieczór.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} dusi się przy takich samych wieczorach, a ${p.follow.nom} odpoczywa przy ładzie i spokojnym planie. Gdy szanujecie te różnice, wspólne wyjścia smakują podwójnie.`,
    'Powietrze+Woda': (p) => `Od progu ${p.lead.nom} opowiada o całym dniu, a ${p.follow.nom} najpierw musi zrzucić miejski hałas. Chwila ciszy po powrocie otwiera później dobrą rozmowę.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} zmienia plany i wnosi zamęt, a ${p.follow.nom} uspokaja się dopiero w porządku. Różny rytm weekendu służy Wam, dopóki nikt nie narzuca swojego tempa.`,
    'Woda+Ziemia': (p) => `${p.bothCap} chronicie prywatność i tworzycie ciche zaplecze. Uważajcie tylko, żeby niewypowiedziany żal nie narastał wieczorami w ciszy.`
  };

  const LIFE_WORK_PROSE = {
    'Ogień+Ogień': (p) => `${p.bothCap} rzucacie się na wyzwania od pierwszej minuty, ale łatwo zacząć rywalizować o to, kto prowadzi. Gdy jedno bierze strategię, a drugie wykonanie, praca idzie błyskawicznie.`,
    'Ziemia+Ziemia': () => `Pracujecie równo, rzetelnie i bez fuszerki. Raz na jakiś czas pozwólcie sobie na odważniejszy krok, żeby ostrożność nie zamroziła dobrej okazji.`,
    'Powietrze+Powietrze': () => `Macie mnóstwo trafnych pomysłów i szybkich rozwiązań. Trzy twarde terminy zapisane na papierze sprawią, że pomysły wyjdą poza etap rozmów.`,
    'Woda+Woda': () => `Świetnie sprawdzacie się tam, gdzie liczy się wyczucie ludzi i sens zadania. Bezduszna gonitwa za wynikami szybko Was wyczerpuje. Jasny podział ról zdejmuje poczucie, że jedno dźwiga więcej.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} daje odważny impuls na start, a ${p.follow.nom} otwiera kontakty i podsuwa świeże rozwiązania. Żeby zapał nie wygasł w połowie, w piątek sprawdzajcie jeden zrobiony efekt.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} idzie naprzód bez wahania, a ${p.follow.nom} trafnie wyczuwa prawdziwe intencje ludzi. Spokojna narada bez podnoszenia głosu zamienia ten kontrast w skuteczny tandem.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} otwiera nowe możliwości i przyspiesza decyzje, a ${p.follow.nom} pilnuje budżetu, umów i terminów. Dopóki szanujecie swoje kompetencje, żadne z Was nie ciągnie wozu samo.`,
    'Powietrze+Woda': (p) => `${p.cap(p.lead.nom)} układa argumenty i negocjuje, a ${p.follow.nom} wychwytuje niuanse i nastroje po drugiej stronie. Twardy termin dla każdego zadania chroni przed rozmyciem odpowiedzialności.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} szuka nowych dróg i sojuszników, a ${p.follow.nom} buduje fundament i dopina szczegóły. Krótka odprawa raz w tygodniu trzyma Was na kursie.`,
    'Woda+Ziemia': () => `Budujecie po cichu, cierpliwie i dbacie o jakość, bez zbędnego rozgłosu. Doceńcie zamknięty etap, zanim weźmiecie na siebie kolejne duże zadanie.`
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
      "southTrap": "Przemilcza własne zdanie, żeby nie psuć nastroju. Potem wraca z żalem nagromadzonym przez wiele tygodni.",
      "northGrowth": "Uczy się mówić „nie chcę” od razu, zanim zmęczenie zamieni uprzejmość w urazę."
    },
    {
      "northSign": "Byk",
      "southSign": "Skorpion",
      "southTrap": "Podejrzewa niewierność z byle powodu i po cichu sprawdza partnera.",
      "northGrowth": "Odzyskuje spokój przy faktach, czułym dotyku i wspólnym wieczorze bez wypytywania o wszystko i wszystkich."
    },
    {
      "northSign": "Bliźnięta",
      "southSign": "Strzelec",
      "southTrap": "Wydaje osąd, zamiast zapytać, co dokładnie zraniło drugą osobę.",
      "northGrowth": "Zatrzymuje się w pół zdania i zadaje krótkie, szczere pytanie. Bez pouczania."
    },
    {
      "northSign": "Rak",
      "southSign": "Koziorożec",
      "southTrap": "Chowa uczucia za listą obowiązków, jakby czułość była nagrodą po wykonaniu normy.",
      "northGrowth": "Pozwala sobie okazać słabość i poprosić o przytulenie bez żadnego powodu."
    },
    {
      "northSign": "Lew",
      "southSign": "Wodnik",
      "southTrap": "Ucieka w chłodny dystans i towarzystwo znajomych dokładnie wtedy, gdy bliska osoba prosi o obecność.",
      "northGrowth": "Wybiera jedną osobę i otwarcie pokazuje, że na niej zależy."
    },
    {
      "northSign": "Panna",
      "southSign": "Ryby",
      "southTrap": "Udaje, że drobne zaległości i niedotrzymane obietnice nie istnieją, licząc, że same znikną.",
      "northGrowth": "Zamienia obietnice w konkret: kto co robi i o której wraca."
    },
    {
      "northSign": "Waga",
      "southSign": "Baran",
      "southTrap": "Decyduje za oboje w biegu, a prośbę o rozmowę odbiera jako hamowanie.",
      "northGrowth": "Najpierw pyta drugą osobę o zdanie, dopiero potem podejmuje decyzję."
    },
    {
      "northSign": "Skorpion",
      "southSign": "Byk",
      "southTrap": "Trzyma się starego układu dla wygody, choć dawno nie ma w nim szczerości.",
      "northGrowth": "Wybiera niewygodną prawdę w cztery oczy zamiast udawania, że wszystko gra."
    },
    {
      "northSign": "Strzelec",
      "southSign": "Bliźnięta",
      "southTrap": "Rozmienia ważną rozmowę na dziesięć drobnych przytyków o sprawach sprzed tygodnia.",
      "northGrowth": "Odpuszcza drobiazgi i skupia się na jednym wspólnym planie."
    },
    {
      "northSign": "Koziorożec",
      "southSign": "Rak",
      "southTrap": "Czeka, aż partner domyśli się, o co chodzi, bez słowa, a potem obraża się o brak troski.",
      "northGrowth": "Stawia wyraźne granice i dotrzymuje swojej połowy ustaleń."
    },
    {
      "northSign": "Wodnik",
      "southSign": "Lew",
      "southTrap": "Odbiera inne zdanie partnera jak osobisty afront i obraża się o brak uznania.",
      "northGrowth": "Zostawia drugiej osobie prawo do własnego gustu, przyjaciół i chwil samotności."
    },
    {
      "northSign": "Ryby",
      "southSign": "Panna",
      "southTrap": "Poprawia każde drobne potknięcie, aż rozmowa zamienia się w ciągłe rozliczanie.",
      "northGrowth": "Odpuszcza kontrolę nad drobiazgami i zakłada dobrą wolę, zanim zacznie rozliczać."
    }
  ];
  const SATURN_SIGNS_12 = [
    {
      "trustStyle": "Wierność pokazuje czynem w kryzysie. Staje po Twojej stronie, gdy plany się sypią.",
      "fearInLove": "Boi się, że ktoś przejmie ster i zamknie w cudzym tempie, bez prawa głosu."
    },
    {
      "trustStyle": "Zaufanie buduje powoli, ale raz podana pomocna dłoń szybko go otwiera.",
      "fearInLove": "Nie znosi niespodzianek z pieniędzmi, pożyczek bez pytania i psucia spokojnego wieczoru."
    },
    {
      "trustStyle": "Lojalność mierzy tym, czy wczorajsze słowa zgadzają się z dzisiejszym zachowaniem.",
      "fearInLove": "Męczą uniki, półsłówka i ukrywanie prawdziwego powodu złości."
    },
    {
      "trustStyle": "Oddanie buduje przez troskę o bezpieczeństwo bliskich, często zanim pomyśli o sobie.",
      "fearInLove": "Pod szorstkością kryje się strach przed wyśmianiem wrażliwości i chłodem w domu."
    },
    {
      "trustStyle": "Gdy już wybierze na serio, broni partnera przy obcych bez wahania.",
      "fearInLove": "Rani obojętność i traktowanie włożonego wysiłku jak czegoś oczywistego."
    },
    {
      "trustStyle": "Słowność okazuje pamięcią o konkretach. Naprawia to, co pękło, zanim padną wielkie słowa.",
      "fearInLove": "Traci zaufanie przy chaosie w terminach i zrzucaniu nudnych spraw na jedną osobę."
    },
    {
      "trustStyle": "Traktuje związek jak równą umowę: liczy się takt, uczciwy podział wkładu i spokojny ton.",
      "fearInLove": "Odsuwa się od razu, gdy zamiast rozmowy wchodzi krzyk albo stawianie przed faktem."
    },
    {
      "trustStyle": "Nie rzuca obietnic na wiatr. W najgorszym momencie nie zostawia bliskiego samego.",
      "fearInLove": "Wyczuwa fałsz z daleka i nie wybacza gier za plecami."
    },
    {
      "trustStyle": "Lojalność łączy z zaufaniem na odległość i wspólnym kierunkiem zamiast pilnowania zegarka.",
      "fearInLove": "Dusi się, gdy musi tłumaczyć się z każdej godziny spędzonej poza domem."
    },
    {
      "trustStyle": "Dowodem miłości jest tu obecność po latach, wspólne plany i spokój w trudniejszych czasach.",
      "fearInLove": "Niepokoi się, gdy partner zmienia zdanie w sprawach, które miały być pewne."
    },
    {
      "trustStyle": "Wierność opiera na przyjaźni i szacunku dla prywatności, bez wpychania w gotową rolę.",
      "fearInLove": "Zamyka się na głucho pod naciskiem zazdrości, zakazów i prób kontroli."
    },
    {
      "trustStyle": "Siłę czerpie z cichej wyrozumiałości. Zostaje, gdy inni tracą cierpliwość.",
      "fearInLove": "Najbardziej rani zimny cynizm i bezduszne rozliczanie w chwili osłabienia."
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
