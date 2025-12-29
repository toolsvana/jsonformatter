import type { Metadata } from 'next';
import JsonFormatterTool from './components/JsonFormatterTool';

export const metadata: Metadata = {
  title: 'JSON Formatter — Beautify and Minify JSON Online',
  description: 'Format, validate, and beautify JSON data instantly. Minify or prettify JSON with proper indentation and syntax validation.',
  keywords: 'json formatter, json beautifier, json minifier, json validator, format json',
};

const featurePillars = [
  { title: 'Beautify & minify', description: 'Format JSON with proper indentation or compress it to a single line.' },
  { title: 'Syntax validation', description: 'Automatically validates JSON syntax and highlights errors.' },
  { title: 'Privacy-first', description: 'All formatting happens in your browser. Your data never leaves your device.' },
];

const seoContent = [
  {
    title: 'Why use a JSON formatter',
    body: [
      'JSON (JavaScript Object Notation) is the standard data format for APIs and configuration files. Raw JSON from APIs often comes minified or poorly formatted, making it difficult to read and debug. A JSON formatter transforms this unreadable text into properly indented, human-readable structure.',
      'Developers spend significant time reading and debugging JSON responses. API responses, configuration files, and data exports all use JSON. Without proper formatting, finding specific values or understanding data structure becomes tedious. Formatted JSON reveals hierarchy and relationships at a glance.',
      'JSON syntax errors cause application failures. Missing commas, unclosed brackets, and invalid characters break JSON parsing. A formatter validates syntax while formatting, catching errors before they reach production. This validation saves debugging time and prevents runtime errors.',
      'Code reviews benefit from consistent JSON formatting. Team members need to understand data structures quickly. Beautifully formatted JSON makes pull requests easier to review. Consistent indentation and spacing improve code quality across projects.',
      'Documentation requires readable JSON examples. Technical documentation shows API request and response examples. Minified JSON confuses readers, while formatted JSON clearly demonstrates data structure. Good examples improve API adoption and reduce support requests.',
    ],
  },
  {
    title: 'Understanding JSON structure',
    body: [
      'JSON consists of key-value pairs enclosed in curly braces. Keys must be strings in double quotes. Values can be strings, numbers, booleans, null, arrays, or nested objects. This simple structure makes JSON both human-readable and machine-parseable.',
      'Arrays in JSON hold ordered lists of values. Square brackets contain comma-separated values of any type. Arrays can nest other arrays or objects, creating complex data structures. Understanding array syntax helps parse API responses correctly.',
      'Indentation reveals JSON hierarchy. Each nested level indents further, showing parent-child relationships. Two or four spaces per level is standard. Proper indentation makes complex JSON structures comprehensible at a glance.',
      'Whitespace in JSON is flexible. Spaces, tabs, and newlines between tokens are ignored during parsing. Minified JSON removes all unnecessary whitespace to reduce file size. Beautified JSON adds whitespace for readability.',
      'JSON does not support comments. Unlike JavaScript, JSON has no comment syntax. This limitation ensures consistent parsing across languages. Documentation must live outside JSON files or in designated string fields.',
    ],
  },
  {
    title: 'Common JSON formatting scenarios',
    body: [
      'API response debugging requires formatted JSON. REST APIs return JSON responses that are often minified. Using a [JSON Formatter] transforms compact responses into readable structures. Developers can quickly locate specific fields and understand response hierarchy.',
      'Configuration file management benefits from formatting. Application configs, package.json, and settings files use JSON. Formatted configs are easier to edit and less prone to syntax errors. Version control diffs become more meaningful with consistent formatting.',
      'Data export processing needs readable JSON. Database exports, analytics data, and backup files often use JSON. Formatting large JSON files makes manual inspection possible. Finding specific records or understanding data structure becomes practical.',
      'API documentation creation requires clean examples. Technical writers need formatted JSON for request and response examples. Beautified JSON in documentation helps developers understand API contracts. Clear examples reduce integration time and support tickets.',
      'Testing and validation workflows use JSON formatters. QA teams verify API responses match specifications. Formatted JSON makes comparison easier. Test data creation benefits from readable, properly structured JSON.',
    ],
  },
  {
    title: 'Best practices for JSON formatting',
    body: [
      'Use consistent indentation across projects. Two-space or four-space indentation are both acceptable. Choose one and stick with it. Consistency makes code reviews easier and reduces merge conflicts.',
      'Validate JSON before deploying. Syntax errors in production cause application failures. Always validate JSON in development and staging environments. Automated validation in CI/CD pipelines catches errors early.',
      'Minify JSON for production. Formatted JSON is larger due to whitespace. Production APIs should serve minified JSON to reduce bandwidth. Keep formatted versions for development and debugging.',
      'Use meaningful key names. JSON keys should clearly indicate their purpose. Avoid abbreviations that sacrifice clarity. Good naming makes JSON self-documenting and easier to understand.',
      'Keep JSON files focused. Large JSON files become difficult to manage. Split complex configurations into multiple files when possible. Smaller files are easier to edit, review, and maintain.',
    ],
  },
];

const faqs = [
  { question: 'What is the difference between beautify and minify?', answer: 'Beautify adds indentation and line breaks for readability. Minify removes all whitespace to reduce file size. Use beautify for development, minify for production.' },
  { question: 'Can this tool fix JSON syntax errors?', answer: 'No. The tool validates JSON and shows errors, but cannot automatically fix them. You need to correct syntax errors manually.' },
  { question: 'Is there a size limit?', answer: 'Browser memory limits apply. Very large JSON files (10MB+) may cause performance issues. For huge files, consider command-line tools.' },
  { question: 'Does this work offline?', answer: 'Yes. All formatting happens in your browser using JavaScript. No internet connection needed after the page loads.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">JSON Formatter</a>
            <p className="text-sm text-slate-400">Beautify and minify JSON</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <JsonFormatterTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[JSON Formatter\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[JSON Formatter]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/json-formatter" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">JSON Formatter</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
