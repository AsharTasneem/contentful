import React from 'react';
import styles from './Insights.module.css';

interface InsightsProps {
  heading: string;
  title: string;
  image?: any;
  sections?: any[];
}

const Insights: React.FC<InsightsProps> = ({ heading, title, image, sections }) => {
  const imageUrl = image?.fields?.file?.url ? `https:${image.fields.file.url}` : null;

  return (
    <section id="insights" className={styles.insights}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>{title}</h2>
          
          <div className={styles.newsList}>
            {sections?.map((section, index) => (
              <div key={`${section.sys.id}-${index}`} className={styles.newsItem}>
                <span className={styles.date}>
                  {new Date(section.fields.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
                <p className={styles.text}>{section.fields.text}</p>
                <div className={styles.divider} />
              </div>
            ))}
          </div>
        </div>

        {imageUrl && (
          <div className={styles.imageWrapper}>
            <img src={imageUrl} alt={image?.fields?.title || 'Insights Image'} className={styles.image} />
            <div className={styles.glow} />
          </div>
        )}
      </div>
    </section>
  );
};

export default Insights;
