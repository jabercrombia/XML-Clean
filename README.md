# XML Cleaner

This Node.js script cleans XML files by removing all invalid XML characters, including control characters and emojis (characters outside the BMP). The cleaned XML is written to a new file prefixed with `output_`.

## Features

- Removes invalid XML characters (control characters, broken surrogate pairs, etc.)
- Removes emojis and other astral-plane characters (U+10000 and above)
- Preserves valid BMP XML characters
- Outputs a cleaned XML file with the `output_` prefix

## Usage

1. Place the XML file you want to clean in the project directory.
2. Run the cleaner:

```bash
node cleanXmlFile.js yourfile.xml
