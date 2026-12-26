/**
 * NEOROMANTYCZNY — MOON PHASE PRO (17 PLN)
 * Serwowane wyłącznie przez /api/pro-bundle po weryfikacji HMAC.
 */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getAttachmentDynamics(angleDiff, phaseA, phaseB) {
    if (angleDiff >= 145) {
      return {
        label: 'Polaryzacja Lustra (Dopełnienie do Pełni)',
        tension: 'Jedno z Was w kryzysie przyspiesza i żąda natychmiastowej rozmowy, drugie zamyka się w ciszy, żeby nie wybuchnąć. Im mocniej naciskasz na wyjaśnienie, tym głębiej druga osoba chowa się za ekranem lub obowiązkami.',
        trigger: 'Ciche wycofanie po drobnej uwadze albo poczucie, że druga strona daje mniej uwagi niż na początku.',
        safetyKey: 'Zamiast pytać „o co Ci chodzi?”, daj jasny komunikat czasu: „Widzę, że potrzebujesz chwili. Wróćmy do tego o 20:00, nigdzie nie uciekam”. To rozbraja lęk przed osaczeniem i lęk przed porzuceniem jednocześnie.'
      };
    }
    if (angleDiff <= 45) {
      return {
        label: 'Bliźniaczy Rytm (Wspólna Faza)',
        tension: 'Reagujecie na stres tym samym odruchem w tym samym momencie. Kiedy oboje jesteście zmęczeni, nikt nie trzyma steru — albo oboje milczycie przez trzy dni, albo oboje podnosicie głos o ten sam detal.',
        trigger: 'Przeciążenie codziennością, brak przestrzeni solo i wrażenie, że druga osoba czyta Ci w myślach bez słów.',
        safetyKey: 'Wprowadźcie zasadę „jednego spokojnego głosu”: gdy emocje rosną, osoba mniej zmęczona pierwsza przerywa spiralę prostym gestem fizycznym lub wyjściem na 15-minutowy spacer.'
      };
    }
    return {
      label: 'Napięcie Wzrostu (Kwadra i Przesilenie)',
      tension: 'Macie inne tempo regeneracji emocjonalnej. Jedna strona potrzebuje bliskości, żeby rozładować napięcie, druga musi najpierw pobyć sama, zanim w ogóle będzie gotowa rozmawiać.',
      trigger: 'Różnica w definicji „zaangażowania” — szczególnie w tygodniach dużego zmęczenia pracą lub zmian życiowych.',
      safetyKey: 'Nazwijcie swój tryb regeneracji wprost przed konfliktem: „Nie odsuwam się od Ciebie, tylko zbieram siły. Przytulę Cię za pół godziny”.'
    };
  }

  function getShadowNeeds(moon) {
    const id = moon && moon.phase ? moon.phase.id : 'new_moon';
    const map = {
      new_moon: 'Potrzebuje przestrzeni bez presji i poczucia, że może powiedzieć „dziś nie mam siły” bez kary w postaci focha.',
      waxing_crescent: 'Potrzebuje wspólnego planu na przyszłość i sygnału, że nie utknęliście w rutynie bez wyjścia.',
      first_quarter: 'Potrzebuje jasności i konkretu zamiast aluzji — powiedz wprost, czego oczekujesz, zamiast testować domyślność.',
      waxing_gibbous: 'Potrzebuje zapewnienia słowem i drobnym gestem, że drobna różnica zdań nie oznacza końca relacji.',
      full_moon: 'Potrzebuje pełnej obecności w rozmowie — odłożonego telefonu i uczciwej odpowiedzi nawet wtedy, gdy prawda jest trudna.',
      waning_gibbous: 'Potrzebuje docenienia za codzienną troskę, którą daje bez proszenia się o pochwały.',
      last_quarter: 'Potrzebuje szacunku do swoich granic i unikania powrotu do starych, dawno zamkniętych sporów.',
      waning_crescent: 'Potrzebuje ciszy bez tłumaczenia się z każdej minuty i czułości, która niczego nie wymusza.'
    };
    return map[id] || map.new_moon;
  }

  window.renderMoonPhasePro = function (_state) {
    return '';
  };
})();
