const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-2xl w-[90%] max-w-md border border-gray-200 animate-fadeIn">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-indigo-600">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500 text-xl">×</button>
        </div>
        <div className="space-y-4">{children}</div>
      </div>
    </div>
  )
}

export default Modal
