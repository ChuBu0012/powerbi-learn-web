import { CheckCircle2, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../../types/course';
import { useProgress } from '../../hooks/useProgress';

interface QuizRunnerProps {
  questions: QuizQuestion[];
}

export function QuizRunner({ questions }: QuizRunnerProps) {
  const { progress, recordQuizAnswer } = useProgress();

  if (questions.length === 0) {
    return (
      <p className="text-sm" style={{ color: 'var(--apple-muted)' }}>
        ไม่มีคำถามทบทวนในหมวดนี้
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {questions.map((q, qIdx) => {
        const picked = progress.quizAnswers[q.id];
        const hasAnswered = typeof picked === 'number';
        return (
          <div key={q.id} className="apple-card p-6">
            <span className="text-xs font-semibold" style={{ color: 'var(--apple-decor)' }}>
              QUESTION {qIdx + 1} OF {questions.length} · WEEK {q.weekId}
            </span>
            <h4 className="mt-1.5 text-base font-semibold">{q.question}</h4>

            <div className="mt-3 space-y-2">
              {q.options.map((opt, oIdx) => {
                const isCorrect = oIdx === q.correctIndex;
                const isPicked = picked === oIdx;
                let borderColor = 'var(--apple-border)';
                let bg = 'var(--apple-bg)';
                let opacity = 1;

                if (hasAnswered) {
                  if (isCorrect) {
                    borderColor = 'var(--apple-primary)';
                    bg = 'color-mix(in srgb, var(--apple-primary) 10%, transparent)';
                  } else if (isPicked) {
                    borderColor = 'var(--apple-decor)';
                    opacity = 0.75;
                  } else {
                    opacity = 0.5;
                  }
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => recordQuizAnswer(q.id, oIdx)}
                    className="flex w-full items-center justify-between gap-3 rounded-[11px] border px-4 py-3 text-left text-sm cursor-pointer transition-opacity"
                    style={{ borderColor, backgroundColor: bg, opacity }}
                  >
                    <span>{opt}</span>
                    {hasAnswered && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--apple-primary)' }} />
                    )}
                    {hasAnswered && isPicked && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0" style={{ color: 'var(--apple-decor)' }} />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--apple-muted)' }}>
                <strong>อธิบาย:</strong> {q.explanation}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
