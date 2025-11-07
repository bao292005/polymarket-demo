const categories = [
  "All Markets",
  "Politics",
  "Crypto",
  "Sports",
  "AI & Tech",
  "Finance",
  "Climate",
];

export default function CategoryTabs() {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      {categories.map((c) => (
        <button
          key={c}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-200 hover:bg-white/10"
        >
          {c}
        </button>
      ))}
    </div>
  );
}