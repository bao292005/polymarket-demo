export default function StatsSection() {
  const stats = [
    { label: "Total Volume", value: "$47M" },
    { label: "Active Markets", value: "2,847" },
    { label: "Total Traders", value: "89K" },
    { label: "Accuracy Rate", value: "94%" },
  ];

  return (
    <section className="py-12">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-white/10 bg-white/5 p-4 text-center"
          >
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="mt-1 text-xs text-gray-300">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}