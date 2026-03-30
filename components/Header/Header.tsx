import React from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  title: string;
  logo?: any;
  navLinks?: any[];
}

const Header: React.FC<HeaderProps> = ({ title, logo, navLinks }) => {
  const logoUrl = logo?.fields?.file?.url ? `https:${logo.fields.file.url}` : null;

  return (
    <nav className={styles.header}>
      <div className={styles.logoContainer}>
        {logoUrl ? (
          <img src={logoUrl} alt={logo?.fields?.title || 'Logo'} className={styles.logo} />
        ) : (
          <div className={styles.branding}>
            <span className={styles.brandBold}>{title?.split(' ')[0] || ''}</span>
            <span className={styles.brandLight}>{title?.split(' ').slice(1).join(' ') || ''}</span>
          </div>
        )}
      </div>

      <div className={styles.navLinks}>
        {navLinks && navLinks.map((link, index) => {
          const rawLabel = link?.fields?.pageTitle || link?.fields?.title || link?.fields?.heading || 'Link';
          const label = String(rawLabel).toUpperCase();
          
          // Map labels to IDs for scrolling
          let href = '#';
          const searchLabel = String(rawLabel).toLowerCase();
          if (searchLabel.includes('insight')) href = '#insights';
          else if (searchLabel.includes('about')) href = '#about';

          return (
            <a key={`${link.sys?.id || index}`} href={href} className={styles.link}>
              {label}
            </a>
          );
        })}
      </div>

      <div className={styles.actions}>
        {/* <button className={styles.cta}>PURCHASE</button> */}
      </div>
    </nav>
  );
};

export default Header;
