import { Sonyflake } from "sonyflake";
import { Base32 } from "@niyari/base32-ts";

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { machineId: 1, epoch: Date.UTC(2020, 4, 18, 0, 0, 0) };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--machine" || a === "-m") {
      opts.machineId = Number(args[++i]);
    } else if (a === "--epoch" || a === "-e") {
      const v = args[++i];
      const parsed = Number.isNaN(Number(v)) ? Date.parse(v) : Number(v);
      if (!Number.isFinite(parsed)) throw new Error("Invalid epoch value");
      opts.epoch = parsed;
    }
  }
  return opts;
}

function main() {
  const { machineId, epoch } = parseArgs();
  const sf = new Sonyflake({ machineId, epoch });
  const id = sf.nextId();
  const info = sf.decompose(id);
  console.log("sonyflakeid:", id);
  console.log("deconstructed:", info);
  console.log("typeof id:", typeof id);
  const idBigInt = BigInt(id);
  console.log("typeof BigInt(id):", typeof idBigInt);
  console.log("fits in Number.MAX_SAFE_INTEGER:", Number.isSafeInteger(Number(id)));
  const b32 = new Base32({ variant: "crockford" });
  const b32Id = b32.encode(BigInt(id));
  console.log("base32(crockford):", b32Id);
  console.log("base32 length:", b32Id.length);

  // Recover original snowflake ID from Base32 (Crockford)
  const decodedHex = b32.decode(b32Id); // e.g. "0x..."
  const recoveredBigInt = BigInt(decodedHex);
  const recoveredId = recoveredBigInt.toString();
  console.log("recovered snowflakeid:", recoveredId);
  console.log("matches original id:", recoveredId === id);
  const recoveredInfo = sf.decompose(recoveredId);
  console.log("recovered deconstructed:", recoveredInfo);
}

main();


