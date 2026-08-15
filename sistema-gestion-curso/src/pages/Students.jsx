import Footer from "../components/Footer"; 
import { getStudents } from "../services/StudentService";
import Nav from "../components/Nav";
import Header from "../components/Header";

function Students() {
    return (
        <div className="min-h-screen flex flex-col flex flex-col bg-gray-100">
            <header>
                <Nav />
                <Header
                    title="Estudiantes"
                    description="Gestión de estudiantes registrados"
                    txtButton="Nuevo Estudiante"
                />
            </header>
                <main className="flex-1 p-4">
                    Welcome to the Students page
                </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}

export default Students;