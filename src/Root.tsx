import { Route, Routes, Navigate } from 'react-router-dom';
import { HashRouter as Router } from 'react-router-dom';
import { App } from './App';
import { DataProvider } from './context/DataContext';
import { WindowProvider } from './context/WindowContext';
import {
  AccessoriesPage,
  CartPage,
  FavoritesPage,
  HomePage,
  NotFoundPage,
  PhonesPage,
  ProductDetailsPage,
  TabletsPage,
} from './pages';

export const Root = () => (
  <DataProvider>
    <WindowProvider>
      <Router>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<HomePage />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route path="phones" element={<PhonesPage />} />
            <Route path="tablets" element={<TabletsPage />} />
            <Route path="accessories" element={<AccessoriesPage />} />
            <Route path="product/:productId" element={<ProductDetailsPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="cart" element={<CartPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Router>
    </WindowProvider>
  </DataProvider>
);
