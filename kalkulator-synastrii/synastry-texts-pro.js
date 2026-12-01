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
  const rGen = (ctx) => !ctx.reactor.nom ? 'drugiej osoby' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerki' : 'partnera') : ctx.reactor.gen);
  const rDat = (ctx) => !ctx.reactor.nom ? 'drugiej osobie' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerce' : 'partnerowi') : ctx.reactor.dat);
  const rAcc = (ctx) => !ctx.reactor.nom ? 'drugą osobę' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerkę' : 'partnera') : ctx.reactor.acc);
  const rIns = (ctx) => !ctx.reactor.nom ? 'drugą osobą' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerką' : 'partnerem') : ctx.reactor.ins);
  const rLoc = (ctx) => !ctx.reactor.nom ? 'drugiej osobie' : (isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerce' : 'partnerze') : ctx.reactor.loc);

  P['sun-sun'] = (ctx, h) => h
    ? `Dwa wyraźne charaktery, które nie muszą ze sobą rywalizować. Pewność siebie ${aGen(ctx)} daje ${rDat(ctx)} odwagę mówić własnym głosem, zamiast się wycofywać.`
    : `Dwa silne ego w jednym pokoju szybko zaczynają liczyć, kto dostał więcej uwagi. Pomaga jasny podział ról: każde z Was potrzebuje przestrzeni, w której gra pierwsze skrzypce.`;

  P['moon-sun'] = (ctx, h) => h
    ? `Naturalna równowaga między celem a nastrojem. Kierunek wyznaczany przez ${aAcc(ctx)} daje ${rDat(ctx)} emocjonalne oparcie i spokój w niepewnych dniach.`
    : `Plan ${aGen(ctx)} pędzi naprzód, a nastrój ${rGen(ctx)} zostaje w tyle bez słowa wyjaśnienia. Wystarczy jedno zdanie o tym, dokąd zmierzacie, żeby chłód nie osiadł między Wami.`;

  P['mercury-sun'] = (ctx, h) => h
    ? `Myśl ${aGen(ctx)} trafia prosto w to, co w głowie ${rGen(ctx)} dopiero się układa. Rozmowy porządkują Wam decyzje szybciej niż samotne analizowanie.`
    : `Słowa ${aGen(ctx)} potrafią zabrzmieć jak recenzja, choć miały być pomocą. Zanim padnie ocena, lepiej zapytać, czy druga osoba szuka rady, czy po prostu chce się wygadać.`;

  P['sun-venus'] = (ctx, h) => h
    ? `Ciepło bez wysiłku i bez pozy. Przy boku ${aGen(ctx)} ${rN(ctx)} chętniej okazuje czułość i łatwiej cieszy się zwykłym wieczorem.`
    : `Kuszący układ miłej atmosfery kosztem przemilczanych zgrzytów. Szczera uwaga wypowiedziana od razu kosztuje mniej niż cichy rachunek wystawiony za pół roku.`;

  P['mars-sun'] = (ctx, h) => h
    ? `Wyraźna iskra, która napędza zamiast męczyć. Energia ${aGen(ctx)} budzi w ${rLoc(ctx)} odwagę do decyzji odkładanych od miesięcy.`
    : `Napięcie między Wami zapala się szybko i łatwo zamienia w spór o to, kto ma rację. Pomaga wspólny cel poza domem, w który obie strony mogą skierować energię.`;

  P['jupiter-sun'] = (ctx, h) => h
    ? `Przy boku ${aGen(ctx)} rośnie apetyt na więcej. Wiara w Wasze plany sprawia, że ${rN(ctx)} przestaje zaniżać własne ambicje z obawy przed porażką.`
    : `Obietnice rosną szybciej niż realny kalendarz i budżet. Duże plany potrzebują tu konkretnej daty oraz osoby, która dopilnuje szczegółów.`;

  P['saturn-sun'] = (ctx, h) => h
    ? `Oparcie, które nie znika przy pierwszym kłopocie. Słowo ${aGen(ctx)} staje się dla ${rGen(ctx)} pewnym punktem odniesienia na lata.`
    : `Powaga ${aGen(ctx)} brzmi dla ${rGen(ctx)} jak chłodna ocena, która gasi zapał. Ten układ wzmacnia więź dopiero wtedy, gdy obok wymagań pada wyraźne uznanie.`;

  P['node-sun'] = (ctx, h) => h
    ? `Spotkanie, które przesuwa punkt odniesienia na dalsze lata. Przy boku ${aGen(ctx)} łatwiej dorosnąć do decyzji odkładanych od dawna.`
    : `Kontakt z ${aIns(ctx)} wybija ze starych wymówek szybciej, niż się spodziewacie. Opór oznacza tu, że rozmowa trafiła w ważny temat, a nie pomyłkę.`;

  P['pluto-sun'] = (ctx, h) => h
    ? `Relacja zrywająca grzeczne pozory od pierwszych spotkań. Obecność ${aGen(ctx)} pomaga ${rDat(ctx)} odkryć siłę i pewność, z których wcześniej trudno było korzystać.`
    : `Intensywność ${aGen(ctx)} naciska na dumę ${rGen(ctx)} mocniej, niż łatwo to przyznać. Zamiast cichej gry o przewagę potrzebujecie tu otwartej rozmowy o granicach.`;

  P['lilith-sun'] = (ctx, h) => h
    ? `Przyciąga Was wspólna niechęć do grzecznych ról granych na pokaz. Razem łatwiej o prawdę, nawet jeśli otoczenie kręci nosem.`
    : `Ciche testowanie granic i prowokowanie dumy, zanim padnie zwykłe „dość”. Nazwanie tego, co uwiera, kończy tę grę szybciej niż kolejne milczenie.`;

  P['moon-moon'] = (ctx, h) => h
    ? `Ten sam rytm ciszy i odpoczynku. Bez długich tłumaczeń czujecie, kiedy trzeba porozmawiać, a kiedy wystarczy posiedzieć obok siebie.`
    : `Dwa różne odruchy w stresie: ${aN(ctx)} chce od razu wszystko przegadać, ${rN(ctx)} potrzebuje najpierw dystansu. Umowa o krótkiej przerwie chroni Was przed ostrymi słowami.`;

  P['mercury-moon'] = (ctx, h) => h
    ? `Rzadki dar nazywania cudzych emocji bez ranienia. Słowa ${aGen(ctx)} trafiają w nastrój ${rGen(ctx)} bez długiego tłumaczenia.`
    : `Logika ${aGen(ctx)} próbuje rozwiązać problem, gdy ${rN(ctx)} potrzebuje najpierw zwykłego wysłuchania. Pytanie „czego teraz potrzebujesz?” otwiera więcej niż najlepszy argument.`;

  P['moon-venus'] = (ctx, h) => h
    ? `Czułość, która zdejmuje zmęczenie po ciężkim dniu. Gesty ${aGen(ctx)} dają ${rDat(ctx)} poczucie spokoju bez długich deklaracji.`
    : `Inna miara bliskości: jedno szuka prostego przytulenia, drugie oprawy i odrobiny dystansu. Pomaga jasne powiedzenie sobie, jakie gesty naprawdę działają.`;

  P['mars-moon'] = (ctx, h) => h
    ? `Instynkt opieki połączony z żywym pragnieniem. Energia ${aGen(ctx)} daje ${rDat(ctx)} pewność, że w trudnej chwili ma po swojej stronie wsparcie.`
    : `Ostre słowo rzucone w nerwach przez ${aAcc(ctx)} rani ${rAcc(ctx)} głębiej, niż widać na zewnątrz. Krótka pauza przed odpowiedzią oszczędza tu dni cichego żalu.`;

  P['jupiter-moon'] = (ctx, h) => h
    ? `Wyrozumiałość i pamięć wolna od wypominania dawnych błędów. Przy boku ${aGen(ctx)} łatwiej odetchnąć i zostawić stare napięcia za drzwiami.`
    : `Nadmiar dobrych rad zalewa rozmowę, zanim padnie pytanie o faktyczną potrzebę. Opieka traci sens, kiedy zagłusza uważne słuchanie.`;

  P['moon-saturn'] = (ctx, h) => h
    ? `Spokojna kotwica na gorszy tydzień. Gdy wokół narasta chaos, opanowanie ${aGen(ctx)} daje ${rDat(ctx)} poczucie bezpieczeństwa.`
    : `Obowiązki wygrywają tu z czułością, a potrzeba ciepła ${rGen(ctx)} odbija się od chłodu ${aGen(ctx)}. Dystans topnieje dopiero wtedy, gdy nazywacie uczucia przed wybuchem irytacji.`;

  P['moon-node'] = (ctx, h) => h
    ? `Nagłe poczucie bliskości od pierwszych rozmów, jakbyście znali swoje odruchy od dawna. Ta więź wyraźnie popycha Was ku dojrzalszym wyborom.`
    : `Stare nawyki wyniesione z domu szybko tu wracają. Bywa to niewygodne, lecz każde wyjście z dawnego schematu wzmacnia Wasze zaufanie.`;

  P['moon-pluto'] = (ctx, h) => h
    ? `Wyczulenie na nastrój drugiej osoby szybsze niż jakiekolwiek pytanie. Rozumiecie swoje obawy, zanim zdążą urosnąć w milczeniu.`
    : `Głód wyłączności sprawia, że lęk przed utratą zaufania popycha ${aAcc(ctx)} w stronę kontroli zamiast rozmowy. Bezpieczeństwo daje tu przejrzystość, nie sprawdzanie.`;

  P['lilith-moon'] = (ctx, h) => h
    ? `Przyzwolenie na słabość i trudne emocje bez udawania. Przy sobie możecie mówić o lękach bez obawy, że zostaną wykorzystane w kłótni.`
    : `Potrzeba spokojnego domu zderza się z dawnym lękiem przed odrzuceniem. Powiedzenie o tym wprost odbiera temu napięciu siłę.`;

  P['mercury-mercury'] = (ctx, h) => h
    ? `Te same aluzje w locie i rozmowy bez patrzenia na zegarek. Rozumiecie swoje żarty po dwóch słowach. Rzadka chemia słów.`
    : `W sporze przerzucacie się celnymi szpilami, a ton zagłusza prawdziwy żal pod spodem. Zasada jednej sprawy na jedną rozmowę oszczędza Wam wielu zbędnych ran.`;

  P['mercury-venus'] = (ctx, h) => h
    ? `Słowa, które zostają w pamięci na lata. Sposób, w jaki ${aN(ctx)} mówi o uczuciach, działa na ${rAcc(ctx)} jak czuły dotyk.`
    : `Trudna prawda owijana w zbyt gładkie słowa, żeby nie psuć nastroju. Uprzejmość działa tu tylko wtedy, gdy nie zastępuje konkretu.`;

  P['mars-mercury'] = (ctx, h) => h
    ? `Szybki dowcip i pomysł, który od razu przechodzi w działanie. Energia ${aGen(ctx)} włącza u ${rGen(ctx)} chęć do ruchu.`
    : `Ironia ${aGen(ctx)} w złości tnie głębiej niż krzyk. Złośliwość rzuconą z uśmiechem trudno cofnąć, więc w nerwach lepiej mówić prosto.`;

  P['jupiter-mercury'] = (ctx, h) => h
    ? `Nocne rozmowy, które otwierają głowę na nowe plany. Przy boku ${aGen(ctx)} łatwiej patrzeć szerzej i odłożyć drobiazgi.`
    : `Wielkie tezy przykrywają zwykłe fakty, a spór o rację wypiera słuchanie. Pomaga proste pytanie o to, co dokładnie druga osoba miała na myśli.`;

  P['mercury-saturn'] = (ctx, h) => h
    ? `Słowa mają tu wagę podpisanej umowy. Trzeźwy osąd ${aGen(ctx)} buduje zaufanie do wspólnych ustaleń.`
    : `Surowy ton ${aGen(ctx)}, wytykający każdy błąd, studzi zapał ${rGen(ctx)}. Rzeczowość służy relacji dopiero wtedy, gdy obok korekty pada zwykłe uznanie.`;

  P['mercury-node'] = (ctx, h) => h
    ? `Jedno celne zdanie ${aGen(ctx)} potrafi przestawić plan całego miesiąca. Wasze rozmowy często otwierają ważny nowy kierunek.`
    : `Słowa ${aGen(ctx)} początkowo budzą opór, bo ruszają wygodne przyzwyczajenia. Z czasem właśnie ta niewygoda porządkuje ważny temat.`;

  P['venus-venus'] = (ctx, h) => h
    ? `Zgodny gust, tempo wieczoru i sposób okazywania czułości. Lubicie podobny klimat i bez wysiłku trafiacie w swój rytm.`
    : `Inna definicja troski i cicha rywalizacja o drobne przywileje. Zamiast liczyć na domyślność, lepiej nazwać, jaki gest naprawdę się liczy.`;

  P['mars-venus'] = (ctx, h) => h
    ? `Silne, naturalne przyciąganie. Inicjatywa ${aGen(ctx)} i ciepło ${rGen(ctx)} nakręcają chemię bez zbędnych gierek.`
    : `Wysokie napięcie erotyczne miesza się tu z zazdrością i walką o tempo. Iskra przestaje parzyć, gdy pragnienia i granice nazywacie otwarcie.`;

  P['jupiter-venus'] = (ctx, h) => h
    ? `Szczodrość serca i radość ze wspólnego świętowania. Przy boku ${aGen(ctx)} ${rN(ctx)} łatwiej odpuszcza napięcie i cieszy się chwilą.`
    : `Łatwo uciec od rozmowy o finansach w przyjemności ponad stan. Jasny budżet na wspólne wyjścia chroni przed późniejszymi pretensjami.`;

  P['saturn-venus'] = (ctx, h) => h
    ? `Uczucie odporne na próbę czasu. Lojalność ${aGen(ctx)} daje miłości ciężar danego słowa i spokój na kolejne lata.`
    : `Ostrożność ${aGen(ctx)} wygląda z zewnątrz jak dystans, więc ${rDat(ctx)} brakuje potwierdzenia uczuć. Zaufanie budują tu konkretne, dotrzymane drobiazgi.`;

  P['node-venus'] = (ctx, h) => h
    ? `Spotkanie, które otwiera serce po latach ostrożności. Obecność ${aGen(ctx)} pozwala ${rDat(ctx)} odłożyć rezerwę i uwierzyć w bliskość.`
    : `Dawny głód czułości łatwo tu pomylić z dojrzałym wyborem. Ta więź uczy odróżniać tęsknotę od tego, co druga osoba realnie wnosi.`;

  P['pluto-venus'] = (ctx, h) => h
    ? `Głębokie przyciąganie bez bezpiecznego dystansu. Ten układ przestawia Wasze oczekiwania wobec bliskości i lojalności.`
    : `Silna wrażliwość na punkcie wyłączności oraz wpływu. Intensywność daje tu bliskość dopiero wtedy, gdy stoją przy niej uczciwe granice.`;

  P['lilith-venus'] = (ctx, h) => h
    ? `Bezpośredni dostęp do skrywanych pragnień. Za zamkniętymi drzwiami szybko opada skrępowanie i gra w grzeczne role.`
    : `Grzeczna poza na pokaz ściera się z nienazwanym głodem uwagi. Szczera rozmowa o potrzebach zmysłowych rozbraja napięcie szybciej niż czekanie.`;

  P['mars-mars'] = (ctx, h) => h
    ? `Podobny refleks i apetyt na działanie. Gdy gracie do jednej bramki, tempo wspólnych decyzji nie ma sobie równych.`
    : `Dwa uparte charaktery szybko zaczynają iść na czołowe zderzenie. Ta energia potrzebuje wspólnego celu poza sporem, inaczej obraca się przeciw Wam.`;

  P['jupiter-mars'] = (ctx, h) => h
    ? `Odwaga podbita o poziom wyżej. Razem podejmujecie śmielsze decyzje i rzadziej blokuje Was wahanie.`
    : `W gniewie lub ryzyku podbijacie stawkę wyżej, niż pozwalają rezerwy. Krótka przerwa przed ważną decyzją oszczędza Wam kosztownych błędów.`;

  P['mars-saturn'] = (ctx, h) => h
    ? `Rozpęd dostaje konkretny plan i wytrzymałość na długi dystans. Razem dowozicie rzeczy, przy których inni odpadają.`
    : `Impuls ${aGen(ctx)} zderza się z ostrożnością ${rGen(ctx)}, przez co obie strony czują blokadę. Zamiast walczyć o tempo, lepiej podzielić etapy działania.`;

  P['mars-node'] = (ctx, h) => h
    ? `Wyraźny impuls do ruchu w sprawie odkładanej od miesięcy. Energia ${aGen(ctx)} pomaga ${rDat(ctx)} wreszcie ruszyć z miejsca.`
    : `Ostre spięcia uczą mówić „nie” bez chowania urazy pod uśmiechem. Po każdym takim starciu łatwiej o szacunek i jasne granice.`;

  P['mars-pluto'] = (ctx, h) => h
    ? `Silna namiętność i odporność w kryzysie. Pod presją zachowujecie zimną krew tam, gdzie inni się wycofują.`
    : `Dwie twarde wole siłują się o przewagę w domu i w sypialni. Bez otwartej rozmowy pasja zamienia się w ukrytą kontrolę i sprawdziany.`;

  P['lilith-mars'] = (ctx, h) => h
    ? `Surowe, bezpośrednie przyciąganie bez dyplomacji. Pożądanie budzi się tu od razu, kiedy nikt nie udaje grzeczniejszego niż jest.`
    : `Prowokacja ze strony ${aGen(ctx)} wybucha wtedy, gdy rutyna tygodnia odbiera poczucie swobody. Świadoma odmiana w planach gasi ten bunt szybciej niż kłótnia.`;

  P['jupiter-jupiter'] = (ctx, h) => h
    ? `Patrzycie na świat w podobnej skali. Zbieżne zasady, smak wolności i plany na przyszłość łączą Was mocniej niż wspólne hobby.`
    : `Każde broni własnego zdania z poczuciem wyższości. Sprawdzenie, jak ta sama sytuacja wygląda oczami drugiej strony, otwiera drogę do zgody.`;

  P['jupiter-saturn'] = (ctx, h) => h
    ? `Jedno wnosi rozmach, drugie pilnuje gruntu. Rzadkie połączenie śmiałej wizji z terminem i realnym wykonaniem.`
    : `Przeciąganie liny między rozmachem a ostrożnością męczy obie strony. Rozwiązanie jest proste: jeden odważny plan na kwartał podparty trzeźwym zabezpieczeniem.`;

  P['jupiter-node'] = (ctx, h) => h
    ? `Obecność ${aGen(ctx)} otwiera przed ${rIns(ctx)} nowych ludzi i lepsze okazje. Szczęście przychodzi tu przez wspólne kontakty.`
    : `Pokusa liczenia na łut szczęścia bez konsekwencji w działaniu. Dobre szanse tego układu trzeba podeprzeć pracą, inaczej szybko uciekają.`;

  P['saturn-saturn'] = (ctx, h) => h
    ? `Ten sam szacunek dla czasu, rzetelności i słowa dotrzymanego bez świadków. Dajecie sobie stabilne, dorosłe oparcie.`
    : `Podwójne poczucie obowiązku łatwo zamienia związek w spis zadań. Potrzebujecie stałego czasu na lekkość i wspólny odpoczynek wpisany w kalendarz tak samo twardo jak praca.`;

  P['node-saturn'] = (ctx, h) => h
    ? `Więź sprawdzona przez czas i konsekwencję. Lata wyraźnie oddzielają tu chwilowy zapał od prawdziwej lojalności.`
    : `Ciężar dawnych spraw wymusza odpowiedzialność bez dróg na skróty. Z każdym domkniętym tematem spada z Was dawny balast.`;

  P['node-node'] = (ctx, h) => h
    ? `Podobny rytm pokolenia i kierunek wyborów. Wyczuwacie bez słów, od czego chcecie odejść i dokąd zmierzacie.`
    : `To, co dla jednej strony jest znanym i bezpiecznym nawykiem, dla drugiej staje się progiem zmiany. Uczcie się od siebie zamiast ciągnąć w swoje strony.`;

  P['lilith-pluto'] = (ctx, h) => h
    ? `Porozumienie bez masek i udawania. Możecie rozmawiać otwarcie o najtrudniejszych pragnieniach bez lęku przed oceną.`
    : `Przyciąganie oparte na niedopowiedzeniach wciąga mocno, ale męczy nerwy. Napięcie przestaje ciążyć, gdy domysły zastępujecie jasną rozmową.`;
})();

// 2. Kompozyt, Werdykt i Domy (Rozdzial III & IV-C)
(function () {
  const COMPOSITE_ARCHETYPES = [
    'Wasz związek rusza szybko i stawia na otwartą szczerość. Gdy zabraknie nowego celu, ta sama energia zaczyna szukać sporu o drobiazg — potrzebujecie wspólnych wyzwań.',
    'Ta relacja opiera się na fizycznej bliskości, dobrym jedzeniu i lojalności, która nie pęka przy pierwszym kłopocie. Rozwija się powoli, lecz z czasem trudno ją podważyć.',
    'Trzyma Was ciekawość tego, co druga osoba myśli i powie przed snem. Rozmowa, humor i zmienność trzymają ogień, dopóki błyskotliwość nie zastąpi zwykłej czułości.',
    'Razem budujecie własny, cichy świat za zamkniętymi drzwiami. Siłą więzi jest pamięć o małych sprawach, pod warunkiem że żal mówicie na głos zamiast chować go w ciszy.',
    'Ten układ żywi się wzajemną dumą, rozmachem i wyraźnym docenianiem siebie. Działa świetnie, dopóki nie żałujecie sobie uwagi w zwykły wtorek.',
    'Uczucie przekłada się u Was na realną pomoc w tygodniu i dbałość o detale codzienności. Uważajcie tylko, by ciągłe poprawianie szczegółów nie zgasiło spontaniczności.',
    'Związek oparty na takcie, równowadze wkładu i spokojnej rozmowie bez wrzasku. Zgoda przychodzi naturalnie, o ile żadne nie dusi urazy dla świętego spokoju.',
    'Więź bez półśrodków i grzecznych masek. Zaufanie rośnie tu przez trudną prawdę mówioną w oczy, a największym wrogiem stają się ciche testy lojalności.',
    'Wasz duet dusi się w miejscu i potrzebuje planów większych niż sama rutyna domu. Ożywiają Was podróże, śmiech i wspólne uczenie się nowych rzeczy.',
    'Relacja budowana na lata, bez wielkich słów na pokaz. Z biegiem czasu liczy się tu wyłącznie to, czy obietnice idą w parze z czynami.',
    'Łączy Was przyjaźń, podobny dystans do cudzych oczekiwań i poszanowanie odrębności. Najlepiej oddychacie wtedy, gdy żadne nie próbuje kontrolować drugiego.',
    'Wyczuwacie swoje zmęczenie i nastroje, zanim padnie pierwsze słowo. Tworzycie bliską, prywatną przystań, jeśli pamiętacie o jasnych granicach wobec świata.'
  ];
  function getVerdict(d, dos) {
    return window.__SYNASTRY_FREE_TEXTS__ ? window.__SYNASTRY_FREE_TEXTS__.getVerdict(d, dos) : { title: '', summary: '' };
  }
  const MIDPOINT_SIGN_DESCRIPTIONS = {
    compSun: [
      'Związek potrzebuje inicjatywy i śmiałych decyzji, bo w ostrożnej rutynie szybko traci temperaturę.',
      'Lojalność sprawdzacie przez dotyk, stały rytm tygodnia i bezpieczeństwo materialne, nie przez obietnice.',
      'Rozmawiacie ze sobą o wszystkim do późna, ale musicie pilnować, by nie zagadać trudnych emocji.',
      'Największą siłą tej pary jest dom, w którym można odetchnąć i nie udawać silniejszego.',
      'Lubicie pokazać się razem ludziom i dodawać sobie odwagi przed ważnymi wyzwaniami.',
      'Okazujecie sobie troskę przez konkretne ułatwianie życia na co dzień i porządkowanie chaosu.',
      'Szukacie wspólnego rytmu i uczciwego kompromisu, w którym żadna ze stron nie czuje się pominięta.',
      'Oczekujecie pełnej szczerości bez uników — lepiej nazwać trudną prawdę od razu, niż zgadywać.',
      'Trzyma Was apetyt na nowe drogi, podróże i humor, który ratuje z ciężkich chwil.',
      'Trwałość przychodzi z czasem: bez fajerwerków na starcie, za to z twardym oparciem w kryzysie.',
      'Najpierw jesteście kumplami, którzy szanują swoją wolność i nie znoszą wymuszonych ról.',
      'Łączy Was silna intuicja wobec nastrojów partnera i wrażliwość, którą łatwo zranić cynizmem.'
    ],
    compMoon: [
      'Napięcie w domu rozładowujecie od razu — krótka wymiana zdań działa lepiej niż ciche obrażanie się.',
      'Po ciężkim dniu wracacie do równowagi przez spokój, dotykanie i zwykłe domowe rytuały bez pośpiechu.',
      'Nastroje poprawia Wam rozmowa przy kolacji, humor albo szybkie wyjście z czterech ścian.',
      'Wyłapujecie swoje emocje natychmiast po powrocie do domu, zanim jeszcze ktoś zapyta o powód.',
      'Dom staje się cieplejszy wtedy, gdy chwalicie swoje starania zamiast wbijać szpilki w zmęczeniu.',
      'Poczucie bezpieczeństwa daje Wam przewidywalny porządek tygodnia i dotrzymane drobiazgi.',
      'Spokój wraca do mieszkania wtedy, gdy żadna ze stron nie podnosi głosu i mówi rzeczowo.',
      'Po wspólnych kryzysach stajecie się sobie jeszcze bliżsi, o ile zostawiacie przeszłość za sobą.',
      'W domu potrzebujecie ruchu, zmiany scenerii i lekkości, która odrywa od listy rachunków.',
      'Zaufanie do siebie dojrzewa wolno i opiera się na niezawodności w zwykłych sprawach.',
      'Oboje odpoczywacie najlepiej wtedy, gdy w mieszkaniu nikt nie sprawdza każdej minuty drugiej osoby.',
      'Wystarczy spokojna cisza we dwoje, żeby zdjąć napięcie całego dnia bez długich tłumaczeń.'
    ],
    compVenus: [
      'Uczucie okazujecie spontanicznie: nagły wypad, szybki uścisk i gest bez wcześniejszego planowania.',
      'Czułość wyraża się przez wygodę, dobry smak, cierpliwy dotyk i czas spędzony bez zegarka.',
      'Uwodzicie się słowem, aluzją i prezentami, za którymi stoi ciekawy pomysł lub wspólny żart.',
      'Najmocniej pamiętacie prywatne chwile za zamkniętymi drzwiami oraz małe pamiątki z ważnych dni.',
      'Lubicie rozpieszczać się z rozmachem i pokazywać sobie uczucie tak, by nie było wątpliwości.',
      'Miłość widać w dopilnowanych detalach: właściwa rzecz kupiona dokładnie wtedy, gdy była potrzebna.',
      'Przyciąga Was kultura gestu, spokojna randka poza domem i wzajemny szacunek w dotyku.',
      'Bliskość ma tu mocny, osobisty ładunek — liczy się wyłączność i brak skrępowania w sypialni.',
      'Rozkwitacie w podróży, kiedy codzienny grafik znika i możecie odkrywać nowe miejsca razem.',
      'Wybieracie jakość na lata zamiast błyskotek na jeden sezon — to samo dotyczy zaufania.',
      'Najbardziej cieszy Was to, co wymyka się utartym schematom randkowania.',
      'Wieczorna bliskość działa na Was kojąco i pozwala na chwilę zapomnieć o naciskach dnia.'
    ],
    compMars: [
      'Działacie szybko i nie boicie się ostrej wymiany zdań — najważniejsze, żeby spór kończył się tego samego dnia.',
      'Macie dużo cierpliwości do wspólnych celów, choć w kłótni każde równie uparcie trzyma się swego.',
      'Napięcia rozładowujecie słowną szermierką i szybkim żartem zamiast zamykać się w ciszy.',
      'Mobilizujecie się błyskawicznie zawsze wtedy, gdy trzeba obronić dom i bliskich.',
      'Kiedy bronicie wspólnej sprawy albo stawiacie na swoim, robicie to odważnie i bez chowania się po kątach. W kłótni żadne nie chce ustąpić pierwsze.',
      'Realizujecie plany spokojnie i dokładnie, bez niepotrzebnego zamieszania wokół drobiazgów.',
      'Wolicie negocjować i rozbroić konflikt urokiem niż iść na otwarte zwarcie, dopóki nie pęknie takt.',
      'W sypialni i w decyzjach idziecie na całość — oboje szybko wyczuwacie nieszczerość lub unik.',
      'Wspólna energia popycha Was w stronę ryzyka, wyjazdów i śmiałych projektów poza rutyną.',
      'Pod presją zachowujecie zimną krew i potraficie rozłożyć siły na długi, trudny etap.',
      'Najlepiej współpracujecie wtedy, gdy nikt nie narzuca Wam sztywnego trybu i macie pole do własnych pomysłów.',
      'Działacie miękko, wyczuwając właściwy moment bez głośnego forsowania własnej racji.'
    ],
    marriage: [
      'Ta więź wytrzymuje lata tylko przy szczerości wprost — bez udawania grzecznej zgody.',
      'Oparciem na stałe jest tu codzienna wierność, zmysłowa bliskość i stabilny grunt finansowy.',
      'Długi związek utrzymuje ciekawa rozmowa i przyjaźń, która nie wygasa po pierwszych miesiącach.',
      'Dom działa jak bezpieczne schronienie, pod warunkiem że nie zamiatacie żalu pod dywan.',
      'Łączy Was wzajemne wsparcie przed światem i radość z tego, co wspólnie budujecie.',
      'Więź cementują nie deklaracje, lecz niezawodność w sprawach, na które można liczyć każdego dnia.',
      'Przymierze trzyma równowaga dawania i brania oraz rozmowa bez poniżania drugiej strony.',
      'Stałość wymaga tu pełnej otwartości w trudnych tematach — bez sekretów niszczących zaufanie.',
      'Związek rośnie najlepiej wtedy, gdy planujecie kolejne etapy razem, ale nikt nikogo nie dusi kontrolą.',
      'Zaufanie buduje się tu powoli na dotrzymanym słowie i spokojnej konsekwencji przez lata.',
      'Długofalowo wygrywa partnerski układ dwóch niezależnych osób bez wciskania w cudze schematy.',
      'Trzymacie się razem dzięki empatii i łagodności, o ile nie unikacie twardych decyzji życiowych.'
    ],
    desire: [
      'Pożądanie odpala natychmiast — liczy się śmiałe spojrzenie i brak wahania przy pierwszym kroku.',
      'Pragnienie rozkręca powolny dotyk, zapach, bliskość skóry i wieczór bez pośpiechu.',
      'Chemia zaczyna się w głowie: w półsłówkach, dowcipie i napięciu rzucanym między zdaniami.',
      'Zmysłowość otwiera się najmocniej tam, gdzie jest poczucie bezpieczeństwa i pełna prywatność.',
      'Temperatura rośnie, gdy okazujecie sobie zachwyt i poświęcacie drugiej osobie całą uwagę.',
      'Kręci Was uważność na każdy drobny sygnał ciała oraz dyskrecja bez nachalnego popisu.',
      'Pożądanie rośnie przy spokojnym uwodzeniu, estetyce wieczoru i wzajemnym dopasowaniu tempa.',
      'Przyciąganie jest tu głębokie i wyłączne — wzrok i zaufanie otwierają więcej niż sama gra.',
      'Iskra wraca najszybciej poza domem, w podróży albo w sytuacji, która zrywa ze zwykłym grafikiem.',
      'Opanowanie z zewnątrz skrywa mocny temperament, który odsłania się przy pełnym zaufaniu.',
      'Pociąga Was element zaskoczenia, szczerość i gotowość do przełamywania nudnych przyzwyczajeń.',
      'Zmysły budzi łagodna atmosfera z dala od pośpiechu i ciężaru spraw z całego dnia.'
    ]
  };
  const HOUSE_MEANINGS = {
    1: 'Od pierwszych chwil działa fizyczne wrażenie: prostują się plecy, wzrok szuka wzroku. Ta osoba od razu trafia w pole Waszej uwagi.',
    2: 'Dotyka poczucia wartości, zmysłów i wspólnych pieniędzy. Uczycie się razem, co dla każdego z Was znaczy komfort.',
    3: 'Rozmowa płynie szeroko i do późna. Mnożą się wiadomości, żarty i ciekawość drobiazgów dnia.',
    4: 'Budzi poczucie domu i prywatnego azylu. Przy tej osobie napięcie po pracy schodzi szybciej niż zwykle.',
    5: 'Podkręca flirt, śmiech i zmysłową zabawę. Nawet po latach łatwiej tu wrócić do randek.',
    6: 'Przekłada się na troskę w zwykłym tygodniu, podział domowych spraw i dbanie o zdrowie. Miłość wyraża się w praktyce.',
    7: 'Klasyczny ślad stałego partnerstwa. W tym kontakcie naturalnie szuka się równego głosu i poważnych deklaracji.',
    8: 'Sięga do sypialni, zaufania i wspólnych pieniędzy. Niewiele zostaje tu na powierzchni.',
    9: 'Poszerza wspólny horyzont wyjazdami, rozmową o wartościach i odwagą wyjścia poza stare nawyki.',
    10: 'Wzmacnia wspólne ambicje i to, jak widzi Was świat. Wspieracie swoje cele i pozycję zawodową.',
    11: 'Karmi przyjaźń, wspólne towarzystwo i plany na kolejne lata. Role pozostają elastyczne.',
    12: 'Działa po cichu, za kulisami. Budzi silną intuicję wobec nastrojów drugiej osoby, ale prosi o jasne granice.'
  };
  window.__SYN_COMPOSITE_TEXTS__ = { COMPOSITE_ARCHETYPES, getVerdict, MIDPOINT_SIGN_DESCRIPTIONS, HOUSE_MEANINGS };
})();

// 3. Profile prezentowe (Rozdzial VII)
(function () {
  window.__SYN_GIFT_PROFILES__ = [
    { sign: 'Baran',
      m: {
        conflict: 'Wybucha od razu. Mówi prosto z mostu i woli ostrą wymianę zdań niż dwa wieczory milczenia. Pięć minut otwartej kłótni oczyszcza mu głowę szybciej niż długie tłumaczenia.',
        venusGift: 'Gest ma mieć rozmach i szybki start. Drobiazg z kalkulatorem w tle go nudzi. Kupuje go ktoś, kto o dwudziestej drugiej mówi: jedziemy, torba już stoi.',
        openKey: 'Mów mu wprost, bez aluzji i długiego wstępu, a w sporze nie uciekaj w obrażone milczenie. Otwiera się wtedy, gdy może działać od razu zamiast krążyć wokół tematu.',
        secretGift: 'Nocny przejazd po zamkniętym torze albo perfumy ze skórą, dymem i czarnym pieprzem.'
      },
      f: {
        conflict: 'Zapala się w sekundę, gdy wyczuje lekceważenie. Odkładanie trudnej rozmowy na jutro odbiera jak zlekceważenie sprawy. Gaśnie równie szybko, jeśli ktoś nie ucieka i staje naprzeciw.',
        venusGift: 'Lubi odwagę widoczną gołym okiem. Zatrzymuje ją ktoś, kto w ferworze zachowuje chłodną głowę, kładzie rękę na kierownicy wieczoru i ustawia tempo.',
        openKey: 'Postaw sprawę jasno i nie bój się własnej decyzji na starcie. Zyskuje szacunek wtedy, gdy nie wycofujesz się pod pierwszą falą jej złości.',
        secretGift: 'Niszowy ekstrakt z różowym pieprzem i żywicą albo dwa bilety wsunięte w dłoń godzinę przed odlotem.'
      }
    },
    { sign: 'Byk',
      m: {
        conflict: 'Pod naciskiem staje jak mur. Nie przyspieszy ani o krok, za to zamknie temat i wycofa się w milczenie, aż opadną emocje. Dopiero wtedy wraca spokojniejszy.',
        venusGift: 'Przemawia do niego to, co ciężkie i prawdziwe w dotyku: długa kolacja, gruby kaszmir, przedmiot, który z latami nabiera patyny. Gonitwa psuje mu smak.',
        openKey: 'Zwolnij ton głosu, dotrzymaj drobnej obietnicy z minionego tygodnia i nie poganiaj go przy trudnej decyzji. Otwiera się przy ludziach, którzy robią to, co powiedzieli.',
        secretGift: 'Szlafrok z czesanego kaszmiru albo kolońska z rzemieślniczej manufaktury, z figą i sandałem.'
      },
      f: {
        conflict: 'Gdy brakuje jej oparcia i taktu, zamyka się w uprzejmym dystansie. Nie krzyczy — po prostu wycofuje czułość i czeka, czy zauważysz zmianę.',
        venusGift: 'Wierzy palcom. Gładki jedwab, stare drewno, jedna lampka wina przy wolnej kolacji. Piękno, które nie zna mód i nie trzeba go tłumaczyć.',
        openKey: 'Zdejmij z niej jedną konkretną sprawę w tygodniu bez wielkich zapowiedzi i nie skąp fizycznego ciepła. Zaufanie wraca u niej przez czyny, nie przez tłumaczenia.',
        secretGift: 'Jedwabna piżama w kolorze szampana albo gruba świeca z figą i drzewem sandałowym.'
      }
    },
    { sign: 'Bliźnięta',
      m: {
        conflict: 'Obraca sprawę w żart, zanim zdąży paść poważne oskarżenie. Im bardziej naciskasz na ciężką rozmowę, tym szybciej ucieka w ironię i zmianę tematu.',
        venusGift: 'Rozpala go rozmowa z podwójnym dnem, niespodzianka i flirt przez stół. Prezent bez historii gaśnie w jego rękach po minucie. Ciekawość nie znosi nudy.',
        openKey: 'Nie urządzaj mu przesłuchania za zamkniętymi drzwiami — zmień otoczenie, wyjdźcie na spacer i powiedz krótko, o co chodzi. Bez poczucia pułapki sam zaczyna słuchać.',
        secretGift: 'Limitowany album fotograficzny albo bilety na nocny spektakl w obcym mieście.'
      },
      f: {
        conflict: 'Gdy w rozmowie robi się ciężko od wyrzutów i nudy, rzuca ciętą uwagą albo wyłącza uwagę. Siedzi naprzeciwko, ale myślami jest już przy swoich sprawach.',
        venusGift: 'Zdobywa ją dowcip, gra skojarzeń i gest otwierający okno. Lubi rzeczy z tajemnicą w środku. Pudełko z wystawy, które widziały setki osób, nie ma szans.',
        openKey: 'Rozmawiaj z nią lekko i bez zazdrosnej kontroli nad jej planami. Przyciąga ją ktoś, kto umie ją zaciekawić zamiast rozliczać każdą godzinę.',
        secretGift: 'Duża księga o sztuce z kolekcji antykwariusza albo koperta z szaradą, która prowadzi do knajpy na krańcu miasta.'
      }
    },
    { sign: 'Rak',
      m: {
        conflict: 'Wycofuje się w milczenie i sprawdza, czy zauważysz zmianę tonu. Szorstkie uwagi pamięta tygodniami, bo pod spodem boi się odrzucenia w słabszej chwili.',
        venusGift: 'Chce ciepła domu i rzeczy, które dowodzą pamięci. Najmocniej działa gest mówiący: pamiętam, co jest dla ciebie ważne. Reszta to papier do pakowania.',
        openKey: 'Nie podnoś głosu przy innych i nie żartuj z jego wrażliwości. Otwiera się wtedy, gdy czuje, że w gorszym dniu nie wyśmiejesz jego obaw.',
        secretGift: 'Spinki do mankietów z grawerem współrzędnych pierwszego spotkania albo ciężki koc z wełny merynosa.'
      },
      f: {
        conflict: 'Cichnie wśród domowych drobiazgów i czeka, aż sam zauważysz, co ją zraniło. Przemilczany żal potrafi nosić w sobie całymi tygodniami.',
        venusGift: 'Szuka ciepła z dala od hałasu. Liczą się drobiazgi, które niosą wspomnienie wspólnego poranka i troskę o jej spokój.',
        openKey: 'Pokaż, że pamiętasz szczegóły z jej tygodnia i nie bagatelizuj jej złego przeczucia. Zaczyna mówić otwarcie, kiedy nie musi bronić swoich emocji przed kpiną.',
        secretGift: 'Złoty medalion z wygrawerowaną datą albo pościel z ciężkiego jedwabiu morwowego.'
      }
    },
    { sign: 'Lew',
      m: {
        conflict: 'Gdy wyczuje chłód albo lekceważenie, chowa zranienie za urażoną dumą. Najgorzej znosi zepchnięcie na boczny tor, bo wtedy czuje, że przestał się liczyć.',
        venusGift: 'Potrzebuje rozmachu, reflektora i gestu, po którym sala cichnie. Prezent ma być wyraźnym znakiem, że ktoś go widzi i szanuje.',
        openKey: 'Pochwal go przy ludziach za coś konkretnego i odłóż telefon, gdy opowiada o ważnej sprawie. Kiedy widzi prawdziwy szacunek, duma mięknie od razu.',
        secretGift: 'Sygnet z osiemnastokaratowego złota, robiony ręcznie, albo prywatna degustacja rocznikowej whisky.'
      },
      f: {
        conflict: 'Gdy wypada z Twoich planów na koniec listy, jej głos momentalnie staje się oschły. Nie będzie się prosić o uwagę — odsuwa się i zamyka kontakt.',
        venusGift: 'Lubi pełny format i światło bez oszczędzania na szczegółach. Dar ma jej szeptać, że została wybrana spośród tłumu.',
        openKey: 'Daj jej pełną uwagę bez dzielenia wieczoru na telefon i trzy inne sprawy. Zadbaj o gest z pomysłem, żeby czuła, że naprawdę ją wybrałeś.',
        secretGift: 'Rzeźbiona broszka ze złota albo kolacja przy świecach z widokiem na nocną panoramę miasta.'
      }
    },
    { sign: 'Panna',
      m: {
        conflict: 'Zamiast krzyczeć, wyciąga rejestr potknięć i odczytuje punkt po punkcie. Ten chłód porządkuje mu głowę, gdy dookoła robi się bałagan.',
        venusGift: 'Miłość czyta w detalach, których tłum nie widzi. Kupuje go dobre rzemiosło, czysta linia i rzecz, która rozwiązuje drobny, zwykły kłopot.',
        openKey: 'Przychodź na czas, dotrzymuj drobnych ustaleń i podziękuj za konkretną rzecz, którą ogarnął w domu. Wtedy odpuszcza czepianie się szczegółów.',
        secretGift: 'Japońskie pióro wieczne o czystej linii albo teczka podróżna z florenckiej skóry, szyta ręcznie.'
      },
      f: {
        conflict: 'Gdy zmęczenie zjada cierpliwość, zaczyna poprawiać szczegóły w domu. Czepianie się drobiazgów bywa u niej sygnałem, że od dawna dźwiga wszystko sama.',
        venusGift: 'Uspokaja ją prostota bez logo, len, drewno i wełna oraz gest, który zdejmuje z niej ciężar, zanim o to poprosi.',
        openKey: 'Zdejmij z niej jedną pilną sprawę z listy i załatw ją sam od A do Z, bez dopytywania co chwilę o szczegóły. Prawdziwa pomoc uwalnia ją z ciągłego spięcia.',
        secretGift: 'Aptekarski flakon czystych olejków albo skromny pierścionek z surowym, nieszlifowanym kamieniem.'
      }
    },
    { sign: 'Waga',
      m: {
        conflict: 'Krzyk i sceny odbierają mu chęć do rozmowy. Wycofuje się w uprzejmy dystans, liczy w myślach, kto daje więcej, i wraca dopiero przy spokojnym tonie.',
        venusGift: 'Żyje miarą, światłem i taktem. Przypadkowy drobiazg bez smaku gasi w nim zachwyt błyskawicznie.',
        openKey: 'Zacznij trudną rozmowę spokojnym tonem i zaproponuj rozwiązanie, w którym nikt nie traci twarzy. Uprzejma konkretność otwiera go szybciej niż nacisk.',
        secretGift: 'Niszowe perfumy z paryskiego domu zapachowego albo album o dawnej architekturze.'
      },
      f: {
        conflict: 'Przy ludziach trzyma fason, choć w środku narasta żal. Długo przemilcza drobne zgrzyty dla świętego spokoju, aż któregoś dnia odcina bliskość na dobre.',
        venusGift: 'Szuka harmonii w dotyku, proporcji i brzmieniu głosu. Nerwowe tempo i brak taktu gaszą jej apetyt, zanim podadzą deser.',
        openKey: 'Przyznaj się do braku taktu bez szukania wymówek i zadbaj o spokojne miejsce bez pośpiechu. Otwiera się wtedy, gdy czuje równe zasady.',
        secretGift: 'Rzeźbiony wazon z ciężkiego szkła z Murano albo flakon perfum z paryskiej pracowni.'
      }
    },
    { sign: 'Skorpion',
      m: {
        conflict: 'Półprawdy brzmią mu jak fałszywa nuta. W sporze milknie, słucha tonu i bezbłędnie łapie moment, w którym ktoś coś przemilczał.',
        venusGift: 'Omija błahostki. Chce rzeczy z głębią, które niosą osobisty ładunek i pamięć wspólnych nocy.',
        openKey: 'Nie kręć w drobiazgach i powiedz niewygodną prawdę prosto w oczy, zamiast łagodzić temat ogólnikami. Poczucie uczciwości rozbraja jego podejrzliwość od razu.',
        secretGift: 'Ekstrakt z oudem, skórą i kadzidłem albo kolekcjonerskie wydanie powieści o namiętności.'
      },
      f: {
        conflict: 'Nawet drobna nieszczerość stawia ją w stan czujności. Cofa czułość, patrzy z dystansu i sprawdza, czy druga osoba wybierze prawdę zamiast wymówki.',
        venusGift: 'Czeka na intensywność i autentyczność. Dar ma mieć zmysłowe napięcie, odrobinę sekretu albo jasny znak, że jest jedyna.',
        openKey: 'Wytrzymaj jej pytania bez unikania wzroku i daj wyraźny sygnał wyłączności. Odwaga i goła prawda działają na nią mocniej niż komplementy.',
        secretGift: 'Nocna koszula z czarnego jedwabiu albo gęsty ekstrakt z ciemnej róży, oudu i żywicy.'
      }
    },
    { sign: 'Strzelec',
      m: {
        conflict: 'Gdy czuje duszne wyrzuty albo pilnowanie zegarka, rzuca zbyt ostre słowo bez dyplomacji i wychodzi na spacer, żeby przewietrzyć głowę.',
        venusGift: 'Kocha przestrzeń, daleki horyzont i śmiech w biegu. Prezent ma obiecywać przygodę, książkę czytaną w pociągu albo smak nieznanego miasta.',
        openKey: 'Daj mu godzinę spokoju zamiast przesłuchania po kłótni i wróć do tematu lekko, bez tonu kazania. Bez poczucia smyczy sam szuka zgody.',
        secretGift: 'Weekendowa torba z grubej skóry z biletem w bocznej kieszeni albo rzadki trunek przywieziony z podróży.'
      },
      f: {
        conflict: 'Gdy rutyna tygodnia odbiera jej powietrze, szybko się niecierpliwi. W złości potrafi powiedzieć o dwa zdania za dużo, ale nie trzyma urazy do jutra.',
        venusGift: 'Ożywia ją ruch, horyzont i odwaga wyobraźni. Porusza ją to, co otwiera nową drogę albo wyciąga z piątkowego marazmu.',
        openKey: 'Przełam nudny plan krótkim wyjazdem albo nowym pomysłem i nie gaś jej entuzjazmu narzekaniem. Otwiera się przy partnerze, przy którym można iść naprzód.',
        secretGift: 'Ręcznie szyty dziennik podróży z biletem wetkniętym w okładkę albo biżuteria z wzorem dawnych map nieba.'
      }
    },
    { sign: 'Koziorożec',
      m: {
        conflict: 'Znika za pracą i obniża temperaturę głosu. Odcina czułość, bo za obowiązkami chowa lęk, że ktoś zobaczy jego słabość albo go zawiedzie.',
        venusGift: 'Docenia ciszę klasy bez krzykliwych metek. Szlachetny metal, stara skóra i rzecz kupiona na dwadzieścia lat znaczą więcej niż sezonowa moda.',
        openKey: 'Nie wyciągaj z niego emocji krzykiem — dotrzymaj danego słowa i przejmij jedną sprawę organizacyjną. Kiedy wie, że nie stoi sam, sam odpuszcza dystans.',
        secretGift: 'Klasyczny zegarek na skórzanym pasku, aktówka z włoskiej skóry albo rocznikowa butelka z prywatnej piwnicy.'
      },
      f: {
        conflict: 'Kryje emocje za nienaganną uprzejmością i milknie bez awantury. Pod samowystarczalnością siedzi obawa, że w kryzysie zostanie sama.',
        venusGift: 'Ceni dyskretną doskonałość formy i rzeczy, które przetrwają lata. Głośne nowości omija. Wybiera rzemiosło o spokojnej klasie.',
        openKey: 'Załatw ważną sprawę, zanim zdąży przypomnieć trzeci raz, i szanuj jej wysiłek. Konsekwencja buduje u niej bliskość szybciej niż deklaracje.',
        secretGift: 'Gruby szal z czystego kaszmiru, prosta torebka bez logo albo pierścień z matowego onyksu.'
      }
    },
    { sign: 'Wodnik',
      m: {
        conflict: 'W sekundę odcina emocje i analizuje kłótnię z boku, jakby go nie dotyczyła. Im mocniej ktoś wymusza łzy, tym dalej cofa się w samotność.',
        venusGift: 'Przyciąga go osobliwość i rzecz spoza katalogu. Masówka z sieciówki nudzi go od pierwszego spojrzenia.',
        openKey: 'Odłóż dramat i szantaż emocjonalny, uszanuj jego potrzebę godziny osobno i porozmawiaj jak z równym kumplem. Bez nacisku sam wraca do rozmowy.',
        secretGift: 'Gramofon o czystym brzmieniu, rzadki sprzęt audio albo sygnowana grafika młodego artysty.'
      },
      f: {
        conflict: 'Chowa się za chłodną uprzejmością i znika myślami, choć siedzi obok. Gdy próbujesz wcisnąć ją w cudzy schemat, zamyka się natychmiast.',
        venusGift: 'Otwiera ją to, co osobne, nieoczywiste i wolne od szablonu. Szuka znaku, że ktoś widzi w niej prawdziwą odrębność.',
        openKey: 'Nie pouczaj jej, co „wypada” w związku, i szanuj jej niezależność oraz znajomych. Kiedy może oddychać po swojemu, daje z siebie dużo ciepła.',
        secretGift: 'Biżuteria z małej pracowni, zapach o mineralnej nucie albo winyl z archiwalnego tłoczenia.'
      }
    },
    { sign: 'Ryby',
      m: {
        conflict: 'Chłonie napięcie domu, a potem ucieka w sen, muzykę albo milczenie. Szorstki ton zamyka go w sobie, bo nie umie odpowiadać tą samą ostrością.',
        venusGift: 'Wyczuwa znaki między wierszami i nastrój chwili. Najlepiej działają rzeczy, które budzą wspomnienia, kołyszą spokojem i karmią wyobraźnię.',
        openKey: 'Ścisz głos, nie dociskaj go w słabej chwili i najpierw okaż wsparcie bez wytykania błędów. Łagodność otwiera go szybciej niż najcelniejszy argument.',
        secretGift: 'Winyl z nocną muzyką filmową, dobre słuchawki albo żywiczne kadzidło o zapachu cedru i dymu.'
      },
      f: {
        conflict: 'Cudzy gniew przeżywa całym ciałem, więc cichnie z wrażenia albo chowa się za niedopowiedzeniem. Ostry ton rani ją głębiej niż sam powód kłótni.',
        venusGift: 'Pragnie poezji w drobnym geście i ciepła po zachodzie słońca. Prezent ma ukołysać zmysły i zbudować spokojny wieczór.',
        openKey: 'Najpierw ją przytul i wysłuchaj, zanim zaczniesz udowadniać swoją rację. Kiedy nie musi bronić się przed chłodem, zaufanie wraca bardzo szybko.',
        secretGift: 'Kąpielowy zestaw z solą morską i różą damasceńską albo jedwabna opaska na oczy.'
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
    'sun-uranus': { h: 'Obok siebie łatwiej zdjąć z ramion cudze oczekiwania i pójść własną drogą.', c: 'Decyzje zawracają w pół kroku, a sprzeciw staje dęba, gdy któreś z Was wyczuje nacisk.' },
    'moon-uranus': { h: 'Czułość przychodzi znienacka, a jeden trafny żart wyłącza napięcie w domu jak bezpiecznik.', c: 'Znienacka rośnie potrzeba dystansu i każde z Was znika we własnych sprawach, gdy robi się ciasno.' },
    'uranus-venus': { h: 'Iskra przeskakuje od pierwszego spotkania, więc nuda i przewidywalność nie mają tu wstępu.', c: 'Pragnienie wolności budzi się akurat wtedy, gdy ktoś czeka na stałą deklarację.' },
    'mars-uranus': { h: 'Gorący temperament w sypialni i odwaga, która rusza od razu, bez długiego ważenia.', c: 'Wybuch trwa sekundę, a rozmowa urywa się równie szybko, razem z hukiem drzwi.' },
    'mercury-uranus': { h: 'Błyskotliwe skojarzenia, wspólne pomysły i żart, który podnosi z gorszego dnia.', c: 'Wchodzenie w słowo i skakanie z tematu na temat, gdy trzeba po prostu posłuchać.' },
    'neptune-sun': { h: 'Podobna wrażliwość, czucie nastroju i gotowość do darowania win w trudniejszym czasie.', c: 'Niedopowiedzenia i mgła w ustaleniach — łatwo uwierzyć w obraz zamiast w fakty.' },
    'moon-neptune': { h: 'Nastrój partnera czujesz, zanim ten przekroczy próg i zdejmie buty.', c: 'Granice się rozmywają, a żal gromadzi się o to, że druga osoba nie odgadła wszystkiego.' },
    'neptune-venus': { h: 'Miękki czar wspólnych wieczorów, muzyki i czułości oderwanej od pędu dnia.', c: 'Łatwo zakochać się w namalowanym portrecie i zblednąć przy zwykłym poniedziałkowym śniadaniu.' },
    'mars-neptune': { h: 'Uważny dotyk i zmysłowość bez gonitwy, gdzie rządzi klimat chwili.', c: 'Uniki, ciche opieranie się i odpowiedzi owinięte we mgłę, gdy wystarczyłoby proste „tak” albo „nie”.' },
    'mercury-neptune': { h: 'Rozmowy o muzyce, snach i półsłówkach, które łapiecie w locie, bez tłumaczeń.', c: 'Ustalenia ulatują, a domysły rosną w ciszy, więc terminy i obietnice powtarzajcie na głos.' }
  };

  const PLANET_HOUSE = {
    sun: {
      1: 'Przy tej osobie od razu prostują się plecy — szybko czujesz się zauważony i bardziej pewny siebie.',
      4: 'Wieczory we dwoje szybciej zdejmują napięcie przyniesione z pracy niż samotny odpoczynek.',
      5: 'Flirt, wspólna zabawa i naturalna ochota, by pokazać się razem ludziom.',
      7: 'Uwaga partnera mocno przyciąga; naturalnie szukacie tu stałości i równego głosu.',
      8: 'Intymność, zaufanie i wspólne finanse — w tym układzie nic nie zostaje na powierzchni.',
      10: 'Ambicje splatają się w jedną linię, a każde dodaje drugiemu odwagi przed ważnym krokiem.',
      12: 'Za kulisami buzują silne przeczucia, tylko pretensje łatwo tu zamieść pod dywan.'
    },
    moon: {
      1: 'Nastrój drugiej osoby wyłapujesz rano w minutę, zanim jeszcze padnie pierwsze słowo.',
      4: 'Dom staje się miejscem, w którym naprawdę odpuszcza napięcie — przy tej osobie nie trzeba udawać siły.',
      5: 'Czułość łączy się z lekkością i dotykiem bez sztywnej powagi.',
      7: 'Nastrój całego dnia zależy od klimatu między Wami; szybko rośnie potrzeba bliskości i wspólnych decyzji.',
      8: 'Najgłębsze pragnienia i lęki wychodzą w sypialni, gdzie nie ma się za czym schować.',
      10: 'Spokój przyniesiony z domu daje oparcie w sprawach zawodowych i trudnych decyzjach.',
      12: 'Cudze zmęczenie przenika tu natychmiast; pilnujcie granic, by nie brać na siebie obcego stresu.'
    },
    venus: {
      1: 'Naturalna sympatia i fizyczne przyciąganie od pierwszego wejścia do pokoju.',
      4: 'Ład w mieszkaniu i wspólna dbałość o to, żeby w domu panowała dobra atmosfera.',
      5: 'Romans trwa, ciekawość zmysłów nie wygasa i nawet po latach wracacie na randki.',
      7: 'Ostre krawędzie miękną — codzienność pod jednym dachem układa się tu z wyjątkową łatwością.',
      8: 'Silne pożądanie idzie w parze z głodem wyłączności i pełnego zaufania w łóżku.',
      10: 'Takt w sprawach publicznych i dobre wrażenie, jakie robicie razem na otoczeniu.',
      12: 'Czułość za zamkniętymi drzwiami, prywatna i cicha, wiąże mocniej niż głośne deklaracje.'
    },
    mars: {
      1: 'Iskra skacze błyskawicznie, a z nią pożądanie i chęć rywalizacji o inicjatywę.',
      4: 'Wspólne projekty w mieszkaniu idą błyskawicznie, za to w zmęczeniu łatwo o ostrą wymianę zdań.',
      5: 'Odważna namiętność i śmiała inicjatywa w sypialni, bez czekania na zachętę.',
      7: 'Otwarta kłótnia czyści tu powietrze szybciej niż ciche obrażanie się przez pół tygodnia.',
      8: 'Napięcie erotyczne potrafi mocno ponieść, a wokół pieniędzy i zazdrości łatwo o spięcie.',
      10: 'Wspólne cele dostają rozpęd, dopóki nie kłócicie się o to, czyje zdanie jest ważniejsze.',
      12: 'Irytacja potrafi wracać po cichu; lepiej mówić o pretensjach od razu, zanim zamienią się w dystans.'
    },
    lilith: {
      1: 'Szczerość bez pozy i niechęć do grzecznych ról granych pod publikę.',
      4: 'Nawyki z rodzinnego domu wracają ze zdwojoną siłą i wymuszają szczerość za zamkniętymi drzwiami.',
      5: 'Śmiały flirt i głód namiętności bez grzecznych zasad.',
      7: 'Szybko wychodzi na jaw, ile prawdziwej swobody bez kontroli mieści Wasz związek.',
      8: 'Tabu, zazdrość i intensywność bez hamulców odsłaniają w sypialni to, o czym rzadko się mówi.',
      10: 'Otoczenie komentuje, a Wy uczycie się bronić własnych wyborów bez tłumaczenia się.',
      12: 'Ukryte pragnienia rzadko padają w ciągu dnia, za to wieczorem dochodzą do głosu z pełną mocą.'
    }
  };
  const FALLBACK_SPHERE = {
    2: 'wiarę we własną wartość, dotyk i spory o wspólny portfel.',
    3: 'rozmowy przy lodówce, wiadomości i spory o drobiazgi.',
    6: 'wzajemną opiekę w ciągu tygodnia, rozdział zadań i dbanie o zdrowie.',
    9: 'plany dalekich podróży, naukę i śmiałość wyjścia poza stare przyzwyczajenia.',
    11: 'przyjaźnie, wspólne grono i rozmowy o planach na następne lata.'
  };
  const FALLBACK_ACT = {
    sun: 'Wyraźnie rozświetla', moon: 'Otwiera serce i pogłębia', venus: 'Rozgrzewa i wnosi miękkość w',
    mars: 'Mocno podkręca, choć bywa, że zaostrza', lilith: 'Zrywa maski i sprawdza'
  };
  const COMP_SATURN = {
    Ogień: 'Trwałość przychodzi wtedy, gdy duma ustępuje miejsca szacunkowi i umiejętności odpuszczenia drobiazgów.',
    Ziemia: 'Wspólne zobowiązania, dom i finanse z każdym rokiem nabierają coraz większej stabilności.',
    Powietrze: 'Więź trzyma się na jasnych ustaleniach i rozmowie; chłód wchodzi wtedy, gdy unikacie konkretów.',
    Woda: 'Dojrzałość uczuć wymaga mówienia o obawach wprost, bo milczenie tylko podbija nieufność.'
  };
  const DISARM_12 = [
    ['„Dobra, bez krzyku — powiedz jednym zdaniem, o co poszło.”', '„Nigdzie nie wychodzę. Zróbmy pięć minut przerwy i dokończmy to spokojnie.”', '„Powiedz wprost, czego teraz ode mnie potrzebujesz, bez aluzji.”', '„Zostawmy ton na boku. Ustalmy, co zmieniamy od jutra.”'],
    ['„Nie musimy rozstrzygać tego w tej minucie. Wróćmy do sprawy za godzinę.”', '„Masz rację, że to było nie w porządku — dokończę tamtą sprawę jeszcze dziś.”', '„Możesz na mnie liczyć, nawet jeśli w tej jednej kwestii mamy inne zdanie.”', '„Prześpijmy się z tym do rana, zamiast ciągnąć spór po nocy.”'],
    ['„Chodź na dziesięć minut na spacer, bo w domu tylko kręcimy się w kółko.”', '„Nie szukam winnego. Powiedz po kolei, od którego momentu to zaczęło uwierać.”', '„Każde z nas powie jedno zdanie bez przerywania, dobrze?”', '„Zmieńmy temat na dziesięć minut i wróćmy do tego bez nerwów.”'],
    ['„Nie odwracam się od Ciebie. Powiedz spokojnie, co Cię w tym zabolało.”', '„Zostawmy na chwilę tłumaczenia — nie jesteśmy tu przeciwko sobie.”', '„Przesadziłem z tonem i nie chcę, żeby ten żal został z nami na noc.”', '„Pamiętam, na czym Ci zależało. Wróćmy do tego jutro na spokojnie.”'],
    ['„Doceniam, ile tu robisz. Sprawdźmy razem, gdzie nam się to rozjechało.”', '„Nie mówię tego, żeby Ci dopiec — po prostu chcę załatwić tę jedną sprawę.”', '„Odkładam telefon i słucham. Co w tym tygodniu poszło nie tak?”', '„Zależy nam obojgu, więc załatwmy to między sobą bez unoszenia się honorem.”'],
    ['„W tym punkcie masz rację. Biorę tę sprawę na siebie i załatwię ją dziś.”', '„Zostawmy potknięcia sprzed tygodnia. Wybierzmy jedną rzecz do poprawy od zaraz.”', '„Widzę, ile masz na głowie — zakupy i rachunki biorę dziś w całości na siebie.”', '„Zamiast wyliczać błędy, ustalmy trzy proste kroki na ten tydzień.”'],
    ['„Przepraszam, wyszło za ostro. Chcę pogadać tak, żeby każde z nas miało głos.”', '„Zatrzymajmy to na minutę, zanim padnie o dwa słowa za dużo.”', '„Nie chcę sztucznej zgody dla świętego spokoju — powiedz otwarcie, co Cię gryzie.”', '„Zacznijmy jeszcze raz, ciszej, i znajdźmy wyjście dobre dla nas dwojga.”'],
    ['„Powiem Ci wprost, bez owijania w bawełnę, jak to widzę.”', '„Nie uciekam od tego pytania i nic przed Tobą nie ukrywam.”', '„Wiem, że wyłapujesz każdy unik, więc mówię całą prawdę od razu.”', '„Nie sprawdzajmy się milczeniem — zapytaj wprost, a dostaniesz jasną odpowiedź.”'],
    ['„Zróbmy godzinę przerwy na przewietrzenie głowy i wróćmy bez pouczania się.”', '„Nie pilnuję Cię z zegarkiem — daj tylko znać, o której wrócisz.”', '„Zostawmy na chwilę szukanie racji, nie ma sensu psuć całego wieczoru.”', '„Powiedz wprost, co Cię dusi, zamiast znikać bez słowa.”'],
    ['„Szanuję Twój czas i robotę. Ustalmy jedną zasadę, której oboje pilnujemy.”', '„Nie musisz dźwigać tego wszystkiego sam — podzielmy te zadania na pół.”', '„Powiem krótko: zależy mi i naprawię ten błąd bez szukania wymówek.”', '„Zostawmy obowiązki na dwadzieścia minut — reszta poczeka do rana.”'],
    ['„Daję Ci pół godziny oddechu, a potem usiądziemy do tego na chłodno.”', '„Nie wciskam Cię w żadną rolę — powiedz po swojemu, co przestało pasować.”', '„Zejdźmy z pretensji i pogadajmy normalnie, bez nacisku.”', '„Nikt nikomu nie układa tu scenariusza. Poszukajmy układu wygodnego dla obu stron.”'],
    ['„Nie chcę naciskać ani krzyczeć. Powiedz tylko, co Cię przytłoczyło najbardziej.”', '„Widzę, ile Cię to kosztowało — posiedźmy chwilę spokojnie, nie musisz wszystkiego tłumaczyć od razu.”', '„Biorę to, co czujesz, całkowicie poważnie. Odpocznij chwilę, jestem obok.”', '„Cisza tego nie załatwi, ale nie musimy wywracać wszystkiego w jednej minucie.”']
  ];
  const DISARM = { Ogień: DISARM_12[0].slice(0, 3), Ziemia: DISARM_12[1].slice(0, 3), Powietrze: DISARM_12[2].slice(0, 3), Woda: DISARM_12[3].slice(0, 3) };
  const TRIGGERS_12 = [
    ['Foch i obrażanie się bez słowa zamiast prostej rozmowy.', 'Zatrzymywanie każdego ruchu i gaszenie inicjatywy w zarodku.', 'Wyciąganie starych potknięć podczas zwykłej sprzeczki.', 'Wpadanie w słowo z ironicznym uśmieszkiem.'],
    ['Poganianie w nerwach i ultimatum rzucone po północy.', 'Łamanie drobnych obietnic i lekkomyślność przy budżecie.', 'Nagłe wywracanie planów bez uprzedzenia.', 'Podśmiewanie się z potrzeby domowej ciszy.'],
    ['Przesłuchania o każdą wiadomość w telefonie.', 'Śmiertelna powaga bez miejsca na żart i złapanie dystansu.', 'Sztywne rozliczanie każdej minuty w grafiku.', 'Przerywanie rozmowy przed wysłuchaniem zdania.'],
    ['Podniesiony głos przy zwykłym zmęczeniu.', 'Rzucanie groźby rozstania w środku kłótni.', 'Drwiny z troski o dom i bliskich.', 'Odbieranie czułości na kilka dni w ramach kary.'],
    ['Podważanie decyzji w gronie znajomych.', 'Traktowanie z góry albo pomijanie włożonego wysiłku.', 'Zestawianie z innymi ludźmi na niekorzyść.', 'Obojętność na sukces, którym chce się pochwalić.'],
    ['Ciągłe spóźnienia bez jednej wiadomości.', 'Rzucanie obietnic bez zamiaru ich dowiezienia.', 'Porzucanie zaczętych spraw w pół kroku.', 'Bałagan we wspólnych ustaleniach i lekceważenie terminów.'],
    ['Wrzask, trzaskanie drzwiami i brak kultury w sporze.', 'Narzucanie gotowej decyzji bez pytania o zdanie.', 'Złośliwe docinki przy obcych ludziach.', 'Odmowa rozmowy na równych prawach.'],
    ['Półprawdy i zatajanie faktów w małych sprawach.', 'Dwuznaczne żarty o wierności przy znajomych.', 'Zbywanie ważnych pytań gładkim ogólnikiem.', 'Udawanie przed światem, że nic się nie stało.'],
    ['Pilnowanie zegarka i przesłuchania po powrocie.', 'Czepianie się przecinków zamiast rozmowy o celu.', 'Narzekanie na każdy wyjazd i zmianę scenerii.', 'Zamykanie w ciasnym schemacie bez powietrza.'],
    ['Lekceważenie wspólnie podpisanych ustaleń.', 'Teatralne sceny zamiast rzeczowego konkretu.', 'Podkopywanie pozycji w pracy i finansach.', 'Mieszanie dawnych rachunków do dzisiejszej rozmowy.'],
    ['Wciskanie w sztywną rolę i zakazy z zazdrości.', 'Granie na poczuciu winy zamiast prostego zdania.', 'Wymuszanie zwierzeń pod presją chwili.', 'Kontrolowanie grona znajomych i prywatnego czasu.'],
    ['Zimny cynizm i szorstki ton w słabej chwili.', 'Kpina z intuicji i obaw drugiej osoby.', 'Wyciskanie deklaracji przy głębokim zmęczeniu.', 'Rozliczanie z każdej rysy bez cienia łagodności.']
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
    'Wyjazd bez planu albo kolacja w nowym miejscu, zanim wrócicie do domu.',
    'Wieczór bez zegarka: telefony w innym pokoju, lampka z ciepłym światłem, kieliszek wina i dotyk.',
    'Długa rozmowa w nocnej kawiarni o rzeczach, na które w tygodniu zabrakło minut.',
    'Wieczór w domu przy zasłoniętych oknach: wspólne gotowanie, ulubiona płyta i święty spokój.',
    'Wyjście bez okazji w eleganckim stroju, szczery komplement i pełna uwaga do ostatniego deseru.',
    'Przejęcie jednego znienawidzonego obowiązku w tygodniu i leniwy poranek we dwoje.',
    'Wyjście z klasą: półmrok sali, teatr albo jazz, a po nim rozmowa z telefonem na dnie torby.',
    'Bliskość bez cenzury: jedna szczera rozmowa przy zgaszonej lampie.',
    'Weekend w obcym mieście bez listy zabytków i z błądzeniem po bocznych uliczkach.',
    'Spokojny wieczór bez rozpraszaczy i rozmowa o jednym celu na najbliższy rok.',
    'Zmiana planów w środku tygodnia, ogłoszona dopiero przy drzwiach.',
    'Wieczór z płytą bez ekranów: sama obecność znaczy więcej niż długa dyskusja.'
  ];
  function getSaturnMilestones(score, satA, satB, karmaHits) {
    const kTxt = karmaHits === 0 ? 'bez wyraźnych dotknięć Węzła' : (karmaHits === 1 ? 'z jednym wyraźnym dotknięciem Węzła' : `z ${karmaHits} dotknięciami Węzła`);
    const satTxt = satA === satB ? `Saturn w tym samym znaku (${satA})` : `układ dwóch Saturnów (${satA} i ${satB})`;
    return [
      score >= 65 ? 'Rok 1 (po pierwszych emocjach): zaufanie trzyma nawet bez kontroli, pilnujcie tylko, by nie wpaść za szybko w rutynę współlokatorów.' : 'Rok 1 (po pierwszych emocjach): różnica tempa wychodzi w codziennych decyzjach, więc ustalcie granice wprost zamiast zgadywać.',
      `Rok 3 (próba zwykłego życia): ${satTxt} sprawdza podział obowiązków, budżet oraz to, jak bronicie własnego domu przed presją z zewnątrz.`,
      `Rok 7 (dojrzały układ): bilans lojalności (${kTxt}) pokazuje, czy wspólny cel wciąż wygrywa z przyzwyczajeniem i zmęczeniem.`
    ];
  }
  function getTransitNote(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const target = w.aspect === 'Koniunkcja' ? (COMP_INS[w.cKey] || COMP_INS[w.cLabel] || `z ${w.cLabel}`) : `do ${COMP_GEN[w.cKey] || COMP_GEN[w.cLabel] || w.cLabel}`;
    const map = {
      jupiter: h ? 'lepszy moment na wspólną podróż, większy zakup lub odważniejszy krok' : 'ryzyko obietnic ponad siły i wydatków pod wpływem chwili',
      saturn: h ? 'dobre warunki na poważne zobowiązania, mieszkanie i twarde ustalenia' : 'sprawdzian cierpliwości — gorszy nastrój domaga się uczciwego podziału zadań',
      uranus: h ? 'świeży impuls przełamujący nudę i rutynowe przyzwyczajenia' : 'nagły bunt przeciw ograniczeniom — poluzujcie kontrolę nad prywatnym czasem',
      pluto: h ? 'oczyszczenie starych niedomówień i głębsze zaufanie' : 'napięcie wokół zazdrości lub wpływu, które trzeba rozbroić rozmową wprost'
    };
    return `${w.tLabel} (${w.aspect} ${w.sym} ${target} kompozytu) — ${map[w.tKey] || 'wyraźna zmiana tempa'}.`;
  }
  function getTransitSummary(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const map = {
      jupiter: h ? 'Dobry czas na wspólny wyjazd, większy plan i otwartą rozmowę o przyszłości.' : 'Uważajcie na przesadę w wydatkach i deklaracje składane pod wpływem dobrego humoru.',
      saturn: h ? 'Sprzyja porządkowaniu finansów, wspólnym decyzjom i budowaniu trwałych zasad.' : 'Chwilowy dystans wymusza cierpliwość oraz przejrzysty podział obowiązków.',
      uranus: h ? 'Nagła zmiana rytmu ożywia związek i przywraca ciekawość drugiej osoby.' : 'Rośnie głód własnej przestrzeni — dajcie sobie oddech zamiast pilnować zegarka.',
      pluto: h ? 'Odpadają zbędne gry; trudna szczerość daje tu bardzo mocne oparcie.' : 'Ukryta podejrzliwość szuka wyjścia — lepiej zapytać wprost niż badać nastrój w ciszy.'
    };
    return map[w.tKey] || 'Wyraźna zmiana rytmu między Wami.';
  }
  function getCoupleRitual(venIdx, moonEl) {
    const anchor = moonEl === 'Woda' ? 'ciepło i wyłączna uwaga' : moonEl === 'Ziemia' ? 'cisza i powolny dotyk' : moonEl === 'Powietrze' ? 'lekka pogawędka' : 'odważny pierwszy ruch';
    return `${RITUALS[venIdx % 12]} Najlepiej odnawia Was wtedy ${anchor}.`;
  }
  function getPlanetHouseText(key, h) {
    if (PLANET_HOUSE[key] && PLANET_HOUSE[key][h]) return PLANET_HOUSE[key][h];
    if (FALLBACK_SPHERE[h] && FALLBACK_ACT[key]) return `${FALLBACK_ACT[key]} ${FALLBACK_SPHERE[h]}`;
    return 'Mocno rusza tę sferę już przy zwykłym kontakcie.';
  }
  window.__SYN_EXPAND_DATA__ = { OUTER_PAIRS, COMP_SATURN, DISARM, TRIGGERS, getConflictScripts, getSaturnMilestones, getTransitNote, getTransitSummary, getCoupleRitual, getPlanetHouseText };
})();

// 5. Porownanie 1:1 (Merkury, Mars, Wenus)
(function () {
  'use strict';

  const MERC_12 = [
  "Mówi prosto z mostu i podejmuje decyzję, zanim opadnie kurz. Długie wykłady i wytykanie błędów od razu odbierają chęć do rozmowy.",
  "Odpowiada powoli, ważąc każde słowo przed obietnicą. Pod naciskiem zamyka się w uporze i potrzebuje chwili na własny namysł.",
  "Myśl przeskakuje szybciej, niż zdąży wybrzmieć zdanie. Gdy robi się duszno od powagi, rozładowuje napięcie żartem albo zmianą tematu.",
  "Najpierw słucha tonu głosu, a dopiero potem sensu słów. Ostra uwaga zamyka usta na dłużej niż sama różnica zdań.",
  "Mówi pełnym głosem, pewnie i z rozmachem. Złośliwy przytyk rzucony przy obcych ludziach pamięta znacznie dłużej, niż daje po sobie poznać.",
  "Zanim coś ustali, porządkuje fakty i sprawdza szczegóły. Zauważa drobne pęknięcia w planie i surowo ocenia własne pomyłki.",
  "Waży dwie racje naraz i do końca pilnuje taktu. Wymuszona decyzja na gorąco męczy, bo tu liczy się namysł i miara.",
  "Czyta to, czego nikt nie dopowiedział, i wyłapuje półprawdy w sekundę. Zatajony drobiazg zamyka zaufanie na długo.",
  "Patrzy na cel szeroko i gubi cierpliwość przy drobnym druku. Mówi bezpośrednio, czasem za ostro, a czepianie się słówek odbiera oddech.",
  "Najpierw układa plan, potem zabiera głos. Liczy koszty z realizmem, a jałowe krążenie wokół nastrojów bez wniosku szybko męczy.",
  "Chodzi własną ścieżką i wyprzedza rozmówcę o krok. Narzucona z góry gotowa teza kończy dyskusję, zanim padnie pytanie.",
  "Opowiada obrazami i potrzebuje spokoju, żeby nazwać to, co czuje. Szorstki ton zamienia każdą odpowiedź w milczenie."
];
  const MARS_12 = [
  "Rusza mocno i od razu. W kryzysie bierze stery, wybucha krótko i szybko wraca do rozmowy bez chowania długiej urazy.",
  "Rozpędza się powoli, ale raz zaczętą sprawę doprowadza do końca. Pod presją zapiera się twardo, a naruszonych granic nie zapomina łatwo.",
  "Prowadzi kilka wątków naraz i spala złość w szybkiej wymianie słów. Po godzinie szuka już nowego zajęcia i lżejszego powietrza.",
  "Rzadko uderza wprost, za to w obronie swoich bliskich stoi twardo. Pod napięciem wycofuje się w ciszę albo rzuca ostre słowo bokiem.",
  "Działa z rozmachem, sercem i dużym nakładem siły. W trudnej chwili broni godności, a gniew opada szybko po szczerym uznaniu.",
  "Rozbija duży problem na listę zwykłych czynności. W stresie wytyka usterki i porządkuje wszystko wokół, żeby uspokoić chaos.",
  "Przed pierwszym krokiem szuka równowagi i jasnej zgody. Zamiast krzyku wybiera rozmowę, lecz gruby nacisk zatrzaskuje drzwi.",
  "Pracuje bez rozgłosu i angażuje się w całości. Złość trzyma pod powierzchnią, a każde nadużycie zaufania pamięta na długo.",
  "Wskakuje w nowy pomysł bez zwłoki i lubi otwartą drogę. Gdy napięcie rośnie, wybiera ruch, trening albo wyjazd na przewietrzenie głowy.",
  "Idzie po swoje krok po kroku i nie gubi celu po pierwszym potknięciu. W gorszym tygodniu spala nerwy pracą i konkretnym działaniem.",
  "Reaguje po swojemu, często wbrew cudzym oczekiwaniom. Pod presją odcina emocje chłodnym dystansem i wraca, gdy zniknie przymus.",
  "Porusza się z wyczuciem chwili i omija otwarte starcia. Po ostrej wymianie zdań potrzebuje spokojnego kąta, żeby odzyskać równowagę."
];
  const VENUS_12 = [
  "Czułość pokazuje otwarcie, od pierwszego gestu i bez kalkulacji. Przewidywalna nuda i ciągła ostrożność szybko studzą zapał.",
  "Bliskość buduje dotykiem, spokojnym wieczorem i konsekwencją w małych rzeczach. Pośpiech psuje smak nawet najlepiej zaplanowanej nocy.",
  "Zakochuje się przez rozmowę, dowcip i krótką wiadomość w środku dnia. Ciężka powaga bez odrobiny luzu gasi ciekawość szybciej niż kłótnia.",
  "Potrzebuje zaufanego domu z dala od cudzych oczu. Kpina z uczuć albo chłód po powrocie z pracy zamykają serce na kilka dni.",
  "Kocha hojny gest, podziw w oczach i wspólną oprawę wieczoru. Najmocniej rani obojętność i tygodnie spędzone wyłącznie w biegu.",
  "Troskę okazuje czynem, pamięcią o drobiazgach i uważnym dotykiem. Niedotrzymane obietnice i chaos wokół odsuwają ochotę na bliskość.",
  "Szuka taktu, ładu i równej kultury w każdym spotkaniu. Krzyk i brak wyczucia gaszą pragnienie szybciej niż sam powód sporu.",
  "Oczekuje wyłączności, spojrzenia wprost i bliskości bez półprawd. Letnie układy na pół gwizdka nudzą się jeszcze przed startem.",
  "Łączy czułość ze śmiechem, wyjazdem i wspólną ciekawością świata. Zaborczość i rozliczanie z każdej godziny od razu budzą opór.",
  "Oddanie okazuje wiernością, spokojem i wsparciem w chudszym miesiącu. Lekkomyślność wobec wspólnych planów szybko podcina zaufanie.",
  "W związku ceni przyjaźń, rozmowę bez cenzury i własną przestrzeń. Sztywne role i wymuszone deklaracje studzą bliskość od razu.",
  "Karmi miłość nastrojem, muzyką i łagodnością w słabszy dzień. Szorstki pragmatyzm bez cienia czułości rani tu najdotkliwiej."
];

  function pairBridge(dos, key, sameMsg, mixMsg) {
    const pA = dos.posA[key], pB = dos.posB[key];
    const asp = (dos.fullAspects || []).find((a) => a.bA.key === key && a.bB.key === key);
    const orbWord = asp ? (asp.orb <= 1.5 ? 'bardzo ścisły' : (asp.orb <= 3.5 ? 'wyraźny' : 'lekki')) : '';
    const hit = asp ? ` Między Wami działa też ${orbWord} ${asp.name.toLowerCase()}.` : '';
    if (pA.element === pB.element) return `${sameMsg}${hit}`;
    return `${mixMsg}${hit}`;
  }

  function buildOneToOneData(d, dos) {
    const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
    const gA = M ? M.inferGender(d.nameA, d.genderA) : (d.genderA || 'f');
    const gB = M ? M.inferGender(d.nameB, d.genderB) : (d.genderB || 'm');
    const pairWord = (g1, g2) => (g1 === 'f' && g2 === 'f') ? 'obie strony' : ((g1 === 'm' && g2 === 'm') ? 'obaj' : 'oboje');
    const both = pairWord(gA, gB);
    const mA = dos.posA.mercury, mB = dos.posB.mercury;
    const rA = dos.posA.mars, rB = dos.posB.mars;
    const vA = dos.posA.venus, vB = dos.posB.venus;

    return [
      {
        glyph: '☿',
        title: 'Rozmowa i spór',
        signA: mA.name,
        signB: mB.name,
        textA: MERC_12[mA.idx],
        textB: MERC_12[mB.idx],
        bridge: pairBridge(
          dos,
          'mercury',
          `Wspólny żywioł (${mA.element}) skraca drogę do porozumienia: ${both} łapiecie ton rozmowy w pół zdania i rzadko gubicie wątek.`,
          `Różne tempa myślenia (${mA.element} vs ${mB.element}) wymagają jednego: dajcie sobie pięć sekund ciszy przed odpowiedzią, zamiast wchodzić sobie w słowo.`
        )
      },
      {
        glyph: '♂',
        title: 'Działanie i próg gniewu',
        signA: rA.name,
        signB: rB.name,
        textA: MARS_12[rA.idx],
        textB: MARS_12[rB.idx],
        bridge: pairBridge(
          dos,
          'mars',
          `Podobny zapłon (${rA.element}) daje wspólny rozmach, pod warunkiem że ${both} umiecie odłożyć broń, gdy temperatura rośnie.`,
          `Zderzenie żywiołów (${rA.element} vs ${rB.element}) uczy podziału ról: jedno przyspiesza start, drugie pilnuje wytrzymałości na dłuższym odcinku.`
        )
      },
      {
        glyph: '♀',
        title: 'Czułość i okazanie troski',
        signA: vA.name,
        signB: vB.name,
        textA: VENUS_12[vA.idx],
        textB: VENUS_12[vB.idx],
        bridge: pairBridge(
          dos,
          'venus',
          `Ten sam język serca (${vA.element}) sprawia, że bliskość przychodzi tu naturalnie i bez ciągłego tłumaczenia, co ma znaczyć gest.`,
          `Inne języki czułości (${vA.element} vs ${vB.element}) proszą o prostą umowę: mówcie wprost, jaki drobiazg w ciągu dnia naprawdę Was cieszy.`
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
    'Ogień+Ogień': (p) => `${p.bothCap} płacicie za wrażenia i gest, a tabelki szybko Was nużą. Jedno wspólne konto na dach nad głową plus własna pula na bieżące pomysły zamyka temat rozliczeń.`,
    'Ziemia+Ziemia': () => `Spokój buduje tu konkretny zapas, solidna rzecz na lata i brak długów. Kiedy poduszka jest pełna, wygospodarujcie też budżet na zwykłą radość bez liczenia groszy.`,
    'Powietrze+Powietrze': () => `Pieniądze krążą u Was między podróżami, książkami i nagłymi pomysłami. Raz w miesiącu przy kawie ustalcie wspólny cel oszczędności, zamiast śledzić każdy drobny rachunek.`,
    'Woda+Woda': () => `Portfel odbija nastrój domu, dlatego niepewność finansowa potrafi zepsuć cały wieczór. Stały przelew na bezpieczną rezerwę daje Wam lekkość do codziennych gestów.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} decyduje się na wydatek w minutę, a ${p.follow.nom} dokłada kolejne wyjazdy i zachcianki. Osobne kieszonkowe przy wspólnym funduszu na mieszkanie chroni przed sporem przy kasie.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} stawia na gest i mocne wrażenie, gdy ${p.follow.nom} liczy najpierw bezpieczeństwo domu. Wyraźna granica między oszczędnościami a funduszem wyjść rozbraja lęk o jutro.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} kupuje sercem i rozmachem, podczas gdy ${p.follow.nom} sprawdza koszt utrzymania na kolejne lata. Stała rata na dom oraz osobna kwota na spontaniczność pogodzą oba światy.`,
    'Powietrze+Woda': (p) => `Dla ${p.lead.gen} pieniądze kupują swobodę i zmianę powietrza, a dla ${p.follow.gen} spokojny sen. Kiedy stałe opłaty zejdą pierwszego dnia miesiąca, znika podejrzliwość o zakupy.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} traktuje portfel lekko i płaci za wygodę, a ${p.follow.nom} pilnuje terminów i zapasu na przyszłość. Ustalony limit kwoty, powyżej której pytacie się nawzajem, daje pełny spokój.`,
    'Woda+Ziemia': (p) => `${p.bothCap} cenicie twardy grunt i rzadko wydajecie pod wpływem zachcianki. Dbajcie tylko, żeby pilnowanie rezerwy nie zamieniło wspólnych wyjść w skromne wyrzeczenie.`
  };

  const LIFE_HOME_PROSE = {
    'Ogień+Ogień': () => `W Waszym mieszkaniu iskra zapala się głośno, lecz równie szybko gaśnie przy dobrym żarcie. Po długim dniu lepiej robi Wam ruch na zewnątrz niż krążenie bez celu między ścianami.`,
    'Ziemia+Ziemia': () => `Dom jest tu cichym schronem z dobrym obiadem, porządkiem i wieczorem bez zgiełku. Pamiętajcie czasem wyjść razem do ludzi, zanim wygoda zamknie Was w stałym schemacie.`,
    'Powietrze+Powietrze': () => `Lubicie ruch za oknem, otwarty stół dla gości i rozmowy do późna. Zostawcie jeden wieczór w tygodniu bez telefonów i gości, żeby złapać wspólny oddech.`,
    'Woda+Woda': () => `Każde z Was odbiera nastrój w mieszkaniu, zanim padnie pierwsze słowo. Mówcie od progu wprost, czy chcecie przytulenia, czy pół godziny spokoju w drugim pokoju.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} wraca z energią do działania, a ${p.follow.nom} odpala dziesięć tematów naraz. Kiedy zmęczenie bierze górę, dwadzieścia minut osobno chroni przed niepotrzebnym przytykiem.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} wyrzuca napięcie wprost w ruchu i głośnym zdaniu, gdy ${p.follow.nom} potrzebuje łagodności na wejściu. Krótki oddech po powrocie z pracy uratuje niejeden wieczór.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} dusi się przy powtarzalnych wieczorach, natomiast ${p.follow.nom} ładuje siły w porządku i stałym rytmie. Uznanie swoich różnych potrzeb sprawia, że wspólne wyjścia smakują lepiej.`,
    'Powietrze+Woda': (p) => `Od progu ${p.lead.nom} sypie nowinami z całego dnia, podczas gdy ${p.follow.nom} potrzebuje najpierw zrzucić ciężar hałasu. Chwila na przebranie się i szklankę wody otwiera później dobrą rozmowę.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} przestawia plany i zaprasza znajomych, a ${p.follow.nom} odpoczywa dopiero przy czystym blacie w kuchni. Różny rytm soboty jest tu atutem, o ile niczego sobie nie narzucacie.`,
    'Woda+Ziemia': (p) => `${p.bothCap} chronicie prywatność za zamkniętymi drzwiami i budujecie własny azyl. Pilnujcie jedynie, żeby drobne rozczarowanie nie osiadało w ciszy przed zaśnięciem.`
  };

  const LIFE_WORK_PROSE = {
    'Ogień+Ogień': (p) => `${p.bothCap} wskakujecie w zadanie od pierwszego gwizdka, lecz łatwo ścigać się o stery. Jedna osoba dowodzi projektem, druga odpowiada za tempo — wtedy robota idzie błyskawicznie.`,
    'Ziemia+Ziemia': () => `Działacie spokojnie, dokładnie i krok po kroku od planu do odbioru. Zostawiajcie czasem miejsce na odważniejszy ruch, żeby ostrożność nie zamroziła dobrego pomysłu.`,
    'Powietrze+Powietrze': () => `Macie mnóstwo świeżych koncepcji i błyskotliwych rozmów przy biurku. Najwięcej zyskuje tu zapisanie trzech konkretnych dat zamknięcia projektu, żeby pomysły nie zostały w notatniku.`,
    'Woda+Woda': () => `Dobrze idzie Wam praca z ludźmi, sensem i intuicją, natomiast wyścig na twarde liczby szybko męczy. Wyraźny podział obowiązków zdejmuje poczucie winy, kto zrobił więcej.`,
    'Ogień+Powietrze': (p) => `${p.cap(p.lead.nom)} daje odważny start, a ${p.follow.nom} podsuwa pomysły i kontakty. Żeby projekt nie skończył się na samym zapale, w piątek wieczorem sprawdzajcie jeden dowieziony punkt.`,
    'Ogień+Woda': (p) => `${p.cap(p.lead.nom)} prze do przodu bez wahania, gdy ${p.follow.nom} bezbłędnie czuje ukryte ryzyko u ludzi. Krótka narada bez podnoszenia głosu zamienia tę różnicę w mocny duet.`,
    'Ogień+Ziemia': (p) => `${p.cap(p.lead.nom)} otwiera nowe drzwi i przyspiesza decyzje, a ${p.follow.nom} układa budżet, dokumenty i terminy. Dopóki szanujecie swoje role, nikt nie musi robić wszystkiego sam.`,
    'Powietrze+Woda': (p) => `${p.cap(p.lead.nom)} porządkuje plan i negocjuje z otoczeniem, podczas gdy ${p.follow.nom} wyłapuje detale oraz nastroje. Umówiony termin zakończenia każdej części chroni przed rozmyciem odpowiedzialności.`,
    'Powietrze+Ziemia': (p) => `${p.cap(p.lead.nom)} szuka świeżej ścieżki i kontaktów, a ${p.follow.nom} stawia solidny warsztat i kończy rozpoczęte sprawy. Jedna krótka lista zadań raz w tygodniu trzyma kurs równo.`,
    'Woda+Ziemia': () => `Budujecie cicho, cierpliwie i z dużym wyczuciem jakości, bez niepotrzebnego rozgłosu. Pamiętajcie świętować ukończone etapy zamiast od razu brać na barki następny.`
  };

  function buildLifeDomains(d, dos, houseHits) {
    const M = typeof window !== 'undefined' ? window.SynPlMorphology : null;
    const lp = resolveLifePair(d, M);
    const has = (num) => (houseHits || []).some((h) => h.house === num);

    const mp = lp.pick(dos.posA.venus.element, dos.posB.venus.element);
    let money = LIFE_MONEY_PROSE[mp.key](mp);
    if (has(2) || has(8)) money += ' Obsadzenie 2. lub 8. domu pokazuje wyraźnie, że wspólny majątek i zaufanie do pieniędzy są u Was ważnym probierzem dorosłości.';

    const hp = lp.pick(dos.posA.moon.element, dos.posB.moon.element);
    let home = LIFE_HOME_PROSE[hp.key](hp);
    if (has(4)) home += ' Silny 4. dom przenosi rozmowę od razu pod własny dach — tu tworzy się Wasza codzienność.';

    const wp = lp.pick(dos.posA.mars.element, dos.posB.mars.element);
    let work = LIFE_WORK_PROSE[wp.key](wp);
    if (has(10) || has(6)) work += ' Aktywny 6. lub 10. dom sprzyja wspólnym projektom, logistyce i budowaniu pozycji razem.';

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
    if (moonTense || d.syn.security < 58) add('moon', 'RYTM EMOCJI I DOMU', 'Po długim dniu czego bardziej potrzebujesz ode mnie w progu — dwudziestu minut ciszy, przytulenia bez rad czy krótkiej rozmowy od razu?');
    if (dos.obsessionFinal >= 68 || (dos.tabooAspects && dos.tabooAspects.length > 0)) add('taboo', 'ZAUFANIE I GRANICE', 'Jakie jedno moje zachowanie albo niedopowiedzenie najszybciej budzi u Ciebie nieufność — i jaki konkretny gest od razu ją gasi?');
    if (d.syn.friction >= 55) add('fric', 'BEZPIECZNIK W KŁÓTNI', 'Jakie proste hasło albo znak ręką ma oznaczać „przerwa na kwadrans”, zanim złość zaprowadzi nas za daleko?');
    if (dos.commFinal <= 55 || dos.posA.mercury.element !== dos.posB.mercury.element) add('comm', 'STYL ROZMOWY', 'Kiedy mówisz o swoim kłopocie, skąd mam wiedzieć, czy potrzebujesz tylko uważnego ucha, czy wspólnego planu naprawy?');
    if (dos.saturnFinal < 60) add('sat_low', 'SŁOWO I OBOWIĄZKI', 'W jakiej jednej domowej sprawie masz wrażenie, że ciągniesz więcej niż połowę ciężaru — i co przejmuję od tego tygodnia na stałe?');
    else add('sat_hi', 'PRZYSZŁOŚĆ I ŚWIEŻOŚĆ', 'Który z naszych stałych zwyczajów daje Ci najwięcej spokoju, a co odświeżymy w tym miesiącu, żeby nie żyć samym grafikiem?');
    if (dos.posA.venus.element !== dos.posB.venus.element) add('ven', 'JĘZYK BLISKOŚCI', 'Jaki drobny, zwykły gest z mojej strony sprawia, że od razu czujesz bliskość i troskę, a nie rutynę?');
    add('money', 'PIENIĄDZE I PLANY', 'Na co nigdy nie chcemy żałować wspólnych pieniędzy i wolnego czasu, nawet w chudszym miesiącu?');
    add('proud', 'WSPARCIE NA ZEWNĄTRZ', 'W jakiej sytuacji przy rodzinie lub znajomych czujesz ode mnie pełną lojalność, a kiedy masz poczucie zostania z boku?');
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
    "southTrap": "Ustępowanie w każdej sprawie dla świętego spokoju, aż pod spodem urośnie cicha gorycz.",
    "northGrowth": "Mówienie wprost, czego chcesz tu i teraz, zanim decyzję podejmie za Ciebie przypadek."
  },
  {
    "northSign": "Byk",
    "southSign": "Skorpion",
    "southTrap": "Wyczuwanie ukrytych intencji pod każdym zdaniem i testowanie lojalności przez napięcie.",
    "northGrowth": "Proste fakty, dotyk i spokojna codzienność, w której nie trzeba niczego udowadniać."
  },
  {
    "northSign": "Bliźnięta",
    "southSign": "Strzelec",
    "southTrap": "Wygłaszanie gotowych kazań zamiast sprawdzenia, jak druga strona widzi tę sprawę.",
    "northGrowth": "Ciekawość codziennej rozmowy i zadawanie krótkich pytań bez wyższości."
  },
  {
    "northSign": "Rak",
    "southSign": "Koziorożec",
    "southTrap": "Zamykanie uczuć w chłodnym grafiku obowiązków, gdzie czułość schodzi na ostatnie miejsce.",
    "northGrowth": "Okazywanie miękkości przy stole i proszenie o wsparcie w zwykły, zmęczony dzień."
  },
  {
    "northSign": "Lew",
    "southSign": "Wodnik",
    "southTrap": "Ucieczka w chłodny dystans grupy, kiedy trzeba pokazać serce jednemu człowiekowi.",
    "northGrowth": "Odwaga wybrania własnego zdania, czułego gestu i dumy z tego, co budujecie."
  },
  {
    "northSign": "Panna",
    "southSign": "Ryby",
    "southTrap": "Zamykanie oczu na drobne długi i obietnice w nadziei, że bałagan sam zniknie.",
    "northGrowth": "Konkretny podział spraw na jutro i realna pomoc w drobiazgach zamiast pustego pocieszania."
  },
  {
    "northSign": "Waga",
    "southSign": "Baran",
    "southTrap": "Ruszanie naprzód samopas i branie różnicy zdań jak ataku na własną wolność.",
    "northGrowth": "Sztuka negocjacji przy wspólnym stole i zostawianie miejsca na głos drugiej strony."
  },
  {
    "northSign": "Skorpion",
    "southSign": "Byk",
    "southTrap": "Kurczowe trzymanie się starego porządku rzeczy, nawet gdy więź prosi już o głęboki ruch.",
    "northGrowth": "Prawdziwe zaufanie bez masek, w którym nawet trudna prawda wzmacnia bliskość."
  },
  {
    "northSign": "Strzelec",
    "southSign": "Bliźnięta",
    "southTrap": "Rozmienianie uwagi na dziesięć wątków naraz bez domknięcia jednej ważnej rozmowy.",
    "northGrowth": "Patrzenie na wspólny horyzont na rok do przodu ponad drobnymi plotkami dnia."
  },
  {
    "northSign": "Koziorożec",
    "southSign": "Rak",
    "southTrap": "Oczekiwanie bezsłownej opieki zamiast wzięcia dorosłej odpowiedzialności za własne granice.",
    "northGrowth": "Przejrzyste zasady, słowność i budowanie oparcia odpornego na wahania nastroju."
  },
  {
    "northSign": "Wodnik",
    "southSign": "Lew",
    "southTrap": "Szukanie ciągłych braw oraz branie każdej różnicy gustu zbyt osobiście.",
    "northGrowth": "Partnerska przyjaźń i szacunek dla prywatnej przestrzeni każdego z Was."
  },
  {
    "northSign": "Ryby",
    "southSign": "Panna",
    "southTrap": "Rozliczanie każdej drobnej rysy zamiast dostrzeżenia zwykłego zmęczenia pod spodem.",
    "northGrowth": "Czuła wyrozumiałość, odpuszczenie zbędnej kontroli i wiara w dobrą wolę."
  }
];
  const SATURN_SIGNS_12 = [
  {
    "trustStyle": "Lojalność okazuje odważnym czynem w trudnej chwili, choć na początku pilnuje własnej niezależności.",
    "fearInLove": "Niepokoi się utratą sprawczości oraz wejściem pod kontrolę krępującą własne tempo."
  },
  {
    "trustStyle": "Zaufanie buduje powoli, ale raz dane słowo i wspólne zobowiązania traktuje z pełną powagą.",
    "fearInLove": "Trudno znosi chwiejność finansową oraz wywracanie ułożonego spokoju bez uprzedzenia."
  },
  {
    "trustStyle": "Wierność sprawdza przez zgodność słów z czynami i gotowość do spokojnej rozmowy o faktach.",
    "fearInLove": "Męczą tu niedomówienia oraz uniki w chwili, gdy trzeba po prostu nazwać sprawę."
  },
  {
    "trustStyle": "Bliskość wyraża troską o bezpieczny dom i osłonięciem najdroższych osób przed światem.",
    "fearInLove": "Pod zewnętrzną rezerwą kryje się duża wrażliwość na chłód, kpinę i odrzucenie."
  },
  {
    "trustStyle": "Po podjęciu decyzji staje za bliską osobą murem i otwarcie chroni wspólny honor.",
    "fearInLove": "Boleśnie odbiera obojętność oraz sytuacje, w których własny wysiłek przechodzi bez echa."
  },
  {
    "trustStyle": "Oddanie pokazuje codzienną rzetelnością, naprawianiem usterek i pamięcią o drobnych sprawach.",
    "fearInLove": "Obawia się chaosu w obietnicach i lekkomyślności, która zrzuca ciężar na jedną stronę."
  },
  {
    "trustStyle": "Związek traktuje jako równe przymierze jasnych zasad, kultury słowa i uczciwego kompromisu.",
    "fearInLove": "Odpycha tu krzyk, szantaż emocjonalny oraz stawianie przed faktem dokonanym."
  },
  {
    "trustStyle": "Kiedy już otworzy drzwi do zaufania, trzyma lojalność głęboko i nie ucieka przy pierwszym cieniu.",
    "fearInLove": "Czujnie reaguje na półprawdy i gry pozorów podważające wiarę w czystość intencji."
  },
  {
    "trustStyle": "Więź opiera na wspólnym sensie, zaufaniu w wierność i swobodzie bez ciasnego nadzoru.",
    "fearInLove": "Dusi się przy ciągłym rozliczaniu z każdej godziny i braku zaufania na odległość."
  },
  {
    "trustStyle": "Najważniejszym dowodem uczuć jest tu konsekwencja przez lata i branie ciężaru w gorszym czasie.",
    "fearInLove": "Niepokoi brak powagi wobec wspólnych planów oraz chwiejność zmieniająca zasady co tydzień."
  },
  {
    "trustStyle": "Lojalność łączy z przyjaźnią i poszanowaniem prywatności obu stron bez wpychania w gotową rolę.",
    "fearInLove": "Zamyka się pod presją zazdrości, nakazów oraz prób zmieniania charakteru na siłę."
  },
  {
    "trustStyle": "Wierność płynie tu z cichej empatii, wyrozumiałości i gotowości niesienia wsparcia w cieniu.",
    "fearInLove": "Rani szorstki cynizm oraz bezduszne ocenianie słabszego dnia bez cienia łagodności."
  }
];

  function getSaturnPhase(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return 'Czas dojrzewania granic i własnych zasad';
    const [y, m, d] = dateStr.split('-').map(Number);
    const age = (Date.now() - Date.UTC(y, m - 1, d)) / (365.2425 * 86400000);
    if (age < 27.5) return 'Przed pierwszym Powrotem Saturna — szukanie własnego głosu bez cudzych masek';
    if (age <= 30.8) return 'Faza pierwszego Powrotu Saturna — próba priorytetów i trwałości wyborów';
    if (age < 43.0) return 'Budowanie własnego gruntu oraz porządkowanie lekcji z wcześniejszych obietnic';
    if (age <= 46.0) return 'Opozycja połowy cyklu Saturna — przegląd tego, co daje spokój na kolejne lata';
    if (age < 57.5) return 'Dojrzałe układanie zobowiązań i spokojne pilnowanie własnych granic';
    if (age <= 60.8) return 'Drugi Powrót Saturna — podsumowanie lojalności i świadomy wybór spokoju';
    return 'Dojrzały etap cyklu Saturna — przewaga wierności i jasnych zasad ponad grami';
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
      ? `Pierwszy rok mija bez ciągłego sprawdzania swojej pozycji — gdy opada startowe napięcie, zaufanie nie znika, lecz ryzyko leży gdzie indziej: łatwo wejść za wcześnie w wygodny tryb współlokatorów. ${chem >= 72 ? 'Przy tak wysokim temperamencie pilnujcie tylko, by w zmęczeniu nie rzucać ostrych słów dla samego odreagowania.' : 'Pilnujcie osobnych wyjść poza domowym grafikiem, żeby bliskość nie zamieniła się w czystą logistykę.'}`
      : `Pierwszy rok szybko obnaża różnice tempa i granic pod wspólnym dachem. Zamiast połykać drobne zgrzyty dla świętego spokoju, ustalcie zasady finansów i czasu wolnego od razu, zanim rozjadą się oczekiwania.`;

    const y3 = stableMix
      ? `Saturn w znakach ${satA.gen} oraz ${satB.gen} sprzyja konkretnym decyzjom o mieszkaniu, budżecie i wspólnym majątku bez nerwowego miotania się. ${sec >= 68 ? 'Nawet gorszy miesiąc w pracy nie rozbija tu zaufania, o ile rozmawiacie o pieniądzach wprost.' : 'Dzielcie codzienną robotę na bieżąco, żeby jedna strona nie poczuła, że ciągnie cały dom sama.'}`
      : `Saturn w znaku ${satA.gen} i w znaku ${satB.gen} sprawdza, kto naprawdę pilnuje obietnic, gdy pojawiają się obowiązki, rachunki i zmęczenie. Jeśli ${both} spiszecie proste reguły zamiast liczyć na domyślność, wyjdziecie z tego etapu mocniejsi.`;

    const y7 = dos.karmaHits >= 2
      ? `Ścisłe kontakty z osią Węzłów pokazują więź, która przez lata wyraźnie zmienia Wasze podejście do lojalności i granic. Największą próbą po siedmiu latach nie jest już kryzys z zewnątrz, tylko niedopuszczenie, by rutyna zabiła ciekawość siebie.`
      : `Po siedmiu latach zostaje twardy bilans codzienności: dotrzymywanie małych umów, wzajemny szacunek w zmęczeniu oraz pamięć o tym, żeby nie odkładać bliskości na „kiedyś, jak będzie czas”.`;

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
          { orb: sp, sym: '☌', aspName: 'Koniunkcja', color: '#C9A96E', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Koniunkcja ☊', note: 'Wyraźne pchnięcie do odważnej zmiany zamiast powtarzania dawnych schematów.' },
          { orb: Math.abs(sp - 180), sym: '☍', aspName: 'Opozycja', color: '#F59E0B', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Opozycja ☊', note: 'Silne poczucie znajomości od pierwszego spotkania; uważajcie tylko, by nie wracać do starych uników.' },
          { orb: Math.abs(sp - 120), sym: '△', aspName: 'Trygon', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Trygon ☊', note: 'Naturalne wsparcie w najważniejszych decyzjach — łatwiej wybrać wspólny kierunek.' },
          { orb: Math.abs(sp - 60), sym: '⚹', aspName: 'Sekstyl', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Sekstyl ☊', note: 'Dobra zgoda przy trudnych rozmowach; drobne decyzje stopniowo budują wzajemną pewność.' },
          { orb: Math.abs(sp - 90), sym: '□', aspName: 'Kwadratura', color: '#FB7185', nodeGlyph: '☊', nodeLabel: 'Oś Węzłów', type: 'Kwadratura ☊☋', note: 'Wyraźny punkt zwrotny, który zmusza do jasnej decyzji zamiast odkładania sprawy na później.' }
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
    const fallback = `Brak ścisłych aspektów planet do osi Węzłów — kierunek tej relacji wyznacza tu spotkanie żywiołu ${elGenA} z żywiołem ${elGenB} oraz Wasze codzienne wybory.`;
    return { hits: hits.slice(0, 6), fallback };
  }

  function buildSaturnBalanceNote(d, dos) {
    const satHits = (dos.fullAspects || []).filter((a) => a.bA.key === 'saturn' || a.bB.key === 'saturn');
    const harm = satHits.filter((a) => a.tone === 'harmony' || a.tone === 'intense').length;
    const tense = satHits.filter((a) => a.tone === 'friction' || a.tone === 'polar').length;
    if (harm > 0 && tense === 0) return 'W aspektach Saturna przeważa stabilne oparcie — słowność i konsekwencja naturalnie utrzymują zaufanie w trudniejszych tygodniach.';
    if (tense > harm) return 'W układzie Saturna widać wyraźne tarcie wymagające cierpliwości, dlatego szczególnie liczy się spokojny ton rozmowy zamiast uciekania w chłód.';
    if (harm > 0 && tense > 0) return 'Aspekty Saturna łączą twardą lojalność z punktami próby, w których jasne zasady szybko rozbrajają dystans i nieufność.';
    return 'Brak ścisłych kontaktów między Saturnem a planetami osobistymi daje dużo swobody na starcie — trwałość zależy więc wyłącznie od Waszej konsekwencji w obietnicach.';
  }

  window.__SYN_SATURN_NODES__ = { NODE_AXES_12, SATURN_SIGNS_12, getSaturnPhase, buildExpandedMilestones, buildNodeAxisContacts, buildSaturnBalanceNote };
})();
