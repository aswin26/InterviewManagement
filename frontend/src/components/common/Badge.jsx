const COLOR_MAP = {
  open: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-700',
  on_hold: 'bg-yellow-100 text-yellow-800',
  scheduled: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  hire: 'bg-green-100 text-green-800',
  no_hire: 'bg-red-100 text-red-800',
  hold: 'bg-yellow-100 text-yellow-800',
  phone: 'bg-purple-100 text-purple-800',
  video: 'bg-indigo-100 text-indigo-800',
  onsite: 'bg-teal-100 text-teal-800',
};

const LABEL_MAP = {
  on_hold: 'On Hold',
  no_hire: 'No Hire',
};

export default function Badge({ value }) {
  const cls = COLOR_MAP[value] || 'bg-gray-100 text-gray-700';
  const label = LABEL_MAP[value] || value?.replace(/_/g, ' ');
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${cls}`}>
      {label}
    </span>
  );
}
