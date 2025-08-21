import React, { useEffect, useState } from 'react';
import styles from './Header.module.scss';
import Logo from '../../images/Header/Logo.png';
import { Navbar } from './Navbar';
import { Icons } from './Icons';
import menu from '../../images/icons/Menu.png';
import close from '../../images/icons/Close.png';
import { BurgerMenu } from './BurgerMenu';

const Header: React.FC = () => {
  const [isMenuOpened, setIsMenuOpened] = useState<boolean>(true);
  const [isSmallScreen, setIsSmallScreen] = useState(() => {
    return window.innerWidth >= 320 && window.innerWidth <= 639;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth >= 320 && window.innerWidth <= 639);
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const preventDefault = (e: Event) => e.preventDefault();

    const preventDefaultForScrollKeys = (e: KeyboardEvent) => {
      //eslint-disable-next-line
      const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];

      if (keys.includes(e.key)) {
        e.preventDefault();
      }
    };

    if (isMenuOpened) {
      document.body.style.overflowY = '';
      window.removeEventListener('wheel', preventDefault);
      //eslint-disable-next-line
      window.removeEventListener('touchmove', preventDefault);
      //eslint-disable-next-line
      window.removeEventListener('keydown', preventDefaultForScrollKeys);

      return;
    }

    document.body.style.overflowY = 'hidden';

    window.addEventListener('wheel', preventDefault, { passive: false }); // колесо мыши
    window.addEventListener('touchmove', preventDefault, { passive: false }); // свайп пальцем
    //eslint-disable-next-line
    window.addEventListener('keydown', preventDefaultForScrollKeys, { passive: false }); // клавиши

    return () => {
      document.body.style.overflowY = '';
      window.removeEventListener('wheel', preventDefault);
      window.removeEventListener('touchmove', preventDefault);
      window.removeEventListener('keydown', preventDefaultForScrollKeys);
    };
  }, [isMenuOpened]);

  return (
    <div className={styles.header}>
      <div className={styles.wrapper}>
        <img src={Logo} alt="logo" className={styles.header__logo} />
        {!isSmallScreen ? <Navbar /> : ''}
      </div>
      {!isSmallScreen ? (
        <Icons />
      ) : (
        <img
          src={isMenuOpened ? menu : close}
          className={styles.icons__icon}
          style={{ padding: '16px', border: 'none', margin: '0' }}
          alt="favorites"
          onClick={() => {
            setIsMenuOpened(!isMenuOpened);
          }}
        />
      )}
      {/*eslint-disable-next-line */}
      {isSmallScreen && !isMenuOpened ? <BurgerMenu setIsMenuOpened={setIsMenuOpened} /> : ''}
    </div>
  );
};

export default Header;
