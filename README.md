## IDS Playground

Small Node.js playground to learn and experiment with:

- Base32 encoding/decoding via `@niyari/base32-ts`
- Generating Sonyflake-style IDs via `sonyflake`

It generates a Sonyflake ID, encodes it to Base32 (Crockford), decodes it back, and verifies you can recover the original ID and its components (timestamp, machineId, sequence).

### Prerequisites
- Node.js 16+ (tested with Node 22)

### Install
```bash
npm install
```

### Scripts
- **demo**: Runs Base32 demonstrations (`index.mjs`).
- **snowflake**: Generates a Snowflake-like ID, Base32-encodes it, decodes back, and prints components (`sonyflake.mjs`).

Run:
```bash
npm run demo
npm run snowflake
```

Optional flags for `snowflake`:
```bash
npm run snowflake -- --machine 2 --epoch 2020-05-18T00:00:00Z
```

### What you’ll see
Example (truncated):
```text
snowflakeid: 2826232022383525889
deconstructed: { timestamp: 1758216555747, machineId: 1, sequence: 1 }
typeof id: string
typeof BigInt(id): bigint
fits in Number.MAX_SAFE_INTEGER: false
base32(crockford): 2EE6B1KHG2001
base32 length: 13
recovered snowflakeid: 2826232022383525889
matches original id: true
recovered deconstructed: { timestamp: 1758216555747, machineId: 1, sequence: 1 }
```

### Notes on obfuscation
Base32 is just an encoding, not encryption. Since Sonyflake IDs are structured, anyone with the Base32 value can decode it back to the original numeric ID and decompose the timestamp, machineId, and sequence (using/guessing the epoch). If you need to hide these details, encrypt the ID before encoding (e.g., AES-GCM) or use an opaque random identifier instead.

### References
- Base32 package `@niyari/base32-ts` — see usage, variants, and Crockford mode: [link](https://github.com/niyari/base32-ts?tab=readme-ov-file)
- Sonyflake package `sonyflake` — generation and decomposition API: [link](https://github.com/thedv91/sonyflake)


