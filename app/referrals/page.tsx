import { CheckCircle2 } from "lucide-react";
// ---------- Types ----------
type ReferralStatus = "Completed" | "Active";

interface Referral {
  name: string;
  email: string;
  status: ReferralStatus;
  dateJoined: string;
  reward: string; // "500 Credits" | "Processing"
}

// ---------- Dummy data ----------
const referrals: Referral[] = [
  {
    name: "Friend's Name",
    email: "friend@email.com",
    status: "Completed",
    dateJoined: "June 29, 2026",
    reward: "500 Credits",
  },
  {
    name: "Friend's Name",
    email: "friend@email.com",
    status: "Active",
    dateJoined: "July 15, 2026",
    reward: "Processing",
  },
];

// ---------- Progress Card (Right) ----------
export function ProgressCard() {
  const completed = 3;
  const total = 5;
  const percent = (completed / total) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Your Progress</h3>
        <span className="text-sm font-semibold text-purple-600">
          {completed} / {total} Referrals
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-purple-600"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Labels under bar */}
      <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
        <span>Started</span>
        <span>Next Reward: Free Premium Month</span>
        <span>Your Progress</span>
      </div>

      {/* Green success box */}
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-100 px-4 py-3">
        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
        <p className="text-sm text-green-800">
          You are only 2 referrals away from unlocking your next milestone.
        </p>
      </div>
    </div>
  );
}

// ---------- Status badge helper ----------
function StatusBadge({ status }: { status: ReferralStatus }) {
  const styles =
    status === "Completed"
      ? "bg-green-100 text-green-700"
      : "bg-blue-100 text-blue-700";

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${styles}`}>
      {status}
    </span>
  );
}

// ---------- Recent Referrals (Bottom) ----------
export function RecentReferrals() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Recent Referrals</h3>
        <a href="#" className="text-sm font-medium text-purple-600 hover:underline">
          View all History →
        </a>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-100 bg-purple-50/50">
            <th className="py-3 px-3 text-xs font-medium text-gray-500 rounded-l-lg">
              Friend&apos;s Name
            </th>
            <th className="py-3 px-3 text-xs font-medium text-gray-500">Status</th>
            <th className="py-3 px-3 text-xs font-medium text-gray-500">Date Joined</th>
            <th className="py-3 px-3 text-xs font-medium text-gray-500 rounded-r-lg">
              Reward Earned
            </th>
          </tr>
        </thead>
        <tbody>
          {referrals.map((r, i) => (
            <tr key={i} className="border-b border-gray-50 last:border-0">
              <td className="py-4 px-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 text-sm font-semibold text-purple-600">
                    {r.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.email}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 px-3">
                <StatusBadge status={r.status} />
              </td>
              <td className="py-4 px-3 text-sm text-gray-600">{r.dateJoined}</td>
              <td className="py-4 px-3">
                {r.reward === "Processing" ? (
                  <span className="text-sm text-gray-400">Processing</span>
                ) : (
                  <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
                    ⭐ {r.reward}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function ReferralsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Your existing Referral Link Card goes here as the first grid item */}
        <ProgressCard />
      </div>
      <div className="mt-6">
        <RecentReferrals />
      </div>
    </div>
  );
}