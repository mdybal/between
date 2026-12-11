import { threats } from './threats'
import type { HtmlString, Threat, ThreatQuestion, MaskSection } from '@/types'

/**
 * Polish threat text data.
 *
 * This file contains Polish translations of text fields (name, description,
 * knownFacts, questions) for threats. The non-text fields (id, type,
 * threatLevel, status, firstEncountered, clueImages) are stored in threats.ts.
 *
 * To add Polish translations, add entries with the same id as in threats_en.ts
 * and replace the text fields with Polish translations.
 *
 * The `description` field may contain a small subset of inline HTML
 * (e.g. `<br>`, `<p>`) to allow paragraph / line-break formatting. The
 * renderers consume it via `dangerouslySetInnerHTML` so the tags take
 * effect — never interpolated as plain text, or the tags will appear
 * literally.
 */
export interface ThreatText {
  id: string
  name: string
  description: HtmlString
  knownFacts?: string[]
  questions: ThreatQuestion[]
  mask?: MaskSection
}

export const threatsPl: ThreatText[] = [
  {
    id: 'mastermind-conspiracy',
    name: 'Spisek Theodory Brathwaite',
    description:
      'Theodora Brathwaite studiuje ogromną mapę Londynu zamontowaną na ścianie gabinetu. Mosiężne szpilki w kształcie sztyletów zaznaczają różne miejsca w mieście, lokalizacje ważne dla jakiegoś wielkiego planu (można zauważyć szpilkę na Domu Hargrave\'a). Nagle wstaje, przemierza pokój i wbija jeden z mosiężnych sztyletów w Pałac Buckingham.',
    knownFacts: [
            '1834: Szesnastoletnia Theodora zostaje pojmana przez Królewską Marynarkę Wojenną. Jest już znana jako legendarna Królowa Piratów z Barbudy, a jej schwytanie uchodzi za znaczące zwycięstwo Imperium Brytyjskiego. Młoda księżniczka Wiktoria, oczarowana opowieściami o Królowej Piratów, wstawia się za Theodorą i wyjednuje jej wolność. Od tej pory Theodora wykorzystuje swoje umiejętności (i statki) w legalnych przedsięwzięciach.',
            '1844: Pani Brathwaite przybywa do Londynu w wieku dwudziestu sześciu lat. Rzuca się w wir zakupów, wykupując nieruchomości i przedsiębiorstwa, które później staną się fundamentem jej ogromnej fortuny. Jest ozdobą londyńskich salonów, a skandaliczne plotki sugerują, że młoda królowa Wiktoria wzięła ją sobie za kochankę.',
            '1857: Pani Brathwaite (ponownie) zdobywa sławę dzięki balom maskowym, które wydaje w Brathwaite Hall — wydarzeniom, które dziś są legendarne z powodu oferowanej tam rozpusty. Królowa Wiktoria, która przyjęła program moralności i pobożności dla swoich poddanych, grozi przejęciem Brathwaite Hall, jeśli zgromadzenia nie ustaną, co rozgniewało panią Brathwaite i doprowadziło do rozłamu między nimi.',
            '1861: Pani Brathwaite próbuje powstrzymać wprowadzenie pewnego cła importowego, które kosztowałoby jej przedsiębiorstwa mnóstwo pieniędzy. Zręcznie manipuluje Parlamentem i jest o krok od zwycięstwa, gdy zakulisowe działania królowej Wiktorii dodają sił zwolennikom cła i staje się ono prawem.',
    ],
    questions: [
      {
        question: 'Jak Mistrzyni Zbrodni zamierza zniszczyć Koronę? (Złożoność: 8)',
      }
    ],
  },
    {
    id: 'james-street-ghost',
    name: 'Duch z St. James\'s Street',
    description:
      'Stary egzemplarz „The Illustrated Police News", tabloidu słynącego z pikantnych, krwiopijczych opowieści wątpliwego pochodzenia, zawiera historię o młodej pokojówce, Ginny Hess, która została znaleziona martwa — w domu jej pracodawcy przy St. James\'s Street kilka miesięcy temu. Historia głosi, że dom jest nawiedzony i że niemal na pewno to widok ducha spowodował, że młoda pokojówka zmarła z czystego przerażenia. Po pobieżnym dochodzeniu dowiadujecie się dokładnego adresu nawiedzonego domu — 18 St. James\'s Street — oraz nazwiska rodziny, która tam mieszka, Beale\'ów.',
    questions: [
      {
        question: 'Jak sprawić, by ten duch przeszedł do następnego świata? (Złożoność: 6)',
        answer: 'W domu na St. James uwięzione są duchy całej rodziny i służby, która mieszkała tu 200 lat temu. Nieślubne dziecko pana domu zostało zamordownae w okrutny sposób i zemśiło się na swoich oprawcach zza grobu paląc ich żywcem. Teraz żadne z nich nie może zaznać spokoju, dopóki śmierelni nie wysłuchają historii dziecka do końca.'
      },
    ],
    mask: {
      title: 'Maska Niespokojnych',
      description:
        'Każdy Łowca opowiada retrospekcję ze swojego dzieciństwa, gdy doświadczył nawiedzenia.',
    },
  },
  {
    id: 'limehouse-lurker',
    name: 'Zmora z Limehouse',
    description:
      'Jen Johnson, właścicielka palarni opium w Limehouse, opowiada wam historię, która jeszcze nie dotarła do Scotland Yardu ani do gazet: trzy osoby zostały znalezione martwe w ostatnich dniach, ciała całkowicie pozbawione krwi. Pierwszą był prostytutka o imieniu Miękki Jimmy, znaleziony w ciemnym rogu palarni opium; drugą była młoda matka, Charla Bell, znaleziona w zaułku za szkołą w Limehouse; a trzecią był chiński żeglarz, Zhao Donghai, znaleziony przed barem w pobliżu Regent\'s Canal Dock, „Dog & Whistle". Jen, nieformalna liderka społeczności w Limehouse, trzyma ciała w piwnicy; waha się, czy iść do władz, ponieważ obawia się, że to sprawi kłopoty niewielkiej, ale kwitnącej chińskiej społeczności imigrantów w dzielnicy. Słyszała, że Dom Hargrave ma doświadczenie w sprawach takich jak ta, i poprosiła was o pomoc.',
    questions: [
      {
        question: 'Czy wampir jest młody czy stary? (Złożoność: 4)',
        answer: 'Wampir został przemieniony wiele dekad (wieków?) temu'
      },
      {
        question: 'Gdzie znajduje się gniazdo wampira? (Złożoność: 4)',
        answer: `Wampir ma trzy różne kryjówki w starych, rzymskich tunelach pod palarnią opium, szkołą w Limehouse i barem Dog & Whistle. Nie może swobodnie przemieszczać się między nimi z powodu budowy kanałów Bazalgette'a. Krew zachowuje się dziwnie, gdy Zmora jest w pobliżu.`,
      },
    ],
    mask: {
      title: 'Maska Słońca',
      description:
        'Każdy Łowca opowiada sen, który kiedyś miał o pierwotnej Ziemi: cofając się w czas starożytnego morza, cofając się w czas, gdy duchy chodziły po ziemi, gdy Słońce było nowe, a starożytni Bogowie władali światem.',
    },
  },
  {
    id: 'cremorne-gardens',
    name: 'Stwór z Ogrodów Cremorne',
    description:
      'Niezawodny szmatławiec „The Illustrated Police News", od jakiegoś czasu publikuje historie o tak zwanej Kreaturze z Ogrodów Cremorne (czasem nazywanym Stworem z Chelsea Harbor, a rzadziej Potworem z Cheyne Walk). Stworzenie, opisywane jako „rybolud" lub „rybi człowiek", terroryzuje z cieni spacerowiczów szukających rozrywki, strasząc ich, gdy zostanie dostrzeżone, jak się skrada, ale rzadko wchodząc w bezpośredni kontakt. Mężczyźni i kobiety byli zwabiani na koniec pobliskiego pomostu przez „dziwną pieśń" podczas przechadzki, choć po zakończeniu „zaklęcia" pieśni nie pamiętali, jak się tam znaleźli. Wszystko to można by łatwo zrzucić na histerię albo na jakiś wyrafinowany żart kogoś, kto ma urazę do Ogrodów Cremorne, gdyby nie fizyczny atak na młodą parę, Simona Piedmondta i Beulah Thrum. Pan Piedmont i panna Thrum opisali, jak stworzenie rzuciło się na nich z pozycji kucanej, niczym kot, i rozszarpało płaszcz panny Thrum. Scotland Yard prowadzi dochodzenie.',
    questions: [
      {
        question: 'Czy stworzenie jest prawdziwe, czy to mistyfikacja? (Złożoność: 4)',
        answer: 'Stworzenie jest mistyfikacją - człowiek (lub kilku ludzi) w kostiumie.'
      },
      {
        question: 'Kto stoi za mistyfikacją i dlaczego? (Złożoność: 4)',
        answer: `Rybi człowiek nigdy nie istniał, ale nie istniała też Abigail Simpson, córka Thomasa Simpsona. Abigail jest syreną, która zahipnotyzowała starego Thomasa i Abla, po czym przywdziała kostium, by sprzedać Ogrody Cremorne lady Brathwaite. Przekonana przez Ludwiga, dołączyła do Domu Hargrave'a.`
      }
    ],
    mask: {
      title: 'Maska Hulaszczej Zabawy',
      description:
        'Każdy Łowca opowiada retrospekcję o ostatnim naprawdę zabawnym dniu, jaki przeżył.',
    },
  },
  {
    id: 'figgs-pigs',
    name: 'Świńskie Figgle',
    description:
      `Podczas przechadzki po Ogrodach Cremorne Singh zwęszył apetyczny aromat mięsnego ciasta. Jako iż nie zjadł porządnego śniadania, podążył za zapachem do niewielkiego stoiska z jedzeniem zwanego „Figg's Pigs". Jowialny właściciel podał jemu i innemu dżentelmenowi parujące mięsne ciasto. Obaj delektowali się pierwszymi kęsami, aż ze zgrozą odkryli, że ciasto zawiera ludzkie mięso! Drugi mężczyzna (jak się okazało, detektyw Scotland Yardu), przeskoczył ladę w pogoń i szybko zatrzymał właściciela straganu — pana Figga. Przez całe zajście pan Figg śmiał się maniakalnie i śpiewał o „Trzech Świnkach"<br>
      Wkrótce okazało się, że pan Figg nie działał sam — cała jego rodzina była zamieszana w makabryczny interes sprzedaży ciast z ludzkiego mięsa. Policja przeprowadziła nalot na rezydencję Figgów, ale jego żona, Hortencia, i dwóch synów, Obert i Patrick, zbiegli. Łowcy muszą powstrzymać rodzinę Figgów, nim padną kolejne ofiary.`,
    questions: [
      {
        question: 'Za jakie zwierzę uważa się Patrick Figg? (Złożoność: 2)',
      },
      {
        question: 'Jaki typ ofiar preferuje Obert Figg? (Złożoność: 2)',
      },
      {
        question: 'Co straciła Hortencia Figg, co próbuje odzyskać lub sobie przypomnieć? (Złożoność: 2)',
      }
    ],
    mask: {
      title: 'Maska Świni',
      description:
        'Każdy Łowca opowiada sen o pogańskim bogu świń, Moc\'h. Czy Moc\'h zażądał ofiary z bogactwa, statusu czy krwi? Co złożyli w ofierze?',
    },
  },
  {
    id: 'whateley-camera',
    name: 'Aparat Whateleya',
    description:
      `Biblioteka Domu Hargrave'a zawiera badania nad tak zwanym Aparatem Whateleya, jedną z pierwszych na świecie kamer typu mokrej płytki. Znane są przypadki, że osoby sfotografowane tym aparatem znikają bez śladu. Amerykański naukowiec i filozof, Atticus Whateley, studiował ten aparat przez wiele lat i wysunął teorię o Wonnej Pustce" — rodzaju proto-Ziemi, która istniała w niemal całkowitej ciemności i była domem potężnych bytów, wygnanych przez Boga pierwszego dnia Stworzenia. Wierzył, że niektóre z tych bytów mogą wciąż działać w naszym świecie, ukryte przed oczami śmiertelników, być może za pośrednictwem powszednich przedmiotów, takich jak ten aparat. Choć jego badania nie potrafiły udowodnić istnienia Wonnej Pustki, udało mu się wykazać, w jaki sposób aparat powodował, że ludzie byli porwani do innego wymiaru; niestety, zanim zdążył przedstawić swoją pracę do oceny, został zabity, jego notatki zniszczono, a aparat zaginął. <br>
      Przed tygodniem zniknęła piękna aktorka i przyjaciółka Beulah Thrum, Penelope Levy. Po raz ostatni widziano ją w The Society Obscura z narzeczonym Beulah, Simonem Piedmontem.`,
    questions: [
      {
        question: 'Jakie okoliczności sprawią, że osoba sfotografowana tym aparatem zniknie? (Złożoność: 8)',
      },
    ],
  },
  {
    id: 'sally-no-face',
    name: 'Sally Bez Twarzy',
    description:
      `Praczka Clara Yarborough została znaleziona martwa w korytarzu swojej kamienicy czynszowej w Whitechapel. Jej twarz została starannie usunięta. To już trzecia taka zbrodnia w tym miesiącu — pozostałe dwie ofiary, Edward Clive i Dolly Merryweather, również mieszkały w Whitechapel.<br>
      Ludzie już mówią, że to sprawka starej Sally Bez Twarzy, ale Sally Bez Twarzy to tylko legenda; dzieci śpiewają o niej na ulicach, odkąd ktokolwiek sięga pamięcią:<br>
      <p>
      <i>Biedna Sally — w ogniu cała,<br>
      jej uroda poszła w żar.<br>
      Jeśliś piękna — strzeż się, mała,<br>
      przyjdzie zabrać piękną twarz!</p>`,
    questions: [
      {
        question: 'Gdzie ukrywa się zabójca? (Złożoność: 4)'
      },
      {
        question: 'Jak zabójca wybiera swoje ofiary? (Złożoność: 6)'
      },
      {
        question: 'Kim naprawdę jest zabójca i co doprowadziło go do tego szaleństwa? (Złożoność: 8)'
      },
    ],
    mask: {
      title: 'Maska Piękna',
      description:
        'Każdy Łowca opowiada retrospekcję z chwili, gdy czuł się naprawdę piękny.',
    },
  },
]

/**
 * Merges threat base data with Polish text to produce full Threat objects.
 */
export function getThreatsPl(): Threat[] {
  return threats.map((threat) => {
    const text = threatsPl.find((t) => t.id === threat.id)
    if (!text) {
      throw new Error(`Missing Polish text for threat: ${threat.id}`)
    }
    return {
      ...threat,
      name: text.name,
      description: text.description,
      knownFacts: text.knownFacts,
      questions: text.questions,
      mask: text.mask,
    }
  })
}