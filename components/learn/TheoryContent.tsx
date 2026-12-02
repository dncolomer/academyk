"use client";

import katex from "katex";
import { useMemo } from "react";
import { cn } from "@/lib/cn";

type TheoryContentProps = {
  content: string;
  className?: string;
};

function renderMath(text: string): string {
  let result = text;

  result = result.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
    try {
      return `<div class="ak-theory-math-block">${katex.renderToString(math.trim(), {
        displayMode: true,
        throwOnError: false,
        trust: true,
        strict: false,
      })}</div>`;
    } catch {
      return `<div class="ak-theory-math-block"><code>${escapeHtml(math)}</code></div>`;
    }
  });

  result = result.replace(/\\\[([\s\S]*?)\\\]/g, (_, math) => {
    try {
      return `<div class="ak-theory-math-block">${katex.renderToString(math.trim(), {
        displayMode: true,
        throwOnError: false,
        trust: true,
        strict: false,
      })}</div>`;
    } catch {
      return `<div class="ak-theory-math-block"><code>${escapeHtml(math)}</code></div>`;
    }
  });

  result = result.replace(/\\\(([\s\S]*?)\\\)/g, (_, math) => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: false,
        throwOnError: false,
        trust: true,
        strict: false,
      });
    } catch {
      return `<code>${escapeHtml(math)}</code>`;
    }
  });

  result = result.replace(/\$([^$\n]+?)\$/g, (_, math) => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: false,
        throwOnError: false,
        trust: true,
        strict: false,
      });
    } catch {
      return `<code>${escapeHtml(math)}</code>`;
    }
  });

  return result;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderCodeBlocks(text: string): string {
  return text.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
    const language = lang || "text";
    return `<pre class="ak-theory-code-block" data-language="${language}"><code>${escapeHtml(code.trim())}</code></pre>`;
  });
}

function renderInlineCode(text: string): string {
  return text.replace(/`([^`]+)`/g, '<code class="ak-theory-inline-code">$1</code>');
}

function renderFormatting(text: string): string {
  let result = text;
  result = result.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  result = result.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");
  return result;
}

function renderHeadings(text: string): string {
  return text.replace(/^## (.+)$/gm, '<h3 class="ak-theory-h2">$1</h3>');
}

function renderTables(text: string): string {
  const tableRegex = /\|(.+)\|\n\|[-| ]+\|\n((?:\|.+\|\n?)+)/g;
  
  return text.replace(tableRegex, (_, headerRow, bodyRows) => {
    const headers = headerRow.split("|").filter((h: string) => h.trim());
    const rows = bodyRows.trim().split("\n").map((row: string) => 
      row.split("|").filter((c: string) => c.trim())
    );
    
    let table = '<table class="ak-theory-table"><thead><tr>';
    for (const header of headers) {
      table += `<th>${header.trim()}</th>`;
    }
    table += "</tr></thead><tbody>";
    
    for (const row of rows) {
      table += "<tr>";
      for (const cell of row) {
        table += `<td>${cell.trim()}</td>`;
      }
      table += "</tr>";
    }
    table += "</tbody></table>";
    
    return table;
  });
}

function renderParagraphs(text: string): string {
  const blocks = text.split(/\n\n+/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (
        trimmed.startsWith("<pre") ||
        trimmed.startsWith("<div class=\"ak-theory-math-block\"") ||
        trimmed.startsWith("<h3") ||
        trimmed.startsWith("<table")
      ) {
        return trimmed;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const items = trimmed.split(/\n/).map((line) => {
          const content = line.replace(/^[-*]\s*/, "");
          return `<li>${content}</li>`;
        });
        return `<ul class="ak-theory-list">${items.join("")}</ul>`;
      }
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed.split(/\n/).map((line) => {
          const content = line.replace(/^\d+\.\s*/, "");
          return `<li>${content}</li>`;
        });
        return `<ol class="ak-theory-list ak-theory-list-ordered">${items.join("")}</ol>`;
      }
      const withBreaks = trimmed.replace(/\n/g, "<br />");
      return `<p>${withBreaks}</p>`;
    })
    .filter(Boolean)
    .join("\n");
}

export function TheoryContent({ content, className }: TheoryContentProps) {
  const html = useMemo(() => {
    let processed = content;
    processed = renderCodeBlocks(processed);
    processed = renderTables(processed);
    processed = renderMath(processed);
    processed = renderHeadings(processed);
    processed = renderInlineCode(processed);
    processed = renderFormatting(processed);
    processed = renderParagraphs(processed);
    return processed;
  }, [content]);

  return (
    <div
      className={cn("ak-theory-content", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
