const categories = [
  "All Markets",
  "Politics",
  "Crypto",
  "Sports",
  "AI & Tech",
  "Finance",
  "Climate",
];

export default function CategoryTabs({ selected, onSelect }: { selected: string; onSelect: (c: string) => void }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      {categories.map((c) => (
        <button
          key={c}
          onClick={() => onSelect(c)}
          className={`rounded-full border px-4 py-2 text-xs font-medium ${
            c === selected
              ? 'border-indigo-500 bg-indigo-600 text-white'
              : 'border-white/10 bg-white/5 text-gray-200 hover:bg-white/10'
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}