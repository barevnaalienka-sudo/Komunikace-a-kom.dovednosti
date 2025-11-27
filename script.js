// Předdefinovaná sada kartiček s pojmy z dokumentu "Politologie a mezinárodní vztahy"
let flashcards = [
    { 
        question: "Mezi bariéry ve vyjednávání lze zařadit", 
        answer: "-Vaše reakce<br>-partnerovy negativní emoce<br>-partnerův navyklý styl jednání<br>-partnerovo vnímání své vyjednávací síly" 
    },
    { 
        question: "Komunikace probíhá většinou ve", 
        answer: "-ve vztahové rovině<br>-ve věcné (obsahové) rovině" 
    },
    { 
        question: "Označte správný příklad manipulativní techniky „Tertium non datur“.", 
        answer: "-představuje, že existují pouze 2 možná řešení, např.: „buď jste s námi, nebo jste s teroristy“" 
    },
    { 
        question: "Dělení kritiky", 
        answer: "-skrytá<br>-neoprávněná<br>-oprávněná<br>-útočná (otevřená, agresivní)" 
    },
    { 
        question: "Za asertivní se považuje takové chování, kdy jednající člověk", 
        answer: "-má pozitivní postoj k druhým lidem<br>-dokáže přesně a jasně definovat, o co mu jde, co si myslí a jak prožívá" 
    },
    { 
        question: "Označte, které tvrzení nelze zařadit mezi pravidla ke zvládání konfliktů", 
        answer: "-všechna řešení nestojí za zvážení a promyšlení, myšlenky by měly být vylučovány<br>-konfliktům se vyhýbejte, aktivně je neřešte" 
    },
    { 
        question: "Uveďte typy dialogu z pohledu struktury dialogu", 
        answer: "-facilitovaný dialog<br>-potvrzovací dialog<br>-přímý dialog<br>-ověřovací dialog" 
    },
    { 
        question: "Postup, který může pomoci vyhnout se skutečným konfliktům. Musí být veden s ohledem na pozice a zájmy všech zainteresovaných stran. Situace „vítěz – vítěz“, která je dosažená otevřenými způsoby, je vždy žádoucím výsledkem. Označte jeho všechny správné názvy.", 
        answer: "-vyjednávání" 
    },
    { 
        question: "Jedná se o metodu řešení mezilidských konfliktů, při níž neutrální kvalifikovaná osoba pomáhá účastníkům konfliktu ve vzájemné komunikaci a dorozumění. Jejím cílem je dosažení spokojenosti i s výsledkem i průběhem řešení tohoto konfliktu. Je to metoda komunikace, která využívá poznatků z různých vědních oborů, nejčastěji z filozofie, sociální psychologie, sociologie a práva. Označte správný jednoslovný název.", 
        answer: "-mediace" 
    },
    { 
        question: "Pro zvládnutí kritiky se doporučuje použít některou z následujících technik. Která technika byla použita pro zvládnutí následující situace: Př.: „Jak to, že jsi ještě nepřipravil materiály na dnešní poradu!“„Uznávám, že jsem to měl připravit, ale zapomněl jsem na to.“„Už zas? To se ti stává pokaždé!“„Ano, máš pravdu, poslední dobou se mi to několikrát stalo.“", 
        answer: "-požádání o laskavost<br>-technika otevřených dveří" 
    },
    { 
        question: "Při komunikaci s člověkem s poruchami řeči je třeba", 
        answer: "-taktnosti a trpělivosti<br>-bedlivě udržovat oční kontakt<br>-vyvarovat se rozpaků<br>-dávat pokyny typu „zpomalte, uklidněte se“, apod." 
    },
    { 
        question: "Haptika znamená:", 
        answer: "-komunikaci dotekem" 
    },
    { 
        question: "Pro zvládnutí kritiky se doporučuje použít některou z následujících technik. Která technika byla použita pro zvládnutí následující situace: Př.: „Co přesně dělám špatně?“ „V čem ještě chybuji?“ „Jak se to konkrétně projevuje?“ „Jaké mám ještě nedostatky?“ „V čem ještě jsem tak hrozný?“", 
        answer: "-negativní dotazování" 
    },
    { 
        question: "Uveďte, o jaký typ dialogu se jedná. Jistě poznáte úryvek z knihy „Osudy dobrého vojáka Švejka za světové války“ J. Haška. Př.: „A najdete pana nadporučíka“ – „To nevím.“ – „Myslíte tedy, že pana nadporučíka nenajdete?“ – „To nemyslím.“ – „A kde myslíte, že by mohl být?“ – „To nevím.“", 
        answer: "-ověřovací dialog" 
    },
    { 
        question: "Z níže uvedených vyberte nejméně častý (nejnižší četnost výskytu) „zdroj konfliktů“ (Kurdek, 1994)", 
        answer: "-osobní vady – alkoholismus, nikotinismus, osobní hygiena, styl řízení vozidla" 
    },
    { 
        question: "Řešení konfliktů ve skupině v podnikatelské sféře má určitá specifika, proto využívá i specifických metod (technik). Označte správný název metody, techniky, která odpovídá níže uvedenému popisu. Příklad: „Skupina odborníků, která je geograficky vzdálena. Sepíšou se návrhy řešení, seznam se rozešle, členové mají vybrat určitý počet možných řešení, to se několikrát opakuje, až je shoda ve ‚finálním řešení‘.“", 
        answer: "-Delfská metoda" 
    },
    { 
        question: "Nonverbální komunikace rozlišuje tyto způsoby sdělování", 
        answer: "-řeč očí<br>-mimika<br>-kinestetika<br>-posturologie" 
    },
    { 
        question: "Označte, která ze zásad nepatří mezi pravidla pro efektivní komunikaci:", 
        answer: "-rozdílnost mezi verbálním a nonverbálním sdělením" 
    },
    { 
        question: "Jak reagovat na oprávněnou kritiku? Jak ji přijímat, jste-li na kritiku extrémně citliví?", 
        answer: "-uvědomte si, v čem se musíte zlepšit. Takováto situace už se nesmí stát.<br>-opřete se o své silné stránky – skutečně si to uvědomte<br>-nedychejte – podaří se Vám zachovat lépe klid<br>-předjímejte blížící se kritiku – vnímáme stresové reakce našeho organismu<br>-reagujte asertivně – pomůže Vám to uchovat si důstojnost a udržet diskusi v běhu" 
    },
    { 
        question: "Sociální komunikace zahrnuje:", 
        answer: "-plnění určitých funkcí – předání informace, sdělení emoce<br>-komunikanta<br>-komunikátora<br>-výsledek, dosažení či nedosažení efektu" 
    },
    { 
        question: "Které právo nám pomůže snížit pocity úzkosti a viny, pokud si troufneme jednat proti stereotypům? Pověra: „Měl bys znát odpovědi na všechny dotazy, týkající se možných důsledků tvého chování, protože když tyto odpovědi neznáš, nejsi si vědom následků a problémů, které působíš ostatním lidem, nejsi zodpovědný a měl bys být kontrolován.“", 
        answer: "-5. asertivní právo: Člověk má právo říci „já nevím“." 
    },
    { 
        question: "Mezi paralingvistické prostředky komunikace nepatří", 
        answer: "-parazitární slova" 
    },
    { 
        question: "Řešení konfliktů ve skupině v podnikatelské sféře má určitá specifika, proto využívá i specifických metod (technik). Označte správný název metody, techniky, která odpovídá níže uvedenému popisu. Příklad: „Řešení problému pomocí omezené diskuse a tajného hlasování. Návrhy řešení všech členů se zapíšou na tabuli, každý člen určí jejich pořadí, určí se celkové pořadí, diskutuje se, vysvětlují se preferovaná řešení.“", 
        answer: "-technika nominální skupiny" 
    },
    { 
        question: "Co patří mezi komunikační přístupy?", 
        answer: "-manipulace<br>-pasivita<br>-aserce<br>-agresivita<br>-asertivita" 
    },
    { 
        question: "Bariérou v komunikaci není:", 
        answer: "-Asertivita." 
    },
    {
        question: "Mezi zdroje osobnostních rozdílů lze zařadit",
        answer: "-skupinová příslušnost - k formálním i neformálním skupinám (např. pěstitelé bonsají)<br>-rodina<br>-dědičnost<br>-kultura"
    },
    {
        question: "Proxemika znamená",
        answer: "-sdělování vzájemným přiblížením či oddálením, fyzická vzdálenost zpravidla koreluje se vzdáleností psychickou. Vzdálenost ovlivňují genderové, statusové a společenské odlišnosti."
    },
    {
        question: "Bariéry v komunikaci vznikají dvojím způsobem, a to spontánně nebo prostřednictvím použití manipulativních technik. Označte způsoby spontánně vznikajících potíží.",
        answer: "-vynášením soudů<br>-lhostejností<br>-separací a ideovou partenogenezí"
    },
    {
        question: "Přeceňování interních faktorů (osobnostní vlastnosti člověka) a podceňování faktorů externích (situace, kontext, v němž se člověk nachází) lze označit jako.",
        answer: "-atribuční chybu"
    },
    {
        question: "Jaké předpoklady je třeba splnit, pokud usilujeme o porozumění, o důvěru?",
        answer: "-sebepřijetí<br>-opravdovost"
    },
    {
        question: "Uveďte, co může způsobovat komunikační bariéry (obtíže), které mohou působit jako",
        answer: "-deficit porozumění sdělovanému<br>-horší schopnost se vyjádřit<br>-nezvládnutí konotačního významu komunikace<br>-absence jazykových kompetencí"
    },
    {
        question: "Nonverbální komunikace rozlišuje tyto způsoby sdělování",
        answer: "-posturologie<br>-mimika<br>-řeč očí" // Poznámka: Kinestetika je v prvním souboru, posturologie, mimika a řeč očí v druhém, pro úplnost je lepší nechat širší variantu z prvního souboru. Zde ponechávám to, co je označeno ve druhém dokumentu.
    },
    {
        question: "Vymezte charakteristiky \"problémových lidí\"",
        answer: "-nedělají to, co je žádoucí, a naopak dělají, co žádoucí není, aby dělali, a je obtížné to změnit<br>-je obtížné změnit jejich chování, ale lze s nimi komunikovat tak, aby se změnili sami<br>-ve společnosti existuje \"společenský konsensus\", který říká, jaké chování lidí je považováno za problémové, kteří lidé jsou problémoví"
    },
    {
        question: "Jak lze označit komunikaci, která zahrnuje nejen účastníky komunikace, ale i komunikační prostředky, probíhá v určitém kontextu, plní určité funkce a ve výsledku dosahuje či nedosahuje nějakých efektů. Lze ji specifikovat jako interakce prostřednictvím symbolů verbálních nebo neverbálních. Chápeme ji jako interakční proces mezilidského dorozumívání, kdy dochází ke sdělování významů pomocí konvenčních znaků.",
        answer: "-sociální"
    },
    {
        question: "Percepce je zkreslována následujícími vlivy",
        answer: "-implicitními teoriemi osobnosti - jedná se o jakýsi systém pravidel, která určují, které vlastnosti osobnosti se společně vyskytují a které nikoli.<br>-stereotyp - znamená zafixování vnímání a je typem schématu.<br>-kauzální atribuování - připisování významu určitému objektu nebo situaci, např. přeceňování interních faktorů (osobnostní vlastnosti člověka) a podceňování faktorů externích (situace, kontext, v němž se člověk nachází)."
    },
    {
        question: "Které právo nám pomůže snížit pocity úzkosti a viny, pokud si troufneme jednat proti stereotypům? Pověra: „Naši bližní často dokážou logicky racionalizovat nejrůznější požadavky, které na nás mají a důvody, pro které bychom neměli dělat to a ono a měli dělat to nebo něco jiného.\"",
        answer: "-8. asertivní právo: Člověk má právo dělat nelogická rozhodnutí."
    },
    {
        question: "Pro zvládnutí kritiky se doporučuje použít některou z následujících technik. Která technika byla použita pro zvládnutí následující situace. Př. Namísto \"Ty nevidíš, že umývám okna, ležíš si na gauči a ještě čteš noviny!\" - \"Prosím Tě, pomoz mi dnes s úklidem.\"",
        answer: "-požádání o laskavost"
    },
    {
        question: "Komunikace = znamená",
        answer: "-„něco spojovat\"<br>-výměnu informací<br>-práci s informacemi, jejich analýzu, sdílení"
    },
    {
        question: "Mezi nejobvyklejší bariéry komunikace lze řadit",
        answer: "-sémantické problémy<br>-věrohodnost zdroje<br>-odlišnost postojů, názorů, znalostí a zkušeností"
    },
    {
        question: "Označte správný příklad manipulativní techniky \"zavádějící srovnání\"",
        answer: "-kilo peří x kilo železa"
    }
];

let currentCardIndex = 0;
const flashcardElement = document.getElementById('flashcard');
const questionElement = document.getElementById('question');
const answerElement = document.getElementById('answer');
const flipCardButton = document.getElementById('flip-card');
const nextCardButton = document.getElementById('next-card');
const addCardButton = document.getElementById('add-card-btn');
const newQuestionInput = document.getElementById('new-question');
const newAnswerInput = document.getElementById('new-answer');
const messageBox = document.getElementById('message-box');

// --- Funkce pro zobrazení a správu kartiček ---

/** Zobrazí aktuální kartičku na obrazovce. */
function displayCard() {
    if (flashcards.length === 0) {
        questionElement.textContent = "Žádné kartičky. Přidejte nějaké!";
        answerElement.textContent = "Žádné kartičky.";
        return;
    }

    const card = flashcards[currentCardIndex];
    questionElement.textContent = card.question;
    
    // Používáme innerHTML pro zobrazení zalomení řádků (<br>)
    answerElement.innerHTML = card.answer; 
    flashcardElement.classList.remove('is-flipped'); // Zajistí, že je vidět otázka
}

/** Přetočí kartičku. */
function flipCard() {
    flashcardElement.classList.toggle('is-flipped');
}

/** Zobrazí další kartičku v pořadí. */
function nextCard() {
    // Resetuje třídu, aby se kartička hned nepřetočila, pokud byla předtím otočená
    flashcardElement.classList.remove('is-flipped'); 
    
    // Přejde na další kartičku a pokud je poslední, začne znovu
    currentCardIndex = (currentCardIndex + 1) % flashcards.length; 
    
    // Krátká prodleva pro vizuální efekt
    setTimeout(displayCard, 300); 
}

// --- Funkce pro přidání nové kartičky ---

/** Zobrazí zprávu (úspěch/chyba) pro uživatele. Používá vlastní box místo alert(). */
function showMessage(text, isError = false) {
    messageBox.textContent = text;
    messageBox.style.display = 'block';
    
    // Změna barvy pro chybu
    if (isError) {
        messageBox.style.backgroundColor = '#fce8e8'; // Světle červená
        messageBox.style.color = '#c00'; // Tmavě červená
        messageBox.style.borderColor = '#c00';
    } else {
        messageBox.style.backgroundColor = '#e6ffed'; // Světle zelená
        messageBox.style.color = '#00701a'; // Tmavě zelená
        messageBox.style.borderColor = '#00701a';
    }

    // Skryje zprávu po 3 sekundách
    setTimeout(() => {
        messageBox.style.display = 'none';
    }, 3000);
}

/** Zpracuje přidání nové kartičky ze vstupních polí. */
function addNewCard() {
    const question = newQuestionInput.value.trim();
    
    // Nahradí zalomení řádku z textarea za HTML tagy <br> pro správné zobrazení odstavců/bodů.
    let answer = newAnswerInput.value.trim();
    answer = answer.replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');

    // Validace vstupů
    if (question === "" || answer === "") {
        showMessage("Vyplňte prosím obě pole (otázku i odpověď)!", true);
        return;
    }

    // Vytvoří novou kartičku
    const newCard = { question: question, answer: answer };
    flashcards.push(newCard);

    // Zpráva o úspěchu a reset formuláře
    showMessage("Nová kartička byla úspěšně přidána!", false);
    newQuestionInput.value = "";
    newAnswerInput.value = "";
    
    // Pokud je to první kartička, okamžitě ji zobrazí
    if (flashcards.length === 1) {
        currentCardIndex = 0;
        displayCard();
    }
}

// --- Spuštění a naslouchání událostem ---

// Připojení event listenerů
flipCardButton.addEventListener('click', flipCard);
nextCardButton.addEventListener('click', nextCard);
addCardButton.addEventListener('click', addNewCard);

// Inicializace zobrazení první kartičky při načtení
displayCard();