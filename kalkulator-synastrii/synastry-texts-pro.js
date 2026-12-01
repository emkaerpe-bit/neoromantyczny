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
  const aN = (ctx) => isAnon(ctx.actor.nom) ? roleWord(ctx.actor) : ctx.actor.nom;
  const rN = (ctx) => isAnon(ctx.reactor.nom) ? roleWord(ctx.reactor) : ctx.reactor.nom;
  const aGen = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerki' : 'partnera') : ctx.actor.gen;
  const aAcc = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerkę' : 'partnera') : ctx.actor.acc;
  const aIns = (ctx) => isAnon(ctx.actor.nom) ? (ctx.actor.gender === 'f' ? 'partnerką' : 'partnerem') : ctx.actor.ins;
  const rDat = (ctx) => isAnon(ctx.reactor.nom) ? (ctx.reactor.gender === 'f' ? 'partnerce' : 'partnerowi') : ctx.reactor.dat;

  P['sun-sun'] = (ctx, h) => h
    ? `Dwa źródła światła, które nie muszą się zasłaniać. Pewność ${aGen(ctx)} ośmiela ${u(ctx)} własny głos, zamiast go zagłuszać. Rzadki luksus.`
    : `Dwa silne słońca w jednym pokoju szybko zaczynają liczyć, kto dostał więcej uwagi. Wyjściem jest jasny podział terytoriów: każde z Was potrzebuje sceny, na której nie gra drugoplanowej roli.`;

  P['moon-sun'] = (ctx, h) => h
    ? `Klasyczne przymierze dnia i nocy. Kierunek wyznaczany przez ${aAcc(ctx)} daje wrażliwości ${u(ctx)} poczucie, że ktoś trzyma kompas.`
    : `Plan ${aGen(ctx)} pędzi naprzód, a nastrój ${u(ctx)} zostaje w tyle bez słowa wyjaśnienia. Wystarczy jedno zdanie o tym, dokąd zmierzacie, żeby chłód nie zdążył osiąść w kątach.`;

  P['mercury-sun'] = (ctx, h) => h
    ? `Myśl ${aGen(ctx)} trafia w sedno tego, co ${u(ctx)} dopiero się formuje. Rozmowy porządkują Wam horyzont szybciej niż samotne rozważania.`
    : `Słowa ${aGen(ctx)} potrafią zabrzmieć jak recenzja, choć miały być wsparciem. Zanim padnie ocena, warto zapytać, czy druga osoba szuka rady, czy tylko świadka.`;

  P['sun-venus'] = (ctx, h) => h
    ? `Ciepło bez wysiłku i bez kostiumu. Obecność ${aGen(ctx)} sprawia, że ${u(ctx)} rośnie apetyt na piękno zwykłego wieczoru.`
    : `Kuszący pakt ładnej atmosfery kosztem przemilczanych zadr. Drobna szczerość wypowiedziana dziś kosztuje mniej niż rachunek wystawiony za pół roku.`;

  P['mars-sun'] = (ctx, h) => h
    ? `Prąd o wysokim napięciu, który zasila zamiast przepalać. Impuls ${aGen(ctx)} budzi ${u(ctx)} odwagę do decyzji odkładanych latami.`
    : `Iskra między Wami zapala się szybko, lecz łatwo zmienia się w spór o ster. Pomaga wspólny cel na zewnątrz, w który obie wole mogą uderzyć z pełną siłą.`;

  P['jupiter-sun'] = (ctx, h) => h
    ? `Szersze okno na świat. Wiara ${aGen(ctx)} w Wasze plany sprawia, że ${u(ctx)} przestaje mierzyć marzenia linijką strachu.`
    : `Hojne zapowiedzi rosną szybciej niż kalendarz zdolny je pomieścić. Wielka wizja potrzebuje tu jednej przyziemnej daty i nazwiska osoby, która jej dopilnuje.`;

  P['saturn-sun'] = (ctx, h) => h
    ? `Fundament, który nie pęka przy pierwszym kryzysie. Słowo ${aGen(ctx)} staje się ${rDat(ctx)} punktem odniesienia na lata.`
    : `Powaga ${aGen(ctx)} może brzmieć ${u(ctx)} jak chłodna ocena, która gasi spontaniczny zapał. Ta kuźnia hartuje wtedy, gdy surowość idzie w parze z głośno wypowiedzianym uznaniem.`;

  P['node-sun'] = (ctx, h) => h
    ? `Spotkanie, które przesuwa wektor dalszej drogi. Przy boku ${aGen(ctx)} łatwiej dorosnąć do wyboru odkładanego od dawna.`
    : `Kontakt z ${aIns(ctx)} wytrąca ze starych wymówek szybciej, niż byliście na to gotowi. Opór jest tu znakiem, że lekcja trafiła w czuły punkt, a nie dowodem pomyłki. To dobry znak.`;

  P['pluto-sun'] = (ctx, h) => h
    ? `Relacja zdzierająca pozory jak stary tynk ze ściany. Obecność ${aGen(ctx)} pomaga ${rDat(ctx)} odkryć siłę, której wcześniej nie śmiało się użyć.`
    : `Magnetyzm ${aGen(ctx)} naciska na dumę ${u(ctx)} mocniej, niż jest ona gotowa przyznać. Siła tego układu rośnie dopiero wtedy, gdy wpływ zamieniacie na otwartą rozmowę o granicach.`;

  P['lilith-sun'] = (ctx, h) => h
    ? `Przyciąga Was wspólna niechęć do grzecznych ról odgrywanych na pokaz. Razem łatwiej o autentyczność, nawet jeśli otoczenie unosi brwi.`
    : `Ciche testowanie granic i prowokowanie dumy, zanim padnie szczere „dość”. Nazwanie tego, co uwiera, rozbraja tę grę szybciej niż kolejna runda milczenia.`;

  P['moon-moon'] = (ctx, h) => h
    ? `Ten sam rytm ciszy i odpoczynku. Bez długich tłumaczeń czujecie, kiedy trzeba porozmawiać, a kiedy wystarczy posiedzieć obok siebie.`
    : `Dwa różne odruchy w stresie: ${aN(ctx)} chce od razu wszystko przegadać, ${rN(ctx)} potrzebuje najpierw dystansu. Umowa o czasie na ochłonięcie chroni Was przed raniącą improwizacją.`;

  P['mercury-moon'] = (ctx, h) => h
    ? `Rzadki dar nazywania cudzej tęsknoty bez ranienia. Słowa ${aGen(ctx)} działają ${u(ctx)} jak czuły sejsmograf, który odczytuje drgania nastroju.`
    : `Logika ${aGen(ctx)} próbuje rozwiązać emocję, którą ${u(ctx)} trzeba najpierw po prostu usłyszeć. Pytanie „czego teraz potrzebujesz?” otwiera tu więcej drzwi niż najlepszy argument.`;

  P['moon-venus'] = (ctx, h) => h
    ? `Czułość, która naprawdę leczy zmęczenie. Gesty ${aGen(ctx)} dają ${rDat(ctx)} poczucie powrotu do domu bez jednego słowa.`
    : `Inna miara bliskości: jedno szuka ciepłego uścisku po trudnym dniu, drugie ładnej oprawy i odrobiny przestrzeni. Warto spisać sobie nawzajem trzy gesty, które naprawdę działają.`;

  P['mars-moon'] = (ctx, h) => h
    ? `Instynkt obrońcy i żywe pragnienie bliskości. Energia ${aGen(ctx)} daje ${rDat(ctx)} pewność, że w kryzysie nie zostanie bez wsparcia.`
    : `Słowo rzucone w nerwach przez ${aAcc(ctx)} trafia ${u(ctx)} w najczulszy punkt, zanim opadnie kurz. Krótka pauza przed odpowiedzią ratuje tu więcej niż późniejsze przeprosiny.`;

  P['jupiter-moon'] = (ctx, h) => h
    ? `Szerokie ramiona i pamięć wolna od wypominania błędów. Z ${aIns(ctx)} łatwiej oddychać pełną piersią i wierzyć, że najgorsze już minęło.`
    : `Nadmiar dobrych chęci zalewa rozmowę, zanim padnie pytanie o realną potrzebę. Wielki gest opieki traci moc, gdy zastępuje uważne słuchanie.`;

  P['moon-saturn'] = (ctx, h) => h
    ? `Kotwica na wzburzonej wodzie. Gdy inni tracą głowę, opanowanie ${aGen(ctx)} trzyma Wasz dom w pionie.`
    : `Obowiązek staje wyżej niż czuła dłoń, a pragnienie ciepła ${u(ctx)} odbija się od chłodnego opanowania ${aGen(ctx)}. Ten mur da się przebudować na bramę: wystarczy regularnie nazywać uczucia, zanim zrobi to frustracja.`;

  P['moon-node'] = (ctx, h) => h
    ? `Nagłe poczucie bliskości od pierwszego spotkania, jakbyście znali swój rytm od dawna. Ta więź wskazuje kierunek, w którym razem chcecie dojrzewać.`
    : `Splot dawnych przyzwyczajeń wypycha Was ze starych ról rodzinnych. Bywa to niewygodne, lecz każde przełamanie schematu wzmacnia fundament świadomej więzi.`;

  P['moon-pluto'] = (ctx, h) => h
    ? `Radar emocji czuły na zmianę nastroju szybciej niż pytanie. Rozumiecie swoje lęki, zanim zdążą urosnąć w ciszy. Tu nic nie umyka.`
    : `Głód wyłączności sprawia, że niepokój o zaufanie popycha ${aAcc(ctx)} w stronę kontroli zamiast rozmowy. Bezpieczeństwo rośnie tu z przejrzystości, a nie z pilnowania.`;

  P['lilith-moon'] = (ctx, h) => h
    ? `Przyzwolenie na to, co trudne i niewypowiedziane. Przy sobie możecie pozwolić na łzy i słabość bez obawy, że zostaną użyte przeciwko Wam.`
    : `Potrzeba bezpiecznego domu ściera się z dawnym lękiem przed odrzuceniem, który wraca wieczorem. Nazwanie tego lęku głośno odbiera mu połowę siły.`;

  P['mercury-mercury'] = (ctx, h) => h
    ? `Te same aluzje w locie i rozmowy bez patrzenia na zegarek. Rozumiecie swoje żarty po dwóch słowach. Rzadka chemia słów.`
    : `W sporze przerzucacie się celnymi szpilami, a ton zagłusza prawdziwy żal pod spodem. Zasada jednej sprawy na jedną rozmowę oszczędza Wam wielu zbędnych ran.`;

  P['mercury-venus'] = (ctx, h) => h
    ? `Słowa, które zostają w pamięci na lata. Sposób, w jaki ${aN(ctx)} mówi o uczuciach, brzmi ${u(ctx)} jak pieszczota.`
    : `Trudna prawda owijana w zbyt grzeczne słowa, żeby nie zepsuć nastroju. Uprzejmość ma tu sens tylko wtedy, gdy nie zastępuje szczerości.`;

  P['mars-mercury'] = (ctx, h) => h
    ? `Szybki dowcip i myśl, która od razu zamienia się we wspólny krok. Pomysł ${aGen(ctx)} uruchamia ${u(ctx)} gotowość do działania.`
    : `Ironia ${aGen(ctx)} w gniewie tnie głębiej niż podniesiony głos. Zdanie rzucone z uśmiechem trudno potem cofnąć, więc w napięciu lepiej mówić prościej.`;

  P['jupiter-mercury'] = (ctx, h) => h
    ? `Nocne rozmowy, które otwierają głowę na nowe plany. Z ${aIns(ctx)} łatwiej patrzeć szerzej i widzieć dalszy horyzont.`
    : `Wielkie tezy przeskakują zwykłe fakty, a spór o rację wypiera uważne słuchanie. Pomaga proste pytanie o to, co dokładnie druga osoba miała na myśli.`;

  P['mercury-saturn'] = (ctx, h) => h
    ? `Słowa ważą tu tyle, co podpisana umowa. Trzeźwy osąd ${aGen(ctx)} buduje zaufanie do ustaleń na lata.`
    : `Surowy ton ${aGen(ctx)}, poprawiający każde potknięcie, studzi zapał ${u(ctx)}. Ta precyzja staje się darem dopiero wtedy, gdy obok krytyki pada zwykłe słowo uznania.`;

  P['mercury-node'] = (ctx, h) => h
    ? `Jedno trafne zdanie ${aGen(ctx)} potrafi przestawić plan całego miesiąca. Rozmowy z tej relacji działają jak drogowskaz na rozstaju.`
    : `Słowa ${aGen(ctx)} najpierw budzą opór, bo burzą wygodną opowieść o starych nawykach. Po czasie okazuje się, że właśnie ta niewygoda otworzyła nowy rozdział.`;

  P['venus-venus'] = (ctx, h) => h
    ? `Zgodny smak, dotyk i tempo wieczoru. Lubicie podobne światło w pokoju i ten sam sposób okazywania czułości.`
    : `Inna miara uważnego gestu i cicha rywalizacja o drobne przywileje. Zamiast zgadywać, warto zapytać wprost, co dla każdego z Was znaczy troska.`;

  P['mars-venus'] = (ctx, h) => h
    ? `Klasyczny obwód przyciągania. Inicjatywa ${aGen(ctx)} i magnetyzm ${u(ctx)} zamykają go bez jednego zbędnego słowa.`
    : `Wysokie napięcie w sypialni miesza się z zazdrością i tarciem o tempo. Ta energia przestaje parzyć, gdy pragnienie i granice mówicie sobie równie odważnie. Odwaga po obu stronach.`;

  P['jupiter-venus'] = (ctx, h) => h
    ? `Szczodrość serca i talent do świętowania drobnych zwycięstw. Z ${aIns(ctx)} radość ma większą rozdzielczość.`
    : `Łatwo uciec przed twardą rozmową o pieniądzach w przyjemności na kredyt. Wspólny budżet na radość chroni Was przed późniejszym rachunkiem wyrzutów.`;

  P['saturn-venus'] = (ctx, h) => h
    ? `Uczucie z długim terminem ważności. Lojalność ${aGen(ctx)} nadaje miłości ciężar danego słowa.`
    : `Lęk przed zranieniem chowa się u ${aGen(ctx)} za chłodną rezerwą, a ${rDat(ctx)} brakuje sygnału, że warto czekać. Zaufanie rośnie tu w małych krokach, a każdy dotrzymany drobiazg jest cegłą fundamentu.`;

  P['node-venus'] = (ctx, h) => h
    ? `Spotkanie, które otwiera serce po latach ostrożności. Obecność ${aGen(ctx)} pozwala ${rDat(ctx)} odłożyć gardę na progu.`
    : `Dawny głód czułości łatwo pomylić tu z dorosłym wyborem. Ta relacja uczy odróżniać tęsknotę od faktów i wybierać z otwartymi oczami.`;

  P['pluto-venus'] = (ctx, h) => h
    ? `Gęste przyciąganie bez bezpiecznego dystansu. Ten kontakt przestawia Wasze rozumienie bliskości na głębszą częstotliwość.`
    : `Silna wrażliwość na punkcie wyłączności i wpływu. Intensywność tego układu staje się darem, gdy obok pragnienia stoją jasne granice i wzajemny szacunek.`;

  P['lilith-venus'] = (ctx, h) => h
    ? `Klucz do skrywanej zmysłowości. Po zmroku opadają sztywne konwenanse i wstydliwe bariery.`
    : `Grzeczna rola pokazywana rodzinie ściera się z głodem bliskości, który domaga się uwagi wieczorem. Szczera rozmowa o pragnieniach rozbraja to napięcie lepiej niż milczące oczekiwanie.`;

  P['mars-mars'] = (ctx, h) => h
    ? `Ten sam rytm kroku i ten sam apetyt na działanie. Gdy ruszacie po wspólny cel, iskry lecą w tę samą stronę. Pełna moc.`
    : `Dwa uparte silniki na jednym biegu szybko zaczynają się zderzać. Bez wspólnego zadania energia obraca się przeciw Wam, dlatego ten układ potrzebuje projektu większego niż spór.`;

  P['jupiter-mars'] = (ctx, h) => h
    ? `Odwaga podkręcona o stopień wyżej. Razem skaczecie dalej i mniej boicie się śmiałych decyzji.`
    : `W gniewie lub ryzyku podbijacie stawkę wyżej, niż pozwalają hamulce. Prosta zasada dnia przerwy przed dużą decyzją oszczędza Wam kosztownych zakrętów. Najpierw oddech.`;

  P['mars-saturn'] = (ctx, h) => h
    ? `Rozpęd dostaje pewny ster i długi oddech. Ten układ potrafi przejść trudny okres bez pęknięcia.`
    : `Zapał ${aGen(ctx)} zderza się z kamienną ostrożnością ${u(ctx)}, a obie strony czują się hamowane. Tarcie zamienia się w siłę, gdy ustalicie wspólnie tempo, zamiast walczyć o pedał.`;

  P['mars-node'] = (ctx, h) => h
    ? `Impuls do ruchu dokładnie wtedy, gdy od dawna odkładało się ważną decyzję. Energia ${aGen(ctx)} przesuwa ${rDat(ctx)} punkt startu.`
    : `Gorące spięcia uczą mówić „nie” prosto w oczy, bez chowania urazy za uśmiechem. Każde takie starcie zostawia po sobie wyraźniejszą granicę i więcej szacunku.`;

  P['mars-pluto'] = (ctx, h) => h
    ? `Niegasnąca namiętność i charakter, który nie łamie się pod presją. Razem zachowujecie zimną krew w próbach, które innych rozbijają.`
    : `Dwie bardzo silne wole siłują się w łóżku i poza nim. Bez otwartej szczerości pasja schodzi do podziemia, a z nią ta energia szuka ujścia w zawoalowanej kontroli. Światło zamiast podziemia.`;

  P['lilith-mars'] = (ctx, h) => h
    ? `Surowy, autentyczny magnetyzm bez zbędnej dyplomacji. Bliskość rodzi się tu spontanicznie i z pełną szczerością.`
    : `Prowokacja ze strony ${aGen(ctx)} pojawia się, gdy przewidywalny tydzień zaczyna odbierać Wam swobodę. Nowy bodziec wpuszczony świadomie gasi ten bunt szybciej niż kolejna kłótnia.`;

  P['jupiter-jupiter'] = (ctx, h) => h
    ? `Patrzycie z tego samego okna na ten sam horyzont. Podobne zasady honoru, smak wolności i sens drogi łączą Was mocniej niż wspólne hobby.`
    : `Każde broni własnej prawdy z poczuciem moralnej przewagi. Ciekawość tego, jak sprawa wygląda z drugiego krzesła, otwiera tu więcej niż najlepsza argumentacja.`;

  P['jupiter-saturn'] = (ctx, h) => h
    ? `Jedno wnosi rozmach, drugie trzyma ster. Rzadka równowaga marzenia z planem, w którym wizja dostaje termin, a ostrożność odwagę.`
    : `Przeciąganie liny między rozmachem a lękiem o jutro męczy obie strony. Kompromis wygląda tu prosto: jeden śmiały krok na kwartał, zabezpieczony jednym trzeźwym planem awaryjnym.`;

  P['jupiter-node'] = (ctx, h) => h
    ? `Obecność ${aGen(ctx)} otwiera ${u(ctx)} szerszy krąg ludzi i lepsze okazje. Szczęście przychodzi tu przez spotkania.`
    : `Pokusa wiary w szczęśliwy traf bez odrobienia własnej lekcji konsekwencji. Pomyślność tego układu trzeba wspierać czynem, inaczej rozmywa się w obietnicach.`;

  P['saturn-saturn'] = (ctx, h) => h
    ? `Ten sam szacunek dla czasu, rzetelnej pracy i słowa dotrzymanego bez świadków. Spokojne oparcie bez złudzeń.`
    : `Podwójna surowość w czterech ścianach łatwo zamienia życie w listę obowiązków. Ratunkiem jest zaplanowana lekkość: czas na śmiech wpisany w kalendarz z taką samą powagą jak termin rachunków. Śmiech też jest obowiązkiem.`;

  P['node-saturn'] = (ctx, h) => h
    ? `Przymierze, które buduje kręgosłup na lata. Czas oddziela tu chwilowy zapał od prawdziwej lojalności.`
    : `Ciężar niedomkniętych spraw domaga się odpowiedzialności bez drogi na skróty. Ta lekcja jest wymagająca, lecz każdy domknięty wątek zdejmuje z Was kawałek starego bagażu.`;

  P['node-node'] = (ctx, h) => h
    ? `Ten sam puls pokolenia i podobny kierunek drogi. Wyczuwacie, przed czym uciekacie i czego szukacie za zakrętem.`
    : `To, co dla jednego z Was jest bezpiecznym wczoraj, dla drugiego staje się progiem nowego etapu. Ta odwrotność kierunków potrafi być mostem, gdy uczycie się od siebie zamiast się ciągnąć.`;

  P['lilith-pluto'] = (ctx, h) => h
    ? `Rzadka głębia porozumienia bez zasłon. Możecie nazwać po imieniu najtrudniejsze pragnienia bez lęku przed oceną.`
    : `Napięcie zbudowane na niedopowiedzeniach wciąga od pierwszego wieczoru. Jego siła przestaje niepokoić, gdy dyskrecja ustępuje miejsca rozmowie o tym, czego naprawdę chcecie.`;
})();

// 2. Kompozyt, Werdykt i Domy (Rozdzial III & IV-C)
(function () {
  const COMPOSITE_ARCHETYPES = [
    'Wasz związek rusza z kopyta i mówi prawdę prosto z mostu. Gdy zabraknie nowego celu, ta sama energia zaczyna szukać sporu o drobiazg. Dajcie jej kierunek, a zamieni się w napęd.',
    'Ta relacja rośnie z dotyku, wspólnego stołu i wierności, która nie drży przy pierwszym chłodzie. Fundament jest powolny, ale odporny na zimę. Pilnujcie tylko, by stałość nie przeszła w upór.',
    'Trzyma Was ciekawość tego, co druga osoba powie przed snem. Podróż, żart w biegu i nowy temat dają Wam paliwo. Chłód wchodzi wtedy, gdy błyskotliwość wypiera czułość.',
    'Razem stawiacie cichy dom za własnymi drzwiami. Siłą więzi jest pamięć o drobnych gestach i obrona prywatnego spokoju przed hałasem świata. Żale mówcie na głos, zanim zamienią się w milczenie.',
    'Wasz sojusz oddycha dumą, hojnością gestu i potrzebą blasku. Jesteście dla siebie lustrem odwagi. Działa to dopóty, dopóki zachwyt okazujecie częściej niż od święta.',
    'Miłość nosi tu robocze rękawice. Pomagacie sobie porządkować dzień, a troska mieszka w szczególe. Uważajcie, żeby czujne oko nie zgasiło spontanicznej radości.',
    'Związek skrojony z taktu, miary i dobrego światła przy wspólnym stole. Potrzebujecie rozmowy, w której nikt nie musi spuszczać głowy. Zgoda jest tu sztuką, a nie ustępstwem.',
    'Więź bez gierek i bez zasłon. Najwięcej zaufania daje Wam szczerość, która wyprzedza domysły i półprawdy. Taka gęstość bliskości potrzebuje jasno wytyczonych granic.',
    'Wasze My wymaga horyzontu szerszego niż jedno mieszkanie. Ożywia Was wspólny wyjazd, śmiech w nowym mieście i plan na rok do przodu. Bieżące troski nie powinny go zasłaniać.',
    'Dyskretny sojusz stawiany na dekady, nie na jedną wiosnę. Czas sprawdza tu ciężar danego słowa. Wspólny spokój okaże się cenniejszy niż fajerwerki.',
    'Przyjaźń bez masek. Łączy Was niechęć do cudzych ról odgrywanych przy rodzinnym stole i szacunek dla odrębności. Bliskość oddycha tu swobodnie.',
    'Wyczuwacie swoje napięcie i zmęczenie, zanim padnie pierwsze zdanie. Budujecie własny świat osłonięty od hałasu ulicy. Pilnujcie tylko, by w tej bliskości nie zgubić granic.'
  ];
  function getVerdict(d, dos) {
    return window.__SYNASTRY_FREE_TEXTS__ ? window.__SYNASTRY_FREE_TEXTS__.getVerdict(d, dos) : { title: '', summary: '' };
  }
  const MIDPOINT_SIGN_DESCRIPTIONS = {
    compSun: [
      'Waga pierwszego kroku bez asekuracji. Związek żyje, dopóki ma przed sobą nowy teren, a gaśnie w letnich kompromisach.',
      'Dom z dotyku, wspólnego stołu i wierności odpornej na trudniejszą porę roku. Wolno, ale na zawsze.',
      'Nocne rozmowy, ciekawość myśli i żywy dialog. Dobrze mieć kilka stałych nawyków, które nie dadzą tej lekkości odlecieć.',
      'Prywatny azyl za własnymi drzwiami, gdzie można odłożyć czujność. Tu odpoczywa się naprawdę.',
      'Wspólne światło, duma z tego, że stoicie obok siebie, i hojność gestu bez drobnych rachunków.',
      'Obecność w czynach, troska o szczegół i porządkowanie życiowego zamieszania. Pomoc ma tu konkretną twarz.',
      'Spokój miary, elegancja sporu i wspólne szukanie ładu w zwykłym tygodniu. Piękno jest tu formą szacunku.',
      'Odwaga całej prawdy. Najbardziej zbliża rozmowa bez masek o tym, co naprawdę wrażliwe.',
      'Otwarty horyzont, wspólny wyjazd bez mapy i wiara większa niż ciasne lęki.',
      'Siła cicha i długa. Czas działa tu na korzyść słowa dotrzymanego bez świadków.',
      'Przyjaźń wolnych ludzi, którzy nie odgrywają narzuconych ról przy niedzielnym stole.',
      'Cichy radar nastrojów i bliskość za progiem osłoniętym od hałasu ulicy.'
    ],
    compMoon: [
      'Gorący klimat w domu. Napięcie oczyszcza krótka wymiana zdań i szczerość od progu.',
      'Spokój w kuchni, miękka pościel, zapach świeżego chleba i powolny poranek bez gonitwy.',
      'Regeneracja przez rozmowę przy stole, wspólny śmiech i zmianę otoczenia.',
      'Głęboka troska i wyczuwanie nastroju, zanim padnie pierwsze słowo po powrocie do domu.',
      'Dom ogrzany wzajemnym podziwem, dobrym światłem i brakiem uszczypliwości.',
      'Bezpieczeństwo ze szczegółów poranka i niezawodności bez wymówek. Ład uspokaja tu nerwy.',
      'Pokoje wolne od krzyku. Spokój wraca tam, gdzie panuje umiar i miękki głos.',
      'Gęsta intymność i potrzeba wyłączności. Przeczekane razem trudne noce wiążą mocniej niż deklaracje.',
      'Dom otwarty na wyjazdy i humor, z oddechem szerszym niż stos rachunków na blacie.',
      'Wierność bez głośnych deklaracji. Zaufanie rośnie powoli, jak dąb na wietrze.',
      'Powietrze pod wspólnym dachem. Odpoczywacie wtedy, gdy nikt nikogo nie trzyma za rękaw.',
      'Miękka cisza, w której rozumiecie swoje zmęczenie bez opowiadania całego dnia.'
    ],
    compVenus: [
      'Miłość pełna niespodzianek, śmiałego gestu i gorącego uścisku na progu.',
      'Dyskretny komfort, dobre wino i czułość bez zerkania na zegarek.',
      'Błyskotliwy flirt słowem, spontaniczne bilety i prezent z ciekawą historią.',
      'Ciepło zapisane w pamiątkach, kolacji przy świecy i dbałości o pamięć chwil.',
      'Szczodre gesty bez liczenia minut i radość celebrowania siebie ponad zwykły tydzień.',
      'Troska ukryta w szczególe, dobranym tak trafnie, że zapiera dech.',
      'Klasyczna elegancja spotkań, półmrok kawiarni, teatr i szacunek w każdym dotyku.',
      'Wieczorne napięcie, osobiste prezenty z podtekstem i bliskość bez zasłon wstydu.',
      'Spotkania w drodze, smak nieznanych ulic i wspólne rozkładanie mapy przed snem.',
      'Cicha klasa rzeczy trwałych: szlachetny materiał i wierność ponad kaprys mody.',
      'Niepowtarzalna oprawa chwil, której nie podrobi żaden gotowy katalog.',
      'Muzyka z winylowej płyty, półmrok i czułość, która odrywa od twardej prozy dnia.'
    ],
    compMars: [
      'Szybka decyzja, namiętność bez wahań i energia gotowa ruszyć w minutę.',
      'Cierpliwa siła i wytrzymałość. Woda drąży kamień rok po roku, Wy robicie to samo z celami.',
      'Zwinność w działaniu i spory rozbrajane celnym żartem zamiast zaciśniętych pięści.',
      'Energia budzi się natychmiast w obronie domu i bliskich.',
      'Odwaga dużego kroku, wspólna duma i żar, który nie boi się otwartej sceny.',
      'Chłodna precyzja i rzemiosło. Wspólne cele dowozicie bez zbędnego zamieszania.',
      'Dyplomacja i urok zamiast brutalnej siły, aż do granicy taktu.',
      'Determinacja bez kompromisów i ciemny żar w sypialni, w którym nie ma miejsca na letnie uniki.',
      'Rozmach i apetyt na ryzyko, które wynosi Was daleko poza bezpieczne opłotki.',
      'Długa strategia i chłodne nerwy w burzy. Z czasem Wasza siła tylko krzepnie.',
      'Krok poza cudzym szeregiem. U Was działa to, co łamie schemat.',
      'Miękka siła przeczucia i ciche dopasowanie ciał bez potrzeby głośnego sporu.'
    ],
    marriage: [
      'Wspólnota potrzebuje ognia i ludzi z własnym zdaniem, którzy nie boją się szczerości.',
      'Fundamentem jest ciało, stałość dłoni i wspólny stół bezpieczny od nagłych wahań.',
      'Długą więź niesie żywy dialog. Najpierw przyjaźń, potem wszystko inne.',
      'Bezpieczny azyl za zamkniętym oknem. Czułość i lojalność trzymają tu chłód świata na dystans.',
      'Wspólna duma i zachwyt, przy których staje się prosto, w pełnym świetle.',
      'Cicha niezawodność zwykłych czynów waży więcej niż głośna przysięga.',
      'Elegancja spotkania, równe zasady i spór prowadzony bez poniżania.',
      'Przymierze bez półprawd. Potrzebna jest bliskość, przy której można odłożyć ostrożność.',
      'Wspólny horyzont, humor w gorszy dzień i powietrze, które daje każdemu prawo do własnych skrzydeł.',
      'Architektura zaufania na dekady, stawiana powoli i ponad chwilową burzą.',
      'Sojusz wolnych ludzi oparty na szacunku dla odrębności, a nie na ciasnych przyzwyczajeniach.',
      'Cisza zrozumienia bez tysiąca tłumaczeń i wrażliwość otulona wspólną czułością.'
    ],
    desire: [
      'Zapłon od iskry spojrzenia, pewności kroku i dotyku bez wahania.',
      'Gęste pragnienie, które buduje smak, dotyk skóry, ciepły materiał i czas bez zegarka.',
      'Napięcie rodzi się w słowie, półuśmiechu i aluzji rzuconej nad stołem.',
      'Pożądanie rozkwita, gdy drzwi są zamknięte, a serce czuje spokojny dom.',
      'Żar rośnie w świetle podziwu i uwagi skupionej na jednej osobie.',
      'Magnetyzm opanowania, czystych linii i dłoni uważnej na najmniejsze drgnięcie.',
      'Sztuka powolnego uwodzenia w półmroku, miękki jedwab i napięcie wiszące w powietrzu.',
      'Silny nurt przyciągania: uważne spojrzenie, potrzeba wyłączności i bliskość bez wahań.',
      'Spontaniczność w podróży, humor i brak sztywnego scenariusza wieczoru.',
      'Ciemny płomień pod opanowaniem. Rozpala siła charakteru i powolne zdejmowanie dystansu.',
      'Elektryzująca obietnica czegoś nowego i wolność bez przewidywalnej nudy.',
      'Półmrok, ulubiona muzyka w tle i łagodna bliskość z dala od presji dnia.'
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
        conflict: 'Iskrzy natychmiast. Mówi, co myśli, i trzaska drzwiami słów, zamiast dusić urazę przez dwa wieczory. Pięć minut ostrej wymiany to dla niego higiena.',
        venusGift: 'Gest ma mieć rozmach i szybki start. Drobiazg z kalkulatorem w tle go nudzi. Kupuje go ktoś, kto o dwudziestej drugiej mówi: jedziemy, torba już stoi.',
        openKey: 'Jedno proste zdanie, bez aluzji. I zgoda, że pierwszy krok bywa jego.',
        secretGift: 'Nocny przejazd po zamkniętym torze albo perfumy ze skórą, dymem i czarnym pieprzem.'
      },
      f: {
        conflict: 'Zapala się w sekundę, gdy wyczuje lekceważenie. Trudną rozmowę przełożoną na jutro słyszy jak zatrzaśnięte drzwi. Gaśnie równie szybko, jeśli ktoś stanie naprzeciw.',
        venusGift: 'Lubi odwagę widoczną gołym okiem. Zatrzymuje ją ktoś, kto w ferworze zachowuje chłodną głowę, kładzie rękę na kierownicy wieczoru i ustawia tempo.',
        openKey: 'Konkret, bez owijania. Własny ruch i spojrzenie prosto w jej oczy.',
        secretGift: 'Niszowy ekstrakt z różowym pieprzem i żywicą albo dwa bilety wsunięte w dłoń godzinę przed odlotem.'
      }
    },
    { sign: 'Byk',
      m: {
        conflict: 'Pod naciskiem staje jak dąb. Nie przyspieszy ani o krok, za to zamilknie na dobre, aż w domu opadnie kurz. Wtedy wraca sam, spokojny.',
        venusGift: 'Przemawia do niego to, co ciężkie i prawdziwe w dotyku: długa kolacja, gruby kaszmir, przedmiot, który z latami nabiera patyny. Gonitwa psuje mu smak.',
        openKey: 'Spokojna dłoń na karku, niski głos w kuchni i stałość, która się nie chwieje.',
        secretGift: 'Szlafrok z czesanego kaszmiru albo kolońska z rzemieślniczej manufaktury, z figą i sandałem.'
      },
      f: {
        conflict: 'Gdy brakuje jej oparcia i taktu, przymyka drzwi. Nie podnosi głosu. Skąpi czułości i spokojnie patrzy, czy partner zauważy zmianę temperatury.',
        venusGift: 'Wierzy palcom. Gładki jedwab, stare drewno, jedna lampka wina przy wolnej kolacji. Piękno, które nie zna mód i nie trzeba go tłumaczyć.',
        openKey: 'Cierpliwa obecność, dotyk bez gonitwy i obietnica warta więcej niż nastrój dnia.',
        secretGift: 'Jedwabna piżama w kolorze szampana albo gruba świeca z figą i drzewem sandałowym.'
      }
    },
    { sign: 'Bliźnięta',
      m: {
        conflict: 'Wyciąga z rękawa żart, zanim ktoś zdąży powiedzieć „musimy porozmawiać”. Im gęstsze powietrze, tym szybciej zmienia temat. Ironia to jego bezpiecznik.',
        venusGift: 'Rozpala go rozmowa z podwójnym dnem, niespodzianka i flirt przez stół. Prezent bez historii gaśnie w jego rękach po minucie. Ciekawość nie znosi nudy.',
        openKey: 'Lekkość słów, świeża myśl i brak przesłuchania przy zamkniętych drzwiach.',
        secretGift: 'Limitowany album fotograficzny albo bilety na nocny spektakl w obcym mieście.'
      },
      f: {
        conflict: 'Czuje ciężar wyrzutów i woń nudy, więc odpala cięty komentarz albo wychodzi z rozmowy myślami. Ciało zostaje przy stole, głowa już na dworcu.',
        venusGift: 'Zdobywa ją dowcip, gra skojarzeń i gest otwierający okno. Lubi rzeczy z tajemnicą w środku. Pudełko z wystawy, które widziały setki osób, nie ma szans.',
        openKey: 'Żywy umysł, brak zazdrości o jej towarzystwo i luz, gdy plany zmieniają się o zmierzchu.',
        secretGift: 'Duża księga o sztuce z kolekcji antykwariusza albo koperta z szaradą, która prowadzi do knajpy na krańcu miasta.'
      }
    },
    { sign: 'Rak',
      m: {
        conflict: 'Chowa się jak krab w skorupie i patrzy, czy zauważysz dystans. Szorstki ton pamięta tygodniami. Pod spodem siedzi lęk, że ktoś go odepchnie.',
        venusGift: 'Chce ciepła domu i rzeczy, które dowodzą pamięci. Najmocniej działa gest mówiący: pamiętam, co jest dla ciebie ważne. Reszta to papier do pakowania.',
        openKey: 'Bezpieczna przystań, czułość bez widowni i żadnych docinków o jego miękkich miejscach.',
        secretGift: 'Spinki do mankietów z grawerem współrzędnych pierwszego spotkania albo ciężki koc z wełny merynosa.'
      },
      f: {
        conflict: 'Cichnie wśród domowych drobiazgów i czeka, aż ktoś sam odgadnie, co ją zabolało. Niewypowiedziany żal potrafi nosić miesiącami, jak kamyk w bucie.',
        venusGift: 'Szuka ciepła z dala od hałasu. Liczą się drobiazgi, które niosą wspomnienie wspólnego poranka i troskę o jej spokój.',
        openKey: 'Stała obecność, ramię między nią a cudzą szorstkością i pamięć o ważnych datach.',
        secretGift: 'Złoty medalion z wygrawerowaną datą albo pościel z ciężkiego jedwabiu morwowego.'
      }
    },
    { sign: 'Lew',
      m: {
        conflict: 'Gdy czuje chłód i brak uwagi, urażona duma staje jak kurtyna przed raną. Najgorzej znosi miejsce w kulisach. Jego ogień potrzebuje widowni.',
        venusGift: 'Potrzebuje rozmachu, reflektora i gestu, po którym sala cichnie. Prezent ma być wyraźnym znakiem, że ktoś go widzi i szanuje.',
        openKey: 'Lojalność przy ludziach, szczery zachwyt i honorowe miejsce u twojego boku.',
        secretGift: 'Sygnet z osiemnastokaratowego złota, robiony ręcznie, albo prywatna degustacja rocznikowej whisky.'
      },
      f: {
        conflict: 'Gdy zostaje pominięta w planach tygodnia, głos traci ciepło o kilka tonów. Nie będzie prosić o uwagę. Odsuwa się, spokojna i zimna jak scena po spektaklu.',
        venusGift: 'Lubi pełny format i światło bez oszczędzania na szczegółach. Dar ma jej szeptać, że została wybrana spośród tłumu.',
        openKey: 'Zachwyt w cudzych oczach, hojność bez liczenia minut i odwaga wielkiego gestu.',
        secretGift: 'Rzeźbiona broszka ze złota albo kolacja przy świecach z widokiem na nocną panoramę miasta.'
      }
    },
    { sign: 'Panna',
      m: {
        conflict: 'Zamiast krzyczeć, wyciąga rejestr potknięć i odczytuje punkt po punkcie. Ten chłód porządkuje mu głowę, gdy dookoła robi się bałagan.',
        venusGift: 'Miłość czyta w detalach, których tłum nie widzi. Kupuje go dobre rzemiosło, czysta linia i rzecz, która rozwiązuje drobny, zwykły kłopot.',
        openKey: 'Punktualność, dotrzymane słowo w małych sprawach i szacunek dla ładu na jego biurku.',
        secretGift: 'Japońskie pióro wieczne o czystej linii albo teczka podróżna z florenckiej skóry, szyta ręcznie.'
      },
      f: {
        conflict: 'Gdy zmęczenie zjada cierpliwość, zaczyna poprawiać szczegóły w domu. Ułożony stos ręczników zasłania lęk, że sprawy wymykają się spod kontroli.',
        venusGift: 'Uspokaja ją prostota bez logo, len, drewno i wełna oraz gest, który zdejmuje z niej ciężar, zanim o to poprosi.',
        openKey: 'Czyn głośniejszy od obietnicy i przejęcie jednej trudnej pozycji z jej listy.',
        secretGift: 'Aptekarski flakon czystych olejków albo skromny pierścionek z surowym, nieszlifowanym kamieniem.'
      }
    },
    { sign: 'Waga',
      m: {
        conflict: 'Krzyk i sceny odbierają mu powietrze. Wycofuje się w uprzejmy dystans, waży w myślach, kto ile włożył, i czeka na rozmowę prowadzoną spokojnym głosem.',
        venusGift: 'Żyje miarą, światłem i taktem. Przypadkowy drobiazg bez smaku gasi w nim zachwyt jak zdmuchnięta zapałka.',
        openKey: 'Kultura rozmowy, piękna oprawa wieczoru i uwaga bez zerkania na zegarek.',
        secretGift: 'Niszowe perfumy z paryskiego domu zapachowego albo album o dawnej architekturze.'
      },
      f: {
        conflict: 'Przy stole trzyma formę, choć w środku narasta żal. Długo przemilcza zgrzyty dla świętego spokoju, aż któregoś dnia po prostu odsuwa się na dobre.',
        venusGift: 'Szuka harmonii w dotyku, proporcji i brzmieniu głosu. Nerwowe tempo i brak taktu gaszą jej apetyt, zanim podadzą deser.',
        openKey: 'Łagodność w sporze, wieczór dopięty w szczegółach i pełna obecność bez telefonu.',
        secretGift: 'Rzeźbiony wazon z ciężkiego szkła z Murano albo flakon perfum z paryskiej pracowni.'
      }
    },
    { sign: 'Skorpion',
      m: {
        conflict: 'Półprawdy brzmią mu jak fałszywa nuta. W sporze milknie, słucha tonu i bezbłędnie łapie moment, w którym ktoś coś przemilczał.',
        venusGift: 'Omija błahostki. Chce rzeczy z głębią, które niosą osobisty ładunek i pamięć wspólnych nocy.',
        openKey: 'Szczerość bez pudru i odwaga, by zostać przy nim, kiedy zapada noc.',
        secretGift: 'Ekstrakt z oudem, skórą i kadzidłem albo kolekcjonerskie wydanie powieści o namiętności.'
      },
      f: {
        conflict: 'Nawet drobna nieszczerość stawia ją w stan czujności. Cofa czułość, patrzy z dystansu i sprawdza, czy druga osoba wybierze prawdę. Zimna ciekawość.',
        venusGift: 'Czeka na intensywność i autentyczność. Dar ma mieć zmysłowe napięcie, odrobinę sekretu albo jasny znak, że jest jedyna.',
        openKey: 'Prawda w oczy, wyłączność bez gier i siła, która nie mięknie pod jej wzrokiem.',
        secretGift: 'Nocna koszula z czarnego jedwabiu albo gęsty ekstrakt z ciemnej róży, oudu i żywicy.'
      }
    },
    { sign: 'Strzelec',
      m: {
        conflict: 'Gdy czuje duszne wyrzuty albo pilnowanie zegarka, rzuca zbyt ostre słowo bez dyplomacji i wychodzi na spacer, żeby przewietrzyć głowę.',
        venusGift: 'Kocha przestrzeń, daleki horyzont i śmiech w biegu. Prezent ma obiecywać przygodę, książkę czytaną w pociągu albo smak nieznanego miasta.',
        openKey: 'Oddech bez nadzoru, wspólny żart w kiepskiej chwili i brak prób przypięcia go do krzesła.',
        secretGift: 'Weekendowa torba z grubej skóry z biletem w bocznej kieszeni albo rzadki trunek przywieziony z podróży.'
      },
      f: {
        conflict: 'W dusznym kieracie się szarpie. W gniewie powie dwa zdania za dużo, lecz urazy nie chowa. Burza w górach, szybko po niej słońce.',
        venusGift: 'Ożywia ją ruch, horyzont i odwaga wyobraźni. Porusza ją to, co otwiera nową drogę albo wyciąga z piątkowego marazmu.',
        openKey: 'Swoboda kroku, szczery entuzjazm i rola towarzysza wyprawy, nie domowego strażnika.',
        secretGift: 'Ręcznie szyty dziennik podróży z biletem wetkniętym w okładkę albo biżuteria z wzorem dawnych map nieba.'
      }
    },
    { sign: 'Koziorożec',
      m: {
        conflict: 'Znika za ciężkim biurkiem i obniża temperaturę głosu. Odcina czułość, bo za terminami chowa lęk, że ktoś zobaczy jego słabość.',
        venusGift: 'Docenia ciszę klasy bez krzykliwych metek. Szlachetny metal, stara skóra i rzecz kupiona na dwadzieścia lat znaczą więcej niż sezonowa moda.',
        openKey: 'Słowo twarde jak granit, szacunek dla jego pracy i pokój, w którym nie musi trzymać warty.',
        secretGift: 'Klasyczny zegarek na skórzanym pasku, aktówka z włoskiej skóry albo rocznikowa butelka z prywatnej piwnicy.'
      },
      f: {
        conflict: 'Kryje emocje za nienaganną uprzejmością i milknie bez awantury. Pod samowystarczalnością siedzi obawa, że w kryzysie zostanie sama.',
        venusGift: 'Ceni dyskretną doskonałość formy i rzeczy, które przetrwają lata. Głośne nowości omija. Wybiera rzemiosło o spokojnej klasie.',
        openKey: 'Czyn zgodny ze słowem i przejęcie ciężaru bez trzeciej prośby.',
        secretGift: 'Gruby szal z czystego kaszmiru, prosta torebka bez logo albo pierścień z matowego onyksu.'
      }
    },
    { sign: 'Wodnik',
      m: {
        conflict: 'W ułamku sekundy odcina prąd i ogląda kłótnię jak eksperyment zza szyby. Im silniej ktoś naciska na wyznania, tym bardziej potrzebuje samotności.',
        venusGift: 'Przyciąga go osobliwość i rzecz spoza katalogu. Masówka z sieciówki nudzi go od pierwszego spojrzenia.',
        openKey: 'Przyjaźń silniejsza od zaborczości, ostra myśl i zgoda na jego nocny rytm.',
        secretGift: 'Gramofon o czystym brzmieniu, rzadki sprzęt audio albo sygnowana grafika młodego artysty.'
      },
      f: {
        conflict: 'Chowa się za chłodną uprzejmością i ucieka myślami, choć siedzi obok. Wciśnięta w gotowy schemat, zamyka się w swojej wieży ciśnień.',
        venusGift: 'Otwiera ją to, co osobne, nieoczywiste i wolne od szablonu. Szuka znaku, że ktoś widzi w niej prawdziwą odrębność.',
        openKey: 'Rozmowa na równych prawach, zachwyt jej innością i prywatny pokój na własne myśli.',
        secretGift: 'Biżuteria z małej pracowni, zapach o mineralnej nucie albo winyl z archiwalnego tłoczenia.'
      }
    },
    { sign: 'Ryby',
      m: {
        conflict: 'Chłonie napięcie domu jak gąbka, a potem ucieka w sen, muzykę albo milczenie. Szorstki ton zamyka go w sobie, by osłonić wrażliwość.',
        venusGift: 'Wyczuwa znaki między wierszami i nastrój chwili. Najlepiej działają rzeczy, które budzą wspomnienia, kołyszą spokojem i karmią wyobraźnię.',
        openKey: 'Miękka dłoń, słuchanie tego, co niewypowiedziane, i schronienie przed ulicznym hałasem.',
        secretGift: 'Winyl z nocną muzyką filmową, dobre słuchawki albo żywiczne kadzidło o zapachu cedru i dymu.'
      },
      f: {
        conflict: 'Cudzy gniew przeżywa całym ciałem, więc cichnie z wrażenia albo chowa się za niedopowiedzeniem. Ostry ton rani ją głębiej niż sam powód kłótni.',
        venusGift: 'Pragnie poezji w drobnym geście i ciepła po zachodzie słońca. Prezent ma ukołysać zmysły i zbudować spokojny wieczór.',
        openKey: 'Czułość, zanim padną zarzuty, wiara w jej przeczucie i zamknięte drzwi dla zgiełku.',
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
      1: 'Przy tej osobie plecy same się prostują, a pewność siebie wraca jak właściwy rytm kroków.',
      4: 'Wieczory pod wspólnym dachem szybciej oddają ciśnienie przyniesione z pracy.',
      5: 'Flirt, wspólna zabawa i ochota, by pokazać się razem ludziom.',
      7: 'Uwaga partnera ciągnie ku sobie; szuka się tu bliskości i równego głosu przy stole.',
      8: 'Intymność, zaufanie i wspólne pieniądze: tu rzadko co zostaje na powierzchni.',
      10: 'Ambicje splatają się w jedną linię, a Wy dodajecie sobie odwagi i podpieracie swoją pozycję.',
      12: 'Za kulisami buzują silne przeczucia, tylko pretensje łatwo tu zamieść pod dywan.'
    },
    moon: {
      1: 'Nastrój drugiej osoby czytasz przy porannej kawie, zanim padnie pierwsze słowo.',
      4: 'Dom staje się przystanią — obecność tej osoby gasi nerwy jak dłoń na rozgrzanym czajniku.',
      5: 'Czułość z lekkością i dotykiem; bliskość bez sztywnej powagi przychodzi sama.',
      7: 'Humor całego dnia zależy od klimatu między Wami, rośnie głód bliskości i wspólnych decyzji.',
      8: 'Najgłębsze pragnienia i lęki wychodzą w sypialni, gdzie obojętność nie ma się za czym schować.',
      10: 'Spokój przyniesiony z domu zamienia się w pewny grunt pod nogami w sprawach zawodowych.',
      12: 'Cudze zmęczenie przenika przez ścianę; pilnujcie granic, by nie dźwigać całego obcego stresu.'
    },
    venus: {
      1: 'Urok bez wysiłku: samo wejście do pokoju zatrzymuje cudzy wzrok.',
      4: 'Ład w mieszkaniu: dobre światło, wspólny stół i ochota, by dbać o ściany, które Was trzymają.',
      5: 'Romans trwa, ciekawość zmysłów nie wygasa i nawet po latach wracacie na randki.',
      7: 'Spięcia miękną, a samo bycie razem pod jednym dachem smakuje jak świeży chleb.',
      8: 'Silne pożądanie idzie w parze z głodem wyłączności i pełnego zaufania w łóżku.',
      10: 'Takt w sprawach publicznych i cieplejsze wrażenie, jakie robicie na otoczeniu.',
      12: 'Czułość za zamkniętymi drzwiami, prywatna i cicha, wiąże mocniej niż deklaracje.'
    },
    mars: {
      1: 'Iskra skacze błyskawicznie, a z nią pożądanie i chęć zmierzenia się na wyścigi.',
      4: 'Remont idzie jak burza, za to w kuchni sprzeczka potrafi zaiskrzyć.',
      5: 'Odważna namiętność i śmiała inicjatywa w sypialni, bez czekania na zachętę.',
      7: 'Otwarta kłótnia czyści powietrze szybciej niż żal chowany po kątach jak stara skarpetka.',
      8: 'Napięcie erotyczne iskrzy jak przewód bez izolacji, a wokół pieniędzy i zazdrości robi się ciasno.',
      10: 'Wspólne cele dostają paliwo, dopóki nie spieracie się o to, czyje zdanie ma być na wierzchu.',
      12: 'Irytacja wraca po cichu; mówcie o pretensjach od razu, zanim stężeją w chłód.'
    },
    lilith: {
      1: 'Szczerość bez makijażu i niechęć do grzecznych masek zakładanych dla widowni.',
      4: 'Nawyki z rodzinnego domu odżywają i uczą szczerości za zamkniętymi drzwiami.',
      5: 'Śmiały flirt i głód namiętności bez grzecznych zasad.',
      7: 'Na bieżąco wychodzi na jaw, ile prawdziwej swobody pomieści Wasz związek.',
      8: 'Tabu, zazdrość i intensywność bez kompromisów otwierają się w łóżku jak zamknięty pokój.',
      10: 'Otoczenie komentuje, a Wy uczycie się bronić własnych wyborów bez tłumaczenia się.',
      12: 'Ukryte pragnienia rzadko padają w dzień przy kuchennym stole, a nocą mówią pełnym głosem.'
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
    Ogień: 'Trwałość przychodzi, gdy duma schodzi z piedestału, a jej miejsce zajmuje szacunek i cierpliwość.',
    Ziemia: 'Fundament pod stopami: wspólne zobowiązania, dom i finanse zastygają z każdym rokiem jak beton.',
    Powietrze: 'Więź trzyma się na jasnych ustaleniach i rozmowie; chłód zakrada się, gdy unikacie konkretów.',
    Woda: 'Dojrzałość uczuć wychodzi na stół: o obawach mówcie wprost, bo milczenie tylko je pogłębia.'
  };
  const DISARM_12 = [
    ['„Słyszę złość w Twoim głosie. Powiedz krótko, co Cię zabolało, tylko bez krzyku.”', '„Nigdzie nie uciekam. Zróbmy pięć minut na oddech i wróćmy do stołu.”', '„Jestem tu. Powiedz prosto w oczy, czego potrzebujesz ode mnie jeszcze dziś.”', '„Zostawmy na chwilę ton. Ustalmy, co zmieniamy od jutrzejszego rana.”'],
    ['„Nie musisz odpowiadać w tej minucie. Wrócimy do tego za godzinę, kiedy opadnie kurz.”', '„Widzę Twoją granicę. Wracam do tamtej obietnicy i domknę ją dzisiaj.”', '„Możesz na mnie polegać w zwykłe dni, nawet gdy w tej sprawie różnimy się zdaniem.”', '„Odłóżmy spór do jutra. Rano spojrzymy na fakty ze spokojniejszą głową.”'],
    ['„Wyjdźmy na dziesięć minut na powietrze, żeby nie kręcić się w kółko w czterech ścianach.”', '„Nie szukam winnego. Opowiedz po swojemu, gdzie ta sprawa zaczęła uwierać.”', '„Każde z nas powie po jednym najważniejszym zdaniu, a drugie wysłucha do końca.”', '„Zmieńmy na chwilę pokój, bo tu tylko odbijamy te same argumenty.”'],
    ['„Jestem obok i nigdzie się nie wybieram. Powiedz spokojnie, co Cię w tym dotknęło.”', '„Tłumaczenia zostawmy na później. Chodź tu na chwilę, nie jesteśmy wrogami.”', '„Przepraszam za zbyt szorstki ton. Nie chcę, żeby ten żal został z Tobą na noc.”', '„Pamiętam, co jest dla Ciebie ważne. Wróćmy do tego jutro ze świeżą głową.”'],
    ['„Widzę i doceniam to, ile robisz dla nas. Zobaczmy razem, gdzie nam się to rozjechało.”', '„Nie mówię tego przeciwko Tobie. Zależy mi, żebyśmy uratowali tę jedną sprawę.”', '„Odkładam telefon i słucham tylko Ciebie. Czego zabrakło w tym tygodniu?”', '„Wiem, że zależy nam obojgu. Załatwmy to w cztery oczy, bez dumy.”'],
    ['„Masz rację w tym jednym punkcie. Biorę tę sprawę na siebie i pilnuję terminu dziś.”', '„Zostawmy pomyłki sprzed tygodnia. Wybierzmy jedną rzecz do naprawy od razu.”', '„Widzę, ile masz na głowie. Zakupy i rachunki biorę dziś w całości dla siebie.”', '„Zamiast wyliczać usterki, spiszmy trzy kroki na ten tydzień i zamknijmy temat.”'],
    ['„Przepraszam, jeśli zabrzmiało to zbyt ostro. Chcę, żebyśmy mówili tu równym głosem.”', '„Zatrzymajmy tę wymianę, zanim padnie o dwa słowa za dużo. Wróćmy do niej ciszej.”', '„Nie chcę zgody na pokaz. Powiedz otwarcie, co nie daje Ci teraz spokoju.”', '„Uspokójmy najpierw ton przy stole, a potem znajdziemy rozwiązanie dla nas dwojga.”'],
    ['„Powiem Ci wprost, bez zasłon i bez upiększania, co o tym myślę.”', '„Nie uciekam od trudnego pytania i niczego przed Tobą nie chowam.”', '„Wiem, że wyłapujesz każdy unik, więc mówię Ci gołą prawdę od razu.”', '„Nie sprawdzajmy się milczeniem. Zapytaj wprost, a dostaniesz czystą odpowiedź.”'],
    ['„Zróbmy godzinę przerwy, przewietrzmy głowy i wróćmy bez wykładów.”', '„Nie stoję nad Tobą z zegarkiem. Powiedz po prostu, gdzie teraz jesteś.”', '„Zostawmy na moment ten sąd najwyższy. Nie chcę spierać się cały wieczór.”', '„Powiedz otwarcie, co Cię dusi, zamiast znikać za drzwiami bez słowa.”'],
    ['„Szanuję Twój czas i ciężką robotę. Ustalmy jedną regułę, której oboje dotrzymamy.”', '„Nie musisz nieść tego ciężaru samopas. Podzielmy te zadania po równo.”', '„Powiem krótko: zależy mi na nas i naprawię ten błąd bez żadnych wymówek.”', '„Odłóżmy pracę na dwadzieścia minut. Świat nie zawali się do rana.”'],
    ['„Daję Ci pół godziny dla siebie, a potem usiądziemy do tego na chłodno.”', '„Nie wciskam Cię w gotową rolę. Powiedz po swojemu, co przestało tu działać.”', '„Zejdźmy z tonu pretensji i pogadajmy jak dobrzy znajomi, bez nacisku.”', '„Nikt tu nikomu nie pisze scenariusza. Poszukajmy układu dobrego dla obu stron.”'],
    ['„Nie chcę krzyczeć ani Cię przyciskać. Powiedz, co przytłoczyło Cię najbardziej.”', '„Widzę, ile Cię to kosztuje. Usiądź przy mnie na chwilę bez opowiadania całego dnia.”', '„Nie lekceważę tego, co czujesz. Odpocznij kwadrans, jestem tuż obok.”', '„Milczenie tego nie rozplącze, ale nie musisz wykładać wszystkiego w jednej minucie.”']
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
      score >= 65 ? 'Rok 1 (po pierwszych emocjach): zgrabne wejście w zwykły rytm i szacunek, który się nie zużywa.' : 'Rok 1 (po pierwszych emocjach): tempo Wam się rozjeżdża, więc nazwijcie oczekiwania na głos zamiast zgadywać.',
      `Rok 3 (próba zwykłego życia): ${satTxt} waży podział obowiązków, pieniędzy i granic domu.`,
      `Rok 7 (dojrzały układ): układ trwałości (${kTxt}) pokazuje, czy pragnienie przetrwa przyzwyczajenie.`
    ];
  }
  function getTransitNote(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const target = w.aspect === 'Koniunkcja' ? (COMP_INS[w.cKey] || COMP_INS[w.cLabel] || `z ${w.cLabel}`) : `do ${COMP_GEN[w.cKey] || COMP_GEN[w.cLabel] || w.cLabel}`;
    const map = {
      jupiter: h ? 'jaśniejszy czas i więcej oddechu we wspólnych planach' : 'pokusa przesady i obietnic bez pokrycia',
      saturn: h ? 'umocnienie więzi i dojrzałe decyzje na lata' : 'sprawdzian granic wymagający uczciwej rozmowy',
      uranus: h ? 'świeży impuls łamiący przewidywalność' : 'napięcie wokół swobody, warto rozluźnić sztywny grafik',
      pluto: h ? 'głębsze zaufanie bez uników' : 'sprawdzian zazdrości, którego lepiej nie urządzać po kryjomu'
    };
    return `${w.tLabel} (${w.aspect} ${w.sym} ${target} kompozytu) — ${map[w.tKey] || 'wyraźna zmiana tempa'}.`;
  }
  function getTransitSummary(w) {
    const h = w.tone === 'harmony' || w.tone === 'intense';
    const map = {
      jupiter: h ? 'Okno pomyślności: łatwiej o wspólny wyjazd, gest i lekkość rozmów.' : 'Ostrożnie z wydatkami na wyrost i zbyt śmiałymi obietnicami.',
      saturn: h ? 'Czas porządkowania spraw i budowania bezpiecznych ram na przyszłość.' : 'Chwilowy chłód uczy cierpliwości oraz konkretnych ustaleń w domu.',
      uranus: h ? 'Nieoczekiwana iskra ożywia związek i wnosi nową ciekawość siebie.' : 'Potrzeba powietrza rośnie — dajcie sobie swobodę bez nerwowej kontroli.',
      pluto: h ? 'Prawda zbliża: odpadają zbędne gry, zostaje mocniejsze oparcie.' : 'Cicha zazdrość prosi o otwarte pytanie zamiast badania nastroju w ciszy.'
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
    "northGrowth": "Konkretny podział spraw na jutro i uważna pomoc widać bardziej w czynie niż w westchnieniu."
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
    "northGrowth": "Partnerska przyjaźń i szacunek dla odrębnego powietrza w związku."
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
      ? `Gdy opadnie pierwszy pęd, płynnie wchodzicie w zwykły tydzień bez utraty wzajemnego szacunku. ${chem >= 72 ? 'Przy dużym ogniu między Wami pilnujcie tylko, by w zmęczeniu nie rzucać słów na wiatr.' : 'Ciche zaufanie daje dobry start bez ciągłego sprawdzania intencji.'}`
      : `Pierwszy rok szybko pokaże różnicę tempa i oczekiwań pod wspólnym dachem. Nazwijcie proste potrzeby od razu na głos, zanim przemilczany drobiazg zmieni się w chłód przy kolacji.`;

    const y3 = stableMix
      ? `Saturn w znakach ${satA.gen} oraz ${satB.gen} sprzyja układaniu budżetu, mieszkania i obowiązków bez nerwowych szarpnięć. ${sec >= 68 ? 'Jasne ustalenia trzymają dom równo nawet w gorszym tygodniu.' : 'Dzielcie ciężar dnia po równo, żeby nikt nie nosił podwójnej zmiany.'}`
      : `Saturn w znaku ${satA.gen} i w znaku ${satB.gen} sprawdza podział pieniędzy, czasu wolnego i osobistej przestrzeni. Jeśli ${both} spiszecie proste zasady zamiast zgadywać, przejdziecie ten etap z większym zaufaniem.`;

    const y7 = dos.karmaHits >= 2
      ? `Wyraźne kontakty z osią Węzłów pokazują więź, która przez lata przebudowuje podejście do lojalności. Nie pozwólcie, by samo prowadzenie domu zakryło zwykłą czułość i czas tylko we dwoje.`
      : `Po siedmiu latach zostaje twardy konkret: słowność w małych sprawach oraz pamięć o wspólnej radości poza pracą i ekranami.`;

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
          { orb: sp, sym: '☌', aspName: 'Koniunkcja', color: '#C9A96E', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Koniunkcja ☊', note: 'Mocne pchnięcie do wspólnego kroku naprzód ponad stare nawyki.' },
          { orb: Math.abs(sp - 180), sym: '☍', aspName: 'Opozycja', color: '#F59E0B', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Opozycja ☊', note: 'Natychmiastowe poczucie znajomości na wejściu; pilnujcie tylko, by nie wracać do dawnych uników.' },
          { orb: Math.abs(sp - 120), sym: '△', aspName: 'Trygon', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Trygon ☊', note: 'Ciche wsparcie ułatwiające marsz w tę samą stronę bez zbędnego tarcia.' },
          { orb: Math.abs(sp - 60), sym: '⚹', aspName: 'Sekstyl', color: '#34D399', nodeGlyph: '☊', nodeLabel: 'Węzeł Płn.', type: 'Sekstyl ☊', note: 'Otwarte drzwi do rozmowy i małych decyzji budujących pewność z miesiąca na miesiąc.' },
          { orb: Math.abs(sp - 90), sym: '□', aspName: 'Kwadratura', color: '#FB7185', nodeGlyph: '☊', nodeLabel: 'Oś Węzłów', type: 'Kwadratura ☊☋', note: 'Wyraźne skrzyżowanie dróg proszące o jasną decyzję zamiast stania w miejscu.' }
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
    if (harm > 0 && tense === 0) return 'W aspektach Saturna przeważa spokojny cement — słowność i cierpliwość naturalnie trzymają więź w trudniejszym tygodniu.';
    if (tense > harm) return 'W układzie Saturna widać wyraźne tarcie proszące o cierpliwość, dlatego tak ważny jest spokojny głos zamiast wycofania w milczenie.';
    if (harm > 0 && tense > 0) return 'Aspekty Saturna łączą twarde oparcie z punktami próby, w których jasne umowy szybko topią chłód i podejrzliwość.';
    return 'Brak ścisłych kontaktów między Saturnem a planetami osobistymi daje dużo swobody na starcie — trwałość zależy więc wyłącznie od Waszej konsekwencji w obietnicach.';
  }

  window.__SYN_SATURN_NODES__ = { NODE_AXES_12, SATURN_SIGNS_12, getSaturnPhase, buildExpandedMilestones, buildNodeAxisContacts, buildSaturnBalanceNote };
})();
