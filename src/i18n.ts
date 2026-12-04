export const LOCALES = ['en', 'ru', 'uk', 'es', 'pl', 'de'] as const;

export type Locale = (typeof LOCALES)[number];

export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  uk: 'Українська',
  es: 'Español',
  pl: 'Polski',
  de: 'Deutsch',
};

export const LOCALE_STORAGE_KEY = 'schema-web-locale';

export type ShowcaseTabId = 'home' | 'welcome' | 'settings';

export interface ShowcaseTabCopy {
  id: ShowcaseTabId;
  label: string;
  caption: string;
}

export interface SiteCopy {
  pageTitle: string;
  metaDescription: string;
  skipToContent: string;
  mainNavLabel: string;
  themeSwitchToDark: string;
  themeSwitchToLight: string;
  languageLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  horizonLink: string;
  horizonHeading: string;
  horizonDescription: string;
  horizonSteps: readonly [string, string, string];
  windowsSubtitle: string;
  windowsAction: string;
  overviewLink: string;
  showcaseHeading: string;
  showcaseControlsLabel: string;
  showcaseTabs: ReadonlyArray<ShowcaseTabCopy>;
  capabilitiesHeading: string;
  capabilities: ReadonlyArray<{
    title: string;
    body: string;
  }>;
  dialogTitle: string;
  dialogDescription: string;
  dialogArtifactLabel: string;
  dialogReleasePending: string;
  buildFromSource: string;
  dialogBuildNote: string;
  dialogCopyCommand: string;
  dialogCopied: string;
  dialogClose: string;
  footerMeta: string;
  backToTop: string;
}

export const TRANSLATIONS: Record<Locale, SiteCopy> = {
  en: {
    horizonLink: 'How to play Horizon',
    horizonHeading: 'Play Horizon in Schema',
    horizonDescription: 'Download Horizon directly in Schema Launcher and play Minecraft 26.3 with this unofficial Rust client.',
    horizonSteps: [
      'Click Horizon in the top bar and install the client build.',
      'Prepare the resources using your local Minecraft 26.3 files and Java.',
      'Click “Play” in Horizon mode.',
    ],
    pageTitle: 'Schema Launcher — Minecraft Launcher',
    metaDescription: 'Desktop Minecraft launcher built with Rust and Material 3.',
    skipToContent: 'Skip to main content',
    mainNavLabel: 'Primary navigation',
    themeSwitchToDark: 'Switch to dark theme',
    themeSwitchToLight: 'Switch to light theme',
    languageLabel: 'Language',
    heroTitle: 'Your Minecraft worlds',
    heroSubtitle: 'Keep your builds, mods and world backups together in one launcher for Minecraft Java.',
    windowsSubtitle: 'Windows 10 / 11 · x64',
    windowsAction: 'Download',
    overviewLink: 'Features',
    showcaseHeading: 'Inside the launcher',
    showcaseControlsLabel: 'Screenshots',
    showcaseTabs: [
      { id: 'home', label: 'Library', caption: 'Minecraft instances and widgets in the column layout' },
      { id: 'welcome', label: 'First launch', caption: 'Choose the launcher language during setup.' },
      { id: 'settings', label: 'Appearance', caption: 'Adjust the theme, accent and text size.' },
    ],
    capabilitiesHeading: 'Built for daily launches',
    capabilities: [
      {
        title: 'Accounts & loaders',
        body: 'Play with a Microsoft account that owns Java Edition. Local and Ely.by profiles can explore Schema. Choose Vanilla, Fabric, Forge, NeoForge or Quilt.',
      },
      {
        title: 'Version-checked catalogs',
        body: 'Modrinth and CurseForge results filtered automatically to the loader and Minecraft release you run.',
      },
      {
        title: 'Java tuning & backups',
        body: 'Schema checks mod dependencies and tunes Java memory. Enable backups per instance to save worlds before play.',
      },
      {
        title: 'Material 3',
        body: 'Light and dark themes, keyboard navigation and six interface languages.',
      },
    ],
    dialogTitle: 'Windows x64 build',
    dialogDescription: 'Extract the archive and open Schema Launcher.exe. Sign in with a Microsoft account that owns Minecraft: Java Edition.',
    dialogArtifactLabel: 'Portable archive',
    dialogReleasePending: 'Direct ZIP download from GitHub Releases will activate once the repository URL is added.',
    buildFromSource: 'Build from source',
    dialogBuildNote: 'Run these PowerShell commands from the repository root with Rust (x86_64-pc-windows-gnu) and MinGW-w64 installed.',
    dialogCopyCommand: 'Copy',
    dialogCopied: 'Copied',
    dialogClose: 'Close',
    footerMeta: 'Unofficial Minecraft launcher. No affiliation with Mojang or Microsoft.',
    backToTop: 'Top',
  },
  ru: {
    horizonLink: 'Как играть в Horizon',
    horizonHeading: 'Играй в Horizon через Schema',
    horizonDescription: 'Скачай Horizon прямо в Schema Launcher и играй в Minecraft 26.3 через этот неофициальный клиент на Rust.',
    horizonSteps: [
      'Нажми значок Horizon на верхней панели и установи сборку клиента.',
      'Подготовь ресурсы из локальной установки Minecraft 26.3. Для этого нужна Java.',
      'Нажми «Играть» в режиме Horizon.',
    ],
    pageTitle: 'Schema Launcher — лаунчер для Minecraft',
    metaDescription: 'Быстрый десктопный лаунчер для Minecraft на Rust в стиле Material 3.',
    skipToContent: 'Перейти к основному содержимому',
    mainNavLabel: 'Основная навигация',
    themeSwitchToDark: 'Включить тёмную тему',
    themeSwitchToLight: 'Включить светлую тему',
    languageLabel: 'Язык',
    heroTitle: 'Твои миры Minecraft',
    heroSubtitle: 'Собирай моды, переключайся между сборками и сохраняй копии миров в одном лаунчере для Minecraft Java.',
    windowsSubtitle: 'Windows 10 / 11 · x64',
    windowsAction: 'Скачать',
    overviewLink: 'Возможности',
    showcaseHeading: 'Экраны лаунчера',
    showcaseControlsLabel: 'Скриншоты',
    showcaseTabs: [
      { id: 'home', label: 'Библиотека', caption: 'Сборки Minecraft и виджеты в режиме «Колонки»' },
      { id: 'welcome', label: 'Первый запуск', caption: 'Выбор языка в мастере первого запуска.' },
      { id: 'settings', label: 'Оформление', caption: 'Тема, цвет акцента и размер текста.' },
    ],
    capabilitiesHeading: 'Сделан для ежедневной игры',
    capabilities: [
      {
        title: 'Аккаунты и загрузчики',
        body: 'Для игры нужен аккаунт Microsoft с лицензией Java Edition. С локальным профилем или Ely.by можно открыть Schema. Доступны Vanilla, Fabric, Forge, NeoForge и Quilt.',
      },
      {
        title: 'Проверка совместимости модов',
        body: 'Каталоги Modrinth и CurseForge подбирают моды, шейдеры и ресурспаки строго под вашу версию игры.',
      },
      {
        title: 'Настройка Java и копии миров',
        body: 'Schema проверяет зависимости модов и подбирает объём памяти для Java. Копирование миров перед игрой включается отдельно для каждой сборки.',
      },
      {
        title: 'Material 3',
        body: 'Светлая и тёмная темы, навигация с клавиатуры и шесть языков интерфейса.',
      },
    ],
    dialogTitle: 'Сборка для Windows x64',
    dialogDescription: 'Распакуй архив и открой Schema Launcher.exe. Войди в аккаунт Microsoft с лицензией Minecraft: Java Edition.',
    dialogArtifactLabel: 'Портативный архив',
    dialogReleasePending: 'Прямое скачивание ZIP из GitHub Releases заработает после добавления ссылки на репозиторий.',
    buildFromSource: 'Сборка из исходников',
    dialogBuildNote: 'Выполни команды PowerShell из корня репозитория с установленными Rust (x86_64-pc-windows-gnu) и MinGW-w64.',
    dialogCopyCommand: 'Скопировать',
    dialogCopied: 'Скопировано',
    dialogClose: 'Закрыть',
    footerMeta: 'Неофициальный лаунчер Minecraft. Проект не связан с Mojang или Microsoft.',
    backToTop: 'Наверх',
  },
  uk: {
    horizonLink: 'Як грати в Horizon',
    horizonHeading: 'Грай у Horizon через Schema',
    horizonDescription: 'Завантаж Horizon прямо в Schema Launcher і грай у Minecraft 26.3 через цей неофіційний клієнт на Rust.',
    horizonSteps: [
      'Натисни значок Horizon на верхній панелі й установи збірку клієнта.',
      'Підготуй ресурси з локальної інсталяції Minecraft 26.3. Для цього потрібна Java.',
      'Натисни «Грати» в режимі Horizon.',
    ],
    pageTitle: 'Schema Launcher — лаунчер для Minecraft',
    metaDescription: 'Швидкий десктопний лаунчер для Minecraft на Rust у стилі Material 3.',
    skipToContent: 'Перейти до основного вмісту',
    mainNavLabel: 'Основна навігація',
    themeSwitchToDark: 'Увімкнути темну тему',
    themeSwitchToLight: 'Увімкнути світлу тему',
    languageLabel: 'Мова',
    heroTitle: 'Твої світи Minecraft',
    heroSubtitle: 'Збирай моди, перемикайся між збірками та зберігай копії світів у лаунчері для Minecraft Java.',
    windowsSubtitle: 'Windows 10 / 11 · x64',
    windowsAction: 'Завантажити',
    overviewLink: 'Можливості',
    showcaseHeading: 'Екрани лаунчера',
    showcaseControlsLabel: 'Знімки екрана',
    showcaseTabs: [
      { id: 'home', label: 'Бібліотека', caption: 'Збірки Minecraft і віджети в режимі «Колонки»' },
      { id: 'welcome', label: 'Перший запуск', caption: 'Вибір мови під час першого запуску.' },
      { id: 'settings', label: 'Оформлення', caption: 'Тема, колір акценту та розмір тексту.' },
    ],
    capabilitiesHeading: 'Створений для щоденної гри',
    capabilities: [
      {
        title: 'Облікові записи й завантажувачі',
        body: 'Для гри потрібен обліковий запис Microsoft із ліцензією Java Edition. З локальним профілем чи Ely.by можна відкрити Schema. Доступні Vanilla, Fabric, Forge, NeoForge і Quilt.',
      },
      {
        title: 'Перевірка сумісності модів',
        body: 'Каталоги Modrinth і CurseForge автоматично фільтрують моди, шейдери та пакети під активну збірку.',
      },
      {
        title: 'Налаштування Java й копії світів',
        body: 'Schema перевіряє залежності модів і підбирає обсяг пам’яті Java. Копіювання світів перед грою вмикається окремо для кожної збірки.',
      },
      {
        title: 'Material 3',
        body: 'Світла й темна теми, навігація з клавіатури та шість мов інтерфейсу.',
      },
    ],
    dialogTitle: 'Збірка для Windows x64',
    dialogDescription: 'Розпакуй архів і відкрий Schema Launcher.exe. Увійди в обліковий запис Microsoft із ліцензією Minecraft: Java Edition.',
    dialogArtifactLabel: 'Портативний архів',
    dialogReleasePending: 'Пряме завантаження ZIP із GitHub Releases запрацює після додавання посилання на репозиторій.',
    buildFromSource: 'Збірка з вихідного коду',
    dialogBuildNote: 'Виконай команди PowerShell із кореня репозиторію зі встановленими Rust (x86_64-pc-windows-gnu) і MinGW-w64.',
    dialogCopyCommand: 'Копіювати',
    dialogCopied: 'Скопійовано',
    dialogClose: 'Закрити',
    footerMeta: 'Неофіційний лаунчер Minecraft. Проєкт не пов’язаний з Mojang або Microsoft.',
    backToTop: 'Догори',
  },
  es: {
    horizonLink: 'Cómo jugar con Horizon',
    horizonHeading: 'Juega con Horizon en Schema',
    horizonDescription: 'Descarga Horizon desde Schema Launcher y juega a Minecraft 26.3 con este cliente no oficial escrito en Rust.',
    horizonSteps: [
      'Pulsa el icono de Horizon en la barra superior e instala una compilación del cliente.',
      'Prepara los recursos con los archivos locales de Minecraft 26.3 y Java.',
      'Pulsa «Jugar» en el modo Horizon.',
    ],
    pageTitle: 'Schema Launcher — lanzador de Minecraft',
    metaDescription: 'Lanzador de escritorio rápido para Minecraft en Rust y Material 3.',
    skipToContent: 'Ir al contenido principal',
    mainNavLabel: 'Navegación principal',
    themeSwitchToDark: 'Cambiar a tema oscuro',
    themeSwitchToLight: 'Cambiar a tema claro',
    languageLabel: 'Idioma',
    heroTitle: 'Tus mundos de Minecraft',
    heroSubtitle: 'Organiza tus instancias, mods y copias de mundos en un solo lanzador para Minecraft Java.',
    windowsSubtitle: 'Windows 10 / 11 · x64',
    windowsAction: 'Descargar',
    overviewLink: 'Funciones',
    showcaseHeading: 'Pantallas del lanzador',
    showcaseControlsLabel: 'Capturas',
    showcaseTabs: [
      { id: 'home', label: 'Biblioteca', caption: 'Instancias de Minecraft y widgets en columnas' },
      { id: 'welcome', label: 'Primer inicio', caption: 'Elige el idioma al configurar el lanzador.' },
      { id: 'settings', label: 'Apariencia', caption: 'Ajusta el tema, el color y el tamaño del texto.' },
    ],
    capabilitiesHeading: 'Pensado para jugar a diario',
    capabilities: [
      {
        title: 'Cuentas y cargadores',
        body: 'Para jugar necesitas una cuenta Microsoft con Java Edition. Los perfiles locales y Ely.by permiten explorar Schema. Elige Vanilla, Fabric, Forge, NeoForge o Quilt.',
      },
      {
        title: 'Catálogos verificados por versión',
        body: 'Busca mods, shaders y paquetes en Modrinth y CurseForge ajustados a tu versión activa.',
      },
      {
        title: 'Java y copias de seguridad',
        body: 'Schema comprueba dependencias y ajusta la memoria de Java. Activa las copias por instancia para guardar los mundos antes de jugar.',
      },
      {
        title: 'Material 3',
        body: 'Temas claro y oscuro, navegación con teclado y seis idiomas.',
      },
    ],
    dialogTitle: 'Compilación Windows x64',
    dialogDescription: 'Extrae el archivo y abre Schema Launcher.exe. Inicia sesión con una cuenta de Microsoft que posea Minecraft: Java Edition.',
    dialogArtifactLabel: 'Archivo portátil',
    dialogReleasePending: 'La descarga directa del ZIP desde GitHub Releases se activará al añadir el enlace del repositorio.',
    buildFromSource: 'Compilar desde el código fuente',
    dialogBuildNote: 'Ejecuta estos comandos de PowerShell desde la raíz del repositorio con Rust (x86_64-pc-windows-gnu) y MinGW-w64 instalados.',
    dialogCopyCommand: 'Copiar',
    dialogCopied: 'Copiado',
    dialogClose: 'Cerrar',
    footerMeta: 'Lanzador de Minecraft no oficial, sin afiliación con Mojang ni Microsoft.',
    backToTop: 'Arriba',
  },
  pl: {
    horizonLink: 'Jak grać w Horizon',
    horizonHeading: 'Graj w Horizon przez Schema',
    horizonDescription: 'Pobierz Horizon bezpośrednio w Schema Launcherze i graj w Minecrafta 26.3 za pomocą tego nieoficjalnego klienta napisanego w Rust.',
    horizonSteps: [
      'Kliknij ikonę Horizon na górnym pasku i zainstaluj wersję klienta.',
      'Przygotuj zasoby z lokalnych plików Minecrafta 26.3 przy użyciu Javy.',
      'Kliknij „Graj” w trybie Horizon.',
    ],
    pageTitle: 'Schema Launcher — launcher do Minecraft',
    metaDescription: 'Szybki desktopowy launcher do Minecraft napisany w Rust w stylu Material 3.',
    skipToContent: 'Przejdź do głównej treści',
    mainNavLabel: 'Główna nawigacja',
    themeSwitchToDark: 'Włącz ciemny motyw',
    themeSwitchToLight: 'Włącz jasny motyw',
    languageLabel: 'Język',
    heroTitle: 'Twoje światy Minecraft',
    heroSubtitle: 'Zarządzaj instancjami, modami i kopiami światów w jednym launcherze do Minecraft Java.',
    windowsSubtitle: 'Windows 10 / 11 · x64',
    windowsAction: 'Pobierz',
    overviewLink: 'Funkcje',
    showcaseHeading: 'Widoki launchera',
    showcaseControlsLabel: 'Zrzuty ekranu',
    showcaseTabs: [
      { id: 'home', label: 'Biblioteka', caption: 'Instancje Minecrafta i widżety w układzie kolumn' },
      { id: 'welcome', label: 'Pierwszy start', caption: 'Wybór języka przy pierwszym uruchomieniu.' },
      { id: 'settings', label: 'Wygląd', caption: 'Motyw, kolor akcentu i rozmiar tekstu.' },
    ],
    capabilitiesHeading: 'Zbudowany do codziennej gry',
    capabilities: [
      {
        title: 'Konta i loadery',
        body: 'Do gry potrzebujesz konta Microsoft z licencją Java Edition. Profile lokalne i Ely.by pozwalają przeglądać Schema. Wybierz Vanilla, Fabric, Forge, NeoForge lub Quilt.',
      },
      {
        title: 'Katalogi zgodne z wersją',
        body: 'Modrinth i CurseForge filtrują mody, shadery i paczki zasobów dokładnie pod wybraną instancję.',
      },
      {
        title: 'Java i kopie światów',
        body: 'Schema sprawdza zależności modów i dobiera pamięć Javy. Kopie światów przed grą włączysz osobno dla każdej instancji.',
      },
      {
        title: 'Material 3',
        body: 'Jasny i ciemny motyw, obsługa klawiatury i sześć języków interfejsu.',
      },
    ],
    dialogTitle: 'Wersja Windows x64',
    dialogDescription: 'Rozpakuj archiwum i otwórz Schema Launcher.exe. Zaloguj się na konto Microsoft z licencją Minecraft: Java Edition.',
    dialogArtifactLabel: 'Archiwum przenośne',
    dialogReleasePending: 'Bezpośrednie pobieranie ZIP z GitHub Releases włączy się po dodaniu linku do repozytorium.',
    buildFromSource: 'Budowanie ze źródeł',
    dialogBuildNote: 'Uruchom te polecenia PowerShell w katalogu głównym repozytorium z zainstalowanymi Rust (x86_64-pc-windows-gnu) i MinGW-w64.',
    dialogCopyCommand: 'Kopiuj',
    dialogCopied: 'Skopiowano',
    dialogClose: 'Zamknij',
    footerMeta: 'Nieoficjalny launcher Minecraft. Projekt bez powiązań z Mojang ani Microsoft.',
    backToTop: 'Do góry',
  },
  de: {
    horizonLink: 'So spielst du mit Horizon',
    horizonHeading: 'Spiele mit Horizon in Schema',
    horizonDescription: 'Lade Horizon direkt im Schema Launcher herunter und spiele Minecraft 26.3 mit diesem in Rust geschriebenen inoffiziellen Client.',
    horizonSteps: [
      'Klicke oben auf das Horizon-Symbol und installiere eine Version des Clients.',
      'Bereite die Ressourcen mit deinen lokalen Minecraft-26.3-Dateien und Java vor.',
      'Klicke im Horizon-Modus auf „Spielen“.',
    ],
    pageTitle: 'Schema Launcher — Minecraft-Launcher',
    metaDescription: 'Schneller Desktop-Launcher für Minecraft auf Basis von Rust und Material 3.',
    skipToContent: 'Zum Hauptinhalt springen',
    mainNavLabel: 'Hauptnavigation',
    themeSwitchToDark: 'Zu dunklem Design wechseln',
    themeSwitchToLight: 'Zu hellem Design wechseln',
    languageLabel: 'Sprache',
    heroTitle: 'Deine Minecraft-Welten',
    heroSubtitle: 'Verwalte Instanzen, Mods und Sicherungen deiner Welten in einem Launcher für Minecraft Java.',
    windowsSubtitle: 'Windows 10 / 11 · x64',
    windowsAction: 'Laden',
    overviewLink: 'Funktionen',
    showcaseHeading: 'Ansichten des Launchers',
    showcaseControlsLabel: 'Screenshots',
    showcaseTabs: [
      { id: 'home', label: 'Bibliothek', caption: 'Minecraft-Instanzen und Widgets im Spaltenlayout' },
      { id: 'welcome', label: 'Erster Start', caption: 'Sprachauswahl beim ersten Start.' },
      { id: 'settings', label: 'Darstellung', caption: 'Design, Akzentfarbe und Schriftgröße anpassen.' },
    ],
    capabilitiesHeading: 'Gebaut für tägliche Starts',
    capabilities: [
      {
        title: 'Konten und Loader',
        body: 'Zum Spielen brauchst du ein Microsoft-Konto mit Java Edition. Mit lokalen und Ely.by-Profilen kannst du Schema erkunden. Wähle Vanilla, Fabric, Forge, NeoForge oder Quilt.',
      },
      {
        title: 'Geprüfte Mod-Kataloge',
        body: 'Modrinth und CurseForge filtern Mods, Shader und Ressourcenpakete passend zur gewählten Instanz.',
      },
      {
        title: 'Java und Weltsicherungen',
        body: 'Schema prüft Mod-Abhängigkeiten und passt den Java-Speicher an. Aktiviere Sicherungen pro Instanz, um Welten vor dem Start zu sichern.',
      },
      {
        title: 'Material 3',
        body: 'Helles und dunkles Design, Tastaturnavigation und sechs Sprachen.',
      },
    ],
    dialogTitle: 'Windows-x64-Build',
    dialogDescription: 'Entpacke das Archiv und öffne Schema Launcher.exe. Melde dich mit einem Microsoft-Konto mit einer Lizenz für Minecraft: Java Edition an.',
    dialogArtifactLabel: 'Portables Archiv',
    dialogReleasePending: 'Der direkte ZIP-Download über GitHub Releases wird aktiv, sobald der Repository-Link hinterlegt ist.',
    buildFromSource: 'Aus dem Quellcode bauen',
    dialogBuildNote: 'Führe diese PowerShell-Befehle im Stammverzeichnis des Repositorys aus. Rust (x86_64-pc-windows-gnu) und MinGW-w64 müssen installiert sein.',
    dialogCopyCommand: 'Kopieren',
    dialogCopied: 'Kopiert',
    dialogClose: 'Schließen',
    footerMeta: 'Inoffizieller Minecraft-Launcher. Das Projekt steht in keiner Verbindung zu Mojang oder Microsoft.',
    backToTop: 'Nach oben',
  },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value !== null && value !== undefined && (LOCALES as readonly string[]).includes(value);
}

export function detectInitialLocale(
  search = '',
  stored: string | null = null
): Locale {
  const queryLang = new URLSearchParams(search).get('lang')?.toLowerCase();
  if (isLocale(queryLang)) {
    return queryLang;
  }

  return isLocale(stored) ? stored : 'en';
}
