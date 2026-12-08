import "server-only";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import bash from "@shikijs/langs/bash";
import css from "@shikijs/langs/css";
import html from "@shikijs/langs/html";
import javascript from "@shikijs/langs/javascript";
import json from "@shikijs/langs/json";
import markdown from "@shikijs/langs/markdown";
import python from "@shikijs/langs/python";
import sqlLang from "@shikijs/langs/sql";
import tsx from "@shikijs/langs/tsx";
import typescript from "@shikijs/langs/typescript";
import yaml from "@shikijs/langs/yaml";
import githubDarkDefault from "@shikijs/themes/github-dark-default";

export type HighlightedToken = Readonly<{
  content: string;
  color?: string;
}>;

export type HighlightedCodeResult = Readonly<{
  language: string;
  bg: string;
  fg: string;
  lines: readonly (readonly HighlightedToken[])[];
}>;

const SUPPORTED_LANG_ALIASES: Record<string, string> = {
  ts: "typescript",
  typescript: "typescript",
  tsx: "tsx",
  js: "javascript",
  jsx: "tsx",
  javascript: "javascript",
  sql: "sql",
  postgres: "sql",
  sh: "bash",
  shell: "bash",
  bash: "bash",
  zsh: "bash",
  json: "json",
  css: "css",
  html: "html",
  py: "python",
  python: "python",
  yml: "yaml",
  yaml: "yaml",
  md: "markdown",
  markdown: "markdown",
};

let highlighterPromise: Promise<HighlighterCore> | null = null;

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [githubDarkDefault],
      langs: [
        typescript,
        tsx,
        javascript,
        sqlLang,
        bash,
        json,
        css,
        html,
        python,
        yaml,
        markdown,
      ],
      engine: createJavaScriptRegexEngine(),
    });
  }
  return highlighterPromise;
}

/**
 * Highlights a code snippet server-side into typed React-safe color tokens
 * using Shiki's WASM-free JS RegExp engine for full Cloudflare Workers compatibility.
 */
export async function highlightCodeLines(
  code: string,
  rawLanguage?: string,
): Promise<HighlightedCodeResult> {
  const cleanLang = (rawLanguage ?? "plaintext").trim().toLowerCase();
  const mappedLang = SUPPORTED_LANG_ALIASES[cleanLang];

  if (!mappedLang) {
    return {
      language: cleanLang || "plaintext",
      bg: "#161918",
      fg: "#f2f1ec",
      lines: code.split("\n").map((line) => [{ content: line }]),
    };
  }

  try {
    const highlighter = await getHighlighter();
    const result = highlighter.codeToTokens(code, {
      lang: mappedLang,
      theme: "github-dark-default",
    });

    return {
      language: mappedLang,
      bg: result.bg ?? "#0d1117",
      fg: result.fg ?? "#e6edf3",
      lines: result.tokens.map((lineTokens) =>
        lineTokens.map((token) => ({
          content: token.content,
          color: token.color,
        })),
      ),
    };
  } catch {
    return {
      language: cleanLang || "plaintext",
      bg: "#161918",
      fg: "#f2f1ec",
      lines: code.split("\n").map((line) => [{ content: line }]),
    };
  }
}
