'use client';

import { MessageCircle, Send, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { asset } from '@/lib/asset';
import { CHAT } from '@/lib/chat';
import { answer, topicById } from '@/lib/chatEngine';
import { CONTACTS } from '@/lib/content';

const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === '1';

type Msg = { from: 'bot' | 'me'; text: string; call?: boolean };

const T = CHAT.theme;
const SESSION_KEY = 'chat:session';

function session(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = Math.random().toString(36).slice(2, 8);
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return 'anon';
  }
}

function forward(text: string, reply: string, phone: string) {
  return fetch(asset('/api/chat'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session: session(), page: location.pathname + location.hash, text, reply, phone }),
    keepalive: true
  });
}

const fab: CSSProperties = {
  width: 44,
  height: 44,
  borderRadius: '50%',
  border: 0,
  background: T.accent,
  color: T.accentText,
  cursor: 'pointer',
  display: 'grid',
  placeItems: 'center'
};

const chip: CSSProperties = {
  border: `1px solid ${T.accent}`,
  background: 'transparent',
  color: T.text,
  borderRadius: 999,
  minHeight: 44,
  padding: '7px 12px',
  fontSize: 13,
  lineHeight: 1.2,
  cursor: 'pointer',
  textAlign: 'left'
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: CHAT.greeting }]);
  const [next, setNext] = useState<string[]>(CHAT.start);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [msgs, typing]);

  const ask = async (text: string, topicId?: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    const reply = answer(CHAT, clean, topicId);
    setMsgs((m) => [...m, { from: 'me', text: clean }]);
    setNext([]);
    if (staticExport && reply.phone) {
        setMsgs(m => [...m, { from: 'bot', text: 'В этом чате номер не отправляется. Способы связи указаны в разделе «Контакты».' }]);
        setNext(reply.next);
        return;
    }
    setTyping(true);

    let message: Msg = { from: 'bot', text: reply.text };
    if (reply.phone) {
      try {
        const response = await forward(clean, reply.text, reply.phone);
        if (!response.ok || !(await response.json()).accepted) throw new Error('lead not saved');
      } catch {
        message = { from: 'bot', text: 'Не удалось принять заявку. Попробуйте отправить номер ещё раз или позвоните.', call: true };
      }
    } else {
      if (!staticExport) void forward(clean, reply.text, '').catch(() => undefined);
    }

    setMsgs((m) => [...m, message]);
    setNext(reply.next);
    setTyping(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
    setInput('');
  };

  const toggle = () => {
    setOpen((o) => !o);
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={CHAT.title}
          style={{
            position: 'fixed',
            right: 'max(16px, env(safe-area-inset-right))',
            bottom: 'max(16px, env(safe-area-inset-bottom))',
            zIndex: 90,
            width: 'min(380px, calc(100vw - 32px))',
            height: 'min(560px, calc(100svh - 120px))',
            display: 'flex',
            flexDirection: 'column',
            background: T.bg,
            color: T.text,
            border: `1px solid ${T.line}`,
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 24px 64px -16px rgba(0,0,0,.6)',
            fontFamily: 'inherit'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: `1px solid ${T.line}`, background: T.panel }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: T.accent, flexShrink: 0 }}></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{CHAT.title}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{CHAT.subtitle}</div>
            </div>
            {CONTACTS.phoneHref && (
              <a href={CONTACTS.phoneHref} aria-label={`Позвонить ${CONTACTS.phone}`} style={{ color: T.accent, fontSize: 13, whiteSpace: 'nowrap', textDecoration: 'none' }}>
                Позвонить
              </a>
            )}
            <button type="button" onClick={toggle} aria-label="Закрыть чат" style={{ border: 0, background: 'transparent', color: T.muted, minWidth: 44, minHeight: 44, fontSize: 22, lineHeight: 1, cursor: 'pointer', padding: 4 }}>
              <X size={22} aria-hidden />
            </button>
          </div>
          <div ref={list} role="log" aria-label="Переписка" style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {msgs.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  padding: '10px 14px',
                  borderRadius: 14,
                  fontSize: 14,
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line',
                  ...(m.from === 'me' ? { background: T.accent, color: T.accentText, borderBottomRightRadius: 4 } : { background: T.panel, borderBottomLeftRadius: 4 })
                }}
              >
                {m.text}
                {m.call && <div><a href={CONTACTS.phoneHref}>Позвонить {CONTACTS.phone}</a></div>}
              </div>
            ))}
            {typing && <div style={{ alignSelf: 'flex-start', padding: '10px 14px', borderRadius: 14, background: T.panel, color: T.muted, fontSize: 14 }}>печатает…</div>}
            {next.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {next.map((id) => {
                  const t = topicById(CHAT, id);
                  return t ? (
                    <button type="button" key={id} style={chip} onClick={() => ask(t.label, t.id)}>
                      {t.label}
                    </button>
                  ) : null;
                })}
              </div>
            )}
          </div>
          <form onSubmit={submit} style={{ display: 'flex', gap: 8, padding: 12, borderTop: `1px solid ${T.line}`, background: T.panel }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={staticExport ? 'Напишите вопрос' : 'Вопрос или номер телефона'}
              aria-label="Сообщение"
              maxLength={600}
              style={{ flex: 1, minWidth: 0, fontSize: 16, padding: '10px 12px', borderRadius: 10, border: `1px solid ${T.line}`, background: T.bg, color: T.text }}
            />
            <button type="submit" aria-label="Отправить" disabled={typing} style={{ border: 0, borderRadius: 10, padding: '0 14px', background: T.accent, color: T.accentText, fontSize: 18, cursor: 'pointer' }}>
              <Send size={20} aria-hidden />
            </button>
          </form>
          <Link href="/privacy" style={{ padding: '0 12px 12px', background: T.panel, fontSize: 12 }}>Обработка данных</Link>
        </div>
      )}
      <button type="button" className="chat-toggle" style={fab} onClick={toggle} aria-label={open ? 'Закрыть чат' : 'Открыть чат: чем вам помочь?'} aria-expanded={open}>
        {open ? <X size={23} aria-hidden /> : <MessageCircle size={22} aria-hidden />}
      </button>
    </>
  );
}
