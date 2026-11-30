/* Neoromantyczny Synastria — warstwa opisów aspektów (głos autorski). Nadpisuje wpisy z synastry-texts-pro.js. Rollback: ?voice=classic */
(function () {
  if (typeof window === 'undefined') return;
  if (/[?&]voice=classic\b/.test(window.location ? window.location.search : '')) return;
  window.__SYN_PAIR_TEXTS__ = window.__SYN_PAIR_TEXTS__ || {};
  const P = {};
  const A_FB = { nom: 'pierwsza osoba', gen: 'pierwszej osoby', acc: 'pierwszą osobę', ins: 'pierwszą osobą', dat: 'pierwszej osobie' };
  const R_FB = { nom: 'druga osoba', gen: 'drugiej osoby', acc: 'drugą osobę', ins: 'drugą osobą', dat: 'drugiej osobie' };
  const fill = (p, fb) => (p && p.nom) ? p : Object.assign({}, p || {}, fb);
  const norm = (ctx) => Object.assign({}, ctx, { actor: fill(ctx && ctx.actor, A_FB), reactor: fill(ctx && ctx.reactor, R_FB) });
  window.__SYN_AUTHOR_VOICE__ = true;
  const u = (ctx) => ctx.reactor.nom ? `u ${ctx.reactor.gen}` : 'w drugim sercu';

  P['sun-sun'] = (ctx, h) => h
    ? `Dwa źródła światła, które nie muszą się zasłaniać. Pewność ${ctx.actor.gen} ośmiela ${u(ctx)} własny głos, zamiast go zagłuszać. Rzadki luksus.`
    : `Dwa silne słońca w jednym pokoju szybko zaczynają liczyć, kto dostał więcej uwagi. Wyjściem jest jasny podział terytoriów: każde z Was potrzebuje sceny, na której nie gra drugoplanowej roli.`;

  P['moon-sun'] = (ctx, h) => h
    ? `Klasyczne przymierze dnia i nocy. Kierunek wyznaczany przez ${ctx.actor.acc} daje wrażliwości ${u(ctx)} poczucie, że ktoś trzyma kompas.`
    : `Plan ${ctx.actor.gen} pędzi naprzód, a nastrój ${u(ctx)} zostaje w tyle bez słowa wyjaśnienia. Wystarczy jedno zdanie o tym, dokąd zmierzacie, żeby chłód nie zdążył osiąść w kątach.`;

  P['mercury-sun'] = (ctx, h) => h
    ? `Myśl ${ctx.actor.gen} trafia w sedno tego, co ${u(ctx)} dopiero się formuje. Rozmowy porządkują Wam horyzont szybciej niż samotne rozważania.`
    : `Słowa ${ctx.actor.gen} potrafią zabrzmieć jak recenzja, choć miały być wsparciem. Zanim padnie ocena, warto zapytać, czy druga osoba szuka rady, czy tylko świadka.`;

  P['sun-venus'] = (ctx, h) => h
    ? `Ciepło bez wysiłku i bez kostiumu. Obecność ${ctx.actor.gen} sprawia, że ${u(ctx)} rośnie apetyt na piękno zwykłego wieczoru.`
    : `Kuszący pakt ładnej atmosfery kosztem przemilczanych zadr. Drobna szczerość wypowiedziana dziś kosztuje mniej niż rachunek wystawiony za pół roku.`;

  P['mars-sun'] = (ctx, h) => h
    ? `Prąd o wysokim napięciu, który zasila zamiast przepalać. Impuls ${ctx.actor.gen} budzi ${u(ctx)} odwagę do decyzji odkładanych latami.`
    : `Iskra między Wami zapala się szybko, lecz łatwo zmienia się w spór o ster. Pomaga wspólny cel na zewnątrz, w który obie wole mogą uderzyć z pełną siłą.`;

  P['jupiter-sun'] = (ctx, h) => h
    ? `Szersze okno na świat. Wiara ${ctx.actor.gen} w Wasze plany sprawia, że ${u(ctx)} przestaje mierzyć marzenia linijką strachu.`
    : `Hojne zapowiedzi rosną szybciej niż kalendarz zdolny je pomieścić. Wielka wizja potrzebuje tu jednej przyziemnej daty i nazwiska osoby, która jej dopilnuje.`;

  P['saturn-sun'] = (ctx, h) => h
    ? `Fundament, który nie pęka przy pierwszym kryzysie. Słowo ${ctx.actor.gen} staje się ${ctx.reactor.dat} punktem odniesienia na lata.`
    : `Powaga ${ctx.actor.gen} może brzmieć ${u(ctx)} jak chłodna ocena, która gasi spontaniczny zapał. Ta kuźnia hartuje wtedy, gdy surowość idzie w parze z głośno wypowiedzianym uznaniem.`;

  P['node-sun'] = (ctx, h) => h
    ? `Spotkanie, które przesuwa wektor dalszej drogi. Przy boku ${ctx.actor.gen} łatwiej dorosnąć do wyboru odkładanego od dawna.`
    : `Kontakt z ${ctx.actor.ins} wytrąca ze starych wymówek szybciej, niż byliście na to gotowi. Opór jest tu znakiem, że lekcja trafiła w czuły punkt, a nie dowodem pomyłki. To dobry znak.`;

  P['pluto-sun'] = (ctx, h) => h
    ? `Relacja zdzierająca pozory jak stary tynk ze ściany. Obecność ${ctx.actor.gen} pomaga ${ctx.reactor.dat} odkryć siłę, której wcześniej nie śmiało się użyć.`
    : `Magnetyzm ${ctx.actor.gen} naciska na dumę ${u(ctx)} mocniej, niż jest ona gotowa przyznać. Siła tego układu rośnie dopiero wtedy, gdy wpływ zamieniacie na otwartą rozmowę o granicach.`;

  P['lilith-sun'] = (ctx, h) => h
    ? `Przyciąga Was wspólna niechęć do grzecznych ról odgrywanych na pokaz. Razem łatwiej o autentyczność, nawet jeśli otoczenie unosi brwi.`
    : `Ciche testowanie granic i prowokowanie dumy, zanim padnie szczere „dość”. Nazwanie tego, co uwiera, rozbraja tę grę szybciej niż kolejna runda milczenia.`;

  P['moon-moon'] = (ctx, h) => h
    ? `Ten sam rytm ciszy i odpoczynku. Bez długich tłumaczeń czujecie, kiedy trzeba porozmawiać, a kiedy wystarczy posiedzieć obok siebie.`
    : `Dwa różne odruchy w stresie: ${ctx.actor.nom} chce od razu wszystko przegadać, ${ctx.reactor.nom} potrzebuje najpierw dystansu. Umowa o czasie na ochłonięcie chroni Was przed raniącą improwizacją.`;

  P['mercury-moon'] = (ctx, h) => h
    ? `Rzadki dar nazywania cudzej tęsknoty bez ranienia. Słowa ${ctx.actor.gen} działają ${u(ctx)} jak czuły sejsmograf, który odczytuje drgania nastroju.`
    : `Logika ${ctx.actor.gen} próbuje rozwiązać emocję, którą ${u(ctx)} trzeba najpierw po prostu usłyszeć. Pytanie „czego teraz potrzebujesz?” otwiera tu więcej drzwi niż najlepszy argument.`;
  Object.keys(P).forEach((k) => {
    const fn = P[k];
    window.__SYN_PAIR_TEXTS__[k] = (ctx, h) => fn(norm(ctx || {}), h);
  });
})();

(function () {
  if (typeof window === 'undefined') return;
  if (/[?&]voice=classic\b/.test(window.location ? window.location.search : '')) return;
  window.__SYN_PAIR_TEXTS__ = window.__SYN_PAIR_TEXTS__ || {};
  const P = {};
  const A_FB = { nom: 'pierwsza osoba', gen: 'pierwszej osoby', acc: 'pierwszą osobę', ins: 'pierwszą osobą', dat: 'pierwszej osobie' };
  const R_FB = { nom: 'druga osoba', gen: 'drugiej osoby', acc: 'drugą osobę', ins: 'drugą osobą', dat: 'drugiej osobie' };
  const fill = (p, fb) => (p && p.nom) ? p : Object.assign({}, p || {}, fb);
  const norm = (ctx) => Object.assign({}, ctx, { actor: fill(ctx && ctx.actor, A_FB), reactor: fill(ctx && ctx.reactor, R_FB) });
  const u = (ctx) => ctx.reactor.nom ? `u ${ctx.reactor.gen}` : 'w drugim sercu';
  const rD = (ctx) => ctx.reactor.nom ? ctx.reactor.dat : 'drugiej osobie';

  P['moon-venus'] = (ctx, h) => h
    ? `Czułość, która naprawdę leczy zmęczenie. Gesty ${ctx.actor.gen} dają ${rD(ctx)} poczucie powrotu do domu bez jednego słowa.`
    : `Inna miara bliskości: jedno szuka ciepłego uścisku po trudnym dniu, drugie ładnej oprawy i odrobiny przestrzeni. Warto spisać sobie nawzajem trzy gesty, które naprawdę działają.`;

  P['mars-moon'] = (ctx, h) => h
    ? `Instynkt obrońcy i żywe pragnienie bliskości. Energia ${ctx.actor.gen} daje ${rD(ctx)} pewność, że w kryzysie nie zostanie bez wsparcia.`
    : `Słowo rzucone w nerwach przez ${ctx.actor.acc} trafia ${u(ctx)} w najczulszy punkt, zanim opadnie kurz. Krótka pauza przed odpowiedzią ratuje tu więcej niż późniejsze przeprosiny.`;

  P['jupiter-moon'] = (ctx, h) => h
    ? `Szerokie ramiona i pamięć wolna od wypominania błędów. Z ${ctx.actor.ins} łatwiej oddychać pełną piersią i wierzyć, że najgorsze już minęło.`
    : `Nadmiar dobrych chęci zalewa rozmowę, zanim padnie pytanie o realną potrzebę. Wielki gest opieki traci moc, gdy zastępuje uważne słuchanie.`;

  P['moon-saturn'] = (ctx, h) => h
    ? `Kotwica na wzburzonej wodzie. Gdy inni tracą głowę, opanowanie ${ctx.actor.gen} trzyma Wasz dom w pionie.`
    : `Obowiązek staje wyżej niż czuła dłoń, a pragnienie ciepła ${u(ctx)} odbija się od chłodnego opanowania ${ctx.actor.gen}. Ten mur da się przebudować na bramę: wystarczy regularnie nazywać uczucia, zanim zrobi to frustracja.`;

  P['moon-node'] = (ctx, h) => h
    ? `Nagłe poczucie bliskości od pierwszego spotkania, jakbyście znali swój rytm od dawna. Ta więź wskazuje kierunek, w którym razem chcecie dojrzewać.`
    : `Splot dawnych przyzwyczajeń wypycha Was ze starych ról rodzinnych. Bywa to niewygodne, lecz każde przełamanie schematu wzmacnia fundament świadomej więzi.`;

  P['moon-pluto'] = (ctx, h) => h
    ? `Radar emocji czuły na zmianę nastroju szybciej niż pytanie. Rozumiecie swoje lęki, zanim zdążą urosnąć w ciszy. Tu nic nie umyka.`
    : `Głód wyłączności sprawia, że niepokój o zaufanie popycha ${ctx.actor.acc} w stronę kontroli zamiast rozmowy. Bezpieczeństwo rośnie tu z przejrzystości, a nie z pilnowania.`;

  P['lilith-moon'] = (ctx, h) => h
    ? `Przyzwolenie na to, co trudne i niewypowiedziane. Przy sobie możecie pozwolić na łzy i słabość bez obawy, że zostaną użyte przeciwko Wam.`
    : `Potrzeba bezpiecznego domu ściera się z dawnym lękiem przed odrzuceniem, który wraca wieczorem. Nazwanie tego lęku głośno odbiera mu połowę siły.`;

  P['mercury-mercury'] = (ctx, h) => h
    ? `Te same aluzje w locie i rozmowy bez patrzenia na zegarek. Rozumiecie swoje żarty po dwóch słowach. Rzadka chemia słów.`
    : `W sporze przerzucacie się celnymi szpilami, a ton zagłusza prawdziwy żal pod spodem. Zasada jednej sprawy na jedną rozmowę oszczędza Wam wielu zbędnych ran.`;

  P['mercury-venus'] = (ctx, h) => h
    ? `Słowa, które zostają w pamięci na lata. Sposób, w jaki ${ctx.actor.nom} mówi o uczuciach, brzmi ${u(ctx)} jak pieszczota.`
    : `Trudna prawda owijana w zbyt grzeczne słowa, żeby nie zepsuć nastroju. Uprzejmość ma tu sens tylko wtedy, gdy nie zastępuje szczerości.`;

  P['mars-mercury'] = (ctx, h) => h
    ? `Szybki dowcip i myśl, która od razu zamienia się we wspólny krok. Pomysł ${ctx.actor.gen} uruchamia ${u(ctx)} gotowość do działania.`
    : `Ironia ${ctx.actor.gen} w gniewie tnie głębiej niż podniesiony głos. Zdanie rzucone z uśmiechem trudno potem cofnąć, więc w napięciu lepiej mówić prościej.`;

  P['jupiter-mercury'] = (ctx, h) => h
    ? `Nocne rozmowy, które otwierają głowę na nowe plany. Z ${ctx.actor.ins} łatwiej patrzeć szerzej i widzieć dalszy horyzont.`
    : `Wielkie tezy przeskakują zwykłe fakty, a spór o rację wypiera uważne słuchanie. Pomaga proste pytanie o to, co dokładnie druga osoba miała na myśli.`;

  P['mercury-saturn'] = (ctx, h) => h
    ? `Słowa ważą tu tyle, co podpisana umowa. Trzeźwy osąd ${ctx.actor.gen} buduje zaufanie do ustaleń na lata.`
    : `Surowy ton ${ctx.actor.gen}, poprawiający każde potknięcie, studzi zapał ${u(ctx)}. Ta precyzja staje się darem dopiero wtedy, gdy obok krytyki pada zwykłe słowo uznania.`;
  Object.keys(P).forEach((k) => {
    const fn = P[k];
    window.__SYN_PAIR_TEXTS__[k] = (ctx, h) => fn(norm(ctx || {}), h);
  });
})();

(function () {
  if (typeof window === 'undefined') return;
  if (/[?&]voice=classic\b/.test(window.location ? window.location.search : '')) return;
  window.__SYN_PAIR_TEXTS__ = window.__SYN_PAIR_TEXTS__ || {};
  const P = {};
  const A_FB = { nom: 'pierwsza osoba', gen: 'pierwszej osoby', acc: 'pierwszą osobę', ins: 'pierwszą osobą', dat: 'pierwszej osobie' };
  const R_FB = { nom: 'druga osoba', gen: 'drugiej osoby', acc: 'drugą osobę', ins: 'drugą osobą', dat: 'drugiej osobie' };
  const fill = (p, fb) => (p && p.nom) ? p : Object.assign({}, p || {}, fb);
  const norm = (ctx) => Object.assign({}, ctx, { actor: fill(ctx && ctx.actor, A_FB), reactor: fill(ctx && ctx.reactor, R_FB) });
  const u = (ctx) => ctx.reactor.nom ? `u ${ctx.reactor.gen}` : 'w drugim sercu';
  const rD = (ctx) => ctx.reactor.nom ? ctx.reactor.dat : 'drugiej osobie';

  P['mercury-node'] = (ctx, h) => h
    ? `Jedno trafne zdanie ${ctx.actor.gen} potrafi przestawić plan całego miesiąca. Rozmowy z tej relacji działają jak drogowskaz na rozstaju.`
    : `Słowa ${ctx.actor.gen} najpierw budzą opór, bo burzą wygodną opowieść o starych nawykach. Po czasie okazuje się, że właśnie ta niewygoda otworzyła nowy rozdział.`;

  P['venus-venus'] = (ctx, h) => h
    ? `Zgodny smak, dotyk i tempo wieczoru. Lubicie podobne światło w pokoju i ten sam sposób okazywania czułości.`
    : `Inna miara uważnego gestu i cicha rywalizacja o drobne przywileje. Zamiast zgadywać, warto zapytać wprost, co dla każdego z Was znaczy troska.`;

  P['mars-venus'] = (ctx, h) => h
    ? `Klasyczny obwód przyciągania. Inicjatywa ${ctx.actor.gen} i magnetyzm ${u(ctx)} zamykają go bez jednego zbędnego słowa.`
    : `Wysokie napięcie w sypialni miesza się z zazdrością i tarciem o tempo. Ta energia przestaje parzyć, gdy pragnienie i granice mówicie sobie równie odważnie. Odwaga po obu stronach.`;

  P['jupiter-venus'] = (ctx, h) => h
    ? `Szczodrość serca i talent do świętowania drobnych zwycięstw. Z ${ctx.actor.ins} radość ma większą rozdzielczość.`
    : `Łatwo uciec przed twardą rozmową o pieniądzach w przyjemności na kredyt. Wspólny budżet na radość chroni Was przed późniejszym rachunkiem wyrzutów.`;

  P['saturn-venus'] = (ctx, h) => h
    ? `Uczucie z długim terminem ważności. Lojalność ${ctx.actor.gen} nadaje miłości ciężar danego słowa.`
    : `Lęk przed zranieniem chowa się u ${ctx.actor.gen} za chłodną rezerwą, a ${rD(ctx)} brakuje sygnału, że warto czekać. Zaufanie rośnie tu w małych krokach, a każdy dotrzymany drobiazg jest cegłą fundamentu.`;

  P['node-venus'] = (ctx, h) => h
    ? `Spotkanie, które otwiera serce po latach ostrożności. Obecność ${ctx.actor.gen} pozwala ${rD(ctx)} odłożyć gardę na progu.`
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
    : `Zapał ${ctx.actor.gen} zderza się z kamienną ostrożnością ${u(ctx)}, a obie strony czują się hamowane. Tarcie zamienia się w siłę, gdy ustalicie wspólnie tempo, zamiast walczyć o pedał.`;

  P['mars-node'] = (ctx, h) => h
    ? `Impuls do ruchu dokładnie wtedy, gdy od dawna odkładało się ważną decyzję. Energia ${ctx.actor.gen} przesuwa ${rD(ctx)} punkt startu.`
    : `Gorące spięcia uczą mówić „nie” prosto w oczy, bez chowania urazy za uśmiechem. Każde takie starcie zostawia po sobie wyraźniejszą granicę i więcej szacunku.`;
  Object.keys(P).forEach((k) => {
    const fn = P[k];
    window.__SYN_PAIR_TEXTS__[k] = (ctx, h) => fn(norm(ctx || {}), h);
  });
})();

(function () {
  if (typeof window === 'undefined') return;
  if (/[?&]voice=classic\b/.test(window.location ? window.location.search : '')) return;
  window.__SYN_PAIR_TEXTS__ = window.__SYN_PAIR_TEXTS__ || {};
  const P = {};
  const A_FB = { nom: 'pierwsza osoba', gen: 'pierwszej osoby', acc: 'pierwszą osobę', ins: 'pierwszą osobą', dat: 'pierwszej osobie' };
  const R_FB = { nom: 'druga osoba', gen: 'drugiej osoby', acc: 'drugą osobę', ins: 'drugą osobą', dat: 'drugiej osobie' };
  const fill = (p, fb) => (p && p.nom) ? p : Object.assign({}, p || {}, fb);
  const norm = (ctx) => Object.assign({}, ctx, { actor: fill(ctx && ctx.actor, A_FB), reactor: fill(ctx && ctx.reactor, R_FB) });
  const u = (ctx) => ctx.reactor.nom ? `u ${ctx.reactor.gen}` : 'w drugim sercu';

  P['mars-pluto'] = (ctx, h) => h
    ? `Niegasnąca namiętność i charakter, który nie łamie się pod presją. Razem zachowujecie zimną krew w próbach, które innych rozbijają.`
    : `Dwie bardzo silne wole siłują się w łóżku i poza nim. Bez otwartej szczerości pasja schodzi do podziemia, a z nią ta energia szuka ujścia w zawoalowanej kontroli. Światło zamiast podziemia.`;

  P['lilith-mars'] = (ctx, h) => h
    ? `Surowy, autentyczny magnetyzm bez zbędnej dyplomacji. Bliskość rodzi się tu spontanicznie i z pełną szczerością.`
    : `Prowokacja ze strony ${ctx.actor.gen} pojawia się, gdy przewidywalny tydzień zaczyna odbierać Wam swobodę. Nowy bodziec wpuszczony świadomie gasi ten bunt szybciej niż kolejna kłótnia.`;

  P['jupiter-jupiter'] = (ctx, h) => h
    ? `Patrzycie z tego samego okna na ten sam horyzont. Podobne zasady honoru, smak wolności i sens drogi łączą Was mocniej niż wspólne hobby.`
    : `Każde broni własnej prawdy z poczuciem moralnej przewagi. Ciekawość tego, jak sprawa wygląda z drugiego krzesła, otwiera tu więcej niż najlepsza argumentacja.`;

  P['jupiter-saturn'] = (ctx, h) => h
    ? `Jedno wnosi rozmach, drugie trzyma ster. Rzadka równowaga marzenia z planem, w którym wizja dostaje termin, a ostrożność odwagę.`
    : `Przeciąganie liny między rozmachem a lękiem o jutro męczy obie strony. Kompromis wygląda tu prosto: jeden śmiały krok na kwartał, zabezpieczony jednym trzeźwym planem awaryjnym.`;

  P['jupiter-node'] = (ctx, h) => h
    ? `Obecność ${ctx.actor.gen} otwiera ${u(ctx)} szerszy krąg ludzi i lepsze okazje. Szczęście przychodzi tu przez spotkania.`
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
  Object.keys(P).forEach((k) => {
    const fn = P[k];
    window.__SYN_PAIR_TEXTS__[k] = (ctx, h) => fn(norm(ctx || {}), h);
  });
})();
