#!/usr/bin/env node
// cleanXmlFile.js
// Reads an XML file, removes invalid XML characters including emojis / astral-plane chars,
// and writes the output with 'output_' prefix.

const fs = require("fs");
const path = require("path");

// CLI argument
const inputFile = process.argv[2];
if (!inputFile) {
  console.error("Usage: node cleanXmlFile.js <input.xml>");
  process.exit(1);
}

// Check valid XML 1.0 code point (BMP only)
function isValidXmlCodePoint(cp) {
  return (
    cp === 0x9 ||
    cp === 0xA ||
    cp === 0xD ||
    (cp >= 0x20 && cp <= 0xD7FF) ||
    (cp >= 0xE000 && cp <= 0xFFFD)
    // Note: we exclude cp >= 0x10000 (astral-plane / emojis)
  );
}

// Clean XML string
function cleanXmlString(input) {
  // Resolve numeric character references first
  const resolvedRefs = input.replace(/&#(x?[0-9A-Fa-f]+);?/g, (match, ref) => {
    const isHex = ref[0].toLowerCase() === "x";
    const num = isHex ? parseInt(ref.slice(1), 16) : parseInt(ref, 10);
    if (Number.isFinite(num) && isValidXmlCodePoint(num)) return String.fromCodePoint(num);
    return ""; // remove invalid refs
  });

  const out = [];
  for (let i = 0; i < resolvedRefs.length; i++) {
    const cp = resolvedRefs.codePointAt(i);
    if (cp === undefined) continue;

    // Skip low surrogate if it's a surrogate pair
    if (cp > 0xffff) { 
      i++; // remove astral-plane char (emoji)
      continue;
    }

    if (isValidXmlCodePoint(cp)) {
      out.push(String.fromCodePoint(cp));
    }
    // else skip invalid BMP code point
  }

  return out.join("");
}

// Read file
fs.readFile(inputFile, "utf8", (err, data) => {
  if (err) {
    console.error("Error reading input file:", err);
    process.exit(1);
  }

  const cleaned = cleanXmlString(data);

  const dir = path.dirname(inputFile);
  const base = path.basename(inputFile);
  const outputFile = path.join(dir, `output_${base}`);

  fs.writeFile(outputFile, cleaned, "utf8", (err) => {
    if (err) {
      console.error("Error writing output file:", err);
      process.exit(1);
    }
    console.log(`Cleaned XML written to: ${outputFile}`);
  });
});
