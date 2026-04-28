const VARIANTS = {
  primary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  secondary: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-300',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
};

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const cls = VARIANTS[variant] || VARIANTS.primary;
  return (
    <button
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed ${cls} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
