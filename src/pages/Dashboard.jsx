import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
      <p className="text-slate-600 mb-8">
        Bienvenido al Sistema de Gestión de Cursos
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Students" total="50" />
        <StatCard title="Courses" total="12" />
        <StatCard title="Enrollments" total="145" />
      </div>
    </main>
  );
}

export default Dashboard;