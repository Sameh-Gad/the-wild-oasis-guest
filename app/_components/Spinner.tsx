export default function Spinner() {
  return (
    <div
      className="mx-auto my-8 h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-amber-400"
      role="status"
      aria-label="Loading"
    />
  );
}
