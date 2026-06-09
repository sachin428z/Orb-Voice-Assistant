type AnswerDisplayProps = {
  question: string;
  answer: string;
  error: string;
};

export function AnswerDisplay({ question, answer, error }: AnswerDisplayProps) {
  return (
    <div className="min-h-32 w-full max-w-xl text-center">
      {question ? (
        <p className="text-sm text-cyan-100/80">Question: {question}</p>
      ) : null}

      {answer ? (
        <p className="mt-4 text-2xl font-semibold leading-snug text-white">
          {answer}
        </p>
      ) : null}

      {error ? (
        <p className="mt-4 text-sm font-medium text-red-200">{error}</p>
      ) : null}
    </div>
  );
}