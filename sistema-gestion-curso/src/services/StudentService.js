import { supabase } from "../config/supabase";

export const getStudents = async () => {
    const { data, error } = await supabase // Almancena la referencia a la tabla "students" en la variable "data" y maneja cualquier error que pueda ocurrir durante la consulta
    .from('students') 
    .select('*');

    if (error) {
        throw new Error(error.message);
    }

    return data;
}