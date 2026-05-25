export default function StatsCard({
  title,
  value,
  icon
}) {

  const Icon = icon;

  return (

    <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-6">

      <Icon size={30} />

      <h3 className="text-slate-400 mt-4">
        {title}
      </h3>

      <h1 className="text-4xl font-bold mt-2">
        {value}
      </h1>

    </div>
  );
}