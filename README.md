# Reklamácia tovaru bez pokladničného bloku

Implementovaný prototyp (3. odovzdávka, predmet Používateľské rozhrania a používateľský zážitok).
Autorka: **Sofiia Redila**

Prototyp umožňuje podať reklamáciu tovaru aj bez pokladničného bloku: kúpu je možné preukázať
výpisom z účtu, potvrdením platby kartou, e-mailom s objednávkou alebo vernostnou kartou.
Postavený je na HTML, CSS a Reacte (Vite + TypeScript), vizuálne vychádza zo Simple Design System.
Nemá backend: údaje, súbory, nahrávanie a číslo reklamácie sú lokálne simulované.

## Videoprezentácia

**Video (max. 3 min):** <https://www.youtube.com/watch?v=1dODARtCjLQ>

Video ukazuje hlavný scenár PP01, problémový scenár PP02 a responzivitu (mobil aj desktop).

## Inštalácia a spustenie

Potrebný je [Node.js](https://nodejs.org/) vo verzii 20.19 alebo novšej (alebo 22.12+).

```bash
git clone https://github.com/rdlsssf/ux-reklamacia-bez-dokladu.git
cd ux-reklamacia-bez-dokladu
npm install
npm run dev
```

Aplikácia beží na adrese, ktorú vypíše Vite (predvolene <http://localhost:5173>).

Produkčné zostavenie a jeho náhľad:

```bash
npm run build     # kontrola typov + build do priečinka dist/
npm run preview
```

### Scenáre

Na úvodnej stránke `/` sa vyberá scenár. Každý scenár má aj vlastnú adresu:

| Adresa  | Scenár |
| ------- | ------ |
| `/pp01` | **PP01 – Reklamácia bez pokladničného bloku (hlavný).** Úvod → Produkt a dátum → Dôkaz o kúpe („Nemám blok“) → Alternatívny dôkaz (výber možnosti, nahratie súboru) → Vada a fotografia → Zhrnutie → Reklamácia prijatá. Vetva „Áno, mám blok“: prvý pokus o nahratie bloku (blok.heic) zlyhá, po „Skúsiť znova“ sa nahrá blok.jpg. |
| `/pp02` | **PP02 – Chyba pri nahrávaní fotografie (problémový).** Začína v kroku 3 s už vyplnenými krokmi 1 a 2. Prvý pokus o nahratie fotografie (IMG_2041.HEIC) zlyhá, popis vady ostane vyplnený, „Skúsiť znova“ nahrá vada.jpg → Zhrnutie → Reklamácia prijatá. |

Každá obrazovka má vlastnú adresu (napr. `/pp01/zhrnutie`), funguje šípka späť v aplikácii aj tlačidlo
Späť v prehliadači. Vyplnené údaje sa ukladajú do `sessionStorage`, nestratia sa pri chybe, návrate
ani obnovení stránky. Polia sú predvyplnené ukážkovými údajmi z Figma prototypu a dajú sa prepísať.

### Štruktúra kódu

```
src/
  components/   komponenty dizajnového systému (Button, Card, Tag, Notification,
                TextField, RadioGroup, UploadCard, Screen, Announcer, Icon)
  data/         lokálne simulované dáta (možnosti dôkazu, ukážkové súbory)
  services/     simulované nahrávanie súborov
  flow/         scenáre, router nad History API, stav reklamácie, navigácia
  screens/      jednotlivé obrazovky PP01 a PP02
  styles/       tokeny SDS, základné štýly, komponenty, rozloženie
```

## Reflexia

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne.**
V digitálnom prototype mala obrazovka Alternatívny dôkaz tlačidlo „Nahrať súbor“, po ktorom
nasledovalo ešte potvrdenie pred nahratím, a možnosti dôkazu (výpis z účtu, platba kartou, e-mail,
vernostná karta) sa nedali reálne prepínať – boli len obrázkom vybraného stavu. Voľba tak nemala
viditeľný vplyv na to, čo sa nahrá, a medzikrok s potvrdením bol zbytočný – používateľ už raz
povedal, čo chce nahrať. V implementácii sú možnosti skutočná skupina prepínačov (myš, dotyk aj šípky
na klávesnici), tlačidlo hovorí, čo sa nahrá („Nahrať výpis z účtu“), a súbor sa nahrá hneď,
bez potvrdenia. Každá možnosť si pamätá vlastný nahratý súbor, takže prepnutie nič nezmaže.

**Ktorý problém zostal nevyriešený.**
Prototyp nevie overiť, či nahratý dôkaz skutočne preukazuje kúpu (či je na výpise správna suma,
dátum a predajca). Používateľ sa o zamietnutí dozvie až po odoslaní, e-mailom. Nevyriešené je aj
nahrávanie HEIC fotografií z iPhonu: prototyp chybu jasne vysvetlí a zachová údaje, ale súbor
automaticky neprevedie do JPG – používateľ musí formát zmeniť sám. Nahrávanie je len simulované,
takže sa neoverilo správanie pri veľkých súboroch a pomalom pripojení.

**Čo by som testovala alebo zmenila v ďalšej iterácii.**
- Otestovať s používateľmi, či rozumejú rozdielu medzi možnosťami dôkazu a ktorú volia, keď majú
  viac možností naraz (napr. e-mail aj výpis).
- Pridať automatický prevod HEIC → JPG, prípadne odfotenie vady priamo fotoaparátom v mobile.
- Overiť, či je vhodné, že dátum nákupu je len približný (MM/RRRR), alebo či používatelia chcú
  zadať presný deň.
- Otestovať prototyp s čítačkou obrazovky (NVDA, VoiceOver) priamo s používateľmi.

### Najdôležitejšie zmeny oproti digitálnemu prototypu

| Digitálny prototyp (Figma) | Implementovaný prototyp |
| --- | --- |
| Možnosti dôkazu na PP01-4 sa nedali prepínať. | Skutočná skupina prepínačov (`fieldset` + `legend`), ovládateľná aj klávesnicou. |
| „Nahrať súbor“ → potvrdenie → nahraté. | Nahratie hneď po stlačení; tlačidlo nesie názov zvolenej možnosti. |
| Chyba nahrávania bola samostatná obrazovka a správny stav sa „nahrával“ pomocným tlačidlom „Nahrať správnu fotografiu“. | Jedna obrazovka s premenlivým stavom (prázdne → nahráva sa → chyba → nahraté). Pomocné tlačidlo je preč, „Skúsiť znova“ pokračuje v tej istej obrazovke. |
| Údaje pri chybe ostali len na obrázku. | Údaje sa skutočne zachovajú (stav aplikácie + `sessionStorage`) a hláška to potvrdí. |
| Polia sa nedali validovať. | Validácia povinných polí a dátumu, chyba pri poli, fokus na prvú chybu. |
| „Zmeniť“ v zhrnutí neviedlo nikam. | „Zmeniť“ otvorí príslušný krok a „Uložiť a späť na zhrnutie“ vráti používateľa späť. |
| Pevný rám telefónu 390 px. | Responzívne rozloženie: mobil na celú šírku s akciami pri spodnom okraji, desktop s panelom priebehu krokov, širšou formou a voľbami aj zhrnutím v dvoch stĺpcoch. |
| Na PP01-7 bola šípka späť. | Šípka späť je na potvrdení zámerne vynechaná – odoslanú reklamáciu nemožno vrátiť do úprav. |

**Prístupnosť:** viditeľné popisy polí, chyby prepojené cez `aria-describedby` a `aria-invalid`,
oznámenia nahrávania a chýb cez trvalé `aria-live` oblasti, po zmene obrazovky sa fokus presunie na
nadpis, odkaz „Preskočiť na obsah“, viditeľný fokus, dotykové plochy min. 44 px, farby SDS
s kontrastom aspoň 4,5 : 1, rešpektovanie `prefers-reduced-motion`. Automatická kontrola axe-core
na všetkých obrazovkách bez chýb.

## Deklarácia použitia AI

- **Použitie AI:** Áno
- **Nástroje:** Figma Make, Figma AI agent, Claude Code
- **Účely:**
  - *Figma Make* – vygenerovanie prvej verzie React projektu (štruktúra obrazoviek a komponenty
    v štýle Simple Design System), ktorý je prvým commitom repozitára.
  - *Figma AI agent* – pomoc pri úpravách obrazoviek vo Figma Design (Prototyp v2 po testovaní).
  - *Claude Code* – prepracovanie exportu na modulárny Vite + React projekt (komponenty, scenáre,
    simulované nahrávanie, prístupnosť, responzivita), kontrola buildu, prechod scenárov a návrh
    textu README.
  - *Moja práca* – výskum a testovanie s používateľmi, scenáre PP01 a PP02, návrh digitálneho
    prototypu v1 a v2 vo Figme, rozhodnutia o zmenách po testovaní, kontrola a úprava
    vygenerovaného kódu a textov, reflexia a videoprezentácia.
- **Kritické posúdenie:**
  - Kód z Figma Make som neprevzala bez zmeny: všetky obrazovky boli v jednom súbore, možnosti
    dôkazu sa síce prepínali, ale nahratý súbor bol napevno zobrazený ešte pred nahratím
    („Nahraté: vypis_marec.pdf“), tlačidlá „Nahrať súbor“ a „Zmeniť“ nerobili nič a údaje vo
    formulári sa pri prechode medzi obrazovkami strácali. Tieto časti sú prepracované.
  - Z exportu som odstránila Tailwind a interné nástroje Figma Make, ktoré projekt nepotreboval.
  - Pomocné tlačidlo „Nahrať správnu fotografiu“ z Figma prototypu (slúžilo len na preklik
    v prototype) som do implementácie nezaradila – nahradil ho skutočný stav po „Skúsiť znova“.

## Nepovinné podklady

- FigJam (výskum, scenáre, testovanie): <https://www.figma.com/board/DpyppXMoV2tA4k3v9o2Tlg/UX-Redila-Sofiia?node-id=33-181>
- Figma Design (Prototyp v1 a Prototyp v2 po testovaní): <https://www.figma.com/design/vEbH0nobxVFzgqcaW5v6J6/UX-Redila-Sofiia---Prototyp?node-id=0-1>
- Figma Make (pôvodný vygenerovaný projekt): <https://www.figma.com/make/0bQEKTAIPPxIitH9LRbl7m/Reklam%C3%A1cia-bez-dokladu>

### Prehľad obrazoviek a rámcov vo Figma Design v2

| Obrazovka v aplikácii | Rámec vo Figma Design |
| --- | --- |
| `/pp01/uvod` | PP01-1 Úvod reklamácie |
| `/pp01/produkt` | PP01-2 Produkt a dátum |
| `/pp01/doklad` | PP01-3 Dôkaz o kúpe, PP01-3a Mám blok, PP01-3b Chyba nahrávania bloku, PP01-3c Blok nahratý |
| `/pp01/alternativny-dokaz` | PP01-4a Alternatívny dôkaz – pred nahratím, PP01-4 Alternatívny dôkaz |
| `/pp01/vada`, `/pp02/vada` | PP01-5 Vada a fotografia, PP02-1 Chyba nahrávania, PP02-2 Fotografia nahratá |
| `/pp01/zhrnutie` | PP01-6 Zhrnutie |
| `/pp01/prijata` | PP01-7 Reklamácia prijatá |
