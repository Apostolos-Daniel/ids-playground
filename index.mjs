import { Base32 } from "@niyari/base32-ts";

function logSection(title) {
  console.log(`\n=== ${title} ===`);
}

async function main() {
  const input = "Tofu on Fire!📛"; // Sample with multibyte

  // RFC4648 (default)
  logSection("RFC4648");
  const base32 = new Base32();
  const encDefault = base32.encode(input);
  console.log("encode:", encDefault);
  console.log("decode:", base32.decode(encDefault));

  // RFC4648 HEX
  logSection("RFC4648_HEX");
  const base32Hex = new Base32({ variant: "hex" });
  const encHex = base32Hex.encode(input);
  console.log("encode:", encHex);
  console.log("decode:", base32Hex.decode(encHex));

  // Clockwork (aka maki)
  logSection("Clockwork (maki)");
  const base32Clock = new Base32({ variant: "clockwork" });
  const encClock = base32Clock.encode(input);
  console.log("encode:", encClock);
  console.log("decode:", base32Clock.decode(encClock));

  // No padding example
  logSection("RFC4648 no padding");
  const base32NoPad = new Base32({ padding: false });
  const encNoPad = base32NoPad.encode("foobar");
  console.log("encode:", encNoPad);
  console.log("decode:", base32NoPad.decode(encNoPad));

  // Crockford integer encode/decode
  logSection("Crockford (integer)");
  const base32Crock = new Base32({ variant: "crockford" });
  const num = 123456789n;
  const encNum = base32Crock.encode(num);
  console.log("encode:", encNum);
  console.log("decode:", base32Crock.decode(encNum));

  // Crockford integer with checksum and split
  logSection("Crockford (checksum + split)");
  const base32CrockCS = new Base32({ variant: "crockford", checksum: true, split: 3 });
  const encNumCs = base32CrockCS.encode(987654321n);
  console.log("encode:", encNumCs);
  console.log("decode:", base32CrockCS.decode(encNumCs));

  // Raw decode example (Uint8Array)
  logSection("Raw decode (Uint8Array)");
  const raw = new Base32({ raw: true });
  const e = raw.encode("hello");
  const bytes = raw.decode(e);
  console.log("encode:", e);
  console.log("decode bytes:", bytes, " -> text:", new TextDecoder().decode(bytes));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


