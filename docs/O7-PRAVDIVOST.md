# O7 – Pravdivost webu superkasa.cz (14. 12. 2026)

Větev `opencode/O7-pravdivost-webu`, základ `origin/main` = `57589b2` (repo `superkasa-web`, nic jsem v něm nezměnil).
Web jsem četl jen lokálně na `127.0.0.1:7698`, žádné formuláře neodesílány, nic nenasazeno.
Prošel jsem 52 stránek × 3 jazyky (cs, vi, en) = 156 stránek na 375×812. Snímky v JPG a jen k nálezům
v `docs/pravdivost-o7/` (celkem 29 souborů, z toho 5 nových důkazů).

Všechny odkazy a obrázky na procházených stránkách načteny bez HTTP chyby. Uříznuté texty v detektoru
byly buňky srovnávacích tabulek a krátké značky; na snímcích nejsou viditelné ořezy, které by bránily čtení.

## Tabulka nálezů a dotazů

| Adresa | Dnešní text | Proč je špatně / dotaz | Návrh věty | Snímek |
|---|---|---|---|---|
| `jak-vybrat-pokladnu.html` | „Kavárna, která chce navíc Receptury a normy za 79 Kč, platí 178 Kč měsíčně.“ | Rozporuje platné „vše je v ceně tarifu, žádné placené doplňky“. | „U SuperKasy je cena 99 Kč měsíčně nebo 990 Kč ročně, vždy včetně DPH; Receptury a normy jsou součástí tarifu.“ | `pravdivost-o7/dukaz-jak-vybrat.jpg` |
| `obchodni-podminky.html` (záruka) | „...vrácení všech peněz ... (měsíční nebo roční pronájem, koupě licence i **placené doplňky**) ...“ | Zmiňuje placené doplňky, které už neexistují. | „...vrácení měsíčního nebo ročního pronájmu či kupní ceny licence...“ | `pravdivost-o7/dukaz-podminky.jpg` |
| `cenik.html` (věta pod tarify) | „Kdo měl dřív zaplacené doplňky nebo Komplet, má předplatné automaticky prodloužené v poměru staré a nové ceny.“ | **Dotaz:** jde jen o zdůvodnění přechodu starých zákazníků, nebo je „Komplet“ stále platný tarif? | Pokud jde o historii: „Zákazníkům z původních tarifů jsme cenu upravili automaticky, bez zásahu z jejich strany.“ | `pravdivost-o7/dukaz-cenik.jpg` |
| `vi/cenik.html` | „Ai đã trả tiền phụ phí hoặc gói Komplet trước đây...“ | Stejný dotaz ve vietnamštině; slovo „Komplet“ je ponecháno. | Sjednotit s českou verzí po rozhodnutí výše. | `pravdivost-o7/dukaz-vi-cenik.jpg` |
| web celkem | nikde jsem nenašel „osobně 1 990 Kč“; na ceníku je jen „Na dálku Zdarma“ | **Dotaz:** má se osobní pomoc uvést na veřejný web, nebo je jen v interním postupu? | Pokud ano: „Osobní pomoc u vás za 1 990 Kč; na dálku zdarma.“ | `pravdivost-o7/cs-cenik.jpg` |
| `en/co-musi-byt-na-uctence.html` | „zákon o DPH (the VAT Act)“, „zákon o ochraně spotřebitele (the Consumer Protection Act)“ | České názvy zákonů jsou doplněny anglickým výkladem – záměr, ne chyba. | Ponechat, jen sjednotit velká písmena. | `pravdivost-o7/dukaz-en-uctenka.jpg` |
| `srovnani-pokladnich-systemu.html` | „Licence SNADNO stojí 590 Kč měsíčně...“, hardware 9 990–22 990 Kč | Jde o ceny konkurence, ne SuperKasy; záměr. | Ponechat s výslovným „u konkurence“. | `pravdivost-o7/cs-cenik.jpg` |
| `eet-off-pausalni-dan.html` | „přírážka 1 400 Kč měsíčně“ | Jde o státní paušální daň, ne o cenu SuperKasy; záměr. | Ponechat. | `pravdivost-o7/cs-eet-off-pausalni-dan.jpg` |

## Ověřené jako pravdivé

99 Kč měsíčně / 990 Kč ročně včetně DPH, zkouška 10 dní, licence 2 990 Kč se 2 roky aktualizací,
vrácení peněz do 30 dnů, platby kartou od 0,7 %, terminál i brána Teya, EET 2.0 od 1. 1. 2027
(v návodech), bez poplatků z tržeb. Tarif Zdarma je popsán v obchodních podmínkách.

Co zbývá: rozhodnout dva dotazy (Komplet, osobní pomoc) a odstranit dvě věty o placených doplňcích.
Nic nenasazeno, do `main` nic.
