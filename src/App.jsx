import { BrowserRouter } from 'react-router-dom';
import { OptionsProvider } from '/src/utils/optionsContext';
import Routing from '/src/Routing';
import '/src/styles/globals.css';

const App = () => (
  <OptionsProvider>
    <BrowserRouter>
      <Routing />
    </BrowserRouter>
  </OptionsProvider>
);

export default App;
