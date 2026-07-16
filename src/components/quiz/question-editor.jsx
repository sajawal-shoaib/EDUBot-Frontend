import { Trash2 } from "lucide-react";

/**
 * <QuestionEditor
 *   index={0}
 *   question={{ id, question, options: ["", "", "", ""], correctIndex: 0 }}
 *   onChange={fn}
 *   onRemove={fn}
 *   canRemove
 * />
 */
function QuestionEditor({ index, question, onChange, onRemove, canRemove }) {
  function updateField(field, value) {
    onChange({ ...question, [field]: value });
  }

  function updateOption(optionIndex, value) {
    const options = [...question.options];
    options[optionIndex] = value;
    onChange({ ...question, options });
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-start justify-between gap-3">
        <span className="mt-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-600">
          {index + 1}
        </span>

        <input
          value={question.question}
          onChange={(e) => updateField("question", e.target.value)}
          placeholder={`Question ${index + 1}`}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
        />

        {canRemove && (
          <button
            onClick={onRemove}
            className="mt-2 flex-shrink-0 text-slate-400 dark:text-slate-500 hover:text-red-500"
            aria-label="Remove question"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <div className="ml-9 mt-3 space-y-2">
        {question.options.map((option, optionIndex) => (
          <label
            key={optionIndex}
            className="flex items-center gap-3 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 has-[:checked]:border-emerald-400 has-[:checked]:bg-emerald-50"
          >
            <input
              type="radio"
              name={`correct-${question.id}`}
              checked={question.correctIndex === optionIndex}
              onChange={() => updateField("correctIndex", optionIndex)}
              className="h-4 w-4 accent-emerald-600"
            />
            <input
              value={option}
              onChange={(e) => updateOption(optionIndex, e.target.value)}
              placeholder={`Option ${optionIndex + 1}`}
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
          </label>
        ))}
      </div>
      <p className="ml-9 mt-2 text-xs text-slate-400 dark:text-slate-500">
        Select the radio button next to the correct answer.
      </p>
    </div>
  );
}

export default QuestionEditor;
