/* === SYNASTRIA V5 — DEFINICJE HOVER WSZYSTKICH ELEMENTÓW NA KOŁACH === */
(function () {
  'use strict';
  const esc = (x) => String(x || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const SIGNS_DEF = [
    ['Baran', 'Ogień • Kardynalny • Mars', 'Bezpośredni start, odwaga inicjatywy i szczerość bez owijania w bawełnę.'],
    ['Byk', 'Ziemia • Stały • Wenus', 'Zmysłowa stałość, potrzeba spokoju, dotyku i namacalnej wierności.'],
    ['Bliźnięta', 'Powietrze • Zmienny • Merkury', 'Bystra rozmowa, lekkość kontaktu, humor i ciekawość drugiej osoby.'],
    ['Rak', 'Woda • Kardynalny • Księżyc', 'Czuła pamięć emocji, potrzeba bezpiecznego domu i lojalnej opieki.'],
    ['Lew', 'Ogień • Stały • Słońce', 'Wyraźna obecność, ciepło serca, hojny gest i duma z partnera.'],
    ['Panna', 'Ziemia • Zmienny • Merkury', 'Uważność na detal, dyskretna troska i porządkowanie codzienności.'],
    ['Waga', 'Powietrze • Kardynalny • Wenus', 'Takt, poczucie proporcji, dyplomacja i szukanie równego dialogu.'],
    ['Skorpion', 'Woda • Stały • Pluton/Mars', 'Głęboka lojalność, bezkompromisowa prawda i silny magnetyzm.'],
    ['Strzelec', 'Ogień • Zmienny • Jowisz', 'Szeroki horyzont, humor, potrzeba swobody i wspólnej drogi.'],
    ['Koziorożec', 'Ziemia • Kardynalny • Saturn', 'Powaga obietnicy, konsekwencja w działaniu i trwały fundament.'],
    ['Wodnik', 'Powietrze • Stały • Uran/Saturn', 'Niezależność myśli, przyjaźń w związku i szacunek do odrębności.'],
    ['Ryby', 'Woda • Zmienny • Neptun/Jowisz', 'Empatia, miękkość serca, wyczucie nastroju i intuicyjna bliskość.']
  ];

  const PLANETS_DEF = {
    sun: 'Rdzeń tożsamości, kierunek wyborów i życiowy napęd. W relacji pokazuje, z czego chcesz być dumny i co dodaje Ci sił.',
    moon: 'Sfera emocji, domowe odruchy i sposób kojenia stresu. W synastrii decyduje o poczuciu bezpieczeństwa pod jednym dachem.',
    mercury: 'Styl myślenia, rozmowy i prowadzenia sporu. Określa, jak szybko łapiecie wspólny język i czy milczenie boli.',
    venus: 'Język czułości, estetyki, gustu i przyciągania. Pokazuje, jak okazujesz miłość i co topi chłód.',
    mars: 'Inicjatywa, pożądanie fizyczne i sposób wyrażania złości. Wyznacza tempo działania oraz temperaturę kłótni.',
    jupiter: 'Rozmach, zaufanie, optymizm i wspólny rozwój. Poszerza perspektywę oraz dodaje parze hojności.',
    saturn: 'Granice, obowiązek, słowność i próba czasu. Działa jak klej trwałości albo sprawdzian dojrzałości.',
    uranus: 'Potrzeba wolności, zmiany i autentyczności. Wyrywa związek ze schematu i rutyny.',
    neptune: 'Wrażliwość, ideał, wyobraźnia i empatia. Daje poczucie magii, ale ostrzega przed iluzjami.',
    pluto: 'Głębia, intensywność, prawda i przemiana. Obnaża ukryte lęki o kontrolę oraz buduje absolutne zaufanie.',
    node: 'Kierunek wzrostu i lekcje dojrzewania. W synastrii pokazuje, w którą stronę relacja pomaga rosnąć.'
  };

  const HOUSES_DEF = [
    ['I Dom', 'Tożsamość i pierwsze wrażenie', 'Sposób wchodzenia w świat, wygląd i aura wywierana na partnera od pierwszej chwili.'],
    ['II Dom', 'Zasoby i poczucie wartości', 'Pieniądze, bezpieczeństwo materialne, zmysłowa wygoda oraz to, jak cenisz siebie.'],
    ['III Dom', 'Rozmowa i codzienny kontakt', 'Styl komunikacji, wiadomości, poczucie humoru i najbliższe otoczenie.'],
    ['IV Dom', 'Dom i korzenie emocjonalne', 'Prywatny azyl, wspomnienia rodzinne i fundament poczucia bycia u siebie.'],
    ['V Dom', 'Romans, radość i namiętność', 'Randki, twórcza lekkość, flirt, dzieci oraz czysta radość z bycia razem.'],
    ['VI Dom', 'Rutyna, praca i nawyki', 'Codzienny podział obowiązków, troska o zdrowie i praktyczne wsparcie w tygodniu.'],
    ['VII Dom', 'Partnerstwo i umowy', 'Zwierciadło relacji, trwałe zobowiązania, oczekiwania wobec partnera i styl współpracy.'],
    ['VIII Dom', 'Intymność i zaufanie', 'Głębokie zbliżenie, wspólne finanse, sfera tabu i psychiczna transformacja.'],
    ['IX Dom', 'Światopogląd i horyzont', 'Podróże, nauka, wartości życiowe i wspólna wiara w sens kierunku.', ],
    ['X Dom', 'Kariera i wizerunek', 'Ambicje, pozycja zawodowa i to, jak wspieracie swoje cele przed światem.'],
    ['XI Dom', 'Przyjaźń i wizje', 'Krąg znajomych, wspólne marzenia oraz braterstwo na równych zasadach.'],
    ['XII Dom', 'Podświadomość i cisza', 'Skryte tęsknoty, intuicyjna więź, sny i sfery wymagające dyskrecji.']
  ];

  const AXES_DEF = {
    AC: ['Ascendent (AC)', 'Punkt wschodu — pierwsze wrażenie, naturalny sposób wchodzenia w kontakt i życiowy styl.'],
    DC: ['Descendent (DC)', 'Próg 7. Domu — archetyp poszukiwanego partnera oraz cechy, które przyciągasz i odbijasz w relacji.'],
    MC: ['Medium Coeli (MC)', 'Zenit horoskopu — kierunek zawodowy, status i publiczny obraz Twojej drogi.'],
    IC: ['Imum Coeli (IC)', 'Dno nieba — prywatne korzenie, najgłębsza strefa domu i emocjonalny fundament.']
  };

  const ASPECTS_DEF = {
    conj: 'Koniunkcja (0°): silne zjednoczenie dwóch funkcji. Energia działa razem, wzmacniając się bez dystansu.',
    sext: 'Sekstyl (60°): harmonijna szansa i łatwy przepływ. Wymaga drobnego kroku, ale szybko procentuje porozumieniem.',
    sq: 'Kwadratura (90°): dynamiczne tarcie i zderzenie potrzeb. Budzi emocje oraz motywuje do świadomego wypracowania zasad.',
    tri: 'Trygon (120°): naturalna zgodność rytmu i wzajemne wsparcie. Przynosi lekkość, ulgę i poczucie dopasowania.',
    quinc: 'Kwinkunks (150°): zderzenie dwóch różnych nawyków i stylów działania. Wymaga świadomych korekt w codziennej rutynie.',
    opp: 'Opozycja (180°): biegunowe lustro i silne przyciąganie przeciwieństw. Uczy równowagi między własną a cudzą stroną.'
  };

  function bindWheelTooltips(root) {
    root.querySelectorAll('.v5-wheel-stage').forEach((stage) => {
      const tip = stage.querySelector('.v5-wheel-tooltip');
      const barId = stage.getAttribute('data-bar');
      const bar = barId ? document.getElementById(barId) : null;
      if (!tip) return;
      const defaultTxt = bar ? bar.textContent : '';

      const show = (hit, ev) => {
        const title = hit.getAttribute('data-wtitle') || '';
        const meta = hit.getAttribute('data-wmeta') || '';
        const desc = hit.getAttribute('data-wdesc') || '';
        const col = hit.getAttribute('data-wcol') || '#E8D399';
        tip.innerHTML = `<div style="color:${col};font-weight:700;font-size:0.8rem;margin-bottom:2px;">${esc(title)}</div>${meta ? `<div style="font-family:'JetBrains Mono',monospace;font-size:9.5px;color:rgba(250,248,245,0.68);margin-bottom:4px;">${esc(meta)}</div>` : ''}<div style="font-size:0.74rem;line-height:1.45;color:rgba(250,248,245,0.92);">${esc(desc)}</div>`;
        tip.style.display = 'block';
        const rect = stage.getBoundingClientRect();
        const cx = ev && typeof ev.clientX === 'number' ? ev.clientX - rect.left : rect.width * (parseFloat(hit.getAttribute('data-wx')) || 0.5);
        const cy = ev && typeof ev.clientY === 'number' ? ev.clientY - rect.top : rect.height * (parseFloat(hit.getAttribute('data-wy')) || 0.5);
        const px = Math.max(22, Math.min(78, (cx / Math.max(1, rect.width)) * 100));
        const py = Math.max(16, Math.min(82, (cy / Math.max(1, rect.height)) * 100));
        tip.style.left = `${px.toFixed(1)}%`;
        tip.style.top = `${py.toFixed(1)}%`;
        tip.style.transform = py < 35 ? 'translate(-50%, 14px)' : 'translate(-50%, calc(-100% - 14px))';
        if (bar) bar.innerHTML = `<strong style="color:${col};">${esc(title)}</strong>${meta ? ` <span style="opacity:0.7;">(${esc(meta)})</span>` : ''} — ${esc(desc)}`;
      };

      const hide = () => {
        tip.style.display = 'none';
        if (bar && defaultTxt) bar.textContent = defaultTxt;
      };

      stage.addEventListener('mouseover', (e) => { const h = e.target.closest('.v5-w-hit'); if (h) show(h, e); });
      stage.addEventListener('mousemove', (e) => { const h = e.target.closest('.v5-w-hit'); if (h && tip.style.display === 'block') show(h, e); });
      stage.addEventListener('mouseleave', hide);
      stage.addEventListener('focusin', (e) => { const h = e.target.closest('.v5-w-hit'); if (h) show(h, null); });
      stage.addEventListener('click', (e) => { const h = e.target.closest('.v5-w-hit'); if (h) show(h, e); });
    });
  }

  window.__SYN_V5__.wheelDefs = { SIGNS_DEF, PLANETS_DEF, HOUSES_DEF, AXES_DEF, ASPECTS_DEF, bindWheelTooltips };
})();
