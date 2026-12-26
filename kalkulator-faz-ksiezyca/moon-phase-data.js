/**
 * BAZA WIEDZY KALKULATORA FAZ KSIĘŻYCA DNIA NARODZIN (SOULMATE MOON PHASE)
 * Dojrzała, ludzka narracja relacyjna — bez podręcznikowych schematów.
 */

window.MOON_PHASE_DATA = {
  phases: [
    {
      id: 'new_moon',
      name: 'Nów Księżyca',
      enName: 'New Moon',
      angleRange: [0, 45],
      icon: '✦',
      archetype: 'Cisza Przed Pierwszym Słowem',
      loveStyle: {
        f: 'Wchodzi w bliskość bez gotowych reguł i cudzych oczekiwań. Najbardziej kocha moment, w którym świat za oknem przestaje istnieć — nocne rozmowy w zaparkowanym aucie, pakowanie walizek na ostatnią chwilę i poczucie, że budujecie coś zupełnie własnego. Nie znosi udawania przed znajomymi ani życia według cudzego kalendarza.',
        m: 'Wchodzi w bliskość bez gotowych reguł i cudzych oczekiwań. Najbardziej kocha moment, w którym świat za oknem przestaje istnieć — nocne rozmowy w zaparkowanym aucie, pakowanie walizek na ostatnią chwilę i poczucie, że budujecie coś zupełnie własnego. Nie znosi udawania przed znajomymi ani życia według cudzego kalendarza.'
      },
      shadowHabit: 'Kiedy czuje, że ktoś próbuje narzucić mu swoją wolę albo zasypuje pretensjami, nie robi scen. Po prostu gaśnie, odkłada telefon ekranem do dołu i zamyka się w sobie.'
    },
    {
      id: 'waxing_crescent',
      name: 'Przybywający Sierp',
      enName: 'Waxing Crescent',
      angleRange: [45, 90],
      icon: '☽',
      archetype: 'Głód Nowego Horyzontu',
      loveStyle: {
        f: 'Kocha ruch, obietnicę jutra i napięcie tuż przed tym, jak coś się wydarzy. Wnosi do domu energię osoby, która zawsze ma w głowie kolejny krok: zmianę mieszkania, nową podróż, wspólny cel. Przyciągają ją ludzie z iskrą w oku, którzy czegoś od życia chcą i nie boją się zaryzykować.',
        m: 'Kocha ruch, obietnicę jutra i napięcie tuż przed tym, jak coś się wydarzy. Wnosi do domu energię człowieka, który zawsze ma w głowie kolejny krok: zmianę mieszkania, nową podróż, wspólny cel. Przyciągają go ludzie z iskrą w oku, którzy czegoś od życia chcą i nie boją się zaryzykować.'
      },
      shadowHabit: 'Najtrudniej znosi stagnację. Gdy w związku przez wiele tygodni nic się nie zmienia, zaczyna szukać dziury w całym tylko po to, by znów poczuć żywe emocje.'
    },
    {
      id: 'first_quarter',
      name: 'Pierwsza Kwadra',
      enName: 'First Quarter',
      angleRange: [90, 135],
      icon: '◑',
      archetype: 'Miłość Jako Decyzja',
      loveStyle: {
        f: 'Nie wierzy w puste zapewnienia — wierzy w czyny. Kiedy wokół Was wali się świat, to właśnie ona zachowuje trzeźwą głowę, załatwia sprawy i staje za Tobą murem. W relacji potrzebuje partnera z kręgosłupem, z którym można się uczciwie pokłócić o osiemnastej, a o dwudziestej zjeść razem kolację bez chowania urazy.',
        m: 'Nie wierzy w puste zapewnienia — wierzy w czyny. Kiedy wokół Was wali się świat, to właśnie on zachowuje trzeźwą głowę, załatwia sprawy i staje za Tobą murem. W relacji potrzebuje partnerki z kręgosłupem, z którą można się uczciwie pokłócić o osiemnastej, a o dwudziestej zjeść razem kolację bez chowania urazy.'
      },
      shadowHabit: 'W stresie zamienia się w sztab kryzysowy. Zamiast po prostu usiąść obok i przytulić, od razu szuka rozwiązań i daje rady.'
    },
    {
      id: 'waxing_gibbous',
      name: 'Przybywający Księżyc Garbaty',
      enName: 'Waxing Gibbous',
      angleRange: [135, 180],
      icon: '◕',
      archetype: 'Czułość w Detalach',
      loveStyle: {
        f: 'Widzi rzeczy, których inni nawet nie rejestrują: minimalną zmianę w Twoim głosie przez telefon, to, jak odkładasz kubek, gdy jesteś zmęczony, albo o czym wspomniałeś mimochodem trzy miesiące temu. Kocha poprzez uważność i dbanie o to, by między Wami nie zostało nic niedopowiedzianego.',
        m: 'Widzi rzeczy, których inni nawet nie rejestrują: minimalną zmianę w Twoim głosie przez telefon, to, jak odkładasz kubek, gdy jesteś zmęczona, albo o czym wspomniałaś mimochodem trzy miesiące temu. Kocha poprzez uważność i dbanie o to, by między Wami nie zostało nic niedopowiedzianego.'
      },
      shadowHabit: 'Potrafi zamęczyć siebie i partnera rozkładaniem każdego zdania na czynniki pierwsze.'
    },
    {
      id: 'full_moon',
      name: 'Pełnia Księżyca',
      enName: 'Full Moon',
      angleRange: [180, 225],
      icon: '●',
      archetype: 'Życie w Pełnym Świetle',
      loveStyle: {
        f: 'Urodzona podczas Pełni nosi w sobie naturalne napięcie między sercem a rozumem, dlatego najpełniej ożywa dopiero w obecności drugiego człowieka. Nie potrafi kochać na pół gwizdka. Jeśli jest z Tobą, oddaje całą swoją uwagę, pasję i lojalność, oczekując w zamian dokładnie takiej samej prawdy.',
        m: 'Urodzony podczas Pełni nosi w sobie naturalne napięcie między sercem a rozumem, dlatego najpełniej ożywa dopiero w obecności drugiego człowieka. Nie potrafi kochać na pół gwizdka. Jeśli jest z Tobą, oddaje całą swoją uwagę, pasję i lojalność, oczekując w zamian dokładnie takiej samej prawdy.'
      },
      shadowHabit: 'Trudno znosi chłód i obojętność. Milczenie partnera odbiera jak cios.'
    },
    {
      id: 'waning_gibbous',
      name: 'Ubywający Księżyc Garbaty',
      enName: 'Waning Gibbous',
      angleRange: [225, 270],
      icon: '◔',
      archetype: 'Bezpieczna Przystań',
      loveStyle: {
        f: 'Ma w sobie dojrzałe ciepło kogoś, przed kim nie trzeba niczego udawać. Przy niej opadają maski, zwalnia oddech i nagle okazuje się, że o najtrudniejszych rzeczach można porozmawiać przy herbacie o drugiej w nocy. Kocha mądrze, cierpliwie i z ogromnym szacunkiem do ludzkich słabości.',
        m: 'Ma w sobie dojrzałe ciepło kogoś, przed kim nie trzeba niczego udawać. Przy nim opadają maski, zwalnia oddech i nagle okazuje się, że o najtrudniejszych rzeczach można porozmawiać przy herbacie o drugiej w nocy. Kocha mądrze, cierpliwie i z ogromnym szacunkiem do ludzkich słabości.'
      },
      shadowHabit: 'Zbyt często bierze na siebie ciężar cudzych nastrojów, zapominając o własnych potrzebach.'
    },
    {
      id: 'last_quarter',
      name: 'Trzecia Kwadra',
      enName: 'Last Quarter',
      angleRange: [270, 315],
      icon: '◐',
      archetype: 'Wierność Bez Złudzeń',
      loveStyle: {
        f: 'Nie kupisz jej tanim komplementem ani teatralnym gestem. Ceni ludzi prawdziwych, ma świetny, nieco ironiczny zmysł obserwacji i daje w związku rzadkie poczucie solidności. Jeśli wpuści Cię do swojego świata, możesz na niej polegać w każdej życiowej zawierusze — pod warunkiem, że zostawisz jej przestrzeń na własny oddech.',
        m: 'Nie kupisz go tanim komplementem ani teatralnym gestem. Ceni ludzi prawdziwych, ma świetny, nieco ironiczny zmysł obserwacji i daje w związku rzadkie poczucie solidności. Jeśli wpuści Cię do swojego świata, możesz na nim polegać w każdej życiowej zawierusze — pod warunkiem, że zostawisz mu przestrzeń na własny oddech.'
      },
      shadowHabit: 'Gdy poczuje się zraniony lub przyparty do muru, w ułamku sekundy włącza chłodny, rzeczowy ton.'
    },
    {
      id: 'waning_crescent',
      name: 'Ubywający Sierp (Balsamiczny)',
      enName: 'Waning Crescent',
      angleRange: [315, 360],
      icon: '☾',
      archetype: 'Pamięć Podskórna',
      loveStyle: {
        f: 'Wyczuwa nastrój w mieszkaniu już od pierwszych sekund po powrocie do domu. Nie potrzebuje wielu słów ani wielkich wyjść — najbliżej czuje się wtedy, gdy możecie być obok siebie w spokoju i wiedzieć, że żadne z Was nie musi grać żadnej roli.',
        m: 'Wyczuwa nastrój w mieszkaniu już od pierwszych sekund po powrocie do domu. Nie potrzebuje wielu słów ani wielkich wyjść — najbliżej czuje się wtedy, gdy możecie być obok siebie w spokoju i wiedzieć, że żadne z Was nie musi grać żadnej roli.'
      },
      shadowHabit: 'Łatwo ulega przebodźcowaniu hałasem i cudzymi emocjami.'
    }
  ],
  composites: {
    yin_yang_full: {
      title: 'Zwierciadlane Dopełnienie Pełni (Układ Yin–Yang)',
      badge: 'Pełne Domknięcie Tarczy',
      summary: 'Wasze Księżyce z nocy narodzin oświetlają przeciwległe strony tarczy. Kiedy nakładacie je na siebie, światło jednej osoby pada dokładnie w to miejsce, które u drugiej pozostawało w cieniu — domykając krąg do pełnego blasku.',
      dynamic: 'W prawdziwym życiu oznacza to więź ludzi, którzy nie muszą być swoimi kopiami, żeby stworzyć całość. Kiedy jedno z Was traci grunt pod nogami i panikuje, drugie zachowuje zimną krew; kiedy jedno zamyka się w milczeniu, drugie potrafi rozładować atmosferę jednym zdaniem w kuchni. Przyciągacie się właśnie dlatego, że każde z Was ma w sobie ten brakujący kawałek odwagi albo spokoju, którego drugiemu czasem brakuje.',
      advice: 'Nie próbujcie przerabiać partnera na swoją modłę. To, co czasem irytuje Was jako „zupełnie inne podejście do życia”, jest dokładnie tym samym mechanizmem, który ratuje Wasz związek, gdy robi się ciężko.'
    },
    twin_phase: {
      title: 'Bliźniaczy Rezonans Nocy (Wspólna Faza)',
      badge: 'Jednakowy Rytm Krwi',
      summary: 'Przyszliście na świat pod niemal identycznym kątem oświetlenia Księżyca. Wasze tarcze nakładają się na siebie jak dwie dłonie, wzmacniając dokładnie ten sam fragment światła i chroniąc tę samą strefę cienia.',
      dynamic: 'Między Wami działa ciche porozumienie ludzi ulepionych z tej samej gliny. Nie musicie sobie tłumaczyć, dlaczego po trudnym tygodniu nie macie ochoty nikogo oglądać albo dlaczego nagle o północy chcecie wyjechać za miasto. Daje to rzadkie w związkach poczucie głębokiej ulgi — przy tej drugiej osobie wreszcie nie czujesz się „zbyt jakiś” ani niezrozumiany.',
      advice: 'Ponieważ macie te same czułe punkty i podobne odruchy obronne, w chwilach kryzysu możecie oboje jednocześnie wycofać się w chłód albo oboje dolać oliwy do ognia. Warto wcześniej wiedzieć, kto pierwszy wyciąga rękę, gdy emocje biorą górę.'
    },
    axis_new_full: {
      title: 'Magnetyczna Oś Nowiu i Pełni (Światło w Objęciach Ciszy)',
      badge: 'Przyciąganie Biegunów',
      summary: 'Jedno z Was urodziło się w ciemności Nowiu (lub bardzo cienkiego sierpa), a drugie w pełnym, rozświetlonym blasku tarczy. Po nałożeniu Waszych Księżyców nocny spokój jednej osoby zostaje całkowicie otulony światłem drugiej.',
      dynamic: 'To spotkanie żywiołu, który wszystko widać na dłoni, z kimś, kto chowa swoje najgłębsze skarby pod powierzchnią. Osoba „pełniowa” wnosi do domu temperaturę, śmiech, intensywność i potrzebę mówienia o wszystkim wprost, podczas gdy osoba „nowiowa” daje głębokie uziemienie i azyl, w którym można wreszcie odpocząć od zgiełku świata.',
      advice: 'Ten układ wymaga wzajemnej delikatności: strona bardziej ekspresyjna nie powinna traktować ciszy partnera jako obojętności, a strona wyciszona nie może gasić emocji drugiej połówki chłodnym dystansem.'
    },
    quarter_bridge: {
      title: 'Most Kwadr (Przymierze Czynu i Czułości)',
      badge: 'Siła Wspólnego Kroku',
      summary: 'Wasze tarcze łączą różne etapy drogi Księżyca — od rosnącego sierpa po dojrzałe światło fazy ubywającej. Razem tworzą gęste, mocne jądro blasku w samym środku wspólnego kręgu.',
      dynamic: 'Jesteście parą, która sprawdza się nie tylko na zdjęciach z wakacji, ale przede wszystkim wtedy, gdy trzeba wspólnie przejść przez prawdziwe życie. Jedno z Was wnosi impuls, odwagę do zmian i świeże powietrze, a drugie — cierpliwość, wyczucie momentu i umiejętność zadbania o domowe ciepło. Obok siebie stajecie się po prostu silniejsi niż w pojedynkę.',
      advice: 'W codziennym biegu łatwo wpaść w pułapkę załatwiania spraw, rachunków i obowiązków. Pilnujcie, żeby pośród wspólnych planów zawsze zostało miejsce na zwykłą, bezinteresowną czułość.'
    },
    double_luminance: {
      title: 'Podwójna Korona Blasku (Spotkanie Dwóch Pełni)',
      badge: 'Wysoka Temperatura Uczuć',
      summary: 'Oboje urodziliście się pod mocno rozświetloną tarczą Księżyca. Nałożone na siebie fazy wypełniają niemal cały okrąg gęstym, jasnym światłem, zostawiając bardzo niewiele miejsca na cień.',
      dynamic: 'W Waszej relacji nic nie dzieje się letnio. Jeśli kochacie, to całą szerokością serca; jeśli się spieracie, to powietrze w pokoju aż gęstnieje. Jest w tym ogromna uczciwość — nie umiecie długo udawać, że nic się nie stało, ani żyć obok siebie jak lokatorzy. Chcecie od siebie prawdy, obecności i pełnego zaangażowania.',
      advice: 'Nawet najbliżsi sobie ludzie potrzebują czasem zamknąć drzwi i pobyć godzinę w samotności. Dajcie sobie prawo do gorszego dnia i chwili ciszy, bez natychmiastowego pytania, czy coś się między Wami psuje.'
    },
    crescent_sanctuary: {
      title: 'Przymierze Półcienia (Dwa Sierpy Nocy)',
      badge: 'Intymność Za Zamkniętymi Drzwiami',
      summary: 'Oba Wasze urodzeniowe Księżyce to smukłe, subtelne sierpy wyłaniające się z cienia. Połączone razem tworzą delikatny, świetlisty łuk chroniący spokojne, prywatne wnętrze.',
      dynamic: 'Nie jesteście parą na pokaz i nie potrzebujecie udowadniać światu, jak bardzo się kochacie. Najlepsze rzeczy między Wami dzieją się wtedy, gdy zamykacie drzwi od środka: w półsłówkach, wspólnym poczuciu humoru, dotknięciu dłoni w kuchni i umiejętności czytania swoich myśli bez jednego słowa.',
      advice: 'Wasz wspólny świat bywa tak bezpieczny i wygodny, że łatwo odciąć się w nim od reszty życia. Od czasu do czasu zróbcie razem coś nowego, co wyrwie Was z dobrze znanej rutyny.'
    }
  },
  moonSigns: {
    'Baran': {
      need: {
        f: 'Potrzebuje w relacji bezpośredniości, energii i partnera, który potrafi stanąć z nią twarzą w twarz bez owijania w bawełnę.',
        m: 'Potrzebuje w relacji bezpośredniości, energii i partnerki, która potrafi stanąć z nim twarzą w twarz bez owijania w bawełnę.'
      }
    },
    'Byk': {
      need: {
        f: 'Kocha zmysłowy spokój, powolne poranki, pyszne jedzenie i poczucie, że w domu nic jej nie zagraża.',
        m: 'Kocha zmysłowy spokój, powolne poranki, pyszne jedzenie i poczucie, że w domu nic mu nie zagraża.'
      }
    },
    'Bliźnięta': {
      need: {
        f: 'Karmi się rozmową, humorem i wspólnym odkrywaniem świata — musi mieć z kim przegadać pół nocy.',
        m: 'Karmi się rozmową, humorem i wspólnym odkrywaniem świata — musi mieć z kim przegadać pół nocy.'
      }
    },
    'Rak': {
      need: {
        f: 'Szuka czułości, prawdziwego azylu przed światem i pewności, że pamiętasz o Waszych wspólnych chwilach.',
        m: 'Szuka czułości, prawdziwego azylu przed światem i pewności, że pamiętasz o Waszych wspólnych chwilach.'
      }
    },
    'Lew': {
      need: {
        f: 'Potrzebuje czuć się podziwiana i traktowana wyjątkowo — pragnie dumy z partnera i wzajemnego zachwytu.',
        m: 'Potrzebuje czuć się podziwiany i traktowany wyjątkowo — pragnie dumy z partnerki i wzajemnego zachwytu.'
      }
    },
    'Panna': {
      need: {
        f: 'Docenia dbałość, dotrzymywanie słowa i to, gdy ktoś zdejmuje z jej barków codzienny chaos.',
        m: 'Docenia dbałość, dotrzymywanie słowa i to, gdy ktoś zdejmuje z jego barków codzienny chaos.'
      }
    },
    'Waga': {
      need: {
        f: 'Pragnie harmonii, pięknej oprawy, wzajemnego szacunku i rozmów bez podnoszenia głosu.',
        m: 'Pragnie harmonii, pięknej oprawy, wzajemnego szacunku i rozmów bez podnoszenia głosu.'
      }
    },
    'Skorpion': {
      need: {
        f: 'Szuka bezgranicznej lojalności, głębokiego magnetyzmu i prawdy bez jakichkolwiek masek.',
        m: 'Szuka bezgranicznej lojalności, głębokiego magnetyzmu i prawdy bez jakichkolwiek masek.'
      }
    },
    'Strzelec': {
      need: {
        f: 'Wymaga przestrzeni, wspólnego śmiechu do utraty tchu i planów na kolejne przygody.',
        m: 'Wymaga przestrzeni, wspólnego śmiechu do utraty tchu i planów na kolejne przygody.'
      }
    },
    'Koziorożec': {
      need: {
        f: 'Ceni niezawodność, powściągliwość i partnera, na którym można polegać w każdej sytuacji.',
        m: 'Ceni niezawodność, powściągliwość i partnerkę, na której można polegać w każdej sytuacji.'
      }
    },
    'Wodnik': {
      need: {
        f: 'Pragnie intelektualnej więzi, wolności bycia sobą i partnerstwa opartego na szczerej przyjaźni.',
        m: 'Pragnie intelektualnej więzi, wolności bycia sobą i partnerstwa opartego na szczerej przyjaźni.'
      }
    },
    'Ryby': {
      need: {
        f: 'Potrzebuje głębokiego azylu, miękkości, empatii i więzi, w której nie trzeba niczego udowadniać.',
        m: 'Potrzebuje głębokiego azylu, miękkości, empatii i więzi, w której nie trzeba niczego udowadniać.'
      }
    }
  }
};
