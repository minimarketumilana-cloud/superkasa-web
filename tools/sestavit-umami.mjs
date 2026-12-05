// Připraví statický web s aktivní nabídkou souhlasu. Neprovádí nasazení.
if (process.argv[2] !== "--pripravit") {
  console.error("Spusťte: node tools/sestavit-umami.mjs --pripravit");
  process.exitCode = 1;
} else {
  process.env.SK_UMAMI_ENABLE = "1";
  process.env.SK_UMAMI_SITE_ID = "f1cbb28e-4121-44d2-8144-398e15c6e377";
  await import("./sestavit.mjs");
  await import("./overit.mjs");
}
