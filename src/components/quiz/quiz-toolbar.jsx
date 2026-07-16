import { Search, Plus, Sparkles } from "lucide-react";

import Button from "../../ui/button";

/**
 * <QuizToolbar query={q} onQueryChange={fn} onNewQuiz={fn} onGenerateClick={fn} />
 */
function QuizToolbar({ query, onQueryChange, onNewQuiz, onGenerateClick }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 sm:w-80">
        <Search className="text-slate-400 dark:text-slate-500" size={18} />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search quizzes..."
          className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />
      </div>

      <div className="flex gap-3">
        <Button variant="outline" icon={Sparkles} onClick={onGenerateClick}>
          Generate with AI
        </Button>
        <Button icon={Plus} onClick={onNewQuiz}>
          New Quiz
        </Button>
      </div>
    </div>
  );
}

export default QuizToolbar;
