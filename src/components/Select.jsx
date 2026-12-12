// Tarayıcının varsayılan okunu gizleyip kendi okumuzu kenardan biraz içeride gösterir
export default function Select({ className = '', children, ...props }) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`appearance-none rounded-md border border-night-300 bg-night-50 py-2 pr-10 pl-3 text-sm outline-none focus:border-pit-500 dark:border-night-700 dark:bg-night-950 ${className}`}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-night-400"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  )
}
