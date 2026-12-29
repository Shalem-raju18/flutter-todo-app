import {
  CODE_WALKTHROUGH_STEPS,
  FOLDER_STRUCTURE,
  GITHUB_UPLOAD_COMMANDS,
  RUN_AND_TEST_COMMANDS,
  TESTING_SCENARIOS,
} from '../data/projectGuide';
import { CodeBlock } from './CodeBlock';

export function ProjectGuideView() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      <div className="pb-6 border-b border-[#E2E8F0]">
        <p className="text-xs font-medium text-[#0553B1] mb-1.5">
          Internship Mentor Guide
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
          Structure, Walkthrough &amp; GitHub Setup
        </h1>
        <p className="mt-2 text-[15px] text-[#475569] max-w-2xl">
          Follow these sections in order to build, understand, test, and push your
          Codomax Module 02 Flutter project cleanly.
        </p>
      </div>

      {/* 1. Folder Structure + Local Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xl font-bold text-[#0F172A]">
            01. Project Folder Structure
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            Organizing Dart files into separate folders makes your repository easy
            for mentors and reviewers to inspect. Every screen lives in{' '}
            <span className="font-mono text-[#0F172A]">lib/screens/</span> and
            every reusable component lives in{' '}
            <span className="font-mono text-[#0F172A]">lib/widgets/</span>.
          </p>
          <p className="text-sm text-[#475569] leading-relaxed">
            Save your three app illustrations inside{' '}
            <span className="font-mono text-[#0F172A]">assets/images/</span> with
            exact filenames matching <span className="font-mono text-[#0F172A]">pubspec.yaml</span>:
            <span className="block font-mono text-xs text-[#0F172A] mt-2 leading-6">
              hero_banner.png · empty_state.png · categories_banner.png
            </span>
          </p>
        </div>
        <div className="lg:col-span-7">
          <CodeBlock
            code={FOLDER_STRUCTURE}
            language="text"
            filename="folder-structure.txt"
            showLineNumbers={false}
            maxHeightClass="max-h-[420px]"
          />
        </div>
      </div>

      {/* 2. Step-by-Step Code Walkthrough */}
      <div className="border-t border-[#E2E8F0] pt-10 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">
            02. Step-by-Step Code Explanation
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Understand how each layer of the Flutter application connects together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CODE_WALKTHROUGH_STEPS.map((step) => (
            <article
              key={step.number}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-base font-bold text-[#0F172A]">
                  {step.number}. {step.title}
                </h3>
              </div>
              <p className="text-xs font-mono text-[#0553B1]">{step.files}</p>
              <p className="text-sm text-[#475569] leading-relaxed">
                {step.explanation}
              </p>
              <div className="pt-2 border-t border-[#F1F5F9] space-y-1.5">
                <p className="text-xs text-[#64748B]">
                  Key Flutter APIs: <span className="font-mono text-[#0F172A]">{step.keyWidgets.join(' · ')}</span>
                </p>
                <p className="text-xs text-[#475569]">
                  Mentor tip: {step.codeTip}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 3. How to Run & Test */}
      <div className="border-t border-[#E2E8F0] pt-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-xl font-bold text-[#0F172A]">
              03. Run &amp; Test Commands
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Run these terminal commands in VS Code or Android Studio to install
              assets, verify zero analyzer warnings, execute the automated widget
              test, and launch the app on an emulator or Chrome.
            </p>
          </div>
          <div className="lg:col-span-7">
            <CodeBlock
              code={RUN_AND_TEST_COMMANDS}
              language="bash"
              filename="run-and-test.sh"
              showLineNumbers={false}
              maxHeightClass="max-h-[400px]"
            />
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Manual Testing Matrix (Before Taking Screenshots)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E2E8F0] text-xs text-[#64748B]">
                <tr>
                  <th className="py-3 px-5 font-semibold">Scenario</th>
                  <th className="py-3 px-5 font-semibold">Action</th>
                  <th className="py-3 px-5 font-semibold">Expected Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {TESTING_SCENARIOS.map((row) => (
                  <tr key={row.title} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 px-5 font-semibold text-[#0F172A] whitespace-nowrap">
                      {row.title}
                    </td>
                    <td className="py-3 px-5 text-[#475569]">{row.action}</td>
                    <td className="py-3 px-5 text-[#475569]">{row.expected}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 4. GitHub Upload Steps */}
      <div className="border-t border-[#E2E8F0] pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xl font-bold text-[#0F172A]">
            04. Upload Project to GitHub
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            Create a new empty repository named{' '}
            <span className="font-mono text-[#0F172A]">codomax-flutter-todo-app</span>{' '}
            on GitHub (leave &ldquo;Add a README file&rdquo; unchecked since we
            already include one), then run these commands from the project root.
          </p>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Keep Flutter&rsquo;s default <span className="font-mono text-[#0F172A]">.gitignore</span>{' '}
            intact so generated folders like <span className="font-mono">build/</span>{' '}
            and <span className="font-mono">.dart_tool/</span> stay out of Git.
          </p>
        </div>
        <div className="lg:col-span-7">
          <CodeBlock
            code={GITHUB_UPLOAD_COMMANDS}
            language="bash"
            filename="github-upload.sh"
            showLineNumbers={false}
            maxHeightClass="max-h-[380px]"
          />
        </div>
      </div>
    </section>
  );
}
