# Volitelné měření návštěvnosti Umami – příprava

**Výchozí stav je vypnuto.** Výchozí sestavení nepřidá analytické prvky, ovládání, síťové požadavky ani povolení v CSP. Tuto větev nenasazovat bez revize. Měření nepokrývá aplikaci pokladny.

## Zapnutí až po schválení

1. V účtu Umami Cloud ověřit Settings → Account → Data region: EU a tarif Hobby, schválit podmínky zpracování a zkontrolovat zveřejněné informace. Do sestavení patří pouze veřejné ID webu, nikdy API klíč.
2. V oddělené větvi sestavit `SK_UMAMI_ENABLE=1 SK_UMAMI_SITE_ID=<veřejné-uuid> node tools/sestavit.mjs`, pak `node tools/overit.mjs` a `node tools/overit-umami.mjs`. Při ověřování bez produkčního sběru přesměrovat v testovacím prohlížeči POST na stub (ponechat CORS) a nic neposílat do skutečného účtu.
3. Zkontrolovat přístup ke statistikám a sběr jen na veřejném webu. Po schválení samostatně rozhodnout o nasazení.
4. Výchozí vypnutý build obnoví stav bez analytiky. Nemění účet, dříve zaznamenaná data ani jejich retenci.

Web neposílá záznamy obrazovky, externí skript, pixel Meta, událost dokončené registrace ani obsah poradny. Posílá pouze zobrazení šesti druhů veřejných stránek v každém jazyce a klik na primární odkaz „Vyzkoušet zdarma“ na úvodu, nikoli odkaz Google nebo placený tarif. Žádné parametry původu/referrer se neodesílají. Měření po souhlasu je volitelné; preferenci uchovává místní úložiště 90 dní. Po odvolání nebo GPC/DNT se neodesílá. Kód kampaně se smí po souhlasu použít i na dalších povolených stránkách téhož panelu, nejdéle 30 minut; odvolání stav maže. Po zavření panelu kód zaniká. Pohyb na `app.superkasa.cz` se nesleduje.

Povolené hodnoty vyžadují celou trojici: `utm_source=facebook|instagram|meta`, `utm_medium=paid_social|cpc`, `utm_campaign=superkasa-vecerky|test-superkasa`. Testovací URL při schváleném nasazení: `https://superkasa.cz/?utm_source=meta&utm_medium=paid_social&utm_campaign=test-superkasa`. Souhlas a jedno kliknutí ověřit v přehledech; skutečnou registraci nedokončovat. Testovací zobrazení i klik patří do živého přehledu, filtrovat je kódem kampaně. Neočekávat historii před zapnutím.

Umami Cloud Hobby aktuálně nabízí jeden web, 100 000 zaznamenaných událostí měsíčně a 6 měsíců uchování produkční analytiky. Dashboard je soukromý, nesdílet veřejným odkazem. EU je region pro uložení analytiky, nikoli výhradní místo veškerého technického zpracování.

- [Odesílání událostí](https://docs.umami.is/docs/api/sending-stats)
- [Metriky, IP a odvození relace](https://docs.umami.is/docs/metric-definitions)
- [Region a uchování](https://docs.umami.is/docs/cloud/faq)
- [Tarify a limity](https://umami.is/pricing)
