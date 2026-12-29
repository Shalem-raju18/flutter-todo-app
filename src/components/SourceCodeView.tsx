import { useMemo, useState } from 'react';
import { Download, FileCode2, Search } from 'lucide-react';
import { FLUTTER_SOURCE_FILES } from '../data/flutterFiles';
import { CodeBlock } from './CodeBlock';
import { downloadTextFile } from '../utils/download';

export function SourceCodeView() {
  const [selectedId, setSelectedId] = useState<string>('main');
  const [filter, setFilter] = useState('');

  const filteredFiles = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return FLUTTER_SOURCE_FILES;
    return FLUTTER_SOURCE_FILES.filter(
      (f) =>
        f.path.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q),
    );
  }, [filter]);

  const activeFile =
    FLUTTER_SOURCE_FILES.find((f) => f.id === selectedId) ?? FLUTTER_SOURCE_FILES[0];

  const groupedFolders = useMemo(() => {
    const map = new Map<string, typeof FLUTTER_SOURCE_FILES>();
    for (const file of filteredFiles) {
      const existing = map.get(file.folder) ?? [];
      existing.push(file);
      map.set(file.folder, existing);
    }
    return Array.from(map.entries());
  }, [filteredFiles]);

  const handleDownloadAllBundle = () => {
    const bundle = FLUTTER_SOURCE_FILES.map(
      (file) => `// =====================================================================\n// FILE: ${file.path}\n// =====================================================================\n\n${file.code}\n`,
    ).join('\n\n');
    downloadTextFile('codomax_todo_app_all_sources.txt', bundle);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <p className="text-xs font-medium text-[#0553B1] mb-1.5">
            Flutter 3.x · Material 3 · Null-Safe Dart
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
            Complete Source Code
          </h1>
          <p className="mt-2 text-sm text-[#475569] max-w-2xl">
            Every file is ready to copy straight into a fresh{' '}
            <span className="font-mono text-[#0F172A]">flutter create codomax_todo_app</span>{' '}
            project. Zero third-party packages required.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadAllBundle}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 text-[#0553B1]" aria-hidden="true" />
          Download All Files (.txt)
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* File Explorer */}
        <aside className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="p-3 border-b border-[#E2E8F0]">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Filter files..."
                aria-label="Filter source files"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0553B1] focus:outline-none"
              />
            </div>
          </div>

          <div className="p-3 space-y-4 max-h-[560px] overflow-y-auto code-scroll">
            {groupedFolders.length === 0 ? (
              <p className="text-xs text-[#64748B] px-2 py-4 text-center">
                No files match &ldquo;{filter}&rdquo;.
              </p>
            ) : (
              groupedFolders.map(([folder, files]) => (
                <div key={folder}>
                  <div className="px-2 pb-1 text-[11px] font-semibold text-[#64748B] font-mono">
                    {folder === 'root' ? '/' : `${folder}/`}
                  </div>
                  <ul className="space-y-0.5">
                    {files.map((file) => {
                      const active = activeFile.id === file.id;
                      return (
                        <li key={file.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedId(file.id)}
                            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#EBF3FC] text-[#0553B1] font-semibold'
                                : 'text-[#334155] hover:bg-[#F1F5F9]'
                            }`}
                          >
                            <FileCode2
                              className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#0553B1]' : 'text-[#64748B]'}`}
                              aria-hidden="true"
                            />
                            <span className="font-mono truncate">{file.filename}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>
        </aside>

        {/* Active Code Viewer */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A] font-mono">
                {activeFile.path}
              </h2>
              <p className="text-sm text-[#475569] mt-0.5">{activeFile.summary}</p>
            </div>
            <div className="text-xs font-mono text-[#64748B] tabular-nums shrink-0">
              {activeFile.code.split('\n').length} lines
            </div>
          </div>

          <CodeBlock
            code={activeFile.code}
            language={activeFile.language}
            filename={activeFile.path}
            maxHeightClass="max-h-[600px]"
          />
        </div>
      </div>
    </section>
  );
}
