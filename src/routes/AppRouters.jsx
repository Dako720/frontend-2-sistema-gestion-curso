import {routes, Route } from 'react-router-dom';
import Dasboard from '../pages/Dashboard';
import Students from '../pages/Students';
import Courses from '../pages/Courses';
import Enrollments from '../pages/Enrollments';
import AppRouters from "./AppRouters";

function AppRouters() {
    return (
        <Routes>
            <Route path="/" element={<Dasboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/enrollments" element={<Enrollments />} />
        </Routes>
    );
}

export default AppRouters;