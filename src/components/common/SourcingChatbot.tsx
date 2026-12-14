"use client";

import { useState } from "react";
import { buildQuoteEmailHref } from "@/lib/social";

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
}

const QUESTIONS = [
  {
    prompt: "1/3: What part number (MPN) or equipment type are you looking for?",
    placeholder: "e.g. LM2500 blade, 3500/42M, EG10P...",
    quickOptions: ["Gas Turbine Parts", "Control Module", "Valves & Actuators"],
  },
  {
    prompt: "2/3: Which OEM brand or manufacturer is it for?",
    placeholder: "e.g. GE, Siemens, ABB, Woodward...",
    quickOptions: ["GE", "Siemens", "ABB", "Woodward", "Bently Nevada"],
  },
  {
    prompt: "3/3: What quantity and urgency/condition do you require?",
    placeholder: "e.g. 2 pcs, Urgent, New / Overhauled...",
    quickOptions: ["1-5 pcs · Urgent", "5+ pcs · Standard", "New / Factory Sealed"],
  },
];

export function SourcingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0); // 0, 1, 2 = questions; 3 = enquiry form; 4 = submitted
  const [answers, setAnswers] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hi! I'm the TurbinX Sourcing Assistant. Answer 3 quick questions and I'll prepare your enquiry form.",
    },
    {
      sender: "bot",
      text: QUESTIONS[0].prompt,
    },
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  function handleAnswer(answerText: string) {
    const trimmed = answerText.trim();
    if (!trimmed || step >= 3) return;

    const nextAnswers = [...answers, trimmed];
    const nextStep = step + 1;
    const nextMessages: ChatMessage[] = [
      ...messages,
      { sender: "user", text: trimmed },
    ];

    if (nextStep < QUESTIONS.length) {
      nextMessages.push({
        sender: "bot",
        text: QUESTIONS[nextStep].prompt,
      });
    } else {
      nextMessages.push({
        sender: "bot",
        text: "Thanks! Your enquiry form is ready below. Enter your contact details to send it to our sourcing desk.",
      });
    }

    setAnswers(nextAnswers);
    setMessages(nextMessages);
    setStep(nextStep);
    setInput("");
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const subject = `Sourcing Enquiry: ${answers[0] || "Industrial Spare Parts"} (${answers[1] || "OEM"})`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      company.trim() ? `Company / Phone: ${company.trim()}` : "",
      "",
      "--- Requirement Summary ---",
      `1. Part / Equipment: ${answers[0] || "-"}`,
      `2. OEM Brand: ${answers[1] || "-"}`,
      `3. Quantity & Condition: ${answers[2] || "-"}`,
    ].filter(Boolean);

    const mailtoHref = buildQuoteEmailHref(subject, bodyLines);
    window.location.href = mailtoHref;
    setStep(4);
  }

  function handleReset() {
    setStep(0);
    setAnswers([]);
    setInput("");
    setName("");
    setEmail("");
    setCompany("");
    setMessages([
      {
        sender: "bot",
        text: "Hi! I'm the TurbinX Sourcing Assistant. Answer 3 quick questions and I'll prepare your enquiry form.",
      },
      {
        sender: "bot",
        text: QUESTIONS[0].prompt,
      },
    ]);
  }

  return (
    <div className="fixed right-5 bottom-5 z-50">
      {isOpen ? (
        <div className="flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl sm:w-[370px]">
          {/* Header */}
          <div className="flex items-center justify-between bg-navy px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <div>
                <p className="text-sm font-bold leading-tight">
                  TurbinX Sourcing Assistant
                </p>
                <p className="text-[11px] text-slate-300">
                  {step < 3
                    ? `Question ${step + 1} of 3`
                    : step === 3
                      ? "Enquiry Form Ready"
                      : "Enquiry Prepared"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart chat"
                title="Restart chat"
                className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-surface-subtle p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-brand text-white"
                      : "border border-line bg-white text-navy"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick Options for current question */}
            {step < 3 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUESTIONS[step].quickOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(opt)}
                    className="rounded-full border border-brand/30 bg-white px-2.5 py-1 text-[11px] font-medium text-brand transition hover:bg-brand hover:text-white"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {/* Generated Enquiry Form after 3 questions */}
            {step === 3 && (
              <form
                onSubmit={handleFormSubmit}
                className="space-y-2.5 rounded-xl border border-line bg-white p-3.5 shadow-xs"
              >
                <p className="text-xs font-bold text-navy">
                  Complete Your Enquiry
                </p>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full rounded-lg border border-line px-3 py-2 text-xs text-navy focus:border-brand focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Business Email *"
                  className="w-full rounded-lg border border-line px-3 py-2 text-xs text-navy focus:border-brand focus:outline-none"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Phone (optional)"
                  className="w-full rounded-lg border border-line px-3 py-2 text-xs text-navy focus:border-brand focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-brand py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
                >
                  Send Enquiry via Email
                </button>
              </form>
            )}

            {/* Confirmation after submit */}
            {step === 4 && (
              <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <p className="font-bold">Enquiry Ready!</p>
                <p>
                  Your email client has been opened with your 3-step part
                  enquiry for <strong>sales@turbinx.com</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-1 inline-flex rounded-lg bg-brand px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-brand-dark"
                >
                  Start New Enquiry
                </button>
              </div>
            )}
          </div>

          {/* Input bar during the 3 questions */}
          {step < 3 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAnswer(input);
              }}
              className="flex items-center gap-2 border-t border-line bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={QUESTIONS[step].placeholder}
                className="flex-1 rounded-lg border border-line px-3 py-2 text-xs text-navy focus:border-brand focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                Send
              </button>
            </form>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Sourcing Assistant"
          title="TurbinX Sourcing Assistant"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg transition hover:scale-105 hover:bg-brand-dark"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      )}
    </div>
  );
}
