import { useEffect, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  buildLinkedInPost,
  README_CONTENT,
  SCREENSHOT_CHECKLIST,
} from '../data/projectGuide';
import { copyToClipboard, downloadTextFile } from '../utils/download';
import { CodeBlock } from './CodeBlock';

const STORAGE_KEY_SHOTS = 'taskflow_module02_screenshots_v1';

export function SubmissionKitView() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SHOTS);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [authorName, setAuthorName] = useState('');
  const [repoUrl, setRepoUrl] = useState('https://github.com/your-username/codomax-flutter-todo-app');
  const [batchLabel, setBatchLabel] = useState('Codomax Digital Solutions');
  const [copiedPost, setCopiedPost] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SHOTS, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [checkedIds]);

  const toggleShot = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const linkedInPost = buildLinkedInPost(authorName, repoUrl, batchLabel);

  const handleCopyPost = async () => {
    const ok = await copyToClipboard(linkedInPost);
    if (ok) {
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 1800);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      <div className="pb-6 border-b border-[#E2E8F0]">
        <p className="text-xs font-medium text-[#0553B1] mb-1.5">
          Submission Readiness
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
          Screenshots, README &amp; LinkedIn Post
        </h1>
        <p className="mt-2 text-[15px] text-[#475569] max-w-2xl">
          Track the required screenshots for your Codomax Module 02 review, grab
          the formatted README.md, and customize your LinkedIn showcase post.
        </p>
      </div>

      {/* 1. Screenshots Checklist */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">
              01. Required Screenshots Checklist
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Save each capture inside your repository&rsquo;s{' '}
              <span className="font-mono text-[#0F172A]">screenshots/</span> folder.
            </p>
          </div>
          <div className="text-sm font-mono font-semibold text-[#0553B1] tabular-nums">
            {checkedIds.length} / {SCREENSHOT_CHECKLIST.length} captured
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#F1F5F9]">
          {SCREENSHOT_CHECKLIST.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="p-4 flex items-start gap-3.5 hover:bg-[#F8FAFC] transition-colors"
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  aria-label={`Mark ${item.filename} as captured`}
                  onClick={() => toggleShot(item.id)}
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#0553B1] text-white'
                      : 'border border-[#94A3B8] bg-white hover:border-[#0553B1]'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span
                      className={`text-sm font-semibold ${
                        checked ? 'text-[#64748B] line-through' : 'text-[#0F172A]'
                      }`}
                    >
                      {item.screen}
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                    <span className="text-xs font-mono text-[#0553B1]">
                      screenshots/{item.filename}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    {item.purpose}
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Tip: {item.tip}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. README.md */}
      <div className="border-t border-[#E2E8F0] pt-10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">
              02. Professional README.md
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Drop this straight into your repository root. Remember to replace{' '}
              <span className="font-mono text-[#0F172A]">&lt;your-username&gt;</span> and{' '}
              <span className="font-mono text-[#0F172A]">[Your Full Name]</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadTextFile('README.md', README_CONTENT, 'text/markdown;charset=utf-8')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0553B1] hover:bg-[#04418C] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download README.md
          </button>
        </div>

        <CodeBlock
          code={README_CONTENT}
          language="markdown"
          filename="README.md"
          maxHeightClass="max-h-[460px]"
        />
      </div>

      {/* 3. LinkedIn Post Generator */}
      <div className="border-t border-[#E2E8F0] pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">
              03. LinkedIn Post
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Personalize the fields below and copy the finished draft directly to
              LinkedIn with your screenshots or screen recording.
            </p>
          </div>

          <div className="space-y-3 bg-white border border-[#E2E8F0] rounded-xl p-4">
            <div>
              <label htmlFor="linkedin-name" className="block text-xs font-semibold text-[#0F172A] mb-1">
                Your name
              </label>
              <input
                id="linkedin-name"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:border-[#0553B1] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="linkedin-repo" className="block text-xs font-semibold text-[#0F172A] mb-1">
                GitHub repository URL
              </label>
              <input
                id="linkedin-repo"
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg font-mono text-xs focus:border-[#0553B1] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="linkedin-org" className="block text-xs font-semibold text-[#0F172A] mb-1">
                Organization / Batch
              </label>
              <input
                id="linkedin-org"
                type="text"
                value={batchLabel}
                onChange={(e) => setBatchLabel(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:border-[#0553B1] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-5 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <span className="text-xs font-semibold text-[#475569]">Post draft preview</span>
            <button
              type="button"
              onClick={handleCopyPost}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0553B1] hover:bg-[#EBF3FC] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedPost ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Copied Post
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Post
                </>
              )}
            </button>
          </div>
          <div className="p-5 text-sm leading-relaxed text-[#0F172A] whitespace-pre-wrap max-w-[70ch]">
            {linkedInPost}
          </div>
        </div>
      </div>
    </section>
  );
}
