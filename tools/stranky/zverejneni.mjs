// Co se na webu zveřejní. Stránky čekající na potvrzení majitelem se nesestaví a nevedou na ně žádné odkazy
// (patička, ceník, Jak začít, llms.txt, sitemap). Zdroje zůstávají v periferie*.mjs a partneri*.mjs.
// Po potvrzení cen (side-session-notes …/komplet-na-klic/CENY-K-POTVRZENI.md): přepnout na true,
// node tools/sestavit.mjs, node tools/overit.mjs, commit.

/** Příslušenství k pokladně s hotovými sestavami (prislusenstvi.html) – ceny sestav a hardwaru zatím nepotvrzené. */
export const ZVEREJNIT_PRISLUSENSTVI = false;

/** Partnerský program (partneri.html) – podíl 20 % po 12 měsíců zatím nepotvrzený. */
export const ZVEREJNIT_PARTNERY = false;
