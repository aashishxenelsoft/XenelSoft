"use client";

import { useEffect, useState } from "react";

const BROWSER_CODE_POOL = [
  "import { Hero } from '@/components'",
  "const score = await auditSite();",
  "export default function Page() {",
  "  return <HeroSection />;",
  "}",
  "await deploy('--production');",
  "npm run build && optimize()",
  "const metrics = { lcp: 1.2 };",
  "useEffect(() => initApp(), []);",
  "git push origin main",
  "<Button variant='primary' />",
  "const traffic = +210%;",
];

const KEYWORDS = new Set([
  "import",
  "from",
  "const",
  "let",
  "await",
  "export",
  "default",
  "function",
  "return",
  "async",
  "useEffect",
  "npm",
  "run",
  "git",
  "push",
  "useState",
  "fetch",
]);

function colorizeToken(token, keyPrefix) {
  if (!token) return null;
  if (KEYWORDS.has(token)) {
    return (
      <span key={keyPrefix} className="webdev-hero-code-kw">
        {token}
      </span>
    );
  }
  if (/^['"`].*['"`]$/.test(token) || token.startsWith("'") || token.startsWith('"')) {
    return (
      <span key={keyPrefix} className="webdev-hero-code-str">
        {token}
      </span>
    );
  }
  if (/^[A-Z][A-Za-z0-9]*$/.test(token) || token.includes("<") || token.includes("/>")) {
    return (
      <span key={keyPrefix} className="webdev-hero-code-fn">
        {token}
      </span>
    );
  }
  if (/^\d/.test(token) || token.startsWith("+")) {
    return (
      <span key={keyPrefix} className="webdev-hero-code-num">
        {token}
      </span>
    );
  }
  return (
    <span key={keyPrefix} className="webdev-hero-code-txt">
      {token}
    </span>
  );
}

function CodeLine({ text, showCursor = false }) {
  const parts = text.split(/(\s+)/);

  return (
    <div className="webdev-hero-code-line">
      {parts.map((part, index) =>
        part.trim() ? (
          colorizeToken(part, `${text}-${index}`)
        ) : (
          <span key={`${text}-space-${index}`}>{part}</span>
        )
      )}
      {showCursor ? <span className="webdev-hero-code-cursor" aria-hidden="true" /> : null}
    </div>
  );
}

function useCodeTyper(pool, maxLines, active, initialCommittedCount, typeDelay = 42) {
  const initialCommitted = pool.slice(0, initialCommittedCount);
  const initialTargetIndex = initialCommittedCount;

  const [isReady, setIsReady] = useState(false);
  const [committedLines, setCommittedLines] = useState(initialCommitted);
  const [poolIndex, setPoolIndex] = useState(initialTargetIndex);
  const [targetLine, setTargetLine] = useState(pool[initialTargetIndex] ?? pool[0]);
  const [currentLine, setCurrentLine] = useState("");

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!active || !isReady) return undefined;

    if (currentLine.length >= targetLine.length) {
      const pause = window.setTimeout(() => {
        setCommittedLines((lines) => [...lines.slice(-(maxLines - 1)), targetLine]);
        const nextIndex = (poolIndex + 1) % pool.length;
        setPoolIndex(nextIndex);
        setTargetLine(pool[nextIndex]);
        setCurrentLine("");
      }, 700);

      return () => window.clearTimeout(pause);
    }

    const jitter = Math.random() * 28;
    const id = window.setTimeout(() => {
      setCurrentLine(targetLine.slice(0, currentLine.length + 1));
    }, typeDelay + jitter);

    return () => window.clearTimeout(id);
  }, [active, currentLine, isReady, maxLines, pool, poolIndex, targetLine, typeDelay]);

  return { committedLines, currentLine };
}

export function WebDevHeroBrowserCode({ active = true }) {
  const { committedLines, currentLine } = useCodeTyper(BROWSER_CODE_POOL, 5, active, 2, 38);

  return (
    <div className="webdev-hero-code-panel">
      {committedLines.map((line, index) => (
        <CodeLine key={`browser-${index}`} text={line} />
      ))}
      <CodeLine text={currentLine} showCursor />
    </div>
  );
}
