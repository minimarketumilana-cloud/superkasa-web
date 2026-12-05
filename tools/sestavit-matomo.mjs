// Jednorázová příprava souborů ke kontrole nebo nasazení. Tento příkaz nic nepublikuje.
if (!process.argv.includes("--pripravit")) {
  console.error("Pro přípravu webu s měřením spusťte: node tools/sestavit-matomo.mjs --pripravit");
  process.exit(1);
}
process.env.SK_MATOMO_HOST = "superkasa.matomo.cloud";
process.env.SK_MATOMO_SITE_ID = "1";
await import("./sestavit.mjs");
await import("./overit-navstevnost.mjs");
await import("./overit.mjs");
