'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BotMessageSquare,
  Loader2,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';

const EMAIL = 'gotamdulhani272@gmail.com';

const EMAIL_ACTION = {
  type: 'navigate',
  target: 'email',
  label: 'Email Gotam',
  href: `mailto:${EMAIL}`,
  external: true,
};

const WELCOME = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi — I'm Gotam's portfolio assistant. Ask me about his work, projects, skills, or how to reach him.",
  actions: [],
  welcome: true,
};

const SUGGESTIONS = [
  'What does Gotam do?',
  'Show his best projects',
  "What's his tech stack?",
  'How can I contact him?',
];

let fallbackId = 0;

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  fallbackId += 1;
  return `message-${Date.now()}-${fallbackId}`;
}

function toApiHistory(messages) {
  const history = [];

  for (const message of messages) {
    if (message.welcome || message.error) continue;
    if (message.role !== 'user' && message.role !== 'assistant') continue;
    if (message.role === 'assistant' && history.length === 0) continue;

    const last = history[history.length - 1];
    if (last && last.role === message.role) {
      last.content = `${last.content}\n\n${message.content}`;
    } else {
      history.push({ role: message.role, content: message.content });
    }
  }

  return history;
}

function ActionLink({ action }) {
  if (!action || typeof action.href !== 'string' || typeof action.label !== 'string') {
    return null;
  }

  const className =
    'inline-flex items-center gap-1 rounded-full border border-line/15 bg-bg px-3 py-1.5 text-[11px] font-medium text-ink/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent';

  const content = (
    <>
      {action.label}
      <ArrowUpRight size={11} />
    </>
  );

  const isHttp = action.href.startsWith('http');

  if (action.external || isHttp || action.href.startsWith('mailto:')) {
    return (
      <a
        href={action.href}
        className={className}
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={action.href} className={className}>
      {content}
    </Link>
  );
}

function ChatMessage({ message }) {
  const isUser = message.role === 'user';
  const actions = Array.isArray(message.actions) ? message.actions : [];

  return (
    <div className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser ? (
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-acid text-[9px] font-black tracking-tight text-black">
          GD
        </span>
      ) : null}

      <div className={`max-w-[84%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div
          className={
            isUser
              ? 'rounded-2xl rounded-tr-md bg-acid px-3.5 py-2.5 text-[13px] font-medium leading-relaxed text-black'
              : `rounded-2xl rounded-tl-md border px-3.5 py-2.5 text-[13px] leading-relaxed text-ink/90 ${
                  message.error
                    ? 'border-red-500/20 bg-red-500/[0.045]'
                    : 'border-line/10 bg-surface'
                }`
          }
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>

        {actions.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {actions.map((action) => (
              <ActionLink key={`${message.id}-${action.target || action.href}`} action={action} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex gap-2.5" aria-label="Assistant is typing">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-acid text-[9px] font-black tracking-tight text-black">
        GD
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-line/10 bg-surface px-4 py-3.5">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
            style={{ animationDelay: `${dot * 120}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);

  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const scrollAreaRef = useRef(null);
  const pendingRef = useRef(false);
  const requestIdRef = useRef(0);

  const hasUserMessage = messages.some((message) => message.role === 'user');

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const node = scrollAreaRef.current;
    if (!node) return;
    node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' });
  }, [messages, pending, open]);

  function toggleChat() {
    if (open) {
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    setOpen(true);
  }

  function resetChat() {
    requestIdRef.current += 1;
    pendingRef.current = false;
    setMessages([WELCOME]);
    setPending(false);
    setInput('');
    if (inputRef.current) inputRef.current.style.height = 'auto';
    window.setTimeout(() => inputRef.current?.focus(), 50);
  }

  function handleInput(event) {
    setInput(event.target.value);
    const node = event.target;
    node.style.height = 'auto';
    node.style.height = `${Math.min(node.scrollHeight, 112)}px`;
  }

  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(input);
  }

  async function sendMessage(rawText) {
    const text = rawText.trim();
    if (!text || pending || pendingRef.current) return;

    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;
    pendingRef.current = true;

    const userMessage = {
      id: createId(),
      role: 'user',
      content: text,
      actions: [],
    };

    const history = toApiHistory([...messages, userMessage]);

    setMessages((current) => [...current, userMessage]);
    setInput('');
    setPending(true);

    if (inputRef.current) inputRef.current.style.height = 'auto';

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });

      const data = await response.json().catch(() => null);

      if (requestIdRef.current !== requestId) return;

      if (!response.ok) {
        const setupHint =
          data?.code === 'not_configured' && process.env.NODE_ENV !== 'production'
            ? ' Setup: add GEMINI_API_KEY to .env.local and restart the dev server.'
            : '';

        setMessages((current) => [
          ...current,
          {
            id: createId(),
            role: 'assistant',
            content:
              (data?.error ||
                'The assistant is offline right now. Please email Gotam directly at gotamdulhani272@gmail.com.') +
              setupHint,
            actions: [EMAIL_ACTION],
            error: true,
          },
        ]);
        return;
      }

      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: 'assistant',
          content:
            typeof data?.reply === 'string' && data.reply.trim()
              ? data.reply
              : 'I could not generate a response. Please try again or email Gotam directly.',
          actions: Array.isArray(data?.actions) ? data.actions : [],
        },
      ]);
    } catch {
      if (requestIdRef.current !== requestId) return;

      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: 'assistant',
          content:
            'I could not reach the assistant. Please email Gotam directly at gotamdulhani272@gmail.com.',
          actions: [EMAIL_ACTION],
          error: true,
        },
      ]);
    } finally {
      if (requestIdRef.current === requestId) {
        pendingRef.current = false;
        setPending(false);
        window.setTimeout(() => inputRef.current?.focus(), 50);
      }
    }
  }

  return (
    <>
      {open ? (
        <div
          id="portfolio-chat-panel"
          role="dialog"
          aria-labelledby="portfolio-chat-title"
          data-lenis-prevent
          className="animate-panel-in fixed bottom-24 right-4 z-[80] flex h-[min(72dvh,560px)] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-[28px] border border-line/15 bg-bg shadow-[0_28px_90px_-24px_rgba(0,0,0,0.45)] sm:bottom-28 sm:right-7"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgb(var(--acid)/0.1),transparent_65%)]"
          />

          <header className="relative flex items-center justify-between border-b border-line/10 bg-surface/70 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-acid text-[11px] font-black tracking-tight text-black shadow-sm">
                GD
                <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-bg bg-acid" />
              </span>
              <div>
                <h2 id="portfolio-chat-title" className="text-sm font-semibold tracking-tight">
                  GD Assistant
                </h2>
                <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                  Ask about Gotam · Online
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetChat}
              aria-label="Start a new chat"
              title="New chat"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line/10 text-muted transition-colors hover:border-accent/40 hover:text-ink"
            >
              <RotateCcw size={13} />
            </button>
          </header>

          <div
            ref={scrollAreaRef}
            data-lenis-prevent
            role="log"
            aria-live="polite"
            aria-busy={pending}
            className="relative flex-1 space-y-4 overflow-y-auto px-4 py-4"
          >
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {!hasUserMessage && !pending ? (
              <div className="flex flex-wrap gap-1.5 pl-9">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-full border border-line/10 bg-bg/70 px-3 py-1.5 text-[11px] text-ink/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : null}

            {pending ? <TypingDots /> : null}
          </div>

          <form onSubmit={handleSubmit} className="relative border-t border-line/10 bg-surface/60 p-3">
            <div className="flex items-end gap-2 rounded-2xl border border-line/15 bg-bg p-1.5 pl-3.5 transition-all duration-200 focus-within:border-accent/40 focus-within:ring-2 focus-within:ring-acid/15">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Ask about projects, skills, or experience..."
                aria-label="Message GD Assistant"
                maxLength={2000}
                className="max-h-28 min-h-[36px] flex-1 resize-none bg-transparent py-2 text-[13px] leading-relaxed text-ink outline-none placeholder:text-muted/70"
              />
              <button
                type="submit"
                disabled={pending || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-acid text-black transition-all duration-200 hover:bg-acid/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {pending ? <Loader2 size={15} className="animate-spin" /> : <Send size={14} />}
              </button>
            </div>
            <p className="mt-2 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-muted/70">
              AI assistant · May make mistakes
            </p>
          </form>
        </div>
      ) : null}

      <button
        ref={triggerRef}
        type="button"
        onClick={toggleChat}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        aria-label={open ? 'Close GD AI assistant' : 'Open GD AI assistant'}
        title={open ? 'Close chat' : 'Ask GD AI assistant'}
        className="fixed bottom-5 right-5 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-acid text-black shadow-[0_18px_55px_-14px_rgba(214,255,92,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-acid/90 sm:bottom-7 sm:right-7"
      >
        {open ? <X size={20} /> : <BotMessageSquare size={20} />}
      </button>
    </>
  );
}
