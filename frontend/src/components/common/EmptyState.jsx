export default function EmptyState({ message = 'No items found.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
      <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 17v-2a4 4 0 014-4h0a4 4 0 014 4v2M9 17H5a2 2 0 01-2-2v-1a2 2 0 012-2h1m3 5h6m-3-9a3 3 0 100-6 3 3 0 000 6z" />
      </svg>
      <p className="text-sm">{message}</p>
    </div>
  );
}
