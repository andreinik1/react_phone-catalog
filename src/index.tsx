import { createRoot } from 'react-dom/client';
import { Root } from './Root';
import './styles/main.scss';

const container = document.getElementById('root') as HTMLDivElement;

createRoot(container).render(<Root />);
