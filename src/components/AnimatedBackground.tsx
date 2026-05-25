export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Dark theme background */}
      <div className="absolute inset-0 hidden dark:block">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(165deg, #010104 0%, #030508 30%, #050810 55%, #0a0618 100%)",
          }}
        />
        <div className="animate-gradient-drift absolute -left-[20%] top-[-10%] h-[55vh] w-[55vh] rounded-full bg-indigo-700/12 blur-[130px]" />
        <div className="animate-gradient-drift-reverse absolute -right-[15%] top-[20%] h-[50vh] w-[50vh] rounded-full bg-violet-700/10 blur-[120px]" />
        <div className="animate-gradient-drift absolute bottom-[-10%] left-[25%] h-[45vh] w-[45vh] rounded-full bg-blue-700/8 blur-[110px]" />
        <div className="absolute left-1/2 top-1/2 h-[30vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/6 blur-[100px]" />
      </div>

      {/* Light theme background */}
      <div className="absolute inset-0 dark:hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(165deg, #f8fafc 0%, #f1f5f9 40%, #eef2ff 70%, #f5f3ff 100%)",
          }}
        />
        <div className="absolute -left-[20%] top-[-10%] h-[55vh] w-[55vh] rounded-full bg-indigo-300/20 blur-[130px]" />
        <div className="absolute -right-[15%] top-[20%] h-[50vh] w-[50vh] rounded-full bg-violet-300/15 blur-[120px]" />
      </div>
    </div>
  );
}
