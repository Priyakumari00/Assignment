export default function Spinner({ fullScreen = false, text = "Loading..." }) {
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        fullScreen ? "h-screen" : "h-full"
      }`}
    >
      <div className="w-10 h-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
      {text && (
        <p className="mt-3 text-sm font-medium text-slate-500 animate-pulse">
          {text}
        </p>
      )}
    </div>
  )
}
