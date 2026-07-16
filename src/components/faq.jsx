import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Container } from "../ui/container";
import { SectionTitle } from "../ui/section-title";
import { cn } from "../utils/cn";

const FAQS = [
  {
    question: "Is EDUBot free to use?",
    answer:
      "Yes — EDUBot has a free forever plan that covers AI chat, notes, quizzes, and flashcards. No credit card is required to get started.",
  },
  {
    question: "How does the AI generate quizzes and notes?",
    answer:
      "Give it a topic and EDUBot drafts structured notes or a full quiz for you to review and edit before saving, so you're always in control of the final content.",
  },
  {
    question: "Can I use EDUBot for any subject?",
    answer:
      "Yes — EDUBot works for any subject you're studying, from computer science to medicine to languages.",
  },
  {
    question: "Is my study data private?",
    answer:
      "Your notes, chats, and quiz results are tied to your account and are never shared with other users.",
  },
  {
    question: "Can I access EDUBot on mobile?",
    answer:
      "EDUBot's dashboard is fully responsive, so you can study from your phone, tablet, or laptop.",
  },
];

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-slate-200 dark:border-slate-700 py-6">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-base font-semibold text-slate-900 dark:text-white">
          {faq.question}
        </span>
        <ChevronDown
          size={20}
          className={cn(
            "flex-shrink-0 text-slate-400 dark:text-slate-500 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">{faq.answer}</p>
      )}
    </div>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-slate-50 dark:bg-slate-900 py-24">
      <Container size="narrow">
        <SectionTitle
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know before getting started with EDUBot."
        />

        <div className="mt-12">
          {FAQS.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Faq;
