import React from 'react';
import About from './About/About';
import Insights from './Insights/Insights';
import Header from './Header/Header';

interface ContentRendererProps {
  entry: any;
}

const ContentRenderer: React.FC<ContentRendererProps> = ({ entry }) => {
  if (!entry || !entry.sys || !entry.sys.contentType) {
    return null;
  }

  const contentType = entry.sys.contentType.sys.id;
  const fields = entry.fields;

  switch (contentType) {
    case 'header':
      return (
        <Header 
          title={fields.title}
          logo={fields.logo}
          navLinks={fields.navLinks}
        />
      );
    case 'about':
      return (
        <About 
          heading={fields.heading}
          title={fields.title}
          paragraph={fields.paragraph}
          cards={fields.cards}
        />
      );
    case 'insights':
      return (
        <Insights 
          heading={fields.heading}
          title={fields.title}
          image={fields.image}
          sections={fields.sections}
        />
      );
    // Add more types as needed
    default:
      console.warn(`Unknown content type: ${contentType}`);
      return null;
  }
};

export default ContentRenderer;
