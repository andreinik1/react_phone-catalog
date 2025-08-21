import { Outlet, useLocation } from 'react-router-dom';
import './App.scss';
import Header from './components/Header';
import { useWindow } from './context/WindowContext';
import Footer from './components/Footer';
import BreadCrumbs from './components/BreadCrumbs';

export const App = () => {
  const { isSmallScreen } = useWindow();
  const { pathname } = useLocation();
  const headerHeight = isSmallScreen ? 72 : 88;

  const noBreadcrumbsPaths = ['', 'cart', 'home'];
  const pathSegment = pathname.split('/').filter(Boolean);

  const isNoBreadcrumbs =
    pathSegment.length === 0 ||
    (pathSegment.length === 1 && noBreadcrumbsPaths.includes(pathSegment[0]));

  return (
    <div className="App" style={{ paddingTop: headerHeight }}>
      <Header />
      {!isNoBreadcrumbs && <BreadCrumbs />}
      <Outlet />
      <Footer />
    </div>
  );
};
