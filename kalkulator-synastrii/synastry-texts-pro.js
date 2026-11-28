/* === SYNASTRIA: TEKSTY PELNEGO RAPORTU (PAYWALL PRO) === */
// 1. Pary planetarne (A + B)
(function () {
  window.__SYN_PAIR_TEXTS__ = window.__SYN_PAIR_TEXTS__ || {};
  const P = window.__SYN_PAIR_TEXTS__;
  const isAnon = (nom) => !nom || nom === 'Ona' || nom === 'On';
  const roleWord = (person) => (person && person.gender === 'f') ? 'partnerka' : 'partner';
  const capW = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  const u = (ctx) => {
    if (!ctx.reactor.nom) return 'po drugiej stronie';
    if (isAnon(ctx.reactor.nom)) return ctx.reactor.gender === 'f' ? 'u partnerki' : 'u partnera';
    return `u ${ctx.reactor.gen}`;
  };
  const aN = (ctx) => isAnon(ctx.actor.nom) ? roleWord(ctx.actor) : ctx.actor.nom;
  const rN = (ctx) => isAnon(ctx.reactor.nom) ? roleWord(ctx.reactor) : ctx.reactor.nom;
  const aGen = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerki' : 'partnera') : ctx.actor.gen;
  const aAcc = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerkę' : 'partnera') : ctx.actor.acc;
  const aIns = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerką' : 'partnerem') : ctx.actor.ins;
  const aLoc = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerce' : 'partnerze') : (ctx.actor.loc || ctx.actor.nom);
  const rDat = (ctx) => isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerce' : 'partnerowi') : ctx.reactor.dat;
  P['sun-sun'] = (ctx, h) => h
    ? `Dobrze dogadujecie się w ważnych decyzjach, bo pewność siebie ${aGen(ctx)} naturalnie dodaje odwagi ${u(ctx)}.`
    : `Kiedy brakuje jasnego podziału ról, ${aN(ctx)} i ${rN(ctx)} zaczynają rywalizować o wpływ na wspólne decyzje.`;
  P['moon-sun'] = (ctx, h) => h
    ? `Zdecydowanie ${aGen(ctx)} daje ciepłe poczucie bezpieczeństwa i spokoju wrażliwości ${u(ctx)}.`
    : `Gdy ${aN(ctx)} działa zbyt stanowczo bez krótkiego wyjaśnienia, ${rN(ctx)} zamyka się w sobie z poczucia chłodu.`;
  P['mercury-sun'] = (ctx, h) => h
    ? `Rozmawiacie bardzo lekko i rzeczowo, a słowa ${aGen(ctx)} pomagają uporządkować wątpliwości ${u(ctx)}.`
    : `Łatwo wciągacie się w spór o rację, w którym jedna wypowiedź brzmi pouczająco, a partner czuje się lekceważony.`;
  P['sun-venus'] = (ctx, h) => h
    ? `Od pierwszego spotkania czujecie naturalną sympatię i potraficie cieszyć się nawet zwykłym wspólnym wieczorem.`
    : `Próbujecie utrzymać miłą atmosferę kosztem przemilczanej zadry, dopóki drobna uwaga nie wywoła nagłego żalu.`;
  P['mars-sun'] = (ctx, h) => h
    ? `Wzajemnie mobilizujecie się do działania, a energia ${aGen(ctx)} wyraźnie budzi śmiałość i zapał ${u(ctx)}.`
    : `Silne przyciąganie szybko miesza się tu ze sporem o to, kto ma narzucać tempo w trudniejszym dniu.`;
  P['jupiter-sun'] = (ctx, h) => h
    ? `Przy ${aLoc(ctx)} rośnie poczucie humoru, swoboda oraz odwaga do podejmowania wspólnych, śmielszych planów.`
    : `Łatwo składacie sobie wielkie obietnice w dobrym nastroju, po których w zwykły wtorek brakuje pilnowania konkretów.`;
  P['saturn-sun'] = (ctx, h) => h
    ? `Możecie na sobie polegać w trudniejszym momencie, bo słowo dane przez ${aAcc(ctx)} zachowuje swoją wagę.`
    : `${capW(rN(ctx))} potrafi odbierać powagę ${aGen(ctx)} zbyt osobiście, co studzi spontaniczną radość oraz czułość.`;
  P['node-sun'] = (ctx, h) => h
    ? `Obecność ${aGen(ctx)} wyraźnie porusza ważne decyzje ${u(ctx)} i skłania do poważniejszego spojrzenia w przyszłość.`
    : `Kontakt z ${aIns(ctx)} szybko wybija z wygodnych przyzwyczajeń, dlatego na starcie pojawia się wewnętrzny opór.`;
  P['moon-moon'] = (ctx, h) => h
    ? `Macie podobny rytm odpoczynku w domu i bez długich tłumaczeń czujecie, kiedy potrzeba ciszy albo rozmowy.`
    : `W stresie reagujecie zupełnie inaczej, ponieważ to, co ${aN(ctx)} chce od razu przegadać, ${rN(ctx)} woli przeczekać osobno.`;
  P['mercury-moon'] = (ctx, h) => h
    ? `${capW(aN(ctx))} potrafi łagodnie nazwać emocje i tęsknoty ${u(ctx)}, nie raniąc przy tym wrażliwej natury.`
    : `Chłodna logika ${aGen(ctx)} dotyka czułego miejsca ${u(ctx)}, gdy w trudnej chwili bardziej potrzeba ciepła niż argumentów.`;
  P['moon-venus'] = (ctx, h) => h
    ? `Wspólne mieszkanie szybko daje Wam poczucie ukojenia, czułości oraz spokojnego odpoczynku po długim dniu.`
    : `Różnicie się w potrzebie bliskości, ponieważ jedno z Was szuka przytulenia od razu, a partner potrzebuje odrobiny dystansu.`;
  P['mars-moon'] = (ctx, h) => h
    ? `Silna potrzeba opieki oraz namiętność ${aGen(ctx)} dają ${rDat(ctx)} poczucie ważności i wyraźnego zaangażowania.`
    : `Ostre słowo rzucone w nerwach przez ${aAcc(ctx)} trafia w czuły punkt ${u(ctx)}, zanim opadną pierwsze emocje.`;
  P['jupiter-moon'] = (ctx, h) => h
    ? `Dajecie sobie dużo wyrozumiałości oraz przestrzeni, nie wypominając drobnych błędów przy zwykłym zmęczeniu.`
    : `Przesadna serdeczność lub brak umiaru w wydatkach i planach potrafią wprowadzić pod koniec tygodnia zbędny zamęt.`;
  P['moon-saturn'] = (ctx, h) => h
    ? `Lojalność i spokój ${aGen(ctx)} dają Wam trwałe oparcie wtedy, gdy wokół pojawia się gorszy nastrój.`
    : `Obowiązki biorą górę nad czułością, przez co potrzeba bliskości odbija się nieraz od chłodnego opanowania ${aGen(ctx)}.`;
  P['moon-node'] = (ctx, h) => h
    ? `Od pierwszego spotkania pojawia się między Wami ciche poczucie swojskości i łatwe zrozumienie emocji.`
    : `Dawne nawyki wyniesione z rodzinnych domów zmuszają Was do szukania własnego, bardziej świadomego sposobu na bliskość.`;
  P['mercury-mercury'] = (ctx, h) => h
    ? `Rozmawiacie bardzo płynnie, błyskawicznie łapiecie wspólne żarty i potraficie przegadać cały wieczór bez zmęczenia.`
    : `Podczas sprzeczki przerzucacie się ciętymi ripostami, przez co ważniejszy staje się ton głosu niż prawdziwy żal pod spodem.`;
  P['mercury-venus'] = (ctx, h) => h
    ? `Ciepłe wiadomości i uważne słowa zostają w pamięci na długo, podtrzymując między Wami naturalną sympatię.`
    : `Owijacie trudne sprawy w nadmierną grzeczność, żeby nie zepsuć wieczoru, przez co ważne pytania zostają bez odpowiedzi.`;
  P['mars-mercury'] = (ctx, h) => h
    ? `Szybko przechodzicie od rozmowy do wspólnego działania, a żywy dowcip łatwo rozładowuje drobne napięcia.`
    : `Ostra ironia ${aGen(ctx)} potrafi w złości zranić głębiej niż krzyk i trudno potem cofnąć zdanie rzucone z uśmiechem.`;
  P['jupiter-mercury'] = (ctx, h) => h
    ? `Wspólne dyskusje otwierają głowy na nowe pomysły oraz uczą patrzeć na życiowe wybory bez lęku.`
    : `Przeskakujecie konkretne fakty w obronie wielkich tez, spierając się o rację zamiast spokojnie się wysłuchać.`;
  P['mercury-saturn'] = (ctx, h) => h
    ? `Rozmawiacie poważnie i rzetelnie, dlatego dane obietnice oraz wspólne plany mają realne pokrycie w czynach.`
    : `Krytyczny ton ${aGen(ctx)} wytykający drobne pomyłki szybko studzi zapał i zamyka chęć rozmowy ${u(ctx)}.`;
  P['mercury-node'] = (ctx, h) => h
    ? `Jedno trafne spostrzeżenie ${aGen(ctx)} potrafi uporządkować ważne plany i podsunąć mądre wyjście z kłopotu.`
    : `Słowa ${aGen(ctx)} budzą na początku opór, ponieważ zmuszają do porzucenia starych wymówek i nawyków.`;
  P['venus-venus'] = (ctx, h) => h
    ? `Macie zbliżone wyczucie estetyki oraz czułości, dzięki czemu łatwo tworzycie przyjemną atmosferę we dwoje.`
    : `Różnicie się oceną tego, w jakim geście widać uważność, co bywa powodem cichych porównań o drobne przywileje.`;
  P['mars-venus'] = (ctx, h) => h
    ? `Inicjatywa ${aGen(ctx)} oraz zmysłowość ${u(ctx)} natychmiast się uzupełniają, tworząc żywe przyciąganie fizyczne.`
    : `Silne pragnienie w sypialni miesza się z zazdrością oraz napięciem o to, kto ma wyznaczać tempo zbliżenia.`;
  P['jupiter-venus'] = (ctx, h) => h
    ? `Chętnie celebrujecie wspólny czas, okazujecie sobie hojność i wnosicie do związku dużo szczerej radości.`
    : `Łatwo ulegacie pokusie przyjemności ponad stan, odkładając zwykłe rachunki oraz poważniejsze rozmowy na później.`;
  P['saturn-venus'] = (ctx, h) => h
    ? `Uczucia dojrzewają tu spokojnie i nabierają trwałej wierności, która nie słabnie przy gorszym tygodniu.`
    : `Obawa przed zranieniem chowa się za chłodną rezerwą, przez co ${aN(ctx)} długo czeka na dowody zaangażowania.`;
  P['node-venus'] = (ctx, h) => h
    ? `Spotkanie z ${aIns(ctx)} otwiera serce na czułość po długiej ostrożności i uczy zaufania w relacji.`
    : `Bliskość uczy Was odróżniać dawny głód miłości od dojrzałego wyboru i realnych możliwości partnera.`;
  P['mars-mars'] = (ctx, h) => h
    ? `Macie podobny temperament działania i apetyt na bliskość, dzięki czemu zgodnie ruszacie po wspólne cele.`
    : `Dwa uparte charaktery bez wspólnego zadania szybko obracają nadmiar energii we wzajemne docinki.`;
  P['jupiter-mars'] = (ctx, h) => h
    ? `Razem podejmujecie śmielsze decyzje i łatwiej przełamujecie wahanie przed ważną zmianą w życiu.`
    : `W gniewie lub ryzyku podbijacie stawkę zbyt wysoko, zapominając o rozsądnych granicach oraz konsekwencjach.`;
  P['mars-saturn'] = (ctx, h) => h
    ? `Zapał zyskuje tu cierpliwość oraz plan, więc potraficie wspólnie przetrwać trudniejszy okres bez pęknięcia.`
    : `Zapał ${aGen(ctx)} zderza się z twardą ostrożnością ${u(ctx)}, co bywa odbierane jako celowe blokowanie ruchu.`;
  P['mars-node'] = (ctx, h) => h
    ? `Kontakt daje Wam odwagę do zrobienia kroku naprzód dokładnie tam, gdzie od dawna brakowało decyzji.`
    : `Gorące spięcie uczy stawiać granice otwarcie i mówić nie bez chowania żalu pod uprzejmością.`;
  P['jupiter-jupiter'] = (ctx, h) => h
    ? `Dzielicie podobne zasady życiowe, poczucie honoru oraz pragnienie rozwoju, które naturalnie spajają Waszą drogę.`
    : `Każde z Was broni własnej racji z poczuciem nieomylności zamiast sprawdzić, czego naprawdę obawia się partner.`;
  P['jupiter-saturn'] = (ctx, h) => h
    ? `Optymizm i rozmach jednej osoby spotykają się z trzeźwym planem partnera, dając rzadką równowagę w decyzjach.`
    : `Przeciągacie linę między śmiałym pomysłem a lękiem o jutro, dopóki obu osobom nie zabraknie cierpliwości.`;
  P['jupiter-node'] = (ctx, h) => h
    ? `Obecność ${aGen(ctx)} wnosi sprzyjające okazje, poszerza grono życzliwych ludzi i dodaje wiary we własne siły.`
    : `Łatwo uwierzyć tu w sam szczęśliwy traf zamiast dopilnować zwykłej konsekwencji oraz pracowitości.`;
  P['saturn-saturn'] = (ctx, h) => h
    ? `Podobnie szanujecie czas, rzetelną pracę i dotrzymane słowo, budując bardzo przewidywalne, spokojne oparcie.`
    : `Podwójna surowość sprawia, że bez świadomego luzu oraz śmiechu związek zamienia się w sam obowiązek.`;
  P['node-saturn'] = (ctx, h) => h
    ? `Więź uczy dojrzałej odpowiedzialności i pokazuje z biegiem miesięcy, co ma między Wami trwałą wartość.`
    : `Ciężar dawnych, niedomkniętych spraw wraca i zmusza do uczciwego uporządkowania wzajemnych zobowiązań.`;
  P['node-node'] = (ctx, h) => h
    ? `Dzielicie zbliżone doświadczenia pokoleniowe i intuicyjnie rozumiecie, w jakim kierunku chcecie się rozwijać.`
    : `Różne kierunki rozwoju sprawiają, że bezpieczna przeszłość dla jednego z Was staje się przeszkodą dla partnera.`;
  P['pluto-venus'] = (ctx, h) => h
    ? `Głębokie przyciąganie fizyczne nie zostawia miejsca na letni dystans i wyraźnie zmienia Wasze spojrzenie na bliskość.`
    : `Silna potrzeba wyłączności oraz wpływu wymaga od Was jasnych granic i wzajemnego szacunku w sypialni.`;
  P['mars-pluto'] = (ctx, h) => h
    ? `Łączy Was ogromna determinacja i żywa namiętność, a w poważnej próbie potraficie zachować zimną krew.`
    : `Starcie dwóch bardzo silnych woli zamienia namiętność w cichą walkę o przewagę, gdy brakuje pełnej szczerości.`;
  P['moon-pluto'] = (ctx, h) => h
    ? `Błyskawicznie czytacie swoje nastroje jeszcze przed rozmową i potraficie przyjąć swoje najczulsze lęki.`
    : `Lęk o pełne zaufanie skłania ${aAcc(ctx)} do nadmiernej kontroli zamiast spokojnego pytania o potrzeby.`;
  P['pluto-sun'] = (ctx, h) => h
    ? `Przy ${aLoc(ctx)} łatwiej odrzucić udawane role, odkryć własną siłę i stanąć w pełni otwartej relacji.`
    : `Duma podpowiada twardy opór przed silnym wpływem ${aGen(ctx)}, co rodzi niepotrzebne napięcie o niezależność.`;
  P['lilith-venus'] = (ctx, h) => h
    ? `Za zamkniętymi drzwiami opadają wszelkie zahamowania, budząc odważną zmysłowość oraz swobodę dotyku.`
    : `Powstaje napięcie między grzecznym wizerunkiem na zewnątrz a silnym pragnieniem bliskości bez ograniczeń.`;
  P['lilith-mars'] = (ctx, h) => h
    ? `Przyciąganie ciał pojawia się tu bardzo spontanicznie, z pełną szczerością i bez sztucznej dyplomacji.`
    : `Gdy przewidywalny tydzień odbiera Wam oddech, ${aN(ctx)} reaguje ostrym buntem oraz prowokacją.`;
  P['lilith-moon'] = (ctx, h) => h
    ? `Przy sobie możecie otwarcie okazać słabość oraz łzy, nie obawiając się oceny czy chłodnego odrzucenia.`
    : `Potrzeba spokojnego domu zderza się tu z dawnym lękiem przed odrzuceniem, który wraca wieczorami.`;
  P['lilith-sun'] = (ctx, h) => h
    ? `Najmocniej przyciąga Was wzajemna niezależność od cudzych opinii oraz niechęć do grania narzuconych ról.`
    : `Pojawia się ciche sprawdzanie cierpliwości i prowokowanie dumy zamiast powiedzenia wprost, czego naprawdę brakuje.`;
  P['lilith-pluto'] = (ctx, h) => h
    ? `Rozumiecie swoje najgłębsze pragnienia bez wstydu i potraficie rozmawiać szczerze nawet o trudnych tematach.`
    : `Silne emocje oparte na dyskrecji i niedopowiedzeniach wciągają bardzo szybko, choć wymagają dużej uczciwości.`;
})();

// 2. Archetypy kompozytowe, midpointy i domy
(function () {
  const COMPOSITE_ARCHETYPES = [
    'Ten związek karmi się działaniem i szczerością bez owijania w bawełnę. Gdy siedzicie bez celu w czterech ścianach, ta sama energia przeradza się w spór o drobiazg.',
    'Relacja opiera się na dotyku, wygodzie i spokojnej obecności w gorszy dzień. Czas działa na Waszą korzyść, jeśli poza obowiązkami dbacie też o fizyczną bliskość.',
    'Łączy Was rozmowa, humor i ciekawość tego, co partner myśli pod koniec dnia. Dystans pojawia się wtedy, gdy zgrabne żarty zasłaniają prawdziwe uczucia.',
    'Budujecie spokojny dom za własnymi drzwiami z dala od cudzego hałasu. Najwięcej zyskacie wtedy, gdy zamiast milczeć z żalem, nazwiecie swoje potrzeby wprost.',
    'W tej relacji liczy się rozmach, duma z siebie nawzajem i wyraźne gesty. Związek gaśnie wtedy, gdy wzajemna uwaga znika w natłoku zwykłych spraw.',
    'Uczucia okazujecie tu przez konkretną pomoc i porządkowanie spraw wokół siebie. Uważajcie jedynie, by ciągłe poprawianie detali nie wyparło swobodnej zabawy.',
    'Cenicie tu takt, umiar i rozmowę bez krzyku nawet przy różnicy zdań. Bliskość słabnie wtedy, gdy w imię spokoju przemilczacie niewygodne pytania.',
    'W tym układzie nie udaje się grać półprawd ani chować za uprzejmością. Najmocniejsze zaufanie rodzi się wtedy, gdy rozmawiacie szczerze o tym, czego najbardziej się boicie.',
    'Ta relacja potrzebuje ruchu, podróży i wspólnych planów wykraczających poza sam dom. Świetnie ożywia Was zmiana miejsca oraz rozmowa bez zamykania w schemacie.',
    'Budujecie więź z myślą o latach, opierając się na słowności i wzajemnym szacunku. Jeśli tylko nie zamykacie uczuć pod samymi obowiązkami, ten układ z czasem tylko zyskuje.',
    'Trzyma Was razem przyjaźń, brak sztucznych ról i szacunek dla odrębnych pasji. Bliskość oddycha swobodnie wtedy, gdy nikt nikogo nie próbuje kontrolować.',
    'Bardzo szybko wyczuwacie swoje zmęczenie i nastroje jeszcze przed pierwszą rozmową. Chroni Was spokój własnego domu, pod warunkiem że jasno stawiacie własne granice.'
  ];

  function getVerdict(d, dos) {
    return window.__SYNASTRY_FREE_TEXTS__ ? window.__SYNASTRY_FREE_TEXTS__.getVerdict(d, dos) : { title: '', summary: '' };
  }

  const MIDPOINT_SIGN_DESCRIPTIONS = {
    compSun: [
      'Łączy Was odwaga robienia pierwszego kroku bez asekuracji, ale relacja szybko gaśnie w nudzie.',
      'Budujecie trwały związek oparty na dotyku, wygodzie i wierności odpornej na trudniejszy miesiąc.',
      'Napędzają Was nocne rozmowy, wspólna ciekawość świata i swoboda w zmianie planów.',
      'Szukacie za zamkniętymi drzwiami prywatnego azylu, przy którym można wreszcie odpocząć.',
      'Dajecie sobie odwagę i dumę z bycia razem wtedy, gdy nie żałujecie sobie otwartego uznania.',
      'Okazujecie troskę przez uważną pomoc, punktualność i porządkowanie wspólnych spraw.',
      'Utrzymujecie w relacji umiar, kulturę sporu i chęć szukania sprawiedliwych rozwiązań.',
      'Najmocniej zbliża Was szczerość bez masek oraz gotowość rozmowy o tym, co trudne.',
      'Ożywia Was wspólny horyzont, wyjazdy w nieznane i patrzenie naprzód bez lęku.',
      'Czas działa tu na korzyść słowa dotrzymanego nawet w gorszym tygodniu bez świadków.',
      'Tworzycie przyjaźń wolnych ludzi, którzy nie chcą grać narzuconych z zewnątrz ról.',
      'Rozumiecie swoje nastroje z półsłów i najlepiej regenerujecie się z dala od miejskiego hałasu.'
    ],
    compMoon: [
      'W domu szybko robi się głośno, ale krótka rozmowa bez chowania żalu od razu oczyszcza powietrze.',
      'Odpoczywacie najlepiej przy spokojnym poranku, dobrym jedzeniu i bliskości ciała bez gonitwy.',
      'Napięcie dnia schodzi z Was przy rozmowie, wspólnym śmiechu i wyjściu między ludzi.',
      'Wyczuwacie nastrój partnera zaraz po wejściu i naturalnie otaczacie się opieką.',
      'Dom nabiera ciepła wtedy, gdy chwalicie się na co dzień i nie gryziecie drobnymi złośliwościami.',
      'Bezpieczeństwo opiera się na słowności w drobiazgach oraz wspólnym ogarnianiu spraw domu.',
      'W mieszkaniu unikacie krzyku, a równowaga wraca wtedy, gdy mówicie do siebie łagodnie.',
      'Pragniecie w domu pełnej wyłączności, a wspólne przejście przez trudną noc mocno Was spaja.',
      'Mieszkanie nie może Was ograniczać — najlepiej odpoczywacie przy otwartych oknach i planach wyjazdów.',
      'Zaufanie budujecie powoli przez konsekwencję, bez potrzeby głośnych deklaracji przy innych.',
      'Pod jednym dachem musicie zostawić sobie trochę prywatnej przestrzeni na własne myśli.',
      'Wystarczy Wam cicha obecność po ciężkim dniu, bez tłumaczenia każdej drobnej sprawy.'
    ],
    compVenus: [
      'Uczucia rozgrzewają się tu przez śmiałe gesty, spontaniczność i mocny uścisk od progu.',
      'Bliskość smakuje najlepiej przy dobrym jedzeniu, ładnych przedmiotach i dotyku bez zegarka.',
      'Uwodzicie się słowem, drobną niespodzianką i wspólną zabawą w nowe skojarzenia.',
      'Czułość zapisuje się w drobnych pamiątkach, wspólnym gotowaniu i trosce o pamięć chwil.',
      'Chętnie celebrujecie siebie nawzajem przez wyraźne komplementy i gesty poza okazją.',
      'Miłość widać w dyskretnej uwadze na drobiazgi, których większość ludzi wcale nie zauważa.',
      'Szukacie ładnej oprawy spotkań, taktu i dotyku bez gonitwy.',
      'Najmocniej przyciągają Was wieczory we dwoje bez wstydu, z pełną uwagą skierowaną na siebie.',
      'Miłość odżywa w drodze, podczas wyjazdów w nowe miejsca i spontanicznych zmian planu.',
      'Wybieracie rzeczy i gesty trwałe, które nie potrzebują krzykliwych ozdobników.',
      'Najbardziej pociąga Was to, co nieoczywiste, własne i wolne od gotowych schematów.',
      'Zbliżacie się przy muzyce, przygaszonym świetle i czułości odrywającej od spraw dnia.'
    ],
    compMars: [
      'Decyzje podejmujecie szybko i bez wahania, a kłótnie wybuchają ostro, ale kończą się w kilka minut.',
      'Działacie wolniej, lecz niezwykle wytrwale — kiedy zabierzecie się za wspólny plan, dowozicie go do końca.',
      'W kryzysie ratuje Was zwinność, celny żart oraz szybka zmiana podejścia zamiast uporu.',
      'Wasza energia budzi się od razu wtedy, gdy trzeba obronić dom albo kogoś z bliskich.',
      'Macie odwagę stawiać na duże cele i potrzebujecie wzajemnego uznania w działaniu.',
      'Rozwiązujecie problemy konkretnie i dokładnie, choć w stresie łatwo wpaść w wytykanie błędów.',
      'Unikacie brutalnych starć na rzecz rozmowy i ustaleń, dopóki żadne z Was nie przekroczy granicy taktu.',
      'W działaniu i w sypialni idziecie na całość, nie znosząc półprawdy ani wycofywania się w połowie kroku.',
      'Napędza Was apetyt na ryzyko i wspólne wyzwania wyprowadzające poza bezpieczny schemat.',
      'W trudniejszym momencie stawiacie na cierpliwy plan i chłodne nerwy — z czasem działacie jeszcze sprawniej.',
      'Łamiecie utarte sposoby działania i najlepiej radzicie sobie wtedy, gdy robicie rzeczy po swojemu.',
      'Działacie na wyczucie chwili i dobrze dopasowujecie się w łóżku bez potrzeby ostrych sporów.'
    ],
    marriage: [
      'Ten układ potrzebuje żywej energii i partnerów z własnym zdaniem, którzy mówią wprost, czego chcą.',
      'Stały związek buduje się tu przez dotyk, wierność oraz zapewnienie bezpiecznego zaplecza bez nagłych wahań.',
      'Długą więź utrzymuje żywa rozmowa przez lata — zanim pojawi się przyzwyczajenie, potrzebujecie prawdziwej przyjaźni.',
      'Fundamentem jest ciepły dom za własnymi drzwiami, gdzie czułość i lojalność chronią przed światem.',
      'Związek rośnie wtedy, gdy potraficie stawać po swojej stronie otwarcie i chwalić się nawzajem bez fałszu.',
      'Najwięcej znaczy tu niezawodność w zwykłych sprawach, ważąca znacznie więcej niż głośne obietnice.',
      'Zaufanie opiera się na partnerskim szacunku, wspólnym podejmowaniu decyzji i rozmowie bez podnoszenia głosu.',
      'Potrzebujecie bliskości opartej na pełnej szczerości, przy której wreszcie można odłożyć ostrożność.',
      'Stały związek utrzymuje poczucie humoru, wspólne plany wyjazdów oraz przestrzeń na własne pasje.',
      'Budujecie zaufanie powoli, ale solidnie na lata — słowo dotrzymane w kryzysie znaczy tu wszystko.',
      'Najlepiej sprawdza się układ dwóch wolnych ludzi szanujących swoją niezależność zamiast ciasnych ról.',
      'Wspiera Was ciche zrozumienie bez tysiąca tłumaczeń oraz czułość, gdy w świecie jest zbyt ostro.'
    ],
    desire: [
      'Przyciąganie budzi się od razu przez bezpośredni kontakt wzrokowy, śmiały ruch i wyraźną inicjatywę bez długich podchodów.',
      'Pragnienie narasta wolniej przez dotyk skóry, smak, wygodę oraz bliskość bez zerkania na zegarek.',
      'Chemia rodzi się najpierw w słowach, półuśmiechu i aluzji rzuconej podczas rozmowy.',
      'Pożądanie otwiera się wtedy, gdy drzwi są zamknięte, a w relacji panuje spokojne zaufanie.',
      'Napięcie między Wami rośnie w świetle uwagi, śmiałych komplementów i pełnego skupienia na partnerze.',
      'Pociąga tu opanowanie, zadbane detale i dłoń uważna na najcichszą reakcję ciała.',
      'Zbliżenia potrzebują dobrego nastroju, taktu, półmroku i chwili wprowadzenia bez brutalnego tempa.',
      'Przyciąganie ma tu mocny, głęboki ton — liczy się uważne spojrzenie, wyłączność i bliskość bez zasłon.',
      'Najbardziej rozpala spontaniczność w drodze, śmiech i brak sztywnego scenariusza wieczoru.',
      'Pod spokojem na co dzień kryje się silny żar — działa tu powaga charakteru i powolne skracanie dystansu.',
      'Przyciąga świeżość, poczucie humoru i swoboda — pożądanie słabnie od razu, gdy pojawia się kontrola albo sztywny schemat.',
      'Zbliżacie się najłatwiej wieczorem przy ulubionej muzyce, z dala od presji i hałasu dnia.'
    ]
  };

  const HOUSE_MEANINGS = {
    1: 'Od pierwszych chwil widać silne wrażenie fizyczne — naturalnie poprawiacie przy sobie sylwetkę i szukacie kontaktu wzrokowego.',
    2: 'Dotyka spraw poczucia wartości, dotyku oraz tego, jak razem podchodzicie do wspólnych pieniędzy i wygody.',
    3: 'Rozmowy płyną tu szeroko do późna: mnożą się wiadomości, żarty i wspólna ciekawość drobiazgów dnia.',
    4: 'Budzi poczucie spokojnego domu i prywatnego azylu — przy tej osobie szybciej schodzi napięcie po pracy.',
    5: 'Podkręca flirt, śmiech i zmysłową zabawę, dzięki czemu nawet po latach łatwiej wracać do randek.',
    6: 'Przekłada się na praktyczną troskę w zwykłym tygodniu, podział spraw domowych i dbanie o zdrowie.',
    7: 'Klasyczny ślad stałego partnerstwa: w tym kontakcie naturalnie szuka się równego głosu i poważnych deklaracji.',
    8: 'Wchodzi w strefę sypialni, zaufania oraz wspólnych pieniędzy — tu mało co zostaje na powierzchni.',
    9: 'Poszerza wspólny horyzont poprzez wyjazdy, rozmowy o wartościach i odwagę wychodzenia poza stare nawyki.',
    10: 'Wzmacnia wspólne ambicje i odbiór na zewnątrz — wspieracie swoje cele zawodowe i pozycję.',
    11: 'Wzmacnia przyjaźń, wspólne towarzystwo oraz rozmowy o planach na kolejne lata bez sztywnych ról.',
    12: 'Działa po cichu za kulisami: budzi silną intuicję na nastroje partnera, ale wymaga pilnowania jasnych granic.'
  };

  window.__SYN_COMPOSITE_TEXTS__ = { COMPOSITE_ARCHETYPES, getVerdict, MIDPOINT_SIGN_DESCRIPTIONS, HOUSE_MEANINGS };
})();

// 3. Profile prezentowe i sfery bliskosci
(function () {
  window.__SYN_GIFT_PROFILES__ = [
    {
      sign: 'Baran',
      m: {
        conflict: 'Reaguje od razu i mówi wprost, co myśli. Zamiast dwóch dni milczenia woli pięć minut ostrej wymiany zdań.',
        venusGift: 'Lubi gesty śmiałe i bez kalkulacji. Zachowawcze drobiazgi go nudzą; potrzebuje sygnału, że potrafisz spakować torbę wieczorem i ruszyć w drogę bez wahania.',
        openKey: 'Mów wprost bez aluzji i daj mu prawo do własnej decyzji. Gdy wyczuje grę na zwłokę, tylko się nakręca.',
        secretGift: 'Nocna jazda po pustym torze lub flakon wyrazistych perfum z nutą skóry, dymu i czarnego pieprzu.'
      },
      f: {
        conflict: 'Zapala się w kilka sekund, gdy wyczuje lekceważenie. Odkładanie trudnej rozmowy na jutro odbiera jak zbywanie jej emocji.',
        venusGift: 'Ceni gesty odważne i żywe. Pociąga ją partner, który w napiętej chwili zachowuje spokój, bierze inicjatywę i nadaje rytm wieczoru.',
        openKey: 'Przejdź do konkretu i nie owijaj odpowiedzi w ogólniki. Doceni, gdy utrzymasz spokój zamiast uciekać przed sporem.',
        secretGift: 'Niszowy ekstrakt perfum z nutą różowego pieprzu i żywicy albo dwa bilety wręczone godzinę przed wyjazdem.'
      }
    },
    {
      sign: 'Byk',
      m: {
        conflict: 'W napięciu zamyka się i broni własnego tempa. Pod naciskiem nie przyspiesza, tylko wycofuje się w uparte milczenie.',
        venusGift: 'Otwiera go namacalna jakość i zmysłowy spokój: kolacja bez gonitwy, miękki kaszmir w dotyku oraz rzeczy szlachetniejące z upływem lat.',
        openKey: 'Nie naciskaj na odpowiedź od razu i nie podnoś głosu. Spokojny ton i dotrzymanie drobnej obietnicy otwierają go pewniej niż argumenty.',
        secretGift: 'Ciężki szlafrok z czesanego kaszmiru albo rzemieślnicza woda kolońska z figowcem i sandałowcem.'
      },
      f: {
        conflict: 'Kiedy w relacji brakuje jej oparcia i taktu, wycofuje się w chłód. Nie podnosi głosu, tylko ogranicza bliskość i obserwuje partnera.',
        venusGift: 'Ceni jakość wyczuwalną pod palcami: gładki jedwab, stare drewno, spokojną kolację oraz przedmioty odporne na sezonowe mody.',
        openKey: 'Daj jej czas na oswojenie tematu i pokaż słowność w małych sprawach. Zaufanie wraca u niej przez czyny, a nie pośpiech w słowach.',
        secretGift: 'Jedwabny szlafrok w kolorze szampana albo ciężka świeca o zapachu figowca i drzewa sandałowego.'
      }
    },
    {
      sign: 'Bliźnięta',
      m: {
        conflict: 'Zasłania się żartem i szybką ripostą. Im cięższa atmosfera w domu, tym chętniej zmienia temat albo ucieka w ironię.',
        venusGift: 'Budzi go rozmowa z drugim dnem, zaskoczenie i błyskotliwy flirt ponad stołem. Podarunek bez historii usypia jego ciekawość od razu.',
        openKey: 'Nie rób z rozmowy przesłuchania za zamkniętymi drzwiami. Krótki spacer i lżejszy ton szybciej przywracają dialog.',
        secretGift: 'Limitowany album fotograficzny albo bilety na nocny spektakl w innym mieście przed wspólną kolacją.'
      },
      f: {
        conflict: 'Gdy czuje ciężar wyrzutów i próbę zamknięcia w nudzie, odpala ciętą ripostę albo znika we własnych sprawach.',
        venusGift: 'Porywa ją dowcip, gra skojarzeń i gest otwierający okno na świat. Ceni przedmioty z ukrytą historią zamiast banałów z głównej witryny.',
        openKey: 'Daj jej przestrzeń na złapanie oddechu i rozmawiaj bez zazdrości o jej czas. Otwiera się wtedy, gdy nikt nie trzyma jej pod kontrolą.',
        secretGift: 'Kolekcjonerska księga sztuki albo koperta z zagadką prowadząca do nieznanej restauracji na końcu miasta.'
      }
    },
    {
      sign: 'Rak',
      m: {
        conflict: 'Wycofuje się w ciszę i obserwuje, czy zauważysz dystans. Długo pamięta szorstki ton głosu, bo bardzo boi się odrzucenia.',
        venusGift: 'Pragnie domowego spokoju i rzeczy świadczących o pamięci. Najmocniej trafia gest mówiący wprost: pamiętam, co jest dla Ciebie ważne.',
        openKey: 'Rozmawiaj z nim w cztery oczy bez kpin i przytyków przy innych. Musi usłyszeć, że zostajesz obok mimo gorszego dnia.',
        secretGift: 'Zegarek lub spinki z grawerunkiem współrzędnych pierwszego spotkania albo ciężki koc z wełny merynosów.'
      },
      f: {
        conflict: 'Cichnie wśród zwykłych zajęć i czeka, aż sama obecność podpowie Ci, co ją zabolało. Niewypowiedziane żale potrafi długo nosić w sobie.',
        venusGift: 'Szuka ciepła z dala od hałasu ulicy. Najcenniejsze są drobiazgi niosące wspomnienie wspólnego świtu i troskę o jej spokój.',
        openKey: 'Zacznij od zapewnienia o lojalności, zanim zaczniesz wyjaśniać racje. Poczucie bezpieczeństwa zamyka u niej potrzebę milczenia.',
        secretGift: 'Złoty medalion z wyrytą datą albo pościel z ciężkiego morwowego jedwabiu.'
      }
    },
    {
      sign: 'Lew',
      m: {
        conflict: 'Kiedy czuje chłód i brak uwagi, chowa zranienie za urażoną dumą. Najtrudniej znosi poczucie bycia na drugim planie.',
        venusGift: 'Potrzebuje rozmachu, światła i gestu, przy którym pokój na chwilę milknie. Rzecz dla niego ma nieść wyrazisty znak szacunku.',
        openKey: 'Doceń jego intencje na osobności i nigdy nie podważaj go przy znajomych. Uznanie rozpuszcza u niego opór przed przyznaniem się do błędu.',
        secretGift: 'Rzemieślniczy sygnet z 18-karatowego złota albo prywatna degustacja rocznikowej whisky wieczorem.'
      },
      f: {
        conflict: 'Gdy czuje się pomijana w planie tygodnia, szybko traci ciepło w głosie. Nie lubi prosić o uwagę i odsuwa się z dystansem.',
        venusGift: 'Lubi pełny format i światło bez oszczędzania na detalu. Prezent ma jej przypominać, że jest wybrana ponad cały gwar ulicy.',
        openKey: 'Odłóż telefon i poświęć jej pełną uwagę bez dzielenia wieczoru na inne sprawy. Wyraźny znak, że jest ważna, od razu łagodzi ton.',
        secretGift: 'Rzeźbiarska biżuteria ze złota albo kolacja przy świecach nad ciemną panoramą miasta.'
      }
    },
    {
      sign: 'Panna',
      m: {
        conflict: 'Zamiast podnosić głos, przechodzi do suchego wyliczania potknięć. Ta drobiazgowość pozwala mu opanować niepokój przy chaosie.',
        venusGift: 'Czyta miłość w drobiazgach niewidocznych dla tłumu. Porywa go szlachetne rzemiosło, czysta forma i rzecz rozwiązująca zwykły kłopot.',
        openKey: 'Dotrzymaj ustalonej godziny i uporządkuj choć jedną zaległą sprawę. Konkretny gest uspokaja go szybciej niż długie wyznania.',
        secretGift: 'Japońskie pióro wieczne o czystej linii albo skórzana teczka podróżna szyta ręcznie we Florencji.'
      },
      f: {
        conflict: 'Kiedy zmęczenie odbiera jej cierpliwość, poprawia drobiazgi w organizacji domu, osłaniając lęk przed utratą kontroli.',
        venusGift: 'Wycisza ją minimalizm bez krzykliwych metek, naturalny surowiec i gest odciążający ją bez pytania.',
        openKey: 'Przejmij jedno zadanie od początku do końca bez dziesięciu pytań o szczegóły. Gdy zdejmiesz z niej ciężar dnia, znika napięcie.',
        secretGift: 'Apteczny flakon czystych olejków albo dyskretny pierścionek z surowym kamieniem.'
      }
    },
    {
      sign: 'Waga',
      m: {
        conflict: 'Unika krzyku i chaotycznych scen. Wycofuje się w dystans, waży w myślach proporcje wkładu i czeka na spokojną rozmowę.',
        venusGift: 'Lubi estetykę, dobre światło i takt. Przypadkowy drobiazg bez stylu potrafi zgasić w nim cały zachwyt.',
        openKey: 'Zacznij spokojnym tonem i nie stawiaj go pod ścianą. Gdy zachowasz umiar w słowach, chętnie poszuka porozumienia.',
        secretGift: 'Flakon niszowych perfum z paryskiego domu albo kolekcjonerski album dawnej architektury.'
      },
      f: {
        conflict: 'Zachowuje nienaganną formę, nawet gdy w środku narasta żal. Długo przemilcza zgrzyty w imię spokoju, zanim się oddali.',
        venusGift: 'Szuka harmonii w dotyku, proporcji i głosie. Nerwowe tempo i brak taktu zabijają jej pragnienie jeszcze przed deserem.',
        openKey: 'Przeproś za ostry ton bez tłumaczenia się i daj jej chwilę na złapanie równowagi. Wraca do bliskości, gdy czuje równy dialog.',
        secretGift: 'Flakon niszowych perfum z Paryża albo rzeźbiarski wazon z ciężkiego szkła Murano.'
      }
    },
    {
      sign: 'Skorpion',
      m: {
        conflict: 'Źle znosi półprawdy i wymijające odpowiedzi. W sporze milknie, uważnie słucha głosu i wyczuwa moment przemilczenia.',
        venusGift: 'Omija powierzchowne błahostki. Pragnie rzeczy z głębią i charakterem — takich, które niosą osobisty ładunek oraz pamięć chwil.',
        openKey: 'Powiedz mu całą prawdę bez upiększania i nie uciekaj przed trudnym pytaniem. Podejrzliwość mija u niego tylko przy faktach.',
        secretGift: 'Ekstrakt perfum z czarnym oudem, skórą i kadzidłem albo bibliofilskie wydanie klasyki o namiętności.'
      },
      f: {
        conflict: 'Drobna nieszczerość budzi w niej rezerwę. Wycofuje czułość i z dystansu sprawdza, czy partner postawi na prawdę.',
        venusGift: 'Czeka na intensywność i autentyczność. Upominek ma nieść zmysłowe napięcie, dyskretną tajemnicę albo wyraźny znak wyłączności.',
        openKey: 'Nie kręć w drobiazgach i stań przy niej otwarcie nawet przy niewygodnym temacie. Uczciwość rozbraja jej nieufność.',
        secretGift: 'Obsydianowy jedwab nocny albo ciężki ekstrakt z ciemnej róży, oudu i żywicy.'
      }
    },
    {
      sign: 'Strzelec',
      m: {
        conflict: 'Kiedy wyczuje ciężar wyrzutów albo kontrolę czasu, rzuca dosadne słowo bez dyplomacji i wychodzi przewietrzyć głowę.',
        venusGift: 'Kocha przestrzeń, daleki horyzont i śmiech w biegu. Prezent ma obiecywać przygodę, książkę pisaną w drodze albo smak nowego miasta.',
        openKey: 'Nie rozliczaj go z każdej godziny i nie krępuj zakazami. Dobra wiara i odrobina humoru szybciej kończą kłótnię niż kazanie.',
        secretGift: 'Skórzana torba weekendowa z biletem w kieszeni albo rzadki trunek przywieziony z daleka.'
      },
      f: {
        conflict: 'W dusznej powtarzalności zaczyna się szarpać. W złości mówi za dużo, lecz gdy minie napięcie, nie nosi urazy.',
        venusGift: 'Ożywia ją ruch, horyzont i odwaga wyobraźni. Poruszają ją rzeczy otwierające nową drogę albo wyrywające z piątkowej nudy.',
        openKey: 'Daj jej swobodę ruchu i nie narzucaj roli domowego strażnika. Zbliża się wtedy, gdy widzi w Tobie kompana.',
        secretGift: 'Ręcznie szyty dziennik podróży z biletem w okładce albo biżuteria ze wzorem dawnych map nieba.'
      }
    },
    {
      sign: 'Koziorożec',
      m: {
        conflict: 'Chowa się w pracy i chłodzi głos. Odcina czułość, bo za obowiązkami ukrywa obawę, że okaże słabość.',
        venusGift: 'Rozumie cichą klasę bez krzykliwych metek. Szlachetny metal, stara skóra i rzecz kupiona na dwadzieścia lat znaczą więcej niż sezonowy szał.',
        openKey: 'Uszanuj jego wysiłek i mów konkretnie, bez teatralnych gestów. Gdy czuje, że może na Tobie polegać, sam zdejmuje dystans.',
        secretGift: 'Klasyczny zegarek na pasku ze skóry, aktówka z włoskiej licówki albo rocznikowa butelka z prywatnej piwnicy.'
      },
      f: {
        conflict: 'Chowa emocje za uprzejmością i cichnie bez awantury. Pod samowystarczalnością nosi obawę, że w kryzysie zostanie sama.',
        venusGift: 'Ceni dyskretną doskonałość formy i rzeczy odporne na czas. Omija głośne nowości; wybiera rzemiosło o spokojnej, ponadczasowej klasie.',
        openKey: 'Przejmij część obowiązków bez proszenia po raz trzeci i dotrzymaj słowa. Zyskuje spokój, gdy nie musi wszystkiego dźwigać sama.',
        secretGift: 'Ciężki szal z czystego kaszmiru, prosta torebka bez logo albo pierścień z matowego onyksu.'
      }
    },
    {
      sign: 'Wodnik',
      m: {
        conflict: 'Wyłącza emocje w ułamku sekundy i ogląda spór z chłodnego dystansu. Im mocniej naciskasz na wyznania, tym bardziej się cofa.',
        venusGift: 'Pociąga go osobliwość i przedmiot nie z tego katalogu. Masowa produkcja ze sklepowej sieci od razu go nudzi.',
        openKey: 'Daj mu przestrzeń na ochłonięcie i traktuj go po partnersku, bez prób narzucania reguł. Wraca do rozmowy, kiedy opadną nerwy.',
        secretGift: 'Surowy gramofon o czystym brzmieniu, rzadki sprzęt audio albo sygnowana grafika młodego artysty.'
      },
      f: {
        conflict: 'Chowa się za uprzejmością i ucieka myślami mimo wspólnego wieczoru. Nacisk zamyka ją we własnym świecie.',
        venusGift: 'Otwiera ją to, co osobne, nieoczywiste i wolne od schematu. Szuka znaku, że dostrzegasz w niej prawdziwą indywidualność.',
        openKey: 'Rozmawiaj na równi bez zaborczych pytań o to, gdzie znika myślami. Zbliża ją poszanowanie jej niezależności.',
        secretGift: 'Rzeźbiarska biżuteria z małej pracowni, zapach o mineralnej nucie albo winyl z archiwum.'
      }
    },
    {
      sign: 'Ryby',
      m: {
        conflict: 'Przejmuje napięcie w domu, po czym ucieka w sen, muzykę albo milczenie. Przy szorstkim tonie zamyka się, chroniąc wrażliwość.',
        venusGift: 'Wypatruje znaków między wierszami i nastroju chwili. Najmocniej działają rzeczy budzące wspomnienia, spokój i cichą wyobraźnię.',
        openKey: 'Ścisz głos i zapytaj, co go przytłoczyło, zanim zaczniesz wytykać błędy. Gdy nie czuje ostrego ataku, sam opowiada o żalach.',
        secretGift: 'Winyl z nocną muzyką filmową, porządne słuchawki albo żywiczne kadzidło o zapachu cedru i dymu.'
      },
      f: {
        conflict: 'Głęboko przeżywa cudzy gniew, szybko cichnie ze wzruszenia albo chowa się za niedopowiedzeniem. Ostry ton rani ją mocniej niż treść sporu.',
        venusGift: 'Pragnie poezji w zwykłym geście i ciepła po zachodzie słońca. Upominek ma wyciszać zmysły i budować spokojny wieczór.',
        openKey: 'Przytul ją i okaż cierpliwość, zanim padną zarzuty. Kiedy czuje bezpieczeństwo, przestaje zamykać się w ciszy.',
        secretGift: 'Wieczorny zestaw kąpielowy z solą morską i różą damasceńską albo jedwabna opaska na oczy.'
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
    'sun-uranus': { h: 'Przy sobie łatwiej odpuścić cudze oczekiwania i wybrać własny, autentyczny sposób na wspólne życie.', c: 'Pojawiają się nagłe zmiany decyzji i ostry sprzeciw wtedy, gdy któreś z Was poczuje zbyt mocny nacisk.' },
    'moon-uranus': { h: 'Potraficie rozładować domowe napięcie celnym żartem oraz okazać sobie czułość w nieoczekiwanym momencie.', c: 'Gdy w mieszkaniu robi się zbyt ciasno od emocji, pojawia się nagła potrzeba dystansu i wyjścia w swoje sprawy.' },
    'uranus-venus': { h: 'Od pierwszego spotkania towarzyszy Wam żywa iskra oraz ciekawość, dzięki którym trudno tu o nudę.', c: 'Potrzeba własnej swobody odzywa się często dokładnie wtedy, gdy partner czeka już na spokojną deklarację.' },
    'mars-uranus': { h: 'Wnosicie do sypialni śmiały temperament oraz odwagę do działania od razu bez długiego wahania.', c: 'W złości potraficie wybuchnąć w jednej sekundzie i równie nagle przerwać rozmowę przed wyciszeniem emocji.' },
    'mercury-uranus': { h: 'Łączą Was szybkie skojarzenia, wspólne pomysły oraz błyskotliwe poczucie humoru ratujące gorszy dzień.', c: 'Niecierpliwe przerywanie w pół zdania i skakanie po tematach utrudniają spokojne dokończenie ważnej rozmowy.' },
    'neptune-sun': { h: 'Wyczuwacie swoje nastroje z dużą wrażliwością i potraficie wybaczać sobie drobne potknięcia w trudniejszym czasie.', c: 'Niedopowiedzenia oraz brak twardych ustaleń sprawiają, że łatwo uwierzyć w wyobrażenie zamiast sprawdzić fakty.' },
    'moon-neptune': { h: 'Odgadujecie nastrój partnera jeszcze zanim cokolwiek powie i potraficie otoczyć się łagodną troską.', c: 'Zacierają się wyraźne granice, przez co łatwo o ciche żale, że partner sam nie domyślił się potrzeby.' },
    'neptune-venus': { h: 'Tworzycie nastrojowe wieczory pełne muzyki, czułości oraz delikatności oderwanej od biegu tygodnia.', c: 'Łatwo tu zakochać się we własnym wyobrażeniu i przeżyć rozczarowanie przy zderzeniu ze zwykłą prozą dnia.' },
    'mars-neptune': { h: 'Bliskość opiera się na uważnym dotyku oraz zmysłowości, w której liczy się wspólny nastrój chwili.', c: 'Zamiast otwartego sporu pojawia się bierny opór oraz wymijające odpowiedzi tam, gdzie potrzeba prostej decyzji.' },
    'mercury-neptune': { h: 'Rozmawiacie o muzyce, snach i skojarzeniach, rozumiejąc swoje intencje bez długiego tłumaczenia.', c: 'Ważne ustalenia oraz daty łatwo gubią się w niedopowiedzeniach, dlatego warto potwierdzać je jasno na głos.' }
  };

  const PLANET_HOUSE = {
    sun: {
      1: 'Od pierwszych minut przy tej osobie łatwiej wyprostować plecy i poczuć pewność siebie.',
      4: 'Wieczory we wspólnym mieszkaniu szybciej spuszczają ciśnienie po pracy.',
      5: 'Rozbudza flirt, wspólną zabawę i ochotę pokazywania się razem między ludźmi.',
      7: 'Przyciąga partnerską uwagę — naturalnie szuka się tu bliskości i równego głosu.',
      8: 'Wchodzi w strefę intymności, zaufania i wspólnych pieniędzy, gdzie mało co bywa powierzchowne.',
      10: 'Wzmacnia wspólne ambicje — nawzajem dodajecie sobie odwagi i wspieracie swoją pozycję.',
      12: 'Działa dyskretnie za kulisami: budzi silne przeczucia, ale sprzyja przemilczaniu pretensji.'
    },
    moon: {
      1: 'Daje natychmiastowe wyczucie nastroju drugiej osoby już przy porannej kawie.',
      4: 'Tworzy poczucie bezpiecznego domu — obecność tej osoby wycisza nerwy po trudnym dniu.',
      5: 'Łączy czułość z lekkością i dotykiem; łatwo tu o bliskość bez sztywnej powagi.',
      7: 'Wiąże nastrój całego dnia z klimatem relacji — rośnie potrzeba bliskości i wspólnych decyzji.',
      8: 'Odsłania najgłębsze pragnienia i lęki w sypialni, gdzie trudno udawać obojętność.',
      10: 'Sprawia, że spokój z domu wprost przekłada się na stabilność w sprawach zawodowych.',
      12: 'Wyczuwa cudze zmęczenie przez ścianę — pilnujcie granic, by nie przejmować całego stresu.'
    },
    venus: {
      1: 'Wnosi wyraźny urok i lekkość — sam sposób bycia tej osoby przyciąga wzrok.',
      4: 'Wnosi przyjemny ład do mieszkania: dobre światło, wspólny stół i chęć dbania o dom.',
      5: 'Podtrzymuje romans i zmysłową ciekawość, dzięki czemu nawet po latach wracacie do randek.',
      7: 'Łagodzi spięcia i daje przyjemność ze zwykłego bycia razem pod jednym dachem.',
      8: 'Łączy silne pożądanie z pragnieniem wyłączności oraz pełnego zaufania w łóżku.',
      10: 'Dodaje taktu w sprawach publicznych i ociepla to, jak jesteście odbierani przez otoczenie.',
      12: 'Budzi cichą, prywatną czułość za zamkniętymi drzwiami — przywiązanie mocniejsze niż słowa.'
    },
    mars: {
      1: 'Błyskawicznie podnosi temperaturę: budzi zarówno pożądanie, jak i chęć rywalizacji.',
      4: 'Wnosi mnóstwo energii do spraw domowych — świetny do remontu, ostry przy sprzeczce w kuchni.',
      5: 'Przynosi odważną namiętność i śmiałą inicjatywę w sypialni bez czekania na zachętę.',
      7: 'Wywołuje otwarte spory, które szybciej oczyszczają atmosferę niż chowanie żalu po kątach.',
      8: 'Niesie mocne napięcie erotyczne oraz tarcia wokół wspólnych pieniędzy, zazdrości i granic.',
      10: 'Napędza wspólne cele i ambicje, dopóki nie walczycie o to, czyje zdanie będzie na wierzchu.',
      12: 'Potrafi wracać jako cicha irytacja — lepiej mówić o pretensjach od razu, zanim zamienią się w chłód.'
    },
    lilith: {
      1: 'Przyciąga surową pewnością siebie i niechęcią do grzecznych masek na pokaz.',
      4: 'Porusza dawne nawyki wyniesione z domu rodzinnego i uczy szczerości za zamkniętymi drzwiami.',
      5: 'Rozbudza śmiały flirt i potrzebę namiętności wolnej od grzecznych zasad.',
      7: 'Sprawdza na bieżąco, ile prawdziwej swobody mieści się w Waszym związku.',
      8: 'Otwiera sferę tabu, zazdrości i bezkompromisowej intensywności w łóżku.',
      10: 'Prowokuje komentarze otoczenia i każe bronić własnych wyborów po swojemu.',
      12: 'Budzi ukryte pragnienia, które w dzień rzadko padają przy kuchennym stole.'
    }
  };
  const FALLBACK_SPHERE = {
    2: 'poczucie własnej wartości, dotyk i decyzje o wspólnych pieniądzach.',
    3: 'rozmowy na co dzień, wiadomości i zwykłe spieranie się o drobiazgi.',
    6: 'wzajemną troskę w tygodniu, podział obowiązków i dbanie o zdrowie.',
    9: 'plany wyjazdów, naukę oraz odwagę wychodzenia poza stare przyzwyczajenia.',
    11: 'przyjaźń, wspólne towarzystwo oraz rozmowy o planach na kolejne lata.'
  };
  const FALLBACK_ACT = {
    sun: 'Wyraźnie ożywia', moon: 'Otwiera emocjonalnie i pogłębia', venus: 'Ociepla i wnosi czułość w',
    mars: 'Mocno nakręca, choć czasem zaostrza', lilith: 'Odziera z pozorów i sprawdza'
  };
  const COMP_SATURN = {
    Ogień: 'Trwałość rośnie tu wtedy, gdy duma ustępuje miejsca wzajemnemu szacunkowi i cierpliwości.',
    Ziemia: 'Daje twardy grunt — wspólne zobowiązania, dom oraz finanse krzepną z każdym rokiem.',
    Powietrze: 'Trzyma więź przez jasne ustalenia i rozmowę; chłód wchodzi przy unikaniu konkretów.',
    Woda: 'Sprawdza dojrzałość uczuć: zamiast sprawdzać się milczeniem, mówcie o obawach wprost.'
  };
  const DISARM_12 = [
    ['„Widzę, że Cię to wkurza. Powiedz krótko, co Cię boli, tylko bez krzyku.”', '„Nie uciekam od sporu. Zróbmy pięć minut przerwy na oddech i dokończmy temat.”', '„Słyszę Cię. Powiedz bez kręcenia, czego potrzebujesz ode mnie jeszcze dzisiaj.”', '„Nie spierajmy się teraz o ton. Ustalmy, co zmieniamy od jutra.”'],
    ['„Nie musisz odpowiadać w tej chwili. Pogadamy za pół godziny, kiedy opadną nerwy.”', '„Rozumiem Twoją granicę. Wracam do tamtej obietnicy i załatwię to dzisiaj.”', '„Możesz na mnie liczyć, nawet jeśli w tej sprawie mamy inne zdanie.”', '„Odpuśćmy ten spór na noc. Rano spojrzymy na to spokojniej.”'],
    ['„Przejdźmy się dziesięć minut, żeby nie kręcić się w kółko w czterech ścianach.”', '„Nie szukam winnego — opowiedz po swojemu, co poszło nie tak.”', '„Zatrzymajmy tę wymianę przytyków. Powiedzmy sobie po jednym najważniejszym zdaniu.”', '„Zmieńmy na chwilę miejsce, bo tutaj tylko przerzucamy się argumentami.”'],
    ['„Nigdzie stąd nie idę. Powiedz, co Cię w tym najbardziej dotknęło.”', '„Zostawmy tłumaczenia na później. Chodź na chwilę, nie ma między nami wrogości.”', '„Przepraszam za ostry ton. Nie chcę, żeby ten żal został w Tobie na noc.”', '„Pamiętam, co dla Ciebie ważne — porozmawiajmy o tym jutro bez nerwów.”'],
    ['„Doceniam wszystko, co robisz dla nas. Zobaczmy razem, gdzie nam się to rozjechało.”', '„Nie biorę tego przeciwko Tobie. Zależy mi, żebyśmy załatwili tę jedną sprawę.”', '„Odkładam telefon i słucham. Powiedz, czego w tym tygodniu zabrakło z mojej strony.”', '„Wiem, że zależy Ci tak samo mocno. Załatwmy to w cztery oczy bez dumy.”'],
    ['„Masz rację w tym jednym punkcie. Przejmę tę sprawę i dopilnuję terminu dzisiaj.”', '„Nie kłóćmy się o szczegóły sprzed tygodnia. Wybierzmy jedną rzecz do poprawy od razu.”', '„Widzę, ile spraw masz na głowie. Zostaw mi zakupy i rachunki do jutra.”', '„Zamiast wytykać błędy, zróbmy krótką listę na ten tydzień i zamknijmy temat.”'],
    ['„Przepraszam, jeśli zabrzmiało to zbyt ostro. Zależy mi na równym głosie między nami.”', '„Zatrzymajmy ten spór, zanim powiemy o dwa słowa za dużo. Wróćmy do tego ciszej.”', '„Nie chcę wymuszać zgody na siłę. Powiedz otwarcie, co nie daje Ci spokoju.”', '„Zadbajmy najpierw o ton rozmowy, a potem poszukamy rozwiązania dla nas.”'],
    ['„Powiem Ci wprost, bez ukrywania, co naprawdę o tym myślę.”', '„Nie uciekam od trudnego pytania i niczego przed Tobą nie chowam.”', '„Wiem, że wyczuwasz każde zawahanie — dlatego mówię Ci czystą prawdę.”', '„Nie sprawdzajmy się milczeniem. Zapytaj otwarcie, a dostaniesz szczerą odpowiedź.”'],
    ['„Zróbmy przerwę, przewietrzmy głowy i wróćmy do tego za godzinę bez wykładów.”', '„Nie trzymam Cię pod kontrolą ani nie rozliczam z zegarkiem. Po prostu mi powiedz.”', '„Zostawmy na chwilę powagę — nie chcę spędzić całego wieczoru na sądach.”', '„Powiedz bez ogródek, co Cię dusi, zamiast wychodzić bez słowa.”'],
    ['„Szanuję Twój czas i wysiłek. Ustalmy jedną zasadę, którą utrzymamy na stałe.”', '„Nie musisz dźwigać tego w pojedynkę. Podzielmy te obowiązki między siebie.”', '„Mówię krótko i konkretnie: zależy mi na nas i naprawię ten błąd bez wymówek.”', '„Odłóżmy pracę na dwadzieścia minut — ta sprawa nie ucieknie do rana.”'],
    ['„Daję Ci pół godziny dla siebie, a potem usiądziemy do tego z czystą głową.”', '„Nie zamykam Cię w żadnej roli. Powiedz po swojemu, co tu przestało działać.”', '„Przestańmy mówić z wysokości pretensji i pogadajmy normalnie, bez nacisku.”', '„Nikt nikomu nie dyktuje tu reguł. Znajdźmy wyjście dobre dla nas dwojga.”'],
    ['„Nie chcę podnosić głosu ani Cię przyciskać. Powiedz, co Cię najbardziej przytłoczyło.”', '„Widzę, że bardzo to przeżywasz. Usiądź ze mną chwilę bez tłumaczenia całego dnia.”', '„Nie lekceważę tego, co czujesz. Daj sobie kwadrans spokoju, jestem obok.”', '„Przemilczenie tego nic nie naprawi, ale nie musisz opowiadać wszystkiego od razu.”']
  ];
  const DISARM = { Ogień: DISARM_12[0].slice(0, 3), Ziemia: DISARM_12[1].slice(0, 3), Powietrze: DISARM_12[2].slice(0, 3), Woda: DISARM_12[3].slice(0, 3) };
  const TRIGGERS_12 = [
    ['Obrażanie się bez słowa zamiast otwartej rozmowy.', 'Odbieranie prawa do inicjatywy i ciągłe spowalnianie decyzji.', 'Wypominanie dawnych błędów podczas zwykłej wymiany zdań.', 'Przerywanie w pół zdania z ironicznym uśmieszkiem.'],
    ['Popędzanie w nerwach i stawianie ultimatum w środku nocy.', 'Niedotrzymywanie drobnych obietnic oraz lekceważenie budżetu.', 'Wymuszanie nagłych zmian bez uprzedzenia.', 'Wyśmiewanie potrzeby spokoju.'],
    ['Przesłuchania o każdą wiadomość w telefonie.', 'Kłótnie bez prawa do żartu i złapania dystansu.', 'Sztywne pilnowanie każdej godziny w grafiku.', 'Zamykanie rozmowy przed wysłuchaniem argumentów.'],
    ['Podnoszenie głosu w chwili zmęczenia.', 'Straszenie rozstaniem w zwykłej sprzeczce.', 'Wyśmiewanie troski o dom i bliskich.', 'Wycofywanie czułości na kilka dni w formie kary.'],
    ['Podważanie decyzji przy znajomych.', 'Traktowanie z góry albo lekceważenie wysiłku.', 'Porównywanie do innych osób.', 'Chłodna obojętność na to, czym chce się pochwalić.'],
    ['Ciągłe spóźnianie się bez uprzedzenia.', 'Składanie obietnic bez zamiaru ich spełnienia.', 'Zostawianie spraw w połowie bez wyjaśnienia.', 'Chaos we wspólnych ustaleniach i lekceważenie terminów.'],
    ['Krzyk, trzaskanie drzwiami i brak szacunku w sporze.', 'Zmuszanie do decyzji bez zapytania o zdanie.', 'Niesmaczne docinki w obecności innych ludzi.', 'Odmowa rozmowy na równych zasadach.'],
    ['Kłamstwo lub zatajanie faktów w drobnych sprawach.', 'Dwuznaczne żarty o lojalności przy obcych.', 'Zbywanie ważnych pytań wymijającą odpowiedzią.', 'Chłodne udawanie, że nic się nie stało.'],
    ['Kontrolowanie czasu i przesłuchania po powrocie do domu.', 'Czepianie się drobiazgów zamiast rozmowy o celu.', 'Narzekanie na każdy wyjazd lub zmianę planu.', 'Zamykanie w schemacie bez prawa do własnego zdania.'],
    ['Lekceważenie podjętych wspólnie zobowiązań.', 'Gwałtowne sceny zamiast rzeczowej rozmowy.', 'Podważanie pozycji w sprawach pracy i finansów.', 'Mieszanie starych pretensji do bieżących ustaleń.'],
    ['Narzucanie gotowej roli i zakazów w imię zazdrości.', 'Próby grania na poczuciu winy.', 'Wymuszanie rozmowy pod presją chwili.', 'Kontrolowanie znajomości oraz prywatnego czasu.'],
    ['Cynizm i szorstki ton w chwili słabości.', 'Kpina z intuicji i obaw partnera.', 'Wymuszanie deklaracji przy zmęczeniu.', 'Rozliczanie z każdej pomyłki bez cienia wyrozumiałości.']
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
    'Spontaniczny wyjazd bez sztywnego planu albo kolacja w nowym miejscu przed powrotem do domu.',
    'Wieczór bez zegarka: telefony w drugim pokoju, ciepłe światło, dobre wino i dotyk.',
    'Długa nocna rozmowa w spokojnej kawiarni o sprawach, na które w tygodniu brakuje czasu.',
    'Domowy wieczór przy zasłoniętych oknach: wspólne gotowanie, ulubiona muzyka i spokój.',
    'Wyjście bez okazji w eleganckim stroju — szczery komplement i pełna uwaga przez cały wieczór.',
    'Przejęcie jednego uciążliwego obowiązku w tygodniu i spokojny poranek we dwoje.',
    'Wyjście z klasą: półmrok kawiarni, teatr albo jazz i rozmowa bez sprawdzania telefonu.',
    'Bliskość bez cenzury — jedna szczera rozmowa przy zgaszonej lampie.',
    'Weekendowy wyjazd do innego miasta bez listy zwiedzania i spacer nowymi ulicami.',
    'Spokojny wieczór bez rozpraszaczy oraz rozmowa o jednym wspólnym celu na najbliższy rok.',
    'Niespodziewana zmiana planów w środku tygodnia bez wcześniejszej zapowiedzi.',
    'Wieczór przy muzyce z płyty bez ekranów — zwykła obecność ważniejsza niż długie dyskusje.'
  ];

  function getSaturnMilestones(score, satA, satB, karmaHits) {
    const kTxt = karmaHits === 0 ? 'bez ścisłych aktywacji Węzła' : (karmaHits === 1 ? 'z jedną ścisłą aktywacją Węzła' : `z ${karmaHits} aktywacjami Węzła`);
    const satTxt = satA === satB ? `ten sam znak Saturna (${satA})` : `zestawienie Saturna (${satA} i ${satB})`;
    return [
      score >= 65 ? 'Rok 1 (po pierwszych emocjach): płynne przejście do zwykłego rytmu bez utraty wzajemnego szacunku.' : 'Rok 1 (po pierwszych emocjach): wyraźna różnica tempa — warto od razu nazwać oczekiwania na głos zamiast zgadywać.',
      `Rok 3 (próba zwykłego życia): ${satTxt} sprawdza podział obowiązków, pieniędzy i granic domu.`,
      `Rok 7 (dojrzały układ): układ trwałości (${kTxt}) sprawdza umiejętność dbania o pragnienie ponad przyzwyczajeniem.`
    ];
  }
  function getTransitNote(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const target = w.aspect === 'Koniunkcja' ? (COMP_INS[w.cKey] || COMP_INS[w.cLabel] || `z ${w.cLabel}`) : `do ${COMP_GEN[w.cKey] || COMP_GEN[w.cLabel] || w.cLabel}`;
    const map = { jupiter: h ? 'lżejszy czas i więcej swobody we wspólnych planach' : 'pokusa przesady i składania obietnic na wyrost', saturn: h ? 'utrwalenie więzi i dojrzałe decyzje na lata' : 'próba granic wymagająca uczciwej rozmowy', uranus: h ? 'świeży impuls przełamujący przewidywalność' : 'napięcie wokół swobody — warto poluzować sztywny grafik', pluto: h ? 'pogłębienie zaufania bez uników' : 'test zazdrości — nie warto wchodzić w ciche sprawdziany' };
    return `${w.tLabel} (${w.aspect} ${w.sym} ${target} kompozytu) — ${map[w.tKey] || 'ważna zmiana rytmu'}.`;
  }
  function getTransitSummary(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const map = { jupiter: h ? 'Lżejszy czas i więcej swobody we wspólnych planach.' : 'Pokusa przesady i składania obietnic na wyrost.', saturn: h ? 'Utrwalenie więzi i dojrzałe decyzje na lata.' : 'Próba granic wymagająca uczciwej rozmowy.', uranus: h ? 'Świeży impuls przełamujący przewidywalność.' : 'Napięcie wokół swobody — warto poluzować sztywny grafik.', pluto: h ? 'Pogłębienie zaufania bez uników.' : 'Test zazdrości — nie warto wchodzić w ciche sprawdziany.' };
    return map[w.tKey] || 'Wyraźna zmiana rytmu w relacji.';
  }
  function getCoupleRitual(venIdx, moonEl) {
    const anchor = moonEl === 'Woda' ? 'ciepło i poczucie wyłączności' : moonEl === 'Ziemia' ? 'spokój oraz uważny dotyk' : moonEl === 'Powietrze' ? 'swobodna rozmowa' : 'śmiała inicjatywa';
    return `${RITUALS[venIdx % 12]} Najbardziej regeneruje Was wtedy ${anchor}.`;
  }
  function getPlanetHouseText(key, h) {
    if (PLANET_HOUSE[key] && PLANET_HOUSE[key][h]) return PLANET_HOUSE[key][h];
    if (FALLBACK_SPHERE[h] && FALLBACK_ACT[key]) return `${FALLBACK_ACT[key]} ${FALLBACK_SPHERE[h]}`;
    return 'Wyraźnie porusza tę sferę w zwykłym kontakcie między Wami.';
  }

  window.__SYN_EXPAND_DATA__ = { OUTER_PAIRS, COMP_SATURN, DISARM, TRIGGERS, getConflictScripts, getSaturnMilestones, getTransitNote, getTransitSummary, getCoupleRitual, getPlanetHouseText };
})();

// 5. Porownanie 1:1 (Merkury, Mars, Wenus)
(function () {
  'use strict';

  const MERC_12 = [
    'Mówi prosto z mostu. Decyzje podejmuje w kilka minut, a długie kazania albo wytykanie błędów od razu podnoszą mu ciśnienie.',
    'Słowa dobiera spokojnie i z namysłem. Potrzebuje czasu przed ważną deklaracją, a pod naciskiem krytyki twardo trzyma się swojego zdania.',
    'Myśli szybciej, niż zdąży skończyć zdanie. Kiedy atmosfera robi się zbyt gęsta, najchętniej ucieka w celny żart lub zmianę tematu.',
    'Najpierw wyłapuje ton głosu. Ostrożnie waży decyzje; po jednej szorstkiej uwadze zamyka się od razu.',
    'Pewność siebie w rozmowie przychodzi mu naturalnie. Decyduje śmiało, choć uwaga rzucona przy obcych potrafi zaboleć jak ujma.',
    'Zanim cokolwiek postanowi, sprawdza fakty na stole. Wyłapuje detale umykające reszcie i każdą uwagę o sobie bierze bardzo poważnie.',
    'Długo waży racje obu stron, unikając ostrego tonu. W sytuacjach wymagających decyzji w biegu czuje się wyraźnie nieswojo.',
    'Czyta między wierszami. Drąży temat do samego końca, nie decyduje pochopnie i zamyka się w milczeniu przy półprawdach.',
    'Patrzy szeroko zamiast grzęznąć w szczegółach. Mówi szczerze bez dyplomacji, szybko nudząc się długim sporem o drobiazg.',
    'Konkret i jasny plan ceni ponad długie wstępy. Wybory podejmuje po sprawdzeniu kosztów, bo emocjonalne dygresje odbierają mu cierpliwość.',
    'Rozmawia lekko, zupełnie po swojemu. Narzucanie jedynej słusznej opinii kończy się tu odsunięciem krzesła jeszcze przed argumentem.',
    'Mówi obrazami, wyczuwając nastrój w pokoju. Z twardą decyzją zwleka, dopóki oschły ton nie odbierze chęci do dialogu.'
  ];

  const MARS_12 = [
    'Działa bez długiego wstępu. W kryzysie od razu przejmuje ster, wybucha krótko i równie szybko wraca do zgody bez chowania urazy.',
    'Rozpędza się powoli, lecz zawsze dowozi sprawę do końca. Pod presją stawia twardy opór i długo pamięta naruszone granice.',
    'Łapie kilka spraw naraz. Złość rozładowuje w szybkiej wymianie zdań i po kwadransie potrzebuje już świeżego tematu.',
    'Rzadko atakuje wprost. W obronie bliskich ma ogromną siłę, choć w stresie częściej wycofuje się w ciszę albo rzuca cichą szpilę.',
    'Inicjuje z dużym rozmachem. W trudnej chwili broni godności, a złość mija dopiero wtedy, gdy poczuje szczere uznanie.',
    'Rozkłada problem na konkretne zadania. W nerwach zaczyna wytykać drobiazgi i porządkuje wszystko wokół.',
    'Z pierwszym krokiem czeka na zgodę. Unika głośnych awantur; przy zbyt mocnym nacisku potrafi nagle odciąć kontakt.',
    'Działa po cichu, z pełnym zaangażowaniem. W gniewie nie krzyczy, lecz długo pamięta każdy brak lojalności.',
    'Rzuca się w nowe plany z entuzjazmem. Gdy napięcie rośnie, ucieka w ruch lub wyjazd.',
    'Idzie naprzód cierpliwie według planu. W trudnym tygodniu chłodzi emocje i przekłada złość na konsekwentną pracę.',
    'Reaguje po swojemu. Pod presją ucina emocje i zamyka spór z chłodnego dystansu.',
    'Kieruje się wyczuciem chwili. Unika ostrego starcia, a po kłótni potrzebuje kwadransa ciszy.'
  ];

  const VENUS_12 = [
    'Okazuje uczucia wprost i lubi szybkie zbliżenie. Przewidywalna nuda oraz ciągła ostrożność bardzo szybko studzą tu zapał.',
    'Bliskość buduje przez dotyk, dobre jedzenie i stałość. Brak czasu oraz nerwowa niepewność potrafią zepsuć smak najlepszego wieczoru.',
    'Zakochuje się przez rozmowę i błyskotliwe wiadomości. Ciężka powaga bez odrobiny lekkości gasi chemię szybciej niż różnica zdań.',
    'Potrzebuje bezpiecznego progu z dala od obcych oczu. Chłód albo żarty z uczuć potrafią zamknąć otwartość na kilka dni.',
    'Kocha wyraźne gesty, ciepło i wzajemny podziw. Brak uwagi albo zwykłe tygodnie bez świętowania ranią najbardziej.',
    'Przekłada miłość na uważne drobiazgi i dotyk bez pośpiechu. Chaos oraz niesłowność odpychają tu najskuteczniej.',
    'Szuka taktu, ładnej oprawy wieczoru i równego dialogu. Podniesiony głos oraz brak delikatności od razu gaszą pragnienie.',
    'Pragnie mocnej wyłączności bez półprawd. Letnie kompromisy i udawana grzeczność nudzą już na starcie.',
    'Łączy bliskość z ruchem, śmiechem i wyjazdami. Zaborczość i pilnowanie każdej godziny wywołują tu natychmiastową chęć ucieczki.',
    'Okazuje uczucia przez wierność i czyny na lata. Lekkomyślność wobec wspólnych ustaleń bardzo szybko podkopuje zaufanie.',
    'Potrzebuje w związku przyjaźni oraz własnego powietrza. Sztywne role i wymuszanie deklaracji od razu chłodzą więź.',
    'Karmi czułość muzyką, nastrojem i łagodnością. Szorstki pragmatyzm oraz brak delikatności ranią tu najmocniej.'
  ];

  function pairBridge(dos, key, sameMsg, mixMsg) {
    const pA = dos.posA[key], pB = dos.posB[key];
    const asp = (dos.fullAspects || []).find((a) => a.bA.key === key && a.bB.key === key);
    const orbWord = asp ? (asp.orb <= 1.5 ? 'bardzo ścisły' : (asp.orb <= 3.5 ? 'wyraźny' : 'lekki')) : '';
    const hit = asp ? ` Między Wami działa też ${orbWord} ${asp.name.toLowerCase()}.` : '';
    if (pA.element === pB.element) return `${sameMsg}.${hit}`;
    return `${mixMsg}.${hit}`;
  }

  function buildOneToOneData(d, dos) {
    return [
      { glyph: '☿', title: 'STYL ROZMOWY I DECYZJI (MERKURY × MERKURY)', signA: dos.posA.mercury.name, signB: dos.posB.mercury.name, textA: MERC_12[dos.posA.mercury.idx], textB: MERC_12[dos.posB.mercury.idx], bridge: pairBridge(dos, 'mercury', 'Macie podobne tempo myślenia i wymiany zdań', 'Różni Was tempo analizy oraz podejmowania decyzji') },
      { glyph: '♂', title: 'STYL DZIAŁANIA I INICJATYWY (MARS × MARS)', signA: dos.posA.mars.name, signB: dos.posB.mars.name, textA: MARS_12[dos.posA.mars.idx], textB: MARS_12[dos.posB.mars.idx], bridge: pairBridge(dos, 'mars', 'Macie zbliżony temperament w działaniu i sporach', 'Macie inny rytm inicjatywy i rozładowywania złości') },
      { glyph: '♀', title: 'STYL BLISKOŚCI I SYPIALNI (WENUS × WENUS)', signA: dos.posA.venus.name, signB: dos.posB.venus.name, textA: VENUS_12[dos.posA.venus.idx], textB: VENUS_12[dos.posB.venus.idx], bridge: pairBridge(dos, 'venus', 'Mówicie bardzo podobnym językiem czułości i gustu', 'Macie inne oczekiwania wobec tempa bliskości i gestów') }
    ];
  }

  window.__SYN_ONE_TO_ONE_DATA__ = { buildOneToOneData };
})();

// 6. Trzy strefy wspolnego zycia i 5 pytan na wieczor
(function () {
  'use strict';

  function buildMaturityLesson(d, dos) {
    return window.__SYNASTRY_FREE_TEXTS__ ? window.__SYNASTRY_FREE_TEXTS__.buildMaturityLesson(d, dos) : { title: '', body: '', meta: '' };
  }

  function resolveLifePair(d, M) {
    const gA = M ? M.inferGender(d.nameA, d.genderA) : (d.genderA || 'f');
    const gB = M ? M.inferGender(d.nameB, d.genderB) : (d.genderB || 'm');
    const isAnon = (n) => !n || n === 'Ona' || n === 'On';
    const anonA = isAnon(d.nameA), anonB = isAnon(d.nameB);
    const role = (g, isFirstSame) => {
      if (isFirstSame) return { nom: 'pierwsza osoba', gen: 'pierwszej osoby', ins: 'pierwszą osobą' };
      return g === 'f' ? { nom: 'partnerka', gen: 'partnerki', ins: 'partnerką' } : { nom: 'partner', gen: 'partnera', ins: 'partnerem' };
    };
    const a = anonA ? role(gA, anonB && gA === gB) : (M ? M.inflectName(d.nameA, gA) : { nom: d.nameA, gen: d.nameA, ins: d.nameA });
    const b = anonB ? role(gB, false) : (M ? M.inflectName(d.nameB, gB) : { nom: d.nameB, gen: d.nameB, ins: d.nameB });
    const both = M ? M.pairBoth(gA, gB) : 'oboje';
    const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
    const pick = (elA, elB) => {
      const key = [elA, elB].sort().join('+');
      const aFirst = key.startsWith(elA + '+');
      return { key, lead: aFirst ? a : b, follow: aFirst ? b : a, both, bothCap: cap(both), cap };
    };
    return { a, b, both, bothCap: cap(both), cap, pick };
  }

  const LIFE_MONEY_PROSE = {
    'Ogień+Ogień': (p) => `${p.bothCap} traktujecie pieniądze jako środek na wrażenia i gest, nudząc się samymi tabelkami. Pomaga podział na rachunki domu oraz własne pieniądze na bieżące zachcianki bez rozliczania.`,
    'Ziemia+Ziemia': () => `Poczucie oparcia daje Wam jakość, własny kąt i unikanie długów. Gdy macie odłożoną rezerwę, pamiętajcie też o wyjazdach i przyjemności dla siebie.`,
    'Powietrze+Powietrze': () => `Pieniądze rozchodzą się u Was na wyjazdy, książki, spotkania i pomysły rzucane w biegu. Zamiast pilnować każdego paragonu, ustalcie raz w miesiącu, na co teraz odkładacie.`,
    'Woda+Woda': () => `Wydatki splatają się u Was z nastrojem, przez co niepokój o jutro psuje wieczór. Najprościej odłożyć osobny zapas na gorszy czas i nie żałować sobie drobnych gestów.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} wydaje pod wpływem impulsu i chce widzieć efekt od razu, a ${p.follow.nom} łatwo skłania się ku nowościom i wyjazdom. Wspólna pula na dom oraz osobne konta na własne pasje zdejmują z Was spory o zakupy.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} chętnie ryzykuje większy wydatek dla wrażenia, natomiast ${p.follow.nom} widzi w tym zagrożenie dla spokoju domu. Uspokaja Was granica między oszczędnościami a pieniędzmi na wyjścia.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} płaci chętnie za gest i wrażenia, gdy ${p.follow.nom} liczy koszt i trwałość na lata. Zamiast spierać się o zakupy, podzielcie wydatki na rachunki domu i własną pulę.`,
    'Powietrze+Woda': (p) => `Dla ${p.lead.gen} pieniądze służą zmianie otoczenia i swobodzie, a dla ${p.follow.gen} dają poczucie oparcia. Kiedy oddzielicie opłaty domu od wolnych środków, przestaniecie oceniać swoje zakupy.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} podchodzi do portfela lekko i płaci za wygodę, podczas gdy ${p.follow.nom} pilnuje rat, terminów i przyszłych kosztów. Ustalenie progu większych decyzji uchroni Was przed kontrolą.`,
    'Woda+Ziemia': (p) => `${p.bothCap} wolicie grunt pod nogami i rzadko kupujecie bez zastanowienia. Uważajcie jedynie, by ciągłe oszczędzanie nie odebrało Wam radości z czasu we dwoje.`
  };

  const LIFE_HOME_PROSE = {
    'Ogień+Ogień': () => `W Waszym mieszkaniu iskry sypią się głośno, lecz szybko gasną przy dobrym żarcie. Po pracy lepiej służy Wam wyjście i ruch niż siedzenie w miejscu bez zajęcia.`,
    'Ziemia+Ziemia': () => `W domu odpoczywacie przy porządku, jedzeniu i wieczorze bez hałasu. Pilnujcie tylko, by wygoda kanapy nie odcięła Was zupełnie od spotkań ze znajomymi.`,
    'Powietrze+Powietrze': () => `Lubicie przestrzeń do rozmów, ruch w domu i gości bez zapowiedzi. Żeby nie rozminąć się w wiadomościach i planach, zostawcie jeden wieczór w tygodniu tylko dla siebie.`,
    'Woda+Woda': () => `Nastrój jednego z Was od razu udziela się w domu bez słów. Mówcie od progu, czy potrzebujecie rozmowy i przytulenia, czy pół godziny dla siebie.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} wnosi do domu nagły zryw do działania, a ${p.follow.nom} nakręca rozmowy do późna w nocy. Przy zmęczeniu lepiej rozejść się na chwilę do innych pokoi, zanim żart zamieni się w docinek.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} wyładowuje napięcie wprost w rozmowie i działaniu, podczas gdy ${p.follow.nom} potrzebuje spokoju bez podnoszenia głosu. Kwadrans wytchnienia po powrocie z pracy chroni wieczór przed spięciem.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} nudzi się przy powtarzalnych wieczorach, gdy ${p.follow.nom} odpoczywa w porządku i spokoju. Szacunek do własnego tempa sprawia, że wyjścia razem dają więcej radości.`,
    'Powietrze+Woda': (p) => `Po powrocie do domu ${p.lead.nom} od razu opowiada o sprawach z pracy, a ${p.follow.nom} potrzebuje najpierw chwili odpoczynku bez pytań. Krótka pauza na starcie zdejmie poczucie, że partner nie słucha.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} chce zmieniać plany, zapraszać znajomych i gadać do nocy, natomiast ${p.follow.nom} odpoczywa dopiero przy porządku w kuchni. Nie narzucajcie sobie tego samego rytmu w weekend.`,
    'Woda+Ziemia': (p) => `${p.bothCap} cenicie prywatność za zamkniętymi drzwiami z dala od miejskiego hałasu. Pamiętajcie tylko, by nie zamykać żalów w milczeniu zamiast krótkiej rozmowy przed snem.`
  };

  const LIFE_WORK_PROSE = {
    'Ogień+Ogień': (p) => `${p.bothCap} ruszacie do zadań od razu, ale bez podziału ról zaczynacie spierać się o to, kto dowodzi. Wyznaczcie przed startem prowadzącego, a resztę załatwicie bez zgrzytów.`,
    'Ziemia+Ziemia': () => `Macie cierpliwość do remontów, dokumentów i dopinania spraw do końca. Uważajcie jedynie, by upór przy własnym sposobie działania nie spowalniał prostych decyzji.`,
    'Powietrze+Powietrze': () => `Pomysłów na wyjazdy i projekty nie brakuje Wam nigdy, gorzej bywa z dopilnowaniem terminu w tygodniu. Spiszcie trzy kroki na kartce i oddajcie je osobie, która ma mniej na głowie.`,
    'Woda+Woda': () => `Tempo pracy zależy u Was od klimatu w relacji: przy zgodzie robicie wszystko razem, przy żalu stajecie w miejscu. Zanim zaczniecie trudny temat, wyjaśnijcie drobne napięcie z rana.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} rzuca się od razu w działanie, podczas gdy ${p.follow.nom} szuka wariantów i zmienia zdanie w trakcie. Krótkie ustalenie planu przed wyjściem oszczędzi nerwów o poprawki.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} naciska na szybkie tempo i niecierpliwi się, gdy ${p.follow.nom} potrzebuje chwili namysłu przed ruchem. Kiedy przestaniecie poganiać się głosem, zaczniecie świetnie się uzupełniać.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} otwiera sprawy z rozpędem, natomiast ${p.follow.nom} pilnuje kosztów, terminów i wykończenia. Ten duet działa najlepiej wtedy, gdy nikt nie podważa roli partnera w połowie pracy.`,
    'Powietrze+Woda': (p) => `${p.cap(p.lead.nom)} układa plan przez fakty i rozmowę, a ${p.follow.nom} kieruje się wyczuciem chwili. Zamiast spierać się o styl pracy, rozdzielcie organizację i wykonanie.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} rzuca pomysły i szybko nudzi się detalami, gdy ${p.follow.nom} układa terminy, narzędzia i wykonanie. Rozdzielcie projekt na pomysł i realizację, a stworzycie sprawny zespół.`,
    'Woda+Ziemia': () => `Działacie po cichu i bez szumu, dowożąc wspólne plany krok po kroku swoim tempem. Zaufanie rośnie z każdym zamkniętym zadaniem, gdy doceniacie wysiłek partnera na głos.`
  };

  function buildLifeDomains(d, dos, houseHits) {
    const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
    const lp = resolveLifePair(d, M);
    const has = (h) => Boolean(houseHits && houseHits.has(h));
    const pVen = lp.pick(dos.posA.venus.element, dos.posB.venus.element);
    const pMoon = lp.pick(dos.posA.moon.element, dos.posB.moon.element);
    const pMars = lp.pick(dos.posA.mars.element, dos.posB.mars.element);

    const money = (LIFE_MONEY_PROSE[pVen.key] || LIFE_MONEY_PROSE['Ogień+Ziemia'])(pVen);
    const home = (LIFE_HOME_PROSE[pMoon.key] || LIFE_HOME_PROSE['Woda+Ziemia'])(pMoon);
    const work = (LIFE_WORK_PROSE[pMars.key] || LIFE_WORK_PROSE['Powietrze+Ziemia'])(pMars);

    const homeH = [has(4) ? '4.' : '', has(6) ? '6.' : ''].filter(Boolean).join('/');
    return [
      {
        title: 'Budżet i styl wydawania',
        tag: 'WENUS • SATURN' + (has(2) ? ' • 2. DOM' : has(8) ? ' • 8. DOM' : ''),
        meta: `♀ ${d.nameA}: ${dos.posA.venus.name} (♄ ${dos.posA.saturn.name}) • ♀ ${d.nameB}: ${dos.posB.venus.name} (♄ ${dos.posB.saturn.name})`,
        body: money
      },
      {
        title: 'Rytm mieszkania i odpoczynku',
        tag: 'KSIĘŻYCE' + (homeH ? ` • ${homeH} DOM` : ''),
        meta: `☽ ${d.nameA}: ${dos.posA.moon.name} • ☽ ${d.nameB}: ${dos.posB.moon.name}`,
        body: home
      },
      {
        title: 'Wspólne działanie i projekty',
        tag: 'MARS • MERKURY' + (has(10) ? ' • 10. DOM' : has(3) ? ' • 3. DOM' : ''),
        meta: `♂ ${d.nameA}: ${dos.posA.mars.name} (☿ ${dos.posA.mercury.name}) • ♂ ${d.nameB}: ${dos.posB.mars.name} (☿ ${dos.posB.mercury.name})`,
        body: work
      }
    ];
  }

  function buildFiveQuestions(d, dos) {
    const out = [], seen = new Set(), add = (id, tag, q) => { if (!seen.has(id) && out.length < 5) { seen.add(id); out.push({ tag, q }); } };
    const moonTense = (dos.fullAspects || []).some((a) => a.bA.key === 'moon' && a.bB.key === 'moon' && (a.tone === 'friction' || a.tone === 'polar'));
    if (moonTense || d.syn.security < 58) add('moon', 'RYTM EMOCJI I DOMU', 'Po ciężkim dniu czego bardziej potrzebujesz ode mnie na progu — 20 minut ciszy, przytulenia bez rad czy krótkiej rozmowy od razu?');
    if (dos.obsessionFinal >= 68 || (dos.tabooAspects && dos.tabooAspects.length > 0)) add('taboo', 'ZAUFANIE I GRANICE', 'Jakie jedno moje zachowanie albo niedopowiedzenie najszybciej uruchamia u Ciebie nieufność lub zazdrość — i co wtedy najlepiej je gasi?');
    if (d.syn.friction >= 55) add('fric', 'BEZPIECZNIK W KŁÓTNI', 'Jakie jedno umówione hasło albo gest ma dla nas znaczyć „zatrzymujemy rozmowę na kwadrans”, zanim złość zaprowadzi nas za daleko?');
    if (dos.commFinal <= 55 || dos.posA.mercury.element !== dos.posB.mercury.element) add('comm', 'STYL ROZMOWY', 'Kiedy opowiadasz o jakimś kłopocie, skąd mam wiedzieć, czy chcesz tylko wysłuchania, czy wspólnego szukania rozwiązania?');
    if (dos.saturnFinal < 60) add('sat_low', 'SŁOWO I OBOWIĄZKI', 'W jakiej jednej zwykłej sprawie masz poczucie, że nosisz więcej niż połowę ciężaru — i co mogę przejąć od tego tygodnia na stałe?');
    else add('sat_hi', 'PRZYSZŁOŚĆ I ŚWIEŻOŚĆ', 'Co z naszych stałych przyzwyczajeń daje Ci najwięcej spokoju, a co warto odświeżyć w tym miesiącu, żebyśmy nie żyli samym grafikiem?');
    if (dos.posA.venus.element !== dos.posB.venus.element) add('ven', 'JĘZYK BLISKOŚCI', 'Jaki drobny, zwykły gest z mojej strony sprawia, że czujesz, iż naprawdę Cię pragnę i nie biorę naszej bliskości za oczywistość?');
    add('money', 'PIENIĄDZE I PLANY', 'Na co nie warto nam nigdy żałować wspólnych pieniędzy i czasu, nawet gdy w danym miesiącu pilnujemy wydatków?');
    add('proud', 'WSPARCIE NA ZEWNĄTRZ', 'Kiedy przy znajomych lub rodzinie czujesz ode mnie najwięcej lojalności, a kiedy masz wrażenie, że zostajesz z tym w pojedynkę?');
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
    "southTrap": "Odkładanie własnych potrzeb na bok i zgadzanie się na wszystko z obawy przed sporem.",
    "northGrowth": "Nauka jasnego mówienia wprost, czego chcesz, zanim narosną w Tobie przemilczane żale."
  },
  {
    "northSign": "Byk",
    "southSign": "Skorpion",
    "southTrap": "Wyczuwanie ukrytych podtekstów oraz sprawdzanie lojalności partnera przez napięcie.",
    "northGrowth": "Budowanie spokojnego oparcia, czułości w dotyku oraz zaufania opartego na prostych faktach."
  },
  {
    "northSign": "Bliźnięta",
    "southSign": "Strzelec",
    "southTrap": "Przekonanie o własnej nieomylności i uciekanie w wielkie teorie ponad zwykłą rozmową.",
    "northGrowth": "Ciekawienie się pytaniami partnera oraz uważne słuchanie drobnych spraw z całego tygodnia."
  },
  {
    "northSign": "Rak",
    "southSign": "Koziorożec",
    "southTrap": "Chowanie wzruszeń za chłodnym opanowaniem i branie wszystkiego na własne barki.",
    "northGrowth": "Pozwolenie sobie na czułość, proszenie o wsparcie oraz budowanie ciepłego azylu w domu."
  },
  {
    "northSign": "Lew",
    "southSign": "Wodnik",
    "southTrap": "Chowanie uczuć za chłodnym dystansem obserwatora, gdy robi się zbyt intymnie.",
    "northGrowth": "Odważne okazywanie ciepła, radości z bycia razem i przyjmowanie uznania bez skrępowania."
  },
  {
    "northSign": "Panna",
    "southSign": "Ryby",
    "southTrap": "Uciekanie w marzenia lub uniki wtedy, gdy trzeba ustalić zwykłe zasady tygodnia.",
    "northGrowth": "Przekładanie uczuć na konkretne, uważne czyny oraz porządek w obietnicach."
  },
  {
    "northSign": "Waga",
    "southSign": "Baran",
    "southTrap": "Decydowanie w pojedynkę i niecierpliwość wobec wolniejszego tempa drugiej osoby.",
    "northGrowth": "Uczenie się wspólnych ustaleń, taktu w sporze oraz dzielenia decyzji na równe części."
  },
  {
    "northSign": "Skorpion",
    "southSign": "Byk",
    "southTrap": "Trzymanie się kurczowo wygodnych przyzwyczajeń z obawy przed każdą zmianą.",
    "northGrowth": "Odwaga wchodzenia w głęboką szczerość, bliskość emocjonalną oraz wspólne przemiany."
  },
  {
    "northSign": "Strzelec",
    "southSign": "Bliźnięta",
    "southTrap": "Rozpraszanie uwagi na dziesięć wątków naraz bez dokończenia jednej ważnej rozmowy.",
    "northGrowth": "Szukanie wspólnego sensu, większego celu oraz zaufania wykraczającego poza drobne plotki."
  },
  {
    "northSign": "Koziorożec",
    "southSign": "Rak",
    "southTrap": "Szukanie bezpiecznej opieki ponad braniem dorosłej odpowiedzialności za własne wybory.",
    "northGrowth": "Stawianie przejrzystych granic, słowność oraz budowanie stabilności odpornej na wahania nastroju."
  },
  {
    "northSign": "Wodnik",
    "southSign": "Lew",
    "southTrap": "Potrzeba ciągłego podziwu i branie każdej różnicy zdań zbyt osobiście.",
    "northGrowth": "Partnerska przyjaźń, szacunek dla odrębności i wspólne plany wykraczające poza samą dumę."
  },
  {
    "northSign": "Ryby",
    "southSign": "Panna",
    "southTrap": "Nadmierne wytykanie drobnych potknięć zamiast zobaczenia zmęczenia ukrytego pod spodem.",
    "northGrowth": "Czuła wyrozumiałość, odpuszczanie niepotrzebnej kontroli oraz wiara w dobrą wolę partnera."
  }
];
  const SATURN_SIGNS_12 = [
  {
    "trustStyle": "Lojalność okazuje czynem i odwagą w kryzysie, choć na starcie ostrożnie bada, czy zachowa niezależność.",
    "fearInLove": "Obawia się utraty inicjatywy oraz zderzenia z kontrolą krępującą jego własne tempo."
  },
  {
    "trustStyle": "Zaufanie buduje wolno, ale raz dane słowo oraz wspólne zobowiązania traktuje niezwykle poważnie.",
    "fearInLove": "Niepokoi go nagła niestabilność finansowa lub wywracanie ułożonego spokoju bez zapowiedzi."
  },
  {
    "trustStyle": "Wierność sprawdza przez spójność słów z faktami oraz umiejętność spokojnego omawiania trudnych tematów.",
    "fearInLove": "Męczy go niedopowiedzenie i rozmowa, w której zamiast jasnych ustaleń pojawiają się domysły."
  },
  {
    "trustStyle": "Zobowiązanie rozumie poprzez stworzenie bezpiecznego, chronionego przed światem zaplecza dla bliskich.",
    "fearInLove": "Pod chłodnym dystansem ukrywa wrażliwość na krytykę oraz obawę przed emocjonalnym odrzuceniem."
  },
  {
    "trustStyle": "Kiedy naprawdę się angażuje, staje za partnerem otwarcie i broni honoru związku przed otoczeniem.",
    "fearInLove": "Trudno znosi obojętność oraz sytuację, w której czuje się pomijany lub niedoceniany."
  },
  {
    "trustStyle": "Troskę przekłada na rzetelną pomoc, punktualność i branie na siebie konkretnych obowiązków tygodnia.",
    "fearInLove": "Obawia się chaosu, niesłowności oraz bycia obarczonym całym ciężarem organizacji domu."
  },
  {
    "trustStyle": "Traktuje związek z klasą, szukając równego głosu, uczciwych zasad oraz wzajemnego szacunku w sporze.",
    "fearInLove": "Wycofuje się wtedy, gdy wyczuje niesprawiedliwy podział wysiłku lub brak taktu w kłótni."
  },
  {
    "trustStyle": "Nie wierzy w powierzchowne układy; gdy zdecyduje o bliskości, oczekuje pełnej dyskrecji i prawdy.",
    "fearInLove": "Najsilniej boi się nieszczerości za plecami oraz utraty zaufania w intymnej strefie."
  },
  {
    "trustStyle": "Potrzebuje wiary we wspólny kierunek i partnerstwa szanującego przestrzeń do rozwoju bez dusznej kontroli.",
    "fearInLove": "Zacina się przy sztywnych zakazach oraz poczuciu zamknięcia bez perspektyw na dalszą drogę."
  },
  {
    "trustStyle": "Wnosi naturalną powagę, wytrwałość w gorszym miesiącu i gotowość do budowania relacji na dekady.",
    "fearInLove": "Chowa miękkość pod obowiązkiem z obawy, że okazana słabość zostanie wykorzystana przeciw niemu."
  },
  {
    "trustStyle": "Wierność opiera na prawdziwej przyjaźni, uczciwości intelektualnej oraz szanowaniu odrębnych pasji.",
    "fearInLove": "Stawia dystans wtedy, gdy partner próbuje narzucić gotową rolę albo kontrolować jego krąg."
  },
  {
    "trustStyle": "Wytrwałość buduje poprzez cichą wyrozumiałość, empatię i trwanie obok nawet w trudniejszym okresie.",
    "fearInLove": "Bywa przytłoczony szorstkim pragmatyzmem lub twardą oceną w chwili zwykłego zmęczenia."
  }
];
  function getSaturnPhase(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return 'Cykl dojrzewania granic i odpowiedzialności';
  const b = new Date(dateStr + 'T12:00:00Z');
  const age = (Date.now() - b.getTime()) / (365.2425 * 86400000);
  if (age < 27.5) return 'Przed pierwszym Powrotem Saturna — czas szukania własnych zasad bez cudzych masek';
  if (age <= 30.8) return 'Faza pierwszego Powrotu Saturna — mocna weryfikacja priorytetów i trwałości wyborów';
  if (age < 43.0) return 'Etap budowania własnego zaplecza oraz wyciągania lekcji z wcześniejszych ustaleń';
  if (age <= 46.0) return 'Opozycja połowy cyklu Saturna — moment rewizji tego, co daje spokój na kolejne dekady';
  if (age < 57.5) return 'Dojrzałe porządkowanie zobowiązań oraz wyraźniejsze stawianie granic w relacji';
  if (age <= 60.8) return 'Faza drugiego Powrotu Saturna — podsumowanie lojalności i świadomy wybór spokoju';
  return 'Dojrzała faza cyklu Saturna — przewaga spokoju, wierności i jasnych zasad ponad grami';
}
  function buildExpandedMilestones(d, dos) {
  const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
  const gA = M ? M.inferGender(d.nameA, d.genderA) : (d.genderA || 'f');
  const gB = M ? M.inferGender(d.nameB, d.genderB) : (d.genderB || 'm');
  const both = M ? M.pairBoth(gA, gB) : 'oboje';
  const satA = dos.posA.saturn, satB = dos.posB.saturn;
  const score = dos.saturnFinal, chem = d.syn.chemistry, sec = d.syn.security;
  const earthPairs = ['Ziemia', 'Woda'];
  const stableMix = earthPairs.includes(satA.element) && earthPairs.includes(satB.element);

  const y1 = score >= 68
    ? `Po opadnięciu pierwszych emocji płynnie przechodzicie do wspólnego rytmu tygodnia bez utraty wzajemnego szacunku. ${chem >= 72 ? 'Wysoka chemia wymaga tu jedynie pilnowania, by w sporze nie mówić pod wpływem chwili.' : 'Naturalne zaufanie daje dobry start bez ciągłego sprawdzania intencji.'}`
    : `Pierwszy rok szybko odsłania różnicę tempa oraz oczekiwań wobec bliskości. Najwięcej spokoju daje otwarte nazwanie potrzeb już teraz, zanim przemilczane drobiazgi zamienią się w chłodny dystans.`;

  const y3 = stableMix
    ? `Saturn w znakach ${satA.gen} oraz ${satB.gen} sprzyja porządkowaniu wspólnych finansów, mieszkania i obowiązków bez gwałtownych zwrotów. ${sec >= 68 ? 'Wspólne ustalenia trzymają dom w spokoju nawet przy większym zmęczeniu.' : 'Warto pilnować równego podziału zadań, by żadna z osób nie czuła przeciążenia.'}`
    : `Zestawienie Saturna w znaku ${satA.gen} z pozycją w znaku ${satB.gen} testuje podział budżetu, czasu wolnego i prywatnych granic. Jeśli ${both} ustalicie przejrzyste reguły zamiast zgadywać, związek wyjdzie z tej próby wyraźnie mocniejszy.`;

  const y7 = dos.karmaHits >= 2
    ? `Wyraźne aktywacje osi Węzłów pokazują układ, który przez lata potrafi zmieniać podejście do zaufania i dojrzałej bliskości. Zamiast osiadać w samej organizacji domu, dbajcie regularnie o czułość oraz szczere rozmowy we dwoje.`
    : `Po latach znikają pierwsze złudzenia i zostaje to, czy potraficie dbać o bliskość ponad zwykłym grafikiem obowiązków. Najbardziej spaja Was słowność w małych sprawach oraz pamięć o wspólnym czasie bez ekranów.`;

  return [
    { tag: 'ROK 1 • PO ZAUROCZENIU', body: y1 },
    { tag: 'ROK 3 • DOM I ZASADY', body: y3 },
    { tag: 'ROK 7 • DOJRZAŁY UKŁAD', body: y7 }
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
        { orb: sp, sym: '☌', aspName: 'Koniunkcja', color: '#C9A96E', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Koniunkcja ☊', note: 'Bezpośredni impuls do wspólnego rozwoju oraz nowych decyzji wykraczających poza dawne nawyki.' },
        { orb: Math.abs(sp - 180), sym: '☍', aspName: 'Opozycja', color: '#F59E0B', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Opozycja ☊', note: 'Natychmiastowe poczucie znajomości od pierwszego spotkania; uważajcie jedynie, by nie wracać do starych schematów.' },
        { orb: Math.abs(sp - 120), sym: '△', aspName: 'Trygon', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Trygon ☊', note: 'Spokojne wsparcie, dzięki któremu łatwiej iść naprzód w wybranym kierunku bez ciężkiego oporu.' },
        { orb: Math.abs(sp - 60), sym: '⚹', aspName: 'Sekstyl', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Sekstyl ☊', note: 'Życzliwa zachęta do rozmowy i małych kroków budujących zaufanie w czasie.' },
        { orb: Math.abs(sp - 90), sym: '□', aspName: 'Kwadratura', color: '#FB7185', nodeGlyph: '☊', nodeLabel: 'Oś Węzłów', type: 'Kwadratura ☊☋', note: 'Wyraźny punkt zwrotny wymuszający szczerą decyzję zamiast stania w miejscu.' }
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
  const fallback = `Brak ścisłych aspektów planet do osi Węzłów poniżej 5.5 stopnia — wspólny kierunek opiera się tu głównie na spotkaniu żywiołu ${elGenA} z żywiołem ${elGenB} oraz świadomych wyborach pary.`;
  return { hits: hits.slice(0, 6), fallback };
}
  function buildSaturnBalanceNote(d, dos) {
    const satHits = (dos.fullAspects || []).filter((a) => a.bA.key === 'saturn' || a.bB.key === 'saturn');
    const harm = satHits.filter((a) => a.tone === 'harmony' || a.tone === 'intense').length;
    const tense = satHits.filter((a) => a.tone === 'friction' || a.tone === 'polar').length;
    if (harm > 0 && tense === 0) return 'W Waszych aspektach Saturna przeważa spokojne spoiwo — lojalność oraz słowność naturalnie utrzymują więź w trudniejszym tygodniu.';
    if (tense > harm) return 'W układzie Saturna widać wyraźne napięcia wymagające cierpliwości, dlatego szczególnie warto dbać o ciepły ton zamiast zamykania się w rezerwie.';
    if (harm > 0 && tense > 0) return 'Aspekty Saturna łączą trwałe oparcie z punktami próby, w których dojrzałe ustalenia szybko obniżają chłód i nieufność.';
    return 'Brak ścisłych aspektów między Saturnem a planetami osobistymi daje dużo swobody na starcie — o trwałości decyduje więc własna konsekwencja w obietnicach.';
  }
  window.__SYN_SATURN_NODES__ = { NODE_AXES_12, SATURN_SIGNS_12, getSaturnPhase, buildExpandedMilestones, buildNodeAxisContacts, buildSaturnBalanceNote };
})();
