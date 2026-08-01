import appRouters from './routers/AppRouters';
import {BrowserRouter} from 'react-router-dom';

function App() {
  
  return (
    <BrowserRouter>
      <AppRouters />
    </BrowserRouter>
  );
}

export default App
