export type AskAiLink = { name: "ChatGPT" | "Claude" | "Perplexity"; href: string };

export function askAiLinks(prompt: string): AskAiLink[] {
  const q = encodeURIComponent(prompt);
  return [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${q}` },
    { name: "Claude", href: `https://claude.ai/new?q=${q}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${q}` },
  ];
}
