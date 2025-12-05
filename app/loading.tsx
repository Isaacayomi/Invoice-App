export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-[#7C5DFA] rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute inset-2 border-4 border-[#9277FF] rounded-full animate-spin border-b-transparent"></div>
      </div>
    </div>
  );
}
