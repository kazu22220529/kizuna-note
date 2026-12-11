type AttendanceSummaryMember = {
  id: string;
  name: string;
  childName: string;
  status: "attending" | "absent" | "undecided" | null;
};

type AttendanceSummaryProps = {
  members: AttendanceSummaryMember[];
};

const statusLabels = {
  attending: "出席",
  absent: "欠席",
  undecided: "未定",
} as const;

export function AttendanceSummary({ members }: AttendanceSummaryProps) {
  const counts = {
    attending: 0,
    absent: 0,
    undecided: 0,
  };

  for (const member of members) {
    if (member.status) {
      counts[member.status] += 1;
    }
  }

  const answeredCount =
    counts.attending + counts.absent + counts.undecided;
  const unansweredCount = members.length - answeredCount;

  return (
    <section
      aria-labelledby="attendance-summary-heading"
      className="mt-6 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8"
    >
      <h2
        id="attendance-summary-heading"
        className="text-lg font-bold text-slate-900"
      >
        出欠状況（運営者向け）
      </h2>

      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-sm text-slate-600">出席</dt>
          <dd className="mt-1 text-2xl font-bold text-slate-900">
            {counts.attending}人
          </dd>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-sm text-slate-600">欠席</dt>
          <dd className="mt-1 text-2xl font-bold text-slate-900">
            {counts.absent}人
          </dd>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-sm text-slate-600">未定</dt>
          <dd className="mt-1 text-2xl font-bold text-slate-900">
            {counts.undecided}人
          </dd>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-sm text-slate-600">未回答</dt>
          <dd className="mt-1 text-2xl font-bold text-slate-900">
            {unansweredCount}人
          </dd>
        </div>
      </dl>

      <ul className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
        {members.map((member) => (
          <li
            key={member.id}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="break-words text-sm font-semibold text-slate-900">
                {member.name}
              </p>
              <p className="break-words text-sm text-slate-600">
                お子様：{member.childName}
              </p>
            </div>
            <span className="text-sm font-semibold text-slate-800">
              {member.status ? statusLabels[member.status] : "未回答"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
