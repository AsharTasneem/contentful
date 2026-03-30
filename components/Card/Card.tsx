import React from 'react';
import styles from './Card.module.css';

interface CardProps {
  text: string;
  value: string;
  image?: any;
}

const Card: React.FC<CardProps> = ({ text, value, image }) => {
  const imageUrl = image?.fields?.file?.url ? `https:${image.fields.file.url}` : null;

  return (
    <div className={styles.card}>
      {imageUrl && (
        <div className={styles.imageWrapper}>
          <img src={imageUrl} alt={image?.fields?.title || 'Card Image'} className={styles.image} />
        </div>
      )}
      <div className={styles.content}>
        <h3 className={styles.value}>{value}</h3>
        <p className={styles.text}>{text}</p>
      </div>
    </div>
  );
};

export default Card;
