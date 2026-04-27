import { useLocation } from 'react-router-dom';

const TITLE_MAP = {
  '/': 'Dashboard',
  '/jobs': 'Job Postings',
  '/candidates': 'Candidates',
  '/interviews': 'Interviews',
};

export default function Header() {
  const { pathname } = useLocation();
  const title = TITLE_MAP[pathname] || 'Interview Manager';
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">HR</span>
        <span>HR Team</span>
      </div>
    </header>
  );
}
