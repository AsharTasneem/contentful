import React from 'react';
import { getAllEntries } from '@/lib/contentful';
import ContentRenderer from '@/components/ContentRenderer';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

export default async function LocalizedPage({ params }: PageProps) {
  const { lang } = await params;
  
  // Map next.js lang to Contentful locale
  const locale = lang === 'ar' ? 'ar' : 'en-US';
  
  // Fetch all entries from Contentful with the correct locale
  const entries = await getAllEntries(locale);

  // Manual Resolution Helper (Localized)
  const resolveLinks = (obj: any, allItems: any[], visited = new Set()): any => {
    if (!obj || typeof obj !== 'object') return obj;
    
    if (obj.sys?.id) {
        if (visited.has(obj.sys.id)) return obj;
        visited.add(obj.sys.id);
    }

    if (Array.isArray(obj)) {
      return obj.map(item => resolveLinks(item, allItems, new Set(visited)));
    }

    if (obj.sys?.type === 'Link') {
      const targetId = obj.sys.id;
      const found = allItems.find(item => item.sys?.id === targetId);
      if (found) {
        return resolveLinks(found, allItems, new Set(visited));
      }
      return obj;
    }

    const resolved: any = { ...obj };
    if (obj.fields) {
      resolved.fields = { ...obj.fields };
      for (const key in resolved.fields) {
        resolved.fields[key] = resolveLinks(resolved.fields[key], allItems, new Set(visited));
      }
    }
    return resolved;
  };

  const resolvedEntries = entries.map(e => resolveLinks(e, entries));

  // Find the 'page' entry (Home)
  const homePage = resolvedEntries.find((entry: any) => 
    entry.sys?.type === 'Entry' && 
    entry.sys.contentType.sys.id === 'page' && 
    (entry.fields.pageTitle === 'Home' || entry.fields.pageTitle === 'Home Arabic')
  );

  if (!homePage) {
    return (
      <div style={{ padding: '8rem 2rem', textAlign: 'center', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>Page Not Found</h1>
        <p style={{ fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.6)' }}>We couldn't find the 'Home' page in Contentful for locale: {locale}.</p>
      </div>
    );
  }

  // Extract the sections from the home page
  const linkedSections = Array.isArray(homePage?.fields?.sections) ? homePage.fields.sections : [];
  
  // Find the header entry (global or linked)
  const headerEntry = resolvedEntries.find((e: any) => e.sys?.contentType?.sys?.id === 'header');

  // Automatically include all About and Insights entries to ensure a full Home page
  const allAboutAndInsights = resolvedEntries.filter((e: any) => 
    e.sys?.type === 'Entry' && (e.sys.contentType.sys.id === 'about' || e.sys.contentType.sys.id === 'insights')
  );

  const mainSections = [...linkedSections];
  allAboutAndInsights.forEach((entry: any) => {
    if (!mainSections.some(s => s.sys?.id === entry.sys?.id)) {
      mainSections.push(entry);
    }
  });

  const filteredSections = mainSections.filter((s: any) => s.sys?.contentType?.sys?.id !== 'header' && s.sys?.contentType?.sys?.id);

  return (
    <>
      {headerEntry && (
        <ContentRenderer entry={headerEntry} />
      )}
      <main style={{ minHeight: '100vh', paddingBottom: '10rem', paddingTop: '5rem' }}>
        {filteredSections.map((section: any, index: number) => (
          <ContentRenderer key={`${section.sys.id}-${index}`} entry={section} />
        ))}
      </main>
    </>
  );
}
