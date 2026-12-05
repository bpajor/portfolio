"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

type Reply = { text: string; link?: { href: string; label: string } };

// Local demo only. A future backend can provide the same reply shape.
function sampleReply(question: string): Reply {
  if (/current|work on now|wp engine|orchestration/i.test(question)) return {
    text: "At WP Engine, Błażej works on LLM system architecture and agent orchestration, primarily in Go.",
    link: { href: "/about", label: "See experience" }
  };
  if (/payroll|payment|attendance/i.test(question)) return {
    text: "Payment Management System is a tool for reviewing employee pay, deductions and attendance. The case study uses text, not application screenshots.",
    link: { href: "/projects/pay-management-system", label: "Read the Payment Management case" }
  };
  if (/election|candidate|swagger/i.test(question)) return {
    text: "The API exposes Polish parliamentary candidates and structured 2023 election results.",
    link: { href: "/projects/pol-elections-2023-rest-api", label: "See the original Swagger screen" }
  };
  if (/portfolio|site|mcp/i.test(question)) return {
    text: "The portfolio separates the Next.js web app, Go API and MCP public interface.",
    link: { href: "/projects/portfolio-platform", label: "See the portfolio case" }
  };
  return { text: "This is a demo. Try asking about Payment Management, the election API or this site." };
}

const prompts = ["What does Payment Management do?", "What do you work on now?"];

export function PortfolioChat() {
  const launcher = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Array<{ question: string; reply: Reply }>>([]);

  useEffect(() => {
    const scrollable = inside.current;
    if (scrollable && messages.length) scrollable.scrollTop = scrollable.scrollHeight;
  }, [messages]);

  function ask(value: string) {
    const next = value.trim().slice(0, 250);
    if (!next) return;
    setMessages((previous) => [...previous, { question: next, reply: sampleReply(next) }]);
    setQuestion("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(question);
  }

  return (
    <>
      <button ref={launcher} type="button" className="launch" aria-haspopup="dialog" aria-controls="portfolio-chat" aria-expanded={open}
        onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z" />
        </svg>{" "}<span className="word">Ask about this work</span>
      </button>
      <dialog ref={dialog} id="portfolio-chat" className="chat" aria-labelledby="portfolio-chat-label"
        onClose={() => { setOpen(false); launcher.current?.focus(); }}>
        <header>
          <div><strong id="portfolio-chat-label">Ask about this work</strong><small>Demo · sample answers only</small></div>
          <button type="button" className="close" aria-label="Close chat" onClick={() => dialog.current?.close()}>×</button>
        </header>
        <div ref={inside} className="inside">
          <p>Try a question about a project.</p>
          <div className="prompts">
            {prompts.map((prompt) => <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>)}
          </div>
          <div className="log" role="log" aria-label="Conversation">
            {messages.map(({ question, reply }, index) => (
              <div key={index}>
                <p><strong>You</strong>{question}</p>
                <p><strong>Sample answer</strong>{reply.text}
                  {reply.link && <><br /><Link href={reply.link.href} onClick={() => dialog.current?.close()}>{reply.link.label}</Link></>}
                </p>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={submit}>
          <label className="sr" htmlFor="portfolio-chat-input">Question</label>
          <input id="portfolio-chat-input" required maxLength={250} placeholder="Type a question…" value={question} onChange={(event) => setQuestion(event.target.value)} />
          <button className="btn" type="submit">Send</button>
        </form>
      </dialog>
    </>
  );
}
