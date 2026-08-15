import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import { supabase } from '../config/supabase';

function Dashboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudents() {
      const { data, error } = await supabase.from('students').select('*').limit(5);

      if (error) {
        console.error('Error al consultar students:', error.message);
      } else {
        setRows(data ?? []);
      }

      setLoading(false);
    }

    fetchStudents();
  }, []);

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

      <div className="mt-8 rounded-xl bg-white p-4 shadow">
        <h2 className="text-xl font-semibold mb-2">Prueba de conexión - students</h2>

        {loading ? (
          <p>Cargando datos...</p>
        ) : rows.length === 0 ? (
          <p>No se encontraron registros o la tabla no existe aún.</p>
        ) : (
          <ul className="space-y-2">
            {rows.map((student) => (
              <li key={student.id ?? Math.random()} className="border-b pb-2">
                {student.name ?? 'Sin nombre'}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

export default Dashboard;