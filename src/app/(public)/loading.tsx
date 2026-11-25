export default function PublicLoading() {
  return (
    <div className="w-full py-16 px-6 md:px-12 max-w-[1600px] mx-auto animate-pulse">
      <div className="h-8 bg-emerald-100/50 rounded-xl w-48 mx-auto mb-4" />
      <div className="h-4 bg-emerald-50 rounded-lg w-72 mx-auto mb-10" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="h-48 bg-emerald-50/40 rounded-2xl border border-emerald-100" />
        <div className="h-48 bg-emerald-50/40 rounded-2xl border border-emerald-100" />
        <div className="h-48 bg-emerald-50/40 rounded-2xl border border-emerald-100" />
      </div>
    </div>
  );
}
