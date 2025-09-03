const Button = ({ label, onClick, variant = "primary" }) => {
  const base = "px-5 py-2 rounded-xl font-semibold shadow-md transition-transform duration-200 hover:scale-105";

  const styles = {
    primary: "bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:opacity-90",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-500 text-white hover:bg-red-600",
  }

  return (
    <button className={`${base} ${styles[variant]}`} onClick={onClick}>
      {label}
    </button>
  )
}

export default Button
