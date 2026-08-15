function StudentTable({ students, onEdit, onDelete }) {
    return (
        <table className="w-full">
            <thead>
                <tr>
                    <th className="text-left p-4">Nombre</th>
                    <th className="text-left p-4">Apellido</th>
                    <th className="text-left p-4">Email</th>
                    <th className="text-left p-4">Telefono</th>
                    <th className="text-left p-4">Acciones</th>
                </tr>
            </thead>
            <tbody>
                {students.map((student) => (
                    <tr key={student.student_id}>
                        <td className="p-4">
                            
                            {student.first_name}
                            </td>
                    
                        <td className="p-4">
                            {student.last_name}
                            </td>

                        <td className="p-4">
                            {student.phone_number}
                            </td>

                        <td className="p-4">
                            {student.email}
                            </td>

                        <td className="p-4">
                            <button
                                onClick={() => onEdit(student)}
                                className="text-blue-500 hover:text-blue-700 mr-2"
                            >
                                Editar
                            </button>
                            <button
                                onClick={() => onDelete(student.id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                Eliminar
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}