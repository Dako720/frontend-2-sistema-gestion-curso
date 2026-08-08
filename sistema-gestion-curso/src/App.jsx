import { BrowserRouter } from 'react-router-dom';
import AppRouters from './routes/AppRouters';
import Sidebar from './components/Sidebar';
import { supabase } from './config/supabase'


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 bg-slate-50">
          <AppRouters />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;