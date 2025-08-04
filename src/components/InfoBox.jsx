

export default function StatBox({ title, count, icon, color }) {
  return (
    <div className={`flex items-center justify-between p-6 rounded-xl shadow-md w-full sm:w-64 bg-white`}>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-3xl font-bold">{count}</p>
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}>
        {icon}
      </div>
    </div>
  );
}
