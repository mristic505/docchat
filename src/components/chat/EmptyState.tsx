"use client";

interface EmptyStateProps {
  onPick: (q: string) => void;
}

const SAMPLE_QUESTIONS = [
  "Koji su rokovi u ugovoru?",
  "Sažmi specifikaciju u 5 tačaka",
  "Koje su kazne za kašnjenje?",
];

export default function EmptyState({ onPick }: EmptyStateProps) {
  return (
    <div className="flex flex-1 items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h2 className="text-3xl font-semibold text-gray-900">Dobrodošli u DocChat</h2>
        <p className="mt-3 text-lg text-gray-600">Postavite pitanja o vašim dokumentima</p>

        <div className="mt-8 grid gap-3">
          {SAMPLE_QUESTIONS.map((question, idx) => (
            <button
              key={idx}
              onClick={() => onPick(question)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-left font-medium text-gray-900 transition-all hover:border-blue-500 hover:bg-blue-50"
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
