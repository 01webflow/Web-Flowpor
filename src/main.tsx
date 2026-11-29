import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import './index.css';

const rootElement = document.getElementById('root');

console.info('[WebFlow Creative Studio] Booting component tree', {
  hasRootElement: Boolean(rootElement),
  baseUrl: import.meta.env.BASE_URL,
  pathname: typeof window !== 'undefined' ? window.location.pathname : '',
});

if (rootElement) {
  createRoot(rootElement).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
  console.info('[WebFlow Creative Studio] React root render triggered.');
} else {
  console.error('[WebFlow Creative Studio] Missing #root mount node in DOM.');
}
