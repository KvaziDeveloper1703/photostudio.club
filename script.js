'use strict';
const languages=['en','de','ru','fr'];
// Every translation row is ordered English, German, Russian, French.
const translations={
searchLabel:["Search photographs", "Fotos suchen", "Поиск фотографий", "Rechercher des photos"],
searchPlaceholder:["Title or keyword", "Titel oder Stichwort", "Название или ключевое слово", "Titre ou mot-clé"],
resetFilters:["Reset filters", "Filter zurücksetzen", "Сбросить фильтры", "Réinitialiser les filtres"],
backToCart:["Back to bag", "Zurück zum Warenkorb", "Вернуться в корзину", "Retour au panier"],
catalogDemo:["Demo collection · sample images, purchases are not available yet.", "Demo-Kollektion · Beispielbilder, Käufe sind noch nicht möglich.", "Демо-коллекция · примеры фотографий, покупки пока недоступны.", "Collection de démonstration · images d’exemple, achats indisponibles pour le moment."],

shop:['Shop','Shop','Магазин','Boutique'],about:['About','Über uns','О нас','À propos'],navigation:['Main navigation','Hauptnavigation','Главное меню','Navigation principale'],language:['Language','Sprache','Язык','Langue'],bag:['Bag','Warenkorb','Корзина','Panier'],openBag:['Open shopping bag','Warenkorb öffnen','Открыть корзину','Ouvrir le panier'],eyebrow:['INDEPENDENT PHOTO SHOP','UNABHÄNGIGER FOTOSHOP','НЕЗАВИСИМЫЙ ФОТОМАГАЗИН','BOUTIQUE PHOTO INDÉPENDANTE'],headline:['See the world\nin every shade.','Die Welt in all\nihren Farben.','Мир во всех\nего оттенках.','Le monde dans\ntoutes ses nuances.'],subtitle:['Photography for the curious eye. Discover colour, contrast and moments worth keeping.','Fotografie für neugierige Augen. Entdecke Farben, Kontraste und besondere Momente.','Фотография для любознательных. Откройте для себя цвет, контраст и моменты, которые хочется сохранить.','La photographie pour les regards curieux. Découvrez les couleurs, les contrastes et les instants à garder.'],explore:['Explore the collection','Kollektion entdecken','Смотреть коллекцию','Découvrir la collection'],collection:['THE COLLECTION','DIE KOLLEKTION','КОЛЛЕКЦИЯ','LA COLLECTION'],browse:['Find your next favourite.','Entdecke dein neues Lieblingsbild.','Найдите свой любимый кадр.','Trouvez votre prochain coup de cœur.'],digitalNote:['Digital photography · instant inspiration','Digitale Fotografie · Inspiration','Цифровая фотография · вдохновение','Photographie numérique · inspiration'],catalog:['Photographs','Fotografien','Фотографии','Photographies'],filterCategory:['Filter by category','Nach Kategorie filtern','Фильтр по категории','Filtrer par catégorie'],tone:['Colour','Farbtyp','Цвет','Couleur'],allTones:['All','Alle','Все','Toutes'],color:['Colour','Farbe','Цветные','Couleur'],mono:['Black & white','Schwarzweiß','Чёрно-белые','Noir et blanc'],sort:['Sort','Sortieren','Сортировка','Trier'],featured:['Featured','Empfohlen','Рекомендуемые','Sélection'],asc:['Price: low to high','Preis aufsteigend','Сначала дешевле','Prix croissant'],desc:['Price: high to low','Preis absteigend','Сначала дороже','Prix décroissant'],all:['All photos','Alle Fotos','Все фото','Toutes les photos'],nature:['Nature','Natur','Природа','Nature'],architecture:['Architecture','Architektur','Архитектура','Architecture'],portrait:['Portrait','Porträt','Портрет','Portrait'],abstract:['Abstract','Abstrakt','Абстракция','Abstrait'],lifestyle:['Lifestyle','Lifestyle','Лайфстайл','Art de vivre'],animals:['Animals','Tiere','Животные','Animaux'],space:['Space','Weltraum','Космос','Espace'],aboutEyebrow:['ABOUT THE SHOP','ÜBER DEN SHOP','О МАГАЗИНЕ','À PROPOS DE LA BOUTIQUE'],aboutTitle:['Different perspectives.\nOne place.','Viele Perspektiven.\nEin Ort.','Разные взгляды.\nОдно пространство.','Des regards différents.\nUn seul lieu.'],aboutText:['Photo Studio Club brings together a variety of photographic styles, from vivid everyday scenes and nature to expressive black-and-white images. Find a digital photograph that speaks to you.','Photo Studio Club vereint verschiedene fotografische Stile, von lebendigen Alltagsszenen und Natur bis zu ausdrucksstarken Schwarzweißbildern. Finde ein digitales Foto, das dich anspricht.','Photo Studio Club объединяет разные стили фотографии: от ярких повседневных сцен и природы до выразительных чёрно-белых кадров. Найдите цифровую фотографию, близкую именно вам.','Photo Studio Club réunit des styles photographiques variés, des scènes du quotidien et de la nature aux images expressives en noir et blanc. Trouvez une photographie numérique qui vous parle.'],top:['Back to top ↑','Nach oben ↑','Наверх ↑','Retour en haut ↑'],close:['Close','Schließen','Закрыть','Fermer'],yourBag:['Your bag','Dein Warenkorb','Ваша корзина','Votre panier'],subtotal:['Subtotal','Zwischensumme','Промежуточный итог','Sous-total'],noShipping:['Digital photos · no shipping','Digitale Fotos · kein Versand','Цифровые фото · без доставки','Photos numériques · sans livraison'],checkout:['Checkout','Zur Kasse','Оформить заказ','Commander'],demoShop:['Demo shop — online payment is not connected.','Demo-Shop – Online-Zahlung ist nicht eingerichtet.','Демо-магазин. Онлайн-оплата не подключена.','Boutique de démonstration – paiement en ligne non activé.'],orderSummary:['Order summary','Bestellübersicht','Сводка заказа','Récapitulatif de commande'],demoCheckout:['This is a demo checkout. No payment will be taken and no order will be sent.','Dies ist eine Demo. Es erfolgt keine Zahlung und keine Bestellung wird versendet.','Это демонстрационное оформление. Оплата не списывается, заказ не отправляется.','Ceci est une démonstration. Aucun paiement ni aucune commande ne sera envoyé.'],copyOrder:['Copy order summary','Bestellübersicht kopieren','Копировать заказ','Copier le récapitulatif'],copied:['Order summary copied.','Bestellübersicht kopiert.','Сводка заказа скопирована.','Récapitulatif copié.'],copyManual:['Copy the text below manually.','Kopiere den Text unten manuell.','Скопируйте текст ниже вручную.','Copiez le texte ci-dessous manuellement.'],total:['Total','Gesamtsumme','Итого','Total'],add:['Add to bag','In den Warenkorb','В корзину','Ajouter au panier'],inBag:['In your bag','Im Warenkorb','В корзине','Dans le panier'],added:['Added to your bag','Zum Warenkorb hinzugefügt','Добавлено в корзину','Ajouté au panier'],view:['View photo','Foto ansehen','Смотреть фото','Voir la photo'],digital:['Digital photo','Digitales Foto','Цифровое фото','Photo numérique'],remove:['Remove','Entfernen','Удалить','Supprimer'],emptyBag:['Your bag is empty. Explore the collection to find a photograph you like.','Dein Warenkorb ist leer. Entdecke die Kollektion.','Ваша корзина пуста. Выберите понравившуюся фотографию.','Votre panier est vide. Explorez la collection pour trouver une photo qui vous plaît.'],emptyResults:['No photos match these filters.','Keine Fotos entsprechen diesen Filtern.','Нет фотографий по выбранным фильтрам.','Aucune photo ne correspond à ces filtres.'],sample:['Sample image · demo listing','Beispielbild · Demo-Angebot','Демонстрационное изображение','Image d’exemple · annonce de démonstration'],demoOrder:['Demo order','Demo-Bestellung','Демо-заказ','Commande de démonstration'],pageTitle:['Photography shop','Fotoshop','Магазин фотографий','Boutique photo'],meta:['Discover photography in every shade. An independent digital photo shop.','Entdecke Fotografie in allen Farben. Ein unabhängiger digitaler Fotoshop.','Откройте мир фотографии во всех оттенках. Независимый магазин цифровых фотографий.','Découvrez la photographie dans toutes ses nuances. Une boutique indépendante de photos numériques.']
};
Object.assign(translations, {
  "cityscape": [
    "Cityscape",
    "Stadtlandschaft",
    "Городской пейзаж",
    "Paysage urbain"
  ],
  "stilllife": [
    "Still Life",
    "Stillleben",
    "Натюрморт",
    "Nature morte"
  ],
  "eyebrow": [
    "ALEXEY SOBOLEV · FINE ART PHOTOGRAPHY",
    "ALEXEY SOBOLEV · KUNSTFOTOGRAFIE",
    "АЛЕКСЕЙ СОБОЛЕВ · ХУДОЖЕСТВЕННАЯ ФОТОГРАФИЯ",
    "ALEXEY SOBOLEV · PHOTOGRAPHIE D’ART"
  ],
  "subtitle": [
    "Explore the black-and-white cityscapes and still lifes of photographer Alexey Sobolev.",
    "Entdecken Sie die Schwarzweiß-Stadtlandschaften und Stillleben des Fotografen Alexey Sobolev.",
    "Откройте для себя чёрно-белые городские пейзажи и натюрморты фотографа Алексея Соболева.",
    "Découvrez les paysages urbains et les natures mortes en noir et blanc du photographe Alexey Sobolev."
  ],
  "aboutEyebrow": [
    "ABOUT THE COLLECTION",
    "ÜBER DIE KOLLEKTION",
    "О КОЛЛЕКЦИИ",
    "À PROPOS DE LA COLLECTION"
  ],
  "aboutTitle": [
    "Alexey Sobolev.\nTwo perspectives.",
    "Alexey Sobolev.\nZwei Perspektiven.",
    "Алексей Соболев.\nДва взгляда.",
    "Alexey Sobolev.\nDeux regards."
  ],
  "aboutText": [
    "Photo Studio Club presents the photographs of Alexey Sobolev in two collections: Cityscape and Still Life. Explore the city, its architecture and everyday details, or discover carefully arranged objects, textures, light and shadow.",
    "Photo Studio Club präsentiert die Fotografien von Alexey Sobolev in zwei Kollektionen: Stadtlandschaft und Stillleben. Entdecken Sie die Stadt, ihre Architektur und Details des Alltags oder arrangierte Gegenstände, Texturen, Licht und Schatten.",
    "Photo Studio Club представляет работы Алексея Соболева в двух коллекциях: «Городской пейзаж» и «Натюрморт». Город, архитектура и детали повседневной жизни встречаются здесь с предметными композициями, фактурами, светом и тенью.",
    "Photo Studio Club présente les photographies d’Alexey Sobolev dans deux collections : Paysage urbain et Nature morte. Découvrez la ville, son architecture et ses détails quotidiens, ou les objets, les textures, la lumière et les ombres."
  ],
  "catalogDemo": [
    "Original photographs by Alexey Sobolev · provisional prices · online purchases are not yet available.",
    "Originalfotografien von Alexey Sobolev · vorläufige Preise · Online-Käufe noch nicht möglich.",
    "Авторские работы Алексея Соболева · предварительные цены · онлайн-покупка пока недоступна.",
    "Photographies originales d’Alexey Sobolev · prix provisoires · achats en ligne indisponibles."
  ],
  "sample": [
    "Web preview · provisional price",
    "Webvorschau · vorläufiger Preis",
    "Веб-превью · предварительная цена",
    "Aperçu web · prix provisoire"
  ],
  "author": [
    "Alexey Sobolev",
    "Alexey Sobolev",
    "Алексей Соболев",
    "Alexey Sobolev"
  ],
  "resolution": [
    "Source dimensions",
    "Abmessungen der Quelldatei",
    "Размер исходного файла",
    "Dimensions du fichier source"
  ],
  "meta": [
    "Fine art photography by Alexey Sobolev. Discover black-and-white cityscapes and still lifes.",
    "Kunstfotografie von Alexey Sobolev. Entdecken Sie Stadtlandschaften und Stillleben in Schwarzweiß.",
    "Художественная фотография Алексея Соболева. Чёрно-белые городские пейзажи и натюрморты.",
    "Photographie d’art d’Alexey Sobolev. Découvrez des paysages urbains et des natures mortes en noir et blanc."
  ],
  "pageTitle": [
    "Alexey Sobolev — Fine art photography",
    "Alexey Sobolev — Kunstfotografie",
    "Алексей Соболев — художественная фотография",
    "Alexey Sobolev — Photographie d’art"
  ]
});
Object.assign(translations, {
  "about": [
    "Authors",
    "Autoren",
    "Авторы",
    "Auteurs"
  ],
  "eyebrow": [
    "INDEPENDENT FINE ART PHOTOGRAPHY",
    "UNABHÄNGIGE KUNSTFOTOGRAFIE",
    "НЕЗАВИСИМАЯ ХУДОЖЕСТВЕННАЯ ФОТОГРАФИЯ",
    "PHOTOGRAPHIE D’ART INDÉPENDANTE"
  ],
  "subtitle": [
    "Discover the works of Alexey Sobolev and the artistic vision of Alexander Vorontsov.",
    "Entdecken Sie die Werke von Alexey Sobolev und die künstlerische Vision von Alexander Vorontsov.",
    "Откройте для себя работы Алексея Соболева и художественный мир Александра Воронцова.",
    "Découvrez les œuvres d’Alexey Sobolev et l’univers artistique d’Alexander Vorontsov."
  ],
  "aboutEyebrow": [
    "THE AUTHORS",
    "DIE AUTOREN",
    "АВТОРЫ",
    "LES AUTEURS"
  ],
  "aboutTitle": [
    "Different perspectives. One space.",
    "Verschiedene Perspektiven. Ein Raum.",
    "Разные взгляды. Одно пространство.",
    "Des regards différents. Un même espace."
  ],
  "aboutText": [
    "Two authors, united by an interest in light, texture and the quiet details of everyday life.",
    "Zwei Autoren, verbunden durch ihr Interesse an Licht, Textur und den stillen Details des Alltags.",
    "Два автора, которых объединяет интерес к свету, фактуре и незаметным деталям повседневности.",
    "Deux auteurs réunis par leur intérêt pour la lumière, les textures et les détails discrets du quotidien."
  ],
  "catalogDemo": [
    "Original photographs · provisional prices · online purchases are not yet available.",
    "Originalfotografien · vorläufige Preise · Online-Käufe noch nicht möglich.",
    "Авторские работы · предварительные цены · онлайн-покупка пока недоступна.",
    "Photographies originales · prix provisoires · achats en ligne indisponibles."
  ],
  "meta": [
    "Fine art photography by Alexey Sobolev and Alexander Vorontsov. Discover independent photographic perspectives.",
    "Kunstfotografie von Alexey Sobolev und Alexander Vorontsov. Entdecken Sie unabhängige fotografische Perspektiven.",
    "Художественная фотография Алексея Соболева и Александра Воронцова. Два авторских взгляда.",
    "Photographie d’art d’Alexey Sobolev et d’Alexander Vorontsov. Découvrez deux regards indépendants."
  ],
  "pageTitle": [
    "Fine art photography",
    "Kunstfotografie",
    "Художественная фотография",
    "Photographie d’art"
  ],
  "artistFilter": [
    "Author",
    "Autor",
    "Автор",
    "Auteur"
  ],
  "allAuthors": [
    "All authors",
    "Alle Autoren",
    "Все авторы",
    "Tous les auteurs"
  ],
  "vorontsov": [
    "Alexander Vorontsov",
    "Alexander Vorontsov",
    "Александр Воронцов",
    "Alexander Vorontsov"
  ],
  "availableWorks": [
    "WORKS AVAILABLE TO VIEW",
    "WERKE ZUR ANSICHT",
    "РАБОТЫ ДОСТУПНЫ ДЛЯ ПРОСМОТРА",
    "ŒUVRES À DÉCOUVRIR"
  ],
  "comingSoon": [
    "COLLECTION IN PREPARATION",
    "KOLLEKTION IN VORBEREITUNG",
    "КОЛЛЕКЦИЯ ГОТОВИТСЯ",
    "COLLECTION EN PRÉPARATION"
  ],
  "sobolevBio": [
    "Cityscapes and still lifes: architecture, everyday details, objects, textures, light and shadow.",
    "Stadtlandschaften und Stillleben: Architektur, Alltagsdetails, Gegenstände, Texturen, Licht und Schatten.",
    "Городские пейзажи и натюрморты: архитектура, детали повседневности, предметы, фактуры, свет и тень.",
    "Paysages urbains et natures mortes : architecture, détails du quotidien, objets, textures, lumière et ombre."
  ],
  "viewWorks": [
    "View works",
    "Werke ansehen",
    "Смотреть работы",
    "Voir les œuvres"
  ],
  "vorontsovPosition": [
    "A contemporary author working in the tradition of classic analogue photography.",
    "Ein zeitgenössischer Autor in der Tradition der klassischen Analogfotografie.",
    "Современный автор, работающий в традиции классической аналоговой фотографии.",
    "Un auteur contemporain qui s’inscrit dans la tradition de la photographie argentique classique."
  ],
  "legendLabel": [
    "Artistic profile · project narrative",
    "Künstlerprofil · Projekterzählung",
    "Художественная легенда проекта",
    "Profil artistique · récit du projet"
  ],
  "vorontsovBio1": [
    "Alexander Vorontsov was born in Leningrad in 1974. He grew up in a city where architecture, fog, water and old courtyards became part of his perception of the world.",
    "Alexander Vorontsov wurde 1974 in Leningrad geboren. Er wuchs in einer Stadt auf, in der Architektur, Nebel, Wasser und alte Innenhöfe seine Wahrnehmung der Welt prägten.",
    "Александр Воронцов родился в Ленинграде в 1974 году. Вырос в городе, где архитектура, туман, вода и старые дворы стали частью его восприятия мира.",
    "Alexander Vorontsov est né à Leningrad en 1974. Il a grandi dans une ville où l’architecture, la brume, l’eau et les anciennes cours intérieures ont façonné sa perception du monde."
  ],
  "vorontsovBio2": [
    "He developed an interest in photography in his youth. Rather than grand city views, he was drawn to the spaces between events: empty streets in the early morning, traces of rain on the pavement, light in the windows of old apartments, objects left on a table.",
    "Schon in seiner Jugend begeisterte er sich für Fotografie. Ihn interessierten weniger repräsentative Stadtansichten als die Räume zwischen den Ereignissen: leere Straßen am frühen Morgen, Regenspuren auf dem Pflaster, Licht in den Fenstern alter Wohnungen und zurückgelassene Gegenstände auf einem Tisch.",
    "Фотографией увлёкся в молодости. Его интересовали не парадные виды города, а пространство между событиями: пустые улицы ранним утром, следы дождя на мостовой, свет в окнах старых квартир, оставленные на столе предметы.",
    "Il s’est passionné pour la photographie dans sa jeunesse. Plutôt que les vues majestueuses de la ville, il s’intéressait aux espaces entre les événements : rues désertes au petit matin, traces de pluie sur les pavés, lumière aux fenêtres des vieux appartements, objets laissés sur une table."
  ],
  "themesTitle": [
    "Artistic themes",
    "Künstlerische Themen",
    "Темы творчества",
    "Thèmes artistiques"
  ],
  "theme1": [
    "St Petersburg as a city of memory.",
    "St. Petersburg als Stadt der Erinnerung.",
    "Петербург как город памяти.",
    "Saint-Pétersbourg, ville de mémoire."
  ],
  "theme2": [
    "Still life as a portrait of an absent person.",
    "Stillleben als Porträt eines abwesenden Menschen.",
    "Натюрморт как портрет отсутствующего человека.",
    "La nature morte comme portrait d’une personne absente."
  ],
  "theme3": [
    "Cigars, tobacco, ash and old objects as symbols of time.",
    "Zigarren, Tabak, Asche und alte Gegenstände als Symbole der Zeit.",
    "Сигара, табак, пепел и старые вещи как символы времени.",
    "Le cigare, le tabac, les cendres et les objets anciens comme symboles du temps."
  ],
  "vorontsovAesthetic": [
    "His aesthetic is defined by restrained black-and-white photography, deep shadows, soft midtones, expressive textures and the absence of unnecessary details.",
    "Seine Ästhetik ist geprägt von strenger Schwarzweißfotografie, tiefen Schatten, weichen Mitteltönen, ausdrucksstarken Texturen und dem Verzicht auf überflüssige Details.",
    "Его эстетика — строгая чёрно-белая фотография, глубокие тени, мягкие полутона, выразительная фактура и отсутствие лишних деталей.",
    "Son esthétique repose sur une photographie en noir et blanc rigoureuse, des ombres profondes, des demi-teintes douces, des textures expressives et l’absence de détails superflus."
  ],
  "noWorks": [
    "No works have been published yet.",
    "Es wurden noch keine Werke veröffentlicht.",
    "Работы пока не опубликованы.",
    "Aucune œuvre n’a encore été publiée."
  ]
});
Object.assign(translations,{"galleryNav": ["Gallery", "Galerie", "Галерея", "Galerie"], "collectionsNav": ["Collections", "Kollektionen", "Коллекции", "Collections"], "collectionHeading": ["Two ways of seeing.", "Zwei Arten zu sehen.", "Два взгляда на мир.", "Deux façons de voir."], "collectionIntro": ["Explore the city and the quiet world of objects.", "Entdecken Sie die Stadt und die stille Welt der Dinge.", "Город и тихий мир предметов.", "Explorez la ville et le monde silencieux des objets."], "openCollection": ["Explore collection", "Kollektion ansehen", "Смотреть коллекцию", "Explorer la collection"], "workDetails": ["Artwork details", "Werkdetails", "О произведении", "Détails de l’œuvre"], "fullscreen": ["Full-screen view", "Vollbildansicht", "Полноэкранный просмотр", "Plein écran"], "exitFullscreen": ["Exit full screen", "Vollbild verlassen", "Выйти из полноэкранного режима", "Quitter le plein écran"], "previous": ["Previous photograph", "Vorheriges Foto", "Предыдущая фотография", "Photo précédente"], "next": ["Next photograph", "Nächstes Foto", "Следующая фотография", "Photo suivante"], "backGallery": ["All photographs", "Alle Fotografien", "Все фотографии", "Toutes les photographies"], "otherWorks": ["More from this collection", "Mehr aus dieser Kollektion", "Другие работы коллекции", "Autres œuvres de la collection"], "home": ["Home", "Startseite", "Главная", "Accueil"], "cityIntro": ["Architecture, streets and the play of light in urban space.", "Architektur, Straßen und das Spiel des Lichts im Stadtraum.", "Архитектура, улицы и игра света в городском пространстве.", "Architecture, rues et jeux de lumière dans l’espace urbain."], "stillIntro": ["Objects, textures and the subtle balance of light and shadow.", "Objekte, Texturen und das feine Gleichgewicht von Licht und Schatten.", "Предметы, фактуры и тонкий баланс света и тени.", "Objets, textures et équilibre subtil de la lumière et des ombres."], "browse": ["Explore the photographs.", "Entdecken Sie die Fotografien.", "Откройте для себя фотографии.", "Découvrez les photographies."], "digitalNote": ["Fine art photography", "Kunstfotografie", "Художественная фотография", "Photographie d’art"], "view": ["View artwork", "Werk ansehen", "Смотреть работу", "Voir l’œuvre"], "galleryHint": ["Use the arrow keys or swipe to browse.", "Mit Pfeiltasten oder Wischen navigieren.", "Листайте стрелками или свайпом.", "Utilisez les flèches ou balayez pour naviguer."]});
Object.assign(translations,{"bag": ["Selection", "Auswahl", "Подборка", "Sélection"], "openBag": ["Open selection", "Auswahl öffnen", "Открыть подборку", "Ouvrir la sélection"], "yourBag": ["Your selection", "Ihre Auswahl", "Ваша подборка", "Votre sélection"], "subtotal": ["Estimated subtotal", "Vorläufige Zwischensumme", "Предварительная сумма", "Sous-total indicatif"], "total": ["Estimated total", "Vorläufige Summe", "Предварительный итог", "Total indicatif"], "noShipping": ["Indicative prices only", "Nur Richtpreise", "Цены предварительные", "Prix indicatifs uniquement"], "checkout": ["View selection", "Auswahl ansehen", "Посмотреть подборку", "Voir la sélection"], "demoShop": ["Gallery preview. Sales are not open.", "Galerievorschau. Kein Verkauf.", "Галерея. Продажи ещё не открыты.", "Aperçu de la galerie. Ventes fermées."], "orderSummary": ["Selection summary", "Übersicht der Auswahl", "Сводка подборки", "Récapitulatif de la sélection"], "demoCheckout": ["Save or copy your selection. No order is sent and no payment is taken.", "Speichern oder kopieren Sie Ihre Auswahl. Keine Bestellung, keine Zahlung.", "Сохраните или скопируйте подборку. Заказ не отправляется, оплата не списывается.", "Enregistrez ou copiez votre sélection. Aucune commande ni aucun paiement."], "copyOrder": ["Copy selection", "Auswahl kopieren", "Копировать подборку", "Copier la sélection"], "copied": ["Selection copied.", "Auswahl kopiert.", "Подборка скопирована.", "Sélection copiée."], "copyManual": ["Copy the text below manually.", "Kopieren Sie den Text unten.", "Скопируйте текст ниже вручную.", "Copiez le texte ci-dessous."], "add": ["Add to selection", "Zur Auswahl hinzufügen", "В подборку", "Ajouter à la sélection"], "inBag": ["In your selection", "In Ihrer Auswahl", "В подборке", "Dans votre sélection"], "added": ["Added to your selection", "Zur Auswahl hinzugefügt", "Добавлено в подборку", "Ajouté à votre sélection"], "emptyBag": ["Your selection is empty.", "Ihre Auswahl ist leer.", "Ваша подборка пуста.", "Votre sélection est vide."], "backToCart": ["Back to selection", "Zurück zur Auswahl", "Вернуться в подборку", "Retour à la sélection"], "demoOrder": ["Personal selection (not an order)", "Persönliche Auswahl (keine Bestellung)", "Личная подборка (не заказ)", "Sélection personnelle (pas une commande)"], "catalogDemo": ["Artworks · indicative prices · sales not open.", "Werke · Richtpreise · kein Verkauf.", "Произведения · предварительные цены · продажи не открыты.", "Œuvres · prix indicatifs · ventes fermées."], "sample": ["Web preview · indicative price · not for sale yet.", "Webvorschau · Richtpreis · noch nicht erhältlich.", "Веб-превью · предварительная цена · пока не продаётся.", "Aperçu web · prix indicatif · pas encore en vente."], "collectionHeading": ["Different ways of seeing.", "Verschiedene Sichtweisen.", "Разные взгляды на мир.", "Différentes façons de voir."], "collectionIntro": ["Discover the city, objects and traces of time.", "Entdecken Sie Stadt, Dinge und Spuren der Zeit.", "Откройте город, мир вещей и следы времени.", "Découvrez la ville, les objets et les traces du temps."]});
Object.assign(translations,{vorontsovPosition:["A contemporary artistic profile inspired by classic analogue photography.", "Ein zeitgenössisches Künstlerprofil, inspiriert von klassischer Analogfotografie.", "Современный художественный образ, вдохновлённый традицией классической аналоговой фотографии.", "Un profil artistique contemporain inspiré de la photographie argentique classique."]});
const $=s=>document.querySelector(s), byId=id=>photos.find(p=>p.id===id), asset=p=>(lang==='en'?'':'../')+'assets/'+p.image, thumb=p=>(lang==='en'?'':'../')+'assets/'+p.thumb;
const pageWork=document.body.dataset.work||null,pageCollection=document.body.dataset.collection||null;
let visible=[],previewList=[];
let lang=document.documentElement.lang,artist='all',category=pageCollection||'all',tone='all',sorting='featured',query='',previewId=null,bag=[],toastTimer;
const storage={lang:'photostudio-club-language',bag:'photostudio-club-bag'};
try{const saved=JSON.parse(localStorage.getItem(storage.bag)||'[]');if(Array.isArray(saved))bag=[...new Set(saved.filter(id=>byId(id)))];}catch(e){}
const index=()=>languages.indexOf(lang), t=k=>(((typeof catalogCollections!=='undefined')&&catalogCollections[k]?.title)||translations[k]||((typeof extraTranslations!=='undefined')&&extraTranslations[k])||[k,k,k,k])[index()], name=p=>p.title[index()], desc=p=>p.description[index()], locale=()=>({en:'en-IE',de:'de-DE',ru:'ru-RU',fr:'fr-FR'}[lang]), money=n=>new Intl.NumberFormat(locale(),{style:'currency',currency:'EUR'}).format(n), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{if(bag.length)localStorage.setItem(storage.bag,JSON.stringify(bag));else localStorage.removeItem(storage.bag);}catch(e){}}
function subtotal(){return bag.reduce((n,id)=>n+byId(id).price,0);}
function countText(n){if(lang==='ru'){const ending=n%100>=11&&n%100<=14?'фотографий':n%10===1?'фотография':n%10>=2&&n%10<=4?'фотографии':'фотографий';return `${n} ${ending}`;}return `${n} ${lang==='de'?(n===1?'Foto':'Fotos'):lang==='fr'?(n===1?'photographie':'photographies'):(n===1?'photograph':'photographs')}`;}
function notify(key){const el=$('#toast');el.textContent=t(key);el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2200);}
function add(id){if(!byId(id)||bag.includes(id))return;bag.push(id);save();render();if($('#preview').open)renderPreview();notify('added');}
function remove(id){bag=bag.filter(x=>x!==id);save();render();if($('#preview').open)renderPreview();}
function addButton(p,style='add'){const inBag=bag.includes(p.id);return `<button class="${style}" data-add="${p.id}" ${inBag?'disabled':''}>${esc(t(inBag?'inBag':'add'))}${style==='add'?` <span aria-hidden="true">${inBag?'✓':'+'}</span>`:''}</button>`;}
function normalize(s){return s.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase(locale());}
const artistName=p=>t(p.author==='vorontsov'?'vorontsov':'author');
function matches(p){const terms=normalize(query.trim()).split(/\s+/).filter(Boolean);const haystack=normalize([name(p),desc(p),t(p.category),t(p.tone),artistName(p),...p.title].join(' '));return terms.every(term=>haystack.includes(term));}

const collectionInfo=typeof catalogCollections==='undefined'?{cityscape:{image:'city-038',intro:'cityIntro'},stilllife:{image:'still-010',intro:'stillIntro'}}:Object.fromEntries(Object.entries(catalogCollections).filter(([k,v])=>photos.some(p=>p.category===k)).map(([k,v])=>[k,{image:photos.find(p=>p.id===v.cover&&p.category===k)?.id||photos.find(p=>p.category===k).id,intro:v.intro,title:v.title}]));
const workUrl=p=>`works/${p.id}.html`, collectionUrl=k=>`collections/${k}.html`;
function galleryCard(p){return `<article class="gallery-card"><div class="photo-stage"><a class="photo" href="${workUrl(p)}" aria-label="${esc(t('view')+': '+name(p))}"><img src="${thumb(p)}" alt="${esc(name(p))}" width="${p.thumbWidth}" height="${p.thumbHeight}" loading="lazy" decoding="async"></a><button class="expand-photo" data-preview="${p.id}" data-aria="fullscreen" aria-label="${esc(t('fullscreen')+': '+name(p))}" title="${esc(t('fullscreen'))}">⛶</button></div><div class="product-info"><div><h3><a href="${workUrl(p)}">${esc(name(p))}</a></h3><p>${esc(artistName(p))} · <a href="${collectionUrl(p.category)}">${esc(t(p.category))}</a></p></div><span class="price">${money(p.price)}</span></div>${addButton(p)}</article>`;}
function renderCollections(){const el=$('#collectionCards');if(!el)return;el.innerHTML=Object.entries(collectionInfo).map(([k,v],i)=>`<a class="collection-card" href="${collectionUrl(k)}"><div class="collection-image"><img src="${asset(byId(v.image))}" alt="${esc(name(byId(v.image)))}" width="${byId(v.image).previewWidth}" height="${byId(v.image).previewHeight}" loading="lazy" decoding="async"></div><div class="collection-caption"><div><p class="eyebrow">0${i+1} / ${esc(countText(photos.filter(p=>p.category===k).length))}</p><h3>${esc(t(k))}</h3></div><span aria-label="${esc(t('openCollection'))}">↗</span></div></a>`).join('');}
function breadcrumbs(p){return `<nav class="breadcrumbs" aria-label="${esc(t('navigation'))}"><a href="index.html">${esc(t('home'))}</a><span aria-hidden="true">/</span><a href="index.html#collections">${esc(t('collectionsNav'))}</a><span aria-hidden="true">/</span>${p?`<a href="${collectionUrl(p.category)}">${esc(t(p.category))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(name(p))}</span>`:`<span aria-current="page">${esc(t(pageCollection))}</span>`}</nav>`;}
function renderRoute(){const el=$('#routeContent');if(!el)return;if(pageWork){const p=byId(pageWork), list=photos.filter(x=>x.category===p.category), i=list.indexOf(p), prev=list[(i+list.length-1)%list.length], next=list[(i+1)%list.length];const related=Array.from({length:Math.min(3,list.length-1)},(_,j)=>list[(i+j+1)%list.length]);el.innerHTML=breadcrumbs(p)+`<section class="work-layout"><div class="work-stage"><button class="work-image" data-preview="${p.id}" aria-label="${esc(t('fullscreen'))}"><img src="${asset(p)}" alt="${esc(name(p))}" width="${p.previewWidth}" height="${p.previewHeight}" fetchpriority="high"><span class="work-expand">⛶ ${esc(t('fullscreen'))}</span></button></div><div class="work-copy"><p class="eyebrow"><a href="${collectionUrl(p.category)}">${esc(t(p.category))}</a> / ${esc(t(p.tone))}</p><h1>${esc(name(p))}</h1><p class="work-author"><a href="authors/${p.author}.html">${esc(artistName(p))}</a></p><p>${esc(desc(p))}</p><p class="source-size">${esc(t('resolution'))}: ${p.width} × ${p.height} px</p><div class="work-purchase"><span class="price">${money(p.price)}</span>${addButton(p,'primary')}<p class="demo-note">${esc(t('sample'))}</p></div><div class="work-nav"><a href="${workUrl(prev)}" aria-label="${esc(t('previous'))}">← ${esc(t('previous'))}</a><a href="${workUrl(next)}" aria-label="${esc(t('next'))}">${esc(t('next'))} →</a></div></div></section><section class="related"><div class="section-head"><h2>${esc(t('otherWorks'))}</h2><a href="${collectionUrl(p.category)}">${esc(t('openCollection'))} ↗</a></div><div class="products">${related.map(galleryCard).join('')}</div></section>`;}else if(pageCollection){const v=collectionInfo[pageCollection],p=byId(v.image);el.innerHTML=breadcrumbs()+`<section class="collection-hero"><div><p class="eyebrow">${esc(t('collection'))} / ${esc(countText(photos.filter(x=>x.category===pageCollection).length))}</p><h1>${esc(t(pageCollection))}</h1><p>${esc(Array.isArray(v.intro)?v.intro[index()]:t(v.intro))}</p><p class="work-author"><a href="authors/${p.author}.html">${esc(artistName(p))}</a></p><a href="index.html#collections" class="text-link">← ${esc(t('collectionsNav'))}</a></div><a href="${workUrl(p)}" class="collection-cover"><img src="${asset(p)}" alt="${esc(name(p))}" width="${p.previewWidth}" height="${p.previewHeight}" fetchpriority="high"></a></section>`;}}
function render(){if($('#products')){visible=photos.filter(p=>(artist==='all'||p.author===artist)&&(category==='all'||p.category===category)&&(tone==='all'||p.tone===tone)&&matches(p));if(sorting!=='featured')visible.sort((a,b)=>sorting==='asc'?a.price-b.price:b.price-a.price);$('#resultCount').textContent=countText(visible.length);$('#products').innerHTML=visible.length?visible.map(galleryCard).join(''):`<p class="empty">${esc(t(artist==='vorontsov'&&!photos.some(p=>p.author==='vorontsov')?'noWorks':'emptyResults'))}</p>`;}if($('#sobolevCount'))$('#sobolevCount').textContent=countText(photos.filter(p=>p.author==='sobolev').length);renderRoute();$('#cartCount').textContent=bag.length;$('#total').textContent=money(subtotal());$('#checkout').disabled=!bag.length;$('#cartItems').innerHTML=bag.length?bag.map(id=>{const p=byId(id);return `<div class="cart-item"><img src="${thumb(p)}" alt=""><div><h3>${esc(name(p))}</h3><button class="remove" data-remove="${id}">${esc(t('remove'))}</button></div><strong>${money(p.price)}</strong></div>`;}).join(''):`<p class="muted">${esc(t('emptyBag'))}</p>`;document.dispatchEvent(new Event('gallery:render'));}
function renderPreview(){const p=byId(previewId);if(!p)return;const i=previewList.indexOf(previewId);$('#previewCounter').textContent=`${i+1} / ${previewList.length}`;$('#previewContent').innerHTML=`<div class="theater-image"><img src="${asset(p)}" alt="${esc(name(p))}" decoding="async" draggable="false"></div><div class="theater-caption"><div><h2 id="previewTitle">${esc(name(p))}</h2><p>${esc(artistName(p))} · ${esc(t(p.category))}</p></div><a class="theater-details" href="${workUrl(p)}">${esc(t('workDetails'))} ↗</a></div>`;document.querySelectorAll('[data-step]').forEach(b=>b.disabled=previewList.length<2);if(previewList.length>1){for(const offset of [-1,1]){const n=byId(previewList[(i+offset+previewList.length)%previewList.length]);if(n)new Image().src=asset(n);}}}
function openPreview(id){const p=byId(id);if(!p)return;previewId=id;previewList=(pageWork?photos.filter(x=>x.category===p.category):visible).map(x=>x.id);if(!previewList.includes(id))previewList=[id];renderPreview();show('preview');$('#preview [data-close]').focus();}
function stepPreview(delta){if(previewList.length<2)return;const i=previewList.indexOf(previewId);previewId=previewList[(i+delta+previewList.length)%previewList.length];renderPreview();}
function renderOrder(){$('#orderSummary').innerHTML=bag.map(id=>`<div class="order-line"><span>${esc(name(byId(id)))}</span><span>${money(byId(id).price)}</span></div>`).join('')+`<div class="order-line"><strong>${esc(t('total'))}</strong><strong>${money(subtotal())}</strong></div>`;$('#copyStatus').textContent='';}

function applyLanguage(){document.documentElement.lang=lang;$('#language').value=lang;document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));document.querySelectorAll('[data-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.aria)));document.querySelectorAll('[data-placeholder]').forEach(el=>el.placeholder=t(el.dataset.placeholder));if($('#filters'))$('#filters').innerHTML=['all',...new Set(photos.map(p=>p.category))].map(k=>`<button data-filter="${k}" aria-pressed="${k===category}">${esc(t(k))}</button>`).join('');document.querySelectorAll('[data-hero-caption]').forEach(el=>{const p=byId(el.dataset.heroCaption);if(!p)return;el.textContent=name(p)+' · '+artistName(p);el.closest('a').querySelector('img').alt=name(p);});renderCollections();$('#toast').hidden=true;render();if($('#preview').open)renderPreview();if($('#order').open)renderOrder();}
function show(id){const d=document.getElementById(id);if(!d.open)d.showModal();}function close(id){const d=document.getElementById(id);if(d.open)d.close();}
$('#language').addEventListener('change',e=>{if(languages.includes(e.target.value)){const prefix=lang==='en'?'':'../';const target=e.target.value==='en'?'':e.target.value+'/';const path=pageWork?`works/${pageWork}.html`:pageCollection?`collections/${pageCollection}.html`:'index.html';location.href=new URL(prefix+target+path,document.baseURI).href+location.hash;}});
$('#filters')?.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b||pageCollection)return;category=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();});
$('#artist')?.addEventListener('change',e=>{artist=e.target.value;render();});document.querySelectorAll('[data-show-author]').forEach(a=>a.addEventListener('click',()=>{artist=a.dataset.showAuthor;category='all';tone='all';query='';$('#artist').value=artist;$('#tone').value=tone;$('#search').value='';applyLanguage();}));
$('#tone')?.addEventListener('change',e=>{tone=e.target.value;render();});$('#sort')?.addEventListener('change',e=>{sorting=e.target.value;render();});$('#search')?.addEventListener('input',e=>{query=e.target.value;render();});$('#reset')?.addEventListener('click',()=>{artist='all';$('#artist').value=artist;category=pageCollection||'all';tone='all';sorting='featured';query='';$('#tone').value=tone;$('#sort').value=sorting;$('#search').value='';applyLanguage();$('#search').focus();});
$('#backToCart').addEventListener('click',()=>{close('order');show('cart');});$('#cartButton').addEventListener('click',()=>show('cart'));
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.add)add(b.dataset.add);if(b.dataset.remove)remove(b.dataset.remove);if(b.dataset.preview)openPreview(b.dataset.preview);if(b.dataset.step)stepPreview(Number(b.dataset.step));if(b.dataset.close)close(b.dataset.close);});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}));
document.addEventListener('keydown',e=>{if(!$('#preview').open)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepPreview(e.key==='ArrowLeft'?-1:1);}});
let touch=null;$('#previewContent').addEventListener('touchstart',e=>{if(e.touches.length===1)touch=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});$('#previewContent').addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)stepPreview(dx<0?1:-1);},{passive:true});$('#previewContent').addEventListener('touchcancel',()=>touch=null);
const full=$('#fullscreenToggle');if(!document.fullscreenEnabled||!$('#preview').requestFullscreen)full.hidden=true;full.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#preview').requestFullscreen();}catch(e){/* full-viewport dialog is already active */}});document.addEventListener('fullscreenchange',()=>{const label=t(document.fullscreenElement?'exitFullscreen':'fullscreen');full.setAttribute('aria-label',label);full.title=label;});$('#preview').addEventListener('close',()=>{if(document.fullscreenElement===$('#preview'))document.exitFullscreen().catch(()=>{});touch=null;});
$('#checkout').addEventListener('click',()=>{if(!bag.length)return;renderOrder();close('cart');show('order');});$('#copyOrder').addEventListener('click',async()=>{const text=['Photo Studio Club — '+t('demoOrder'),...bag.map(id=>`${name(byId(id))} — ${money(byId(id).price)}`),`${t('total')}: ${money(subtotal())}`].join('\n');try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(text);$('#copyStatus').textContent=t('copied');}catch(e){const area=document.createElement('textarea');area.value=text;area.readOnly=true;area.style.width='100%';area.setAttribute('aria-label',t('orderSummary'));$('#copyStatus').replaceChildren(area);area.select();try{if(document.execCommand('copy')){$('#copyStatus').textContent=t('copied');return;}}catch(e){}$('#copyStatus').prepend(document.createTextNode(t('copyManual')+' '));}});$('#year').textContent=new Date().getFullYear();applyLanguage();
