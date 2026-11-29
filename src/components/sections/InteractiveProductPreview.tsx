import { useState, useMemo } from 'react';
import { CheckCircle2, Clock, Plus, RefreshCw, Search, ShieldCheck } from 'lucide-react';
import { INITIAL_DASHBOARD_ROWS, WorkflowRow } from '../../data/siteContent';

type ViewTab = 'all' | 'review' | 'summary';
type DepartmentFilter = 'All' | 'Operations' | 'Engineering' | 'Delivery';

export function InteractiveProductPreview() {
  const [rows, setRows] = useState<WorkflowRow[]>(INITIAL_DASHBOARD_ROWS);
  const [activeTab, setActiveTab] = useState<ViewTab>('all');
  const [department, setDepartment] = useState<DepartmentFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (activeTab === 'review' && row.status !== 'Needs Review') {
        return false;
      }
      if (department !== 'All' && row.department !== department) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          row.title.toLowerCase().includes(q) ||
          row.owner.toLowerCase().includes(q) ||
          row.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [rows, activeTab, department, searchQuery]);

  const counts = useMemo(() => {
    const active = rows.filter((r) => r.status === 'Active').length;
    const review = rows.filter((r) => r.status === 'Needs Review').length;
    const completed = rows.filter((r) => r.status === 'Completed').length;
    return { total: rows.length, active, review, completed };
  }, [rows]);

  const handleApprove = (id: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, status: 'Completed', completionRate: 100 } : row
      )
    );
    setFeedbackMessage(`Marked ${id} as approved and completed in demo preview.`);
  };

  const handleAddSample = () => {
    const nextNum = 109 + rows.length - INITIAL_DASHBOARD_ROWS.length;
    const newRow: WorkflowRow = {
      id: `WF-${nextNum}`,
      title: 'New Customer Security Questionnaire',
      owner: 'You (Demo)',
      department: 'Operations',
      status: 'Needs Review',
      dueDate: '2026-12-10',
      completionRate: 50,
    };
    setRows((prev) => [newRow, ...prev]);
    setActiveTab('all');
    setDepartment('All');
    setSearchQuery('');
    setFeedbackMessage(`Added sample workflow ${newRow.id} to preview queue.`);
  };

  const handleRefreshPreview = () => {
    setIsLoading(true);
    setFeedbackMessage(null);
    window.setTimeout(() => {
      setIsLoading(false);
      setFeedbackMessage('Preview data refreshed.');
    }, 450);
  };

  const handleResetFilters = () => {
    setActiveTab('all');
    setDepartment('All');
    setSearchQuery('');
    setFeedbackMessage(null);
  };

  const renderStatus = (status: WorkflowRow['status']) => {
    if (status === 'Completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Completed</span>
        </span>
      );
    }
    if (status === 'Needs Review') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Needs Review</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Active</span>
      </span>
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
      {/* Workspace Mockup Toolbar */}
      <div className="border-b border-slate-200 px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-slate-50/70">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Interactive Product Preview · Sample Demo Data
          </p>
          <h3 className="text-base font-semibold text-slate-900 mt-0.5">
            Operations Coordination Queue
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Preview view switcher"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Workflows ({counts.total})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'review'}
              onClick={() => setActiveTab('review')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'review'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Approval Queue ({counts.review})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'summary'}
              onClick={() => setActiveTab('summary')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'summary'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Cycle Summary
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddSample}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-1"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add sample run</span>
          </button>

          <button
            type="button"
            onClick={handleRefreshPreview}
            aria-label="Refresh preview table"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedbackMessage && (
        <div
          role="status"
          className="px-4 sm:px-6 py-2.5 bg-blue-50 border-b border-blue-100 text-xs text-blue-800 flex items-center justify-between gap-4"
        >
          <span>{feedbackMessage}</span>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            className="text-blue-700 hover:text-blue-900 font-medium underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {activeTab === 'summary' ? (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-200 pb-6">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-xs font-medium text-slate-500">Active Workflows</p>
              <p className="text-2xl font-bold text-slate-900 mt-1 font-mono tabular-nums">
                {counts.active}
              </p>
              <p className="text-xs text-slate-600 mt-1">In progress across 3 departments</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-xs font-medium text-slate-500">Awaiting Sign-Off</p>
              <p className="text-2xl font-bold text-amber-700 mt-1 font-mono tabular-nums">
                {counts.review}
              </p>
              <p className="text-xs text-slate-600 mt-1">Switch to Approval Queue to clear items</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-xs font-medium text-slate-500">Completed Runs</p>
              <p className="text-2xl font-bold text-emerald-700 mt-1 font-mono tabular-nums">
                {counts.completed}
              </p>
              <p className="text-xs text-slate-600 mt-1">Verified with full stage history</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">
              Department Completion Breakdown (Sample Data)
            </h4>
            <div className="space-y-3">
              {(['Operations', 'Engineering', 'Delivery'] as const).map((dept) => {
                const deptRows = rows.filter((r) => r.department === dept);
                const avg = deptRows.length
                  ? Math.round(
                      deptRows.reduce((acc, r) => acc + r.completionRate, 0) / deptRows.length
                    )
                  : 0;
                return (
                  <div key={dept} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{dept}</span>
                      <span className="font-mono tabular-nums text-slate-600">
                        {avg}% avg · {deptRows.length} items
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-700 transition-all duration-300"
                        style={{ width: `${avg}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Filter Row */}
          <div className="px-4 sm:px-6 py-3 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by workflow title, ID, or owner..."
                aria-label="Filter workflows"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {(['All', 'Operations', 'Engineering', 'Delivery'] as const).map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    department === dept
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Table View */}
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="p-6 space-y-3" aria-live="polite" aria-label="Loading preview rows">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-10 bg-slate-100 rounded-md animate-pulse"
                  />
                ))}
              </div>
            ) : filteredRows.length === 0 ? (
              <div className="p-10 text-center space-y-3">
                <p className="text-sm font-medium text-slate-900">
                  No workflows match your current filter.
                </p>
                <p className="text-xs text-slate-500">
                  Adjust your search query or clear the department filter to inspect sample items.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-500">
                    <th scope="col" className="py-3 pl-4 sm:pl-6 pr-3">ID</th>
                    <th scope="col" className="py-3 px-3">Workflow</th>
                    <th scope="col" className="py-3 px-3 hidden sm:table-cell">Department</th>
                    <th scope="col" className="py-3 px-3">Status</th>
                    <th scope="col" className="py-3 px-3 text-right hidden md:table-cell">Progress</th>
                    <th scope="col" className="py-3 pl-3 pr-4 sm:pr-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredRows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 pl-4 sm:pl-6 pr-3 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-medium text-slate-900">{row.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Owner: {row.owner} <span aria-hidden="true">·</span> Due{' '}
                          <span className="font-mono tabular-nums">{row.dueDate}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-600 text-xs hidden sm:table-cell whitespace-nowrap">
                        {row.department}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">{renderStatus(row.status)}</td>
                      <td className="py-3 px-3 text-right font-mono text-xs text-slate-700 tabular-nums hidden md:table-cell whitespace-nowrap">
                        {row.completionRate}%
                      </td>
                      <td className="py-3 pl-3 pr-4 sm:pr-6 text-right whitespace-nowrap">
                        {row.status === 'Needs Review' ? (
                          <button
                            type="button"
                            onClick={() => handleApprove(row.id)}
                            className="px-2.5 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">
                            {row.status === 'Completed' ? 'Signed off' : 'In progress'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}
