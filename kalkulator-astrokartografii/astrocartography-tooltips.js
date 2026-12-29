/**
 * NEOROMANTYCZNY — POPUPY DEFINICJI TRYBÓW PODSTAWOWYCH I ZAAWANSOWANYCH
 * Po najechaniu na przyciski filtrów, widoków, skórek globusa oraz trybów zaawansowanych
 * wyświetla czytelny dymek Midnight Luxe wyjaśniający działanie danego trybu.
 */
(function () {
  const MODE_DEFS_BY_ID = {
    acgParansToggleBtn: {
      title: 'Parany (Przecięcia szerokościowe)',
      meta: 'Poziome równoleżniki • orbis ±1.0° (~111 km)',
      color: '#E5C384',
      desc: 'Wskazują pasy szerokości geograficznej, na których dwie planety jednocześnie stoją na osiach (MC/IC/AC/DC) w chwili urodzenia. Działają na całym obwodzie równoleżnika — niezależnie od odległości od głównych linii pionowych.'
    },
    acgLocalSpaceToggleBtn: {
      title: 'Local Space (Linie azymutalne)',
      meta: 'Kierunki świata (N/NE/E/SE/S/SW/W/NW) • start: miejsce urodzenia',
      color: '#FDE68A',
      desc: 'Wyprowadza z Twojego miasta urodzenia promienie kompasowe (koła wielkie) dla każdej planety. Świetnie sprawdza się do krótkich wyjazdów weekendowych oraz aranżacji mieszkania (feng shui).'
    },
    acgAspectLinesBtn: {
      title: 'Linie aspektów do osi MC',
      meta: '△ Trygony (120°) • □ Kwadratury (90°)',
      color: '#34D399',
      desc: 'Pokazuje południki, na których planeta tworzy harmonijny trygon (łatwy przepływ, wsparcie) lub dynamiczną kwadraturę (wyzwanie, intensywny rozwój) do osi kariery i statusu (MC). Klikaj, aby zmieniać tryb.'
    },
    acgExtrasToggleBtn: {
      title: 'Węzeł Płn., Chiron i Lilith',
      meta: 'Obiekty karmiczne i psychologiczne',
      color: '#2DD4BF',
      desc: 'Dodaje na globus linie „miejsc przeznaczenia”: Węzeł Północny (kierunek wzrostu i misji), Chiron (uzdrawianie i wrażliwa mądrość) oraz Lilith (autentyczność i magnetyczna niezależność).'
    }
  };

  const MODE_DEFS_BY_SELECTOR = [
    ['[data-filter="all"]', {
      title: 'Wszystkie osie mocy',
      meta: 'Kompletna siatka • 10 planet × 4 osie (MC/IC/AC/DC)',
      color: '#E5C384',
      desc: 'Wyświetla pełny rzut Twojego horoskopu urodzeniowego na Ziemię. Linie ciągłe to osie zewnętrzne (MC – kariera, AC – wizerunek), przerywane to osie wewnętrzne (IC – dom, DC – relacje).'
    }],
    ['[data-filter="love"]', {
      title: 'Filtr: Miłość & Dom',
      meta: 'Wenus • Księżyc • Słońce',
      color: '#F472B6',
      desc: 'Izoluje linie odpowiedzialne za zakochiwanie się, magnetyzm cielesny, małżeństwo (DC), osobisty urok (AC) oraz spokojny dom i regenerację układu nerwowego (IC).'
    }],
    ['[data-filter="wealth"]', {
      title: 'Filtr: Kariera & Pieniądze',
      meta: 'Jowisz • Słońce • Merkury • Wenus',
      color: '#34D399',
      desc: 'Pokazuje wektory sukcesu finansowego, awansu, biznesu i rozpoznawalności. Kluczowe są pionowe południki MC (szczyt 10. domu) oraz łuki AC (osobista inicjatywa i rozmach).'
    }],
    ['[data-filter="shadow"]', {
      title: 'Filtr: Strefy Cienia',
      meta: 'Saturn • Pluton • Mars • Uran',
      color: '#FB7185',
      desc: 'Wyróżnia miejsca podwyższonego tarcia, testów cierpliwości, głębokich kryzysów i nieprzewidywalnych zmian. Dobre na świadomy przełom — niezalecane na beztroski wypoczynek.'
    }],
    ['[data-viewmode="2d"]', {
      title: 'Widok: Mapa 2D',
      meta: 'Płaski atlas wektorowy z zoomem',
      color: '#E5C384',
      desc: 'Klasyczna projekcja kartograficzna z szybkim przybliżaniem (scroll / przyciski +/−) oraz łatwym porównywaniem odległości na dużych obszarach.'
    }],
    ['[data-viewmode="3d"]', {
      title: 'Widok: Globus 3D',
      meta: 'Natural Earth TopoJSON • bez zniekształceń biegunowych',
      color: '#34D399',
      desc: 'Interaktywna kula ziemska pokazująca prawdziwe odległości sferyczne i krzywiznę linii AC/DC. Kliknij dowolne miasto na globusie, aby wygenerować horoskop relokacyjny.'
    }],
    ['[data-region="world"]', {
      title: 'Zakres: Świat',
      meta: 'Pełny obraz wszystkich kontynentów',
      color: '#E5C384',
      desc: 'Pokazuje globalny układ wszystkich linii i ponad 150 miast na wszystkich kontynentach.'
    }],
    ['[data-region="europe"]', {
      title: 'Zakres: Europa',
      meta: 'Powiększenie Europy i Morza Śródziemnego',
      color: '#E5C384',
      desc: 'Przybliża mapę 2D i obraca Globus 3D na Polskę, Europę Zachodnią, Bałkany i basen Morza Śródziemnego.'
    }],
    ['[data-region="namerica"]', {
      title: 'Zakres: Ameryka Północna',
      meta: 'USA • Kanada • Meksyk • Karaiby',
      color: '#E5C384',
      desc: 'Fokusuje widok mapy i globusa na Nowy Jork, Kalifornię, Florydę, Kanadę i Meksyk.'
    }],
    ['[data-region="samerica"]', {
      title: 'Zakres: Ameryka Południowa',
      meta: 'Brazylia • Argentyna • Chile • Andy',
      color: '#E5C384',
      desc: 'Fokusuje widok na Buenos Aires, Rio de Janeiro, Santiago, Bogotę, Limę i Peru.'
    }],
    ['[data-region="africa"]', {
      title: 'Zakres: Afryka & Bliski Wschód',
      meta: 'Maroko • Kenia • RPA • Dubaj • Egipt',
      color: '#E5C384',
      desc: 'Fokusuje mapę i globus na Afrykę Północną, Subsaharyjską, RPA oraz Zatokę Perską.'
    }],
    ['[data-region="asia"]', {
      title: 'Zakres: Azja',
      meta: 'Japonia • Tajlandia • Bali • Indie • Chiny',
      color: '#E5C384',
      desc: 'Fokusuje widok na Tokio, Seul, Singapur, Bangkok, Bali, Indie i Azję Środkową.'
    }],
    ['[data-region="oceania"]', {
      title: 'Zakres: Australia & Oceania',
      meta: 'Sydney • Melbourne • Nowa Zelandia • Pacyfik',
      color: '#E5C384',
      desc: 'Fokusuje mapę i globus na Australię, Nową Zelandię, Fidżi i wyspy Pacyfiku.'
    }],
    ['#acgGlobeRotateBtn', {
      title: 'Powolne Wirowanie Globusa',
      meta: 'Włącz / Wyłącz automatyczny obrót 3D',
      color: '#34D399',
      desc: 'Włącza lub zatrzymuje powolny obrót kuli ziemskiej. Obrót zatrzymuje się też automatycznie po chwyceniu globusa myszką.'
    }],
    ['[data-globe-skin="obsidian"]', {
      title: 'Skórka: Obsydian (FREE)',
      meta: 'Midnight Luxe • głębokie szafirowe wody',
      color: '#60A5FA',
      desc: 'Domyślny motyw wieczorowy o wysokim kontraście, z morskimi prądami i błękitną poświatą prawdziwych linii brzegowych.'
    }],
    ['[data-globe-skin="antique"]', {
      title: 'Skórka: Antyczna Mapa (PRO)',
      meta: 'Pergamin kartograficzny',
      color: '#E5C384',
      desc: 'Stylizowany pergamin z liniami loksodromy inspirowany zabytkowymi atlasami żeglarskimi.'
    }],
    ['[data-globe-skin="ivory"]', {
      title: 'Skórka: Ivory Atlas (PRO)',
      meta: 'Jasna elegancja Quiet Luxury',
      color: '#E8D399',
      desc: 'Kremowo-złota mapa dzienna stworzona pod estetykę drukowanych atlasów i screenów PDF.'
    }],
    ['[data-globe-skin="blueprint"]', {
      title: 'Skórka: Cyjanotypia (PRO)',
      meta: 'Techniczny plan architektoniczny',
      color: '#38BDF8',
      desc: 'Chłodny błękit inżynieryjny z ostrymi białymi liniami brzegowymi i siatką pomiarową.'
    }]
  ];

  function ensureTip() {
    let tip = document.getElementById('acgModeTooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'acgModeTooltip';
      tip.style.cssText = 'position:fixed;z-index:100000;pointer-events:none;display:none;max-width:290px;padding:0.7rem 0.9rem;border-radius:0.8rem;background:rgba(10,12,20,0.96);border:1px solid rgba(201,169,110,0.52);box-shadow:0 16px 38px rgba(0,0,0,0.68);backdrop-filter:blur(10px);font-family:Inter,sans-serif;font-size:0.77rem;line-height:1.48;color:#FAF8F5;';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function showTip(def, ev) {
    const tip = ensureTip();
    tip.innerHTML = `<div style="font-family:'Playfair Display',Georgia,serif;font-size:0.94rem;color:${def.color};font-weight:600;margin-bottom:0.16rem;">${def.title}</div>
      <div style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:rgba(229,195,132,0.84);margin-bottom:0.28rem;">${def.meta}</div>
      <div style="color:rgba(250,248,245,0.88);">${def.desc}</div>`;
    tip.style.display = 'block';
    const x = Math.min(window.innerWidth - 310, Math.max(10, ev.clientX + 14));
    const y = Math.min(window.innerHeight - 155, Math.max(10, ev.clientY + 14));
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  function hideTip() {
    const tip = document.getElementById('acgModeTooltip');
    if (tip) tip.style.display = 'none';
  }

  function bindEl(el, def) {
    if (!el || el.dataset.modeTipBound) return;
    el.dataset.modeTipBound = '1';
    el.addEventListener('pointerenter', ev => showTip(def, ev));
    el.addEventListener('pointermove', ev => showTip(def, ev));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('blur', hideTip);
  }

  function bindAll() {
    Object.keys(MODE_DEFS_BY_ID).forEach(id => bindEl(document.getElementById(id), MODE_DEFS_BY_ID[id]));
    MODE_DEFS_BY_SELECTOR.forEach(([sel, def]) => {
      document.querySelectorAll(sel).forEach(el => bindEl(el, def));
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindAll);
  else bindAll();
})();
