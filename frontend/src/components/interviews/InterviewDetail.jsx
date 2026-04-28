import Badge from '../common/Badge';

export default function InterviewDetail({ interview }) {
  return (
    <div className="bg-white rounded-lg shadow p-6 grid grid-cols-2 gap-4">
      <div>
        <p className="text-xs text-gray-500 uppercase font-medium">Candidate</p>
        <p className="text-sm font-semibold mt-0.5">{interview.candidate_name}</p>
        <p className="text-xs text-gray-400">{interview.candidate_email}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase font-medium">Job</p>
        <p className="text-sm font-semibold mt-0.5">{interview.job_title}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase font-medium">Scheduled</p>
        <p className="text-sm mt-0.5">{new Date(interview.scheduled_at).toLocaleString()}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase font-medium">Interviewer</p>
        <p className="text-sm mt-0.5">{interview.interviewer_name}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase font-medium">Type</p>
        <div className="mt-0.5"><Badge value={interview.type} /></div>
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase font-medium">Status</p>
        <div className="mt-0.5"><Badge value={interview.status} /></div>
      </div>
      {interview.notes && (
        <div className="col-span-2">
          <p className="text-xs text-gray-500 uppercase font-medium">Notes</p>
          <p className="text-sm mt-0.5 text-gray-700">{interview.notes}</p>
        </div>
      )}
    </div>
  );
}
