import { Sparkles } from "lucide-react";

import { Card } from "../../ui/card";

const FALLBACK_TEXT =
  "Based on your recent activity, revise JavaScript Arrays before attempting the React Quiz.";

/**
 * <AiRecommendation text="..." />
 */
function AiRecommendation({ text }) {
  return (
    <Card>
      <div className="flex items-center gap-2">
        <Sparkles className="text-violet-600" size={18} />
        <h4 className="font-semibold text-slate-900 dark:text-white">AI Recommendation</h4>
      </div>

      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
        {text || FALLBACK_TEXT}
      </p>
    </Card>
  );
}

export default AiRecommendation;
