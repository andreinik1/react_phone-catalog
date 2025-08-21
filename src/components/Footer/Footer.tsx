import React from 'react';
import styles from './Footer.module.scss';
import Logo from '../../images/Header/Logo.png';
import arrow from '../../images/icons/arrowDown.png';

type Props = {};

const Footer: React.FC<Props> = () => {
  const backToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.footerWrapper}>
      <div className={styles.footer}>
        <img src={Logo} alt="logo" className={styles.footer__img} />
        <div className={styles.footer__links}>
          <p className={styles.footer__link}>Git Hub</p>
          <p className={styles.footer__link}>Contacts</p>
          <p className={styles.footer__link}>Rights</p>
        </div>
        <button
          className={styles.footer__button}
          onClick={e => {
            backToTop(e);
          }}
        >
          <p className={styles.button__title}>Back to top</p>
          <img src={arrow} alt="arrowTop" className={styles.button__img} />
        </button>
      </div>
    </div>
  );
};

export default Footer;
