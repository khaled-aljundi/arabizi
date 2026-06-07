import { useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Sun, Moon, BookOpen, ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { transliterate } from './lib/transliterator';
import { CHEAT_SHEET, PHRASE_EXAMPLES, ALL_MAPPINGS } from './lib/mappings';

function App() {
  const { theme, toggle } = useTheme();
  const [input, setInput] = useState('');
  const [showGuide, setShowGuide] = useState(true);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const output = transliterate(input);

  const toggleSection = useCallback((section: string) => {
    setExpandedSection((prev) => (prev === section ? null : section));
  }, []);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = output;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [output]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-violet-100 dark:from-slate-900 dark:to-violet-950 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-violet-200 dark:border-violet-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <span className="text-white font-bold text-lg">ع</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-violet-700 to-violet-500 dark:from-violet-400 dark:to-violet-300 bg-clip-text text-transparent">
                Arabizi Converter
              </h1>
              <p className="text-xs text-violet-600 dark:text-violet-400">
                Latin → Arabic Transliterator
              </p>
            </div>
          </div>
          <button
            onClick={toggle}
            className="p-2.5 rounded-xl bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-800/50 transition-all duration-200 shadow-sm"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </header>

      {/* Main Editor */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Quick Cheat Sheet — Always visible above canvases */}
        <div className="mb-4 bg-white dark:bg-slate-800 rounded-2xl shadow-lg shadow-violet-200/50 dark:shadow-violet-900/20 border border-violet-200 dark:border-violet-800 p-4">
          <h2 className="text-sm font-bold text-violet-800 dark:text-violet-200 mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-violet-100 dark:bg-violet-900 flex items-center justify-center text-violet-600 dark:text-violet-400 text-xs">
              #
            </span>
            Quick Cheat Sheet — Click to insert
          </h2>
          <div className="flex flex-wrap gap-2">
            {CHEAT_SHEET.map((item) => (
              <button
                key={item.arabizi}
                onClick={() => {
                  const textarea = document.querySelector('textarea');
                  if (!textarea) return;
                  const start = textarea.selectionStart ?? input.length;
                  const end = textarea.selectionEnd ?? input.length;
                  const newValue = input.slice(0, start) + item.arabizi + input.slice(end);
                  setInput(newValue);
                  // Restore focus and cursor position after state update
                  setTimeout(() => {
                    textarea.focus();
                    const newCursor = start + item.arabizi.length;
                    textarea.setSelectionRange(newCursor, newCursor);
                  }, 0);
                }}
                className="group flex items-center gap-2 px-3 py-2 bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-900/30 dark:to-violet-800/30 rounded-xl border border-violet-200 dark:border-violet-700 hover:border-violet-400 dark:hover:border-violet-500 hover:shadow-md hover:shadow-violet-200/50 dark:hover:shadow-violet-900/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                title={`Insert ${item.arabizi} → ${item.arabic}`}
              >
                <span className="text-lg font-bold text-violet-700 dark:text-violet-300">
                  {item.arabizi}
                </span>
                <span className="text-xl text-violet-900 dark:text-violet-100">
                  {item.arabic}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-16rem)] min-h-[400px]">
          {/* Input Panel */}
          <div className="flex flex-col bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-violet-200/50 dark:shadow-violet-900/20 border border-violet-200 dark:border-violet-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-violet-100 dark:border-violet-800 bg-violet-50/50 dark:bg-slate-800/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-violet-500" />
                <span className="text-sm font-semibold text-violet-700 dark:text-violet-300">
                  Arabizi Input
                </span>
                <span className="text-xs text-violet-500 dark:text-violet-500 ml-auto">
                  Supports Markdown
                </span>
              </div>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or paste Arabizi text here...&#10;Example: mar7aba ya 3arab&#10;&#10;Try markdown: **bold**, *italic*, # heading"
              className="flex-1 w-full p-4 resize-none outline-none bg-transparent text-gray-800 dark:text-gray-200 font-mono text-sm leading-relaxed custom-scrollbar placeholder:text-violet-300 dark:placeholder:text-violet-700"
              spellCheck={false}
            />
          </div>

          {/* Output Panel */}
          <div className="flex flex-col bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-violet-200/50 dark:shadow-violet-900/20 border border-violet-200 dark:border-violet-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-violet-100 dark:border-violet-800 bg-violet-50/50 dark:bg-slate-800/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-sm font-semibold text-violet-700 dark:text-violet-300">
                  Arabic Output
                </span>
                {output && (
                  <button
                    onClick={handleCopy}
                    className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-800/50 transition-all duration-200 text-xs font-medium"
                    title="Copy Arabic text"
                  >
                    {copied ? (
                      <>
                        <Check size={14} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {output ? (
                <div className="p-4 markdown-content text-gray-900 dark:text-white" dir="rtl">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {output}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-violet-400 dark:text-violet-600">
                  <div className="text-center">
                    <p className="text-4xl mb-2">ع</p>
                    <p className="text-sm">Arabic output will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reference Guide Toggle */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 rounded-full shadow-lg shadow-violet-200/50 dark:shadow-violet-900/20 border border-violet-200 dark:border-violet-800 hover:shadow-xl hover:scale-105 transition-all duration-200 text-violet-700 dark:text-violet-300 font-medium"
          >
            <BookOpen size={18} />
            <span>Reference Guide</span>
            {showGuide ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>

        {/* Reference Guide */}
        {showGuide && (
          <div className="mt-6 space-y-6 animate-in slide-in-from-top-4 duration-300">
            {/* Quick Cheat Sheet - Button Style */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-violet-200/50 dark:shadow-violet-900/20 border border-violet-200 dark:border-violet-800 p-6">
              <h2 className="text-lg font-bold text-violet-800 dark:text-violet-200 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900 flex items-center justify-center text-violet-600 dark:text-violet-400">
                  #
                </span>
                Quick Cheat Sheet
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {CHEAT_SHEET.map((item) => (
                  <div
                    key={item.arabizi}
                    className="group relative bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-900/30 dark:to-violet-800/30 rounded-xl p-4 border border-violet-200 dark:border-violet-700 hover:border-violet-400 dark:hover:border-violet-500 hover:shadow-lg hover:shadow-violet-200/50 dark:hover:shadow-violet-900/30 transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold text-violet-700 dark:text-violet-300 mb-1">
                        {item.arabizi}
                      </div>
                      <div className="text-3xl text-violet-900 dark:text-violet-100 mb-1">
                        {item.arabic}
                      </div>
                      <div className="text-xs text-violet-600 dark:text-violet-400">
                        {item.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Phrases */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-violet-200/50 dark:shadow-violet-900/20 border border-violet-200 dark:border-violet-800 overflow-hidden">
              <button
                onClick={() => toggleSection('phrases')}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
              >
                <h2 className="text-lg font-bold text-violet-800 dark:text-violet-200 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900 flex items-center justify-center text-violet-600 dark:text-violet-400">
                    💬
                  </span>
                  Common Phrases
                </h2>
                {expandedSection === 'phrases' ? (
                  <ChevronUp className="text-violet-500" size={20} />
                ) : (
                  <ChevronDown className="text-violet-500" size={20} />
                )}
              </button>
              {expandedSection === 'phrases' && (
                <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {PHRASE_EXAMPLES.map((phrase) => (
                    <div
                      key={phrase.arabizi}
                      className="bg-violet-50 dark:bg-violet-900/20 rounded-xl p-4 border border-violet-100 dark:border-violet-800"
                    >
                      <div className="text-sm font-mono text-violet-600 dark:text-violet-400 mb-1">
                        {phrase.arabizi}
                      </div>
                      <div className="text-lg text-violet-900 dark:text-violet-100 mb-1" dir="rtl">
                        {phrase.arabic}
                      </div>
                      <div className="text-xs text-violet-500 dark:text-violet-500">
                        {phrase.english}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Full Mapping Table */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-violet-200/50 dark:shadow-violet-900/20 border border-violet-200 dark:border-violet-800 overflow-hidden">
              <button
                onClick={() => toggleSection('full-table')}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
              >
                <h2 className="text-lg font-bold text-violet-800 dark:text-violet-200 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900 flex items-center justify-center text-violet-600 dark:text-violet-400">
                    📋
                  </span>
                  Complete Letter Mapping
                </h2>
                {expandedSection === 'full-table' ? (
                  <ChevronUp className="text-violet-500" size={20} />
                ) : (
                  <ChevronDown className="text-violet-500" size={20} />
                )}
              </button>
              {expandedSection === 'full-table' && (
                <div className="px-6 pb-6 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-violet-200 dark:border-violet-700">
                        <th className="text-left py-3 px-4 font-semibold text-violet-700 dark:text-violet-300">
                          Arabizi
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-violet-700 dark:text-violet-300">
                          Arabic
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-violet-700 dark:text-violet-300">
                          Name
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-violet-700 dark:text-violet-300">
                          Examples
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {ALL_MAPPINGS.map((mapping) => (
                        <tr
                          key={mapping.arabizi + mapping.arabic}
                          className="border-b border-violet-100 dark:border-violet-800/50 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
                        >
                          <td className="py-3 px-4 font-mono text-violet-600 dark:text-violet-400">
                            {mapping.arabizi}
                          </td>
                          <td className="py-3 px-4 text-lg text-violet-900 dark:text-violet-100">
                            {mapping.arabic}
                          </td>
                          <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                            {mapping.name}
                          </td>
                          <td className="py-3 px-4 text-gray-500 dark:text-gray-500 text-xs">
                            {mapping.examples?.join(', ') || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-sm text-violet-500 dark:text-violet-600">
        <p>Arabizi to Arabic Converter — Client-side processing, no data leaves your browser</p>
      </footer>
    </div>
  );
}

export default App;