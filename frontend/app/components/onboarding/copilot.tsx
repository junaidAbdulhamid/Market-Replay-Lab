"use client";

/**
 * Market Replay Copilot: a collapsible side panel available on every page. It sends only an allowlisted
 * context (page, tour step, selected IDs, strategy) and shows the answer's suggested actions as buttons.
 * Actions run only on click, and only after the onboarding engine re-validates them against the registry.
 */

import { useEffect, useRef, useState, type FormEvent } from "react";
import { readContext } from "../context";
import { api } from "../types";
import { useOnboarding, type Action } from "./core";

type Answer = { answer: string; actions: Action[]; sources: string[]; source: "ai" | "guide"; ai_available: boolean; notice: string | null };
type Message = { role: "user" | "assistant"; text: string; answer?: Answer };

const STRATEGIES = new Set(["moving_average", "momentum", "mean_reversion", "ml_signal"]);
const SUGGESTIONS: Record<string, string[]> = {
  default: ["What does this page do?", "Where should I go next?", "How do I run a backtest?"],
  replay: ["Why was my order only partially filled?", "What is the difference between Replay and Exchange?"],
  exchange: ["Why can't I see full market depth?", "What is the difference between Replay and Exchange?"],
  analytics: ["What does maximum drawdown mean?", "Why does a metric say Unavailable?"],
  experiments: ["How do I compare two experiments?", "What is the first divergent order?"],
  "market-data": ["How do I connect real market data?", "How do I choose a suitable dataset?"],
  "ai-research": ["Why is AI unavailable?", "How do I ask a grounded research question?"],
};

export function CopilotPanel() {
  const onboarding = useOnboarding();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const open = onboarding?.copilotOpen ?? false;

  useEffect(() => {
    try { setMessages(JSON.parse(sessionStorage.getItem("copilot.messages") ?? "[]")); } catch { setMessages([]); }
  }, []);
  useEffect(() => { sessionStorage.setItem("copilot.messages", JSON.stringify(messages.slice(-20))); }, [messages]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [messages, pending]);
  useEffect(() => {
    if (!open) return;
    if (onboarding?.copilotDraft) setText(onboarding.copilotDraft);
    input.current?.focus();
  }, [open, onboarding?.copilotDraft]);

  if (!onboarding || !open) return null;
  const page = onboarding.pageId ?? "home";
  const tour = onboarding.state?.active_tour ?? null;
  const step = tour ? onboarding.registry?.tours.find(item => item.id === tour)?.steps[onboarding.state!.tours[tour]?.step ?? 0]?.id ?? null : null;

  async function ask(question: string) {
    if (!question.trim() || pending) return;
    const context = readContext();
    const strategy = sessionStorage.getItem("research.strategy");
    const history = messages.slice(-6).map(message => ({ role: message.role, text: message.text.slice(0, 4000) }));
    setMessages(previous => [...previous, { role: "user", text: question }]);
    setText(""); setPending(true); setError("");
    try {
      const answer = await api<Answer>("onboarding/copilot", { question, history, context: {
        page_id: page, tour_id: tour, step_id: step, run_id: context.run ?? null, dataset_id: context.dataset ?? null,
        model_id: context.model ?? null, strategy_id: strategy && STRATEGIES.has(strategy) ? strategy : null } });
      setMessages(previous => [...previous, { role: "assistant", text: answer.answer, answer }]);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setPending(false);
    }
  }
  const submit = (event: FormEvent) => { event.preventDefault(); void ask(text); };
  const registry = onboarding.registry;
  const actionLabel = (action: Action) => action.type === "start_tour"
    ? `Start tutorial: ${registry?.tours.find(item => item.id === action.tour_id)?.title ?? action.tour_id}`
    : action.type === "open_page" ? `Open ${registry?.pages[action.page_id]?.title ?? action.page_id}`
      : `Show me: ${registry?.targets[action.target_id]?.label ?? action.target_id}`;
  const last = [...messages].reverse().find(message => message.answer)?.answer;
  const aiOff = !onboarding.aiConfigured || (last && !last.ai_available);

  return <aside className="copilot" aria-label="Copilot">
    <div className="copilot-head"><strong>Copilot</strong>
      <span className={aiOff ? "copilot-status off" : "copilot-status"}>{aiOff ? "Built-in help · AI unavailable" : "AI on"}</span>
      <span className="sp" />
      {messages.length > 0 && <button className="tour-x" onClick={() => setMessages([])} title="Clear conversation" aria-label="Clear conversation">⌫</button>}
      <button className="tour-x" onClick={onboarding.closeCopilot} aria-label="Close Copilot" title="Close (⌘J)">✕</button>
    </div>
    <div className="copilot-body" aria-live="polite">
      {!messages.length && <div className="copilot-intro">
        <p>Ask how to use any part of Market Replay Lab. Answers come from the product&rsquo;s own documentation and your records.</p>
        {aiOff && <p className="mut">AI is not configured on this server, so answers come from the built-in help topics. Tutorials work either way.</p>}
        <div className="copilot-suggest">{(SUGGESTIONS[page] ?? []).concat(SUGGESTIONS.default).slice(0, 4).map(item =>
          <button key={item} className="chip" onClick={() => void ask(item)}>{item}</button>)}</div>
      </div>}
      {messages.map((message, index) => <div key={index} className={`copilot-msg ${message.role}`}>
        <small>{message.role === "user" ? "You" : message.answer?.source === "guide" ? "Help" : "Copilot"}</small>
        <div className="copilot-text">{message.text}</div>
        {message.answer?.notice && <p className="copilot-notice">{message.answer.notice}</p>}
        {message.answer?.actions.length ? <div className="copilot-actions">{message.answer.actions.map((action, key) =>
          <button key={key} className="btn" onClick={() => { if (!onboarding.runAction(action)) setError("That action is not available."); }}>{actionLabel(action)}</button>)}</div> : null}
      </div>)}
      {pending && <p className="mut" role="status">Looking it up…</p>}
      {error && <p role="alert" className="copilot-notice">{error}</p>}
      <div ref={end} />
    </div>
    <form className="copilot-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="copilot-question">Ask Copilot</label>
      <textarea id="copilot-question" ref={input} rows={2} maxLength={2000} value={text} placeholder="Ask about this page, a metric or a workflow"
        onChange={event => setText(event.target.value)}
        onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void ask(text); } }} />
      <button className="btn pri" disabled={pending || !text.trim()}>Ask</button>
    </form>
  </aside>;
}
