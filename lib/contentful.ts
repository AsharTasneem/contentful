import { createClient } from 'contentful';

export const contentfulClient = createClient({
  space: process.env.SPACE_ID!,
  accessToken: process.env.DELIVERY_KEY!,
});

export const getPageByTitle = async (title: string) => {
  const response = await contentfulClient.getEntries({
    content_type: 'page',
    'fields.pageTitle': title,
    include: 10,
  });
  return response.items[0];
};

export const getAllEntries = async (locale: string = 'en-US') => {
    const response = await contentfulClient.getEntries({
        include: 10,
        locale: locale
    });
    
    // Combine items and assets for easier resolution
    const items = response.items || [];
    const assets = response.includes?.Asset || [];
    
    return [...items, ...assets];
}
