'use client';
import { useState } from 'react';

export default function JsonFormatterTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'beautify' | 'minify'>('beautify');

  const formatJson = () => {
    try {
      setError('');
      const parsed = JSON.parse(input);
      if (mode === 'beautify') {
        setOutput(JSON.stringify(parsed, null, 2));
      } else {
        setOutput(JSON.stringify(parsed));
      }
    } catch (err) {
      setError('Invalid JSON. Please check your syntax.');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">JSON Formatter</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Format, validate, and beautify JSON data instantly. Minify or prettify JSON with proper indentation.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setMode('beautify')} className={`flex-1 rounded-lg px-4 py-2 font-medium transition ${mode === 'beautify' ? 'bg-cyan-500 text-white' : 'border border-white/10 bg-slate-900/40 text-slate-300 hover:bg-slate-900/60'}`}>
            Beautify
          </button>
          <button onClick={() => setMode('minify')} className={`flex-1 rounded-lg px-4 py-2 font-medium transition ${mode === 'minify' ? 'bg-cyan-500 text-white' : 'border border-white/10 bg-slate-900/40 text-slate-300 hover:bg-slate-900/60'}`}>
            Minify
          </button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Input JSON</label>
            <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder='{"key": "value"}' className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 font-mono text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 min-h-[300px]"/>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Formatted JSON</label>
            <div className="relative">
              <textarea value={output} readOnly placeholder="Result will appear here..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 font-mono text-sm text-white placeholder-slate-500 min-h-[300px]"/>
              {output && (
                <button onClick={copyToClipboard} className="absolute right-2 top-2 rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                  Copy
                </button>
              )}
            </div>
          </div>
        </div>
        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}
        <button onClick={formatJson} disabled={!input} className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-8 py-3 font-semibold uppercase tracking-wide text-white transition hover:opacity-90 disabled:opacity-50">
          {mode === 'beautify' ? 'Beautify JSON' : 'Minify JSON'}
        </button>
      </div>
    </section>
  );
}
