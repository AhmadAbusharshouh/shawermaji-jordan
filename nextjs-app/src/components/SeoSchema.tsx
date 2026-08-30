import React from 'react';
import schemaData from '../data/seo-schema.json';

export const SeoSchema: React.FC = () => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};
