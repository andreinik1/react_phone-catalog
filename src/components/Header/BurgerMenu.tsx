import React from 'react';
import styles from './Header.module.scss';
import { Navbar } from './Navbar';
import { Icons } from './Icons';

type Props = {
  setIsMenuOpened: (isMenuOpened: boolean) => void;
};

export const BurgerMenu: React.FC<Props> = ({ setIsMenuOpened }) => {
  return (
    <div className={styles.menu}>
      <Navbar setIsMenuOpened={setIsMenuOpened} />
      <Icons />
    </div>
  );
};
