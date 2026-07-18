import { useEffect, useState } from 'react';

function Dashboard() {
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    fetch('/api/admissions')
      .then((res) => res.json())
      .then((data) => setAdmissions(data.admissions || []))
      .catch(() => setAdmissions([]));
  }, []);

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-soft">
      <h2 className="text-2xl font-semibold text-slate-900">Admin Dashboard</h2>
      <p className="mt-3 text-slate-600">Manage admissions, gallery, events, resources, and contact messages from one place.</p>

      <div className="mt-8 overflow-hidden rounded-[24px] border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-slate-700">Student</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Parent</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Class</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Phone</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {admissions.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-slate-500">No admissions yet.</td>
              </tr>
            ) : (
              admissions.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-medium text-slate-900">{item.studentName}</td>
                  <td className="px-4 py-3 text-slate-600">{item.fatherName || item.motherName || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{item.className || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{item.phone || '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
