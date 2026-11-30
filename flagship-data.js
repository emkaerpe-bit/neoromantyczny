(function (w) {
  'use strict';

  const ESSAYS = [
    {
      cat: 'relacje', catLabel: 'Synastria & Relacje', icon: 'neo-heart-union', time: '6 min',
      title: 'Chemia czy toksyczność? Jak czytać horoskop porównawczy',
      excerpt: 'Różnica między magnetycznym przyciąganiem Wenus i Marsa a układem, w którym jedno z Was ciągle chodzi po cienkim lodzie.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop',
      href: '/blog/chemia-czy-toksycznosc-synastria-partnerska'
    },
    {
      cat: 'prezenty', catLabel: 'Sztuka Obdarowywania', icon: 'neo-rose-gift', time: '5 min',
      title: 'Kiedy podarunek staje się cichą kłótnią przy stole',
      excerpt: 'Psychologia niewerbalnego rachunku w związku oraz trzy błędy prezentowe, które podświadomie czytamy jako obojętność.',
      image: '/blog/images/cicha-klotnia-hero.png',
      href: '/blog/kiedy-podarunek-staje-sie-cicha-klotnia'
    },
    {
      cat: 'saturn', catLabel: 'Cykle & Saturn', icon: 'neo-saturn-ring', time: '7 min',
      title: 'Powrót Saturna w wieku 28–30 lat: dlaczego stare życie pęka',
      excerpt: 'Trzy fale tranzytu Chronosa weryfikują kontrakty, zawody i związki zbudowane wyłącznie na cudzych oczekiwaniach.',
      image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1400&auto=format&fit=crop',
      href: '/blog/powrot-saturna-wiek-28-30-lat-jak-przetrwac'
    },
    {
      cat: 'saturn', catLabel: 'Cykle & Saturn', icon: 'neo-temple-pillars', time: '7 min',
      title: 'Drzewo Dyspozytorów i ostateczny władca horoskopu',
      excerpt: 'Która planeta stoi na szczycie łańcucha dowodzenia w Twoim kosmogramie i dyktuje sposób, w jaki bronisz się przed stratą.',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1400&auto=format&fit=crop',
      href: '/blog/drzewo-dyspozytorow-ostateczny-wladca-horoskopu'
    },
    {
      cat: 'relacje', catLabel: 'Synastria & Relacje', icon: 'neo-crystal-orb', time: '5 min',
      title: 'Wielka Trójka w związku: Słońce, Księżyc i Ascendent par',
      excerpt: 'Dlaczego sam znak zodiaku nie wyjaśnia połowy spięć w codzienności i jak czytać emocjonalne zaplecze Księżyca.',
      image: '/blog/images/wielka-trojka.png',
      href: '/blog/wielka-trojka-w-zwiazku'
    },
    {
      cat: 'prezenty', catLabel: 'Sztuka Obdarowywania', icon: 'neo-gift-luxe', time: '5 min',
      title: 'Dlaczego on nienawidzi niespodzianek? Męska psychologia',
      excerpt: 'O potrzebie kontroli, reakcjach żywiołów i sposobie wręczania prezentu bez wywoływania chłodnego dystansu.',
      image: '/blog/images/dlaczego-on-nienawidzi-niespodzianek-hero.png',
      href: '/blog/dlaczego-on-nienawidzi-niespodzianek'
    }
  ];

  const ZODIAC_SIGNS = [
    { id: 'baran', name: 'Baran', dates: '21.03–19.04', element: 'ogien', elementLabel: 'Ogień', elIcon: 'neo-el-fire', hook: 'Adrenalina, bezpośredni impuls i przedmioty o wyraźnej krawędzi.', href: '/blog/prezent-dla-barana-co-kupic' },
    { id: 'byk', name: 'Byk', dates: '20.04–20.05', element: 'ziemia', elementLabel: 'Ziemia', elIcon: 'neo-el-earth', hook: 'Szlachetny ciężar tkaniny, zapach skóry i zero plastikowych kompromisów.', href: '/blog/prezent-dla-byka-jak-trafic-w-gust' },
    { id: 'bliznieta', name: 'Bliźnięta', dates: '21.05–20.06', element: 'powietrze', elementLabel: 'Powietrze', elIcon: 'neo-el-air', hook: 'Głód rozmowy, inteligentne detale i ruch zamiast ciężkich bibelotów.', href: '/blog/prezent-dla-blizniat-co-kupic' },
    { id: 'rak', name: 'Rak', dates: '21.06–22.07', element: 'woda', elementLabel: 'Woda', elIcon: 'neo-el-water', hook: 'Pamięć zapisana w przedmiocie, miękkie światło wieczoru i intymny gest.', href: '/blog/prezent-dla-raka-co-kupic' },
    { id: 'lew', name: 'Lew', dates: '23.07–22.08', element: 'ogien', elementLabel: 'Ogień', elIcon: 'neo-el-fire', hook: 'Królewska oprawa, szlachetne złoto i wyraziste uznanie bez taniej przesady.', href: '/blog/prezent-dla-lwa-co-kupic' },
    { id: 'panna', name: 'Panna', dates: '23.08–22.09', element: 'ziemia', elementLabel: 'Ziemia', elIcon: 'neo-el-earth', hook: 'Czysty skład, dyskretna ergonomia i przedmiot, który porządkuje codzienność.', href: '/blog/prezent-dla-panny-co-kupic' },
    { id: 'waga', name: 'Waga', dates: '23.09–22.10', element: 'powietrze', elementLabel: 'Powietrze', elIcon: 'neo-el-air', hook: 'Proporcja, niszowy flakon i estetyka zaprojektowana z wyczuciem symetrii.', href: '/blog/prezent-dla-wagi-co-kupic' },
    { id: 'skorpion', name: 'Skorpion', dates: '23.10–21.11', element: 'woda', elementLabel: 'Woda', elIcon: 'neo-el-water', hook: 'Kadzidłowy mrok, czerń licowej skóry i upominek przeznaczony tylko dla dwojga.', href: '/blog/prezent-dla-skorpiona-co-kupic' },
    { id: 'strzelec', name: 'Strzelec', dates: '22.11–21.12', element: 'ogien', elementLabel: 'Ogień', elIcon: 'neo-el-fire', hook: 'Szeroki horyzont, wyprawa w nieznane i książka otwierająca nową mapę.', href: '/blog/prezent-dla-strzelca-co-kupic' },
    { id: 'koziorozec', name: 'Koziorożec', dates: '22.12–19.01', element: 'ziemia', elementLabel: 'Ziemia', elIcon: 'neo-el-earth', hook: 'Rzemiosło na dekady, stalówka wiecznego pióra i bezlitosna próba jakości.', href: '/blog/prezent-dla-koziorozca-jak-przetrwac-bezlitosny-audyt' },
    { id: 'wodnik', name: 'Wodnik', dates: '20.01–18.02', element: 'powietrze', elementLabel: 'Powietrze', elIcon: 'neo-el-air', hook: 'Nieszablonowa forma, awangardowy design i przedmiot spoza głównego nurtu.', href: '/blog/prezent-dla-wodnika-jak-obdarowac-kogos-kto-zameldowal-sie-w-xxii-wieku' },
    { id: 'ryby', name: 'Ryby', dates: '19.02–20.03', element: 'woda', elementLabel: 'Woda', elIcon: 'neo-el-water', hook: 'Poezja, analogowy dźwięk i kojący rytuał wyciszenia po głośnym dniu.', href: '/blog/prezent-dla-ryb-jak-obdarowac-kogos-kto-operuje-w-zupelnie-innej-gestosci' }
  ];

  w.NEO_FLAGSHIP_DATA = { ESSAYS, ZODIAC_SIGNS };
})(window);
