/**
 * Minimalist Grid + Blue Smoke Background:
 * - Light Mode: soft bluish-white (#F4F8FF) + subtle grid + alternating ambient blue smoke glows.
 * - Dark Mode: preserved #020617 + white/[0.04] grid + subtle midnight blue corner glow.
 */
export default function CloudBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#F4F8FF] dark:bg-[#020617] transition-colors duration-500 ease-in-out"
    >
      <div className="dark:hidden">
        <div className="absolute -top-24 -left-24 h-[420px] w-[540px] rounded-full bg-sky-300/25 blur-[110px]" />
        <div className="absolute top-[28%] -right-24 h-[460px] w-[560px] rounded-full bg-blue-400/20 blur-[120px]" />
        <div className="absolute bottom-[18%] -left-24 h-[440px] w-[540px] rounded-full bg-indigo-300/15 blur-[120px]" />
        <div className="absolute -bottom-24 right-[8%] h-[420px] w-[560px] rounded-full bg-blue-500/15 blur-[130px]" />
      </div>

      <div
        className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-500 ease-in-out"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.16) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500 ease-in-out"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500 ease-in-out"
        style={{
          background:
            'radial-gradient(circle at 20% 85%, rgba(37, 99, 235, 0.14) 0%, transparent 48%), radial-gradient(circle at 82% 80%, rgba(6, 182, 212, 0.12) 0%, transparent 48%)',
        }}
      />
    </div>
  )
}
