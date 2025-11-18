import { GraduationCap, BookOpen, Users, Building2, Briefcase } from "lucide-react";

export default function HomePage() {
  const statsCards = [
    { label: "Total Students", value: "1,200", icon: <Users size={28} />, bg: "bg-blue-500" },
    { label: "Departments", value: "15", icon: <Building2 size={28} />, bg: "bg-emerald-500" },
    { label: "Staff Members", value: "180", icon: <GraduationCap size={28} />, bg: "bg-amber-500" },
    { label: "Books in Library", value: "25,000+", icon: <BookOpen size={28} />, bg: "bg-purple-500" },
    { label: "Placements", value: "320", icon: <Briefcase size={28} />, bg: "bg-rose-500" },
  ];

  const recentActivity = [
    "34 new students enrolled today",
    "2 departments updated budgets",
    "12 new books added",
    "4 students placed in top companies",
  ];

  return (
    <div className="space-y-10 p-4">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-8 shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-slate-300">Welcome to your university management system</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {statsCards.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all"
          >
            <div className={`${item.bg} text-white p-3 rounded-lg w-fit mb-4`}>
              {item.icon}
            </div>
            <p className="text-slate-500">{item.label}</p>
            <p className="text-3xl font-bold text-slate-800">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 shadow-md rounded-xl border border-slate-200">
        <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>

        <ul className="space-y-3 text-slate-700">
          {recentActivity.map((item, i) => (
            <li key={i}>📌 {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
