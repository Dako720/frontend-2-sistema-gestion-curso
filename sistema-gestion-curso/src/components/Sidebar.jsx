function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white p-6">
      <h2 className="text-xl font-semibold">Menú</h2>
      <ul className="mt-4 space-y-2">
        <li>Dashboard</li>
        <li>Students</li>
        <li>Courses</li>
        <li>Enrollments</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
