import React from 'react';
import styles from './BreadCrumbs.module.scss';
import home from '../../images/icons/Home.png';
import arrow from '../../images/icons/arrowDown.png';
import { useLocation, useNavigate } from 'react-router-dom';

const BreadCrumbs: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const pathSegments = pathname
    .split('/')
    .filter(Boolean)
    .map(segment => {
      const cleaned = decodeURIComponent(segment);

      return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    });

  const handleBackToClickedPath = (segment: string) => {
    if (segment === 'home') {
      navigate('/');

      return;
    }

    const index = pathSegments.indexOf(segment);

    if (index === -1) {
      return;
    }

    const pathToNavigate = '/' + pathSegments.slice(0, index + 1).join('/');

    navigate(pathToNavigate);
  };

  return (
    <div className={styles.crumbs}>
      <img
        src={home}
        alt="home"
        className={styles.crumbs__crumbImg}
        onClick={() => handleBackToClickedPath('home')}
        style={{ cursor: 'pointer' }}
      />
      {pathSegments.map(segment => (
        <React.Fragment key={segment}>
          <img
            src={arrow}
            alt="arrow"
            className={styles.crumbs__crumbImg}
            style={{ transform: 'rotate(-90deg)' }}
          />
          <div
            className={`${styles.crumbs__crumbText} ${segment === pathSegments[pathSegments.length - 1] ? styles['crumbs__crumbText--active'] : ''}`}
            onClick={() => handleBackToClickedPath(segment)}
          >
            {segment}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default BreadCrumbs;
