# JSON Formatter

A browser-based tool that formats, validates, and beautifies JSON data. Built with Next.js and runs entirely in your browser.

🔗 **Live Demo:** [JSON Formatter](https://toolsvana.com/tool/json-formatter)

## What it does

This tool formats JSON data with proper indentation or minifies it to a single line. Validates JSON syntax and highlights errors instantly.

## Key features

- Beautify JSON with proper indentation
- Minify JSON to single line
- Validate JSON syntax
- Copy formatted output
- Works offline
- No data sent to servers

## How to use

1. Choose Beautify or Minify mode
2. Paste your JSON
3. Click format button
4. Copy the result

## Technical details

Built with Next.js 16, TypeScript, and Tailwind CSS. Uses native JSON.parse() and JSON.stringify() for formatting and validation.

## Running locally

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

Output directory: `out`
