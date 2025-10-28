import { createRoot } from 'react-dom/client'
import App from './App.jsx';
import './components/Read.css';
import Contextapi from "./components/Contextapi.jsx"
createRoot(document.getElementById('root')).render(
<Contextapi>
    <App/>
</Contextapi>
)
