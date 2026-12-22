"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { withContext } from "./context";
import { api, label, type RunConfig } from "./types";

type Status = { configured: boolean; model: string; max_rounds: number; daily_requests: number; conversation_tokens: number };
type Summary = { id: string; title: string; updated_at: string };
type Shown = { role: "user" | "assistant" | "tool"; text?: string; tool?: string; input?: Record<string, unknown>; error?: string };
type Proposal = { id: string; config: RunConfig; rationale: string; status: string; run_id: string | null };
type Conversation = { id: string; title: string; busy: boolean; error: string | null; messages: Shown[]; proposals: Proposal[];
  usage: { requests: number; input: number; output: number; limit: number } };

const KEY_FIELDS = ["strategy", "symbols", "start_ms", "end_ms", "latency_ms", "fee_cents", "slippage_cents", "quantity",
  "short", "long", "threshold_bps", "model_id"] as const;

function conversationFromUrl() {
  return new URLSearchParams(window.location.search).get("conversation") ?? "";
}

function rememberConversation(id: string) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set("conversation", id); else url.searchParams.delete("conversation");
  history.replaceState(null, "", url);
}

/** Claude answers questions about the account's own runs, datasets and models through read-only tools.
 * Its only write is a backtest proposal, which runs only when approved here. */
export function AiResearch() {
  const [status, setStatus] = useState<Status | null>(null);
  const [list, setList] = useState<Summary[]>([]);
  const [selected, setSelected] = useState("");
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api<Status>("assistant/status").then(value => {
      setStatus(value);
      if (!value.configured) return;
      setSelected(conversationFromUrl());
      return api<Summary[]>("assistant/conversations").then(setList);
    }).catch((failure: Error) => setError(failure.message));
  }, []);

  useEffect(() => {
    if (!selected) { setConversation(null); return; }
    let live = true;
    let timer = 0;
    const load = () => api<Conversation>(`assistant/conversations/${selected}`).then(value => {
      if (!live) return;
      setConversation(value);
      if (value.busy) timer = window.setTimeout(load, 1200);
    }).catch((failure: Error) => { if (live) setError(failure.message); });
    void load();
    return () => { live = false; window.clearTimeout(timer); };
  }, [selected, sending]);

  // Scroll methods return a Promise in current browsers; an effect must not return it as its cleanup.
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [conversation?.messages.length]);

  function open(id: string) { setError(""); setSelected(id); rememberConversation(id); }

  async function startConversation() {
    const created = await api<Summary>("assistant/conversations", { title: "Research " + new Date().toISOString().slice(0, 16).replace("T", " ") });
    setList(rows => [created, ...rows]);
    open(created.id);
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    const message = text.trim();
    if (!message) return;
    setSending(true); setError("");
    try {
      let id = selected;
      if (!id) {
        const created = await api<Summary>("assistant/conversations", { title: message.slice(0, 80) });
        setList(rows => [created, ...rows]);
        id = created.id; setSelected(id); rememberConversation(id);
      }
      setConversation(await api<Conversation>(`assistant/conversations/${id}/messages`, { text: message }));
      setText("");
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setSending(false);
    }
  }

  async function decide(proposal: Proposal, approve: boolean) {
    setError("");
    try {
      await api(`assistant/proposals/${proposal.id}/${approve ? "approve" : "reject"}`, {});
      setConversation(await api<Conversation>(`assistant/conversations/${selected}`));
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  const shell = (children: React.ReactNode) => <div className="engine-surface"><link rel="stylesheet" href="/engine-style" />
    <main className="workspace ai-research" data-workspace="AI Research" data-tour-id="assistant-panel">
      <div className="workspace-title"><div className="workspace-heading"><h1 data-tour-id="page-heading">AI Research</h1>
        <p>Ask Claude about your own backtests, orders, datasets and models. It reads your records through read-only tools,
          cites the runs it used, and can propose a backtest that runs only if you approve it.</p></div></div>
      {error && <p role="alert">{error}</p>}
      {children}
    </main></div>;

  if (!status) return shell(<p>{error ? "" : "Checking AI configuration…"}</p>);
  if (!status.configured) return shell(<section className="empty-state"><h2>AI Research is not configured</h2>
    <p>No Anthropic API credentials are set for the API server, so no AI analysis is shown.
      Add <code>ANTHROPIC_API_KEY</code> to <code>backend/.env</code> and restart the API to enable it.</p></section>);

  return shell(<div className="assistant-layout">
    <section className="assistant-list"><div className="panel-head"><h2>Conversations</h2>
      <button onClick={() => void startConversation().catch((failure: Error) => setError(failure.message))}>New</button></div>
      {list.length ? <ul>{list.map(item => <li key={item.id}>
        <button className="text-button" aria-current={item.id === selected} onClick={() => open(item.id)}>{item.title}</button></li>)}</ul> :
        <p className="mut">No conversations yet.</p>}
      <p className="mut">Model {status.model} · up to {status.max_rounds} tool rounds per message · {status.daily_requests} requests per day</p>
    </section>
    <section className="assistant-chat">
      {conversation === null && selected ? <p>Loading conversation…</p> : null}
      {!selected && <div className="empty-state"><h3>Start with a question</h3>
        <p>For example: “Why did my last two runs diverge?” or “Is my latest model overfitting?”</p></div>}
      {conversation && <>
        <div className="assistant-messages" aria-live="polite">
          {conversation.messages.map((message, index) => message.role === "tool" ?
            <p key={index} className="assistant-tool">{message.error ? `Tool error: ${message.error}` :
              `Used ${label(message.tool ?? "")}${message.input && Object.keys(message.input).length ? " · " + JSON.stringify(message.input).slice(0, 120) : ""}`}</p> :
            <div key={index} className={`assistant-message ${message.role}`}><small>{message.role === "user" ? "You" : "Claude"}</small>
              <div className="assistant-text">{message.text}</div></div>)}
          {conversation.busy && <p role="status" className="assistant-tool">Claude is reading your records…</p>}
          {conversation.error && <p role="alert">{conversation.error}</p>}
          <div ref={end} />
        </div>
        {conversation.proposals.map(proposal => <article key={proposal.id} className="proposal-card">
          <div className="panel-head"><h3>Backtest proposal</h3><span className="badge">{label(proposal.status)}</span></div>
          <p>{proposal.rationale}</p>
          <dl className="details">{KEY_FIELDS.filter(key => proposal.config[key] !== undefined && proposal.config[key] !== null).map(key =>
            <div key={key}><dt>{label(key)}</dt><dd>{key.endsWith("_ms") && key !== "latency_ms" ? new Date(Number(proposal.config[key])).toISOString() :
              Array.isArray(proposal.config[key]) ? (proposal.config[key] as string[]).join(", ") : String(proposal.config[key])}</dd></div>)}</dl>
          {proposal.status === "pending" ? <div className="toolbar">
            <button className="primary" disabled={conversation.busy} onClick={() => void decide(proposal, true)}>Approve and run</button>
            <button disabled={conversation.busy} onClick={() => void decide(proposal, false)}>Reject</button></div> :
            proposal.run_id && <a href={withContext(`/backtesting?run=${proposal.run_id}&dataset=${proposal.config.dataset_id}`, {})}>Open run {proposal.run_id.slice(0, 10)}</a>}
        </article>)}
        <p className="mut">{conversation.usage.requests} requests · {(conversation.usage.input + conversation.usage.output).toLocaleString()} of {conversation.usage.limit.toLocaleString()} tokens used in this conversation</p>
      </>}
      <form className="assistant-form" onSubmit={send}>
        <label htmlFor="assistant-question">Question</label>
        <textarea id="assistant-question" data-tour-id="assistant-input" rows={3} maxLength={8000} value={text} onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit(); }}
          placeholder="Ask about your runs, orders, datasets or models" />
        <button className="primary" disabled={sending || !text.trim() || Boolean(conversation?.busy)}>{sending ? "Sending…" : "Send"}</button>
      </form>
    </section>
  </div>);
}
