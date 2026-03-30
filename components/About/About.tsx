import React from 'react';
import styles from './About.module.css';
import Card from '../Card/Card';

interface AboutProps {
  heading: string;
  title: string;
  paragraph?: any;
  cards?: any[];
}

const About: React.FC<AboutProps> = ({ heading, title, paragraph, cards }) => {
  const imageUrl = paragraph?.fields?.file?.url ? `https:${paragraph.fields.file.url}` : null;

  return (
    <section id="about" className={styles.about}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
      </div>
      
      {imageUrl && (
        <div className={styles.imageSection}>
          <img src={imageUrl} alt={paragraph?.fields?.title || 'About Image'} className={styles.heroImage} />
          <div className={styles.imageOverlay} />
        </div>
      )}

      {cards && cards.length > 0 && (
        <div className={styles.grid}>
          {cards.map((section: any, index: number) => (
            <Card 
              key={`${section.sys?.id}-${index}`}
              text={section.fields?.text}
              value={section.fields?.value}
              image={section.fields?.image}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default About;
