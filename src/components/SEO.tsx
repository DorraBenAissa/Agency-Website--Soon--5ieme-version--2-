import { useEffect } from 'react';
import faviconImage from 'figma:asset/007ccb15bacf2ae4fe04beacf05177714620005d.png';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  structuredData?: any;
  keywords?: string;
  noindex?: boolean;
  canonical?: string;
}

export function SEO({ 
  title, 
  description, 
  image = 'https://soon-agency.com/og-image.jpg', 
  url, 
  structuredData,
  keywords,
  noindex = false,
  canonical
}: SEOProps) {
  useEffect(() => {
    // Set lang attribute on html element
    document.documentElement.lang = 'fr';
    
    // Basic Meta Tags
    document.title = title;
    
    const setMetaTag = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.startsWith('meta[name=')) {
          element.setAttribute('name', selector.match(/name="([^"]+)"/)?.[1] || '');
        } else if (selector.startsWith('meta[property=')) {
          element.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] || '');
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    const setLinkTag = (rel: string, href: string, type?: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!element) {
        element = document.createElement('link');
        element.rel = rel;
        if (type) {
          element.type = type;
        }
        document.head.appendChild(element);
      }
      element.href = href;
    };

    // Favicon
    setLinkTag('icon', faviconImage, 'image/png');
    setLinkTag('apple-touch-icon', faviconImage);

    setMetaTag('meta[name="description"]', 'content', description);
    
    // Keywords
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'content', keywords);
    }
    
    // Robots
    setMetaTag('meta[name="robots"]', 'content', noindex ? 'noindex, nofollow' : 'index, follow');

    // Canonical URL
    if (canonical) {
      setLinkTag('canonical', canonical);
    } else if (url) {
      setLinkTag('canonical', url);
    }

    // Open Graph Tags
    setMetaTag('meta[property="og:title"]', 'content', title);
    setMetaTag('meta[property="og:description"]', 'content', description);
    setMetaTag('meta[property="og:image"]', 'content', image);
    setMetaTag('meta[property="og:type"]', 'content', 'website');
    setMetaTag('meta[property="og:locale"]', 'content', 'fr_FR');
    if (url) {
      setMetaTag('meta[property="og:url"]', 'content', url);
    }

    // Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'content', title);
    setMetaTag('meta[name="twitter:description"]', 'content', description);
    setMetaTag('meta[name="twitter:image"]', 'content', image);

    // JSON-LD Structured Data
    if (structuredData) {
      let script = document.getElementById('json-ld-seo') as HTMLScriptElement;
      if (!script) {
        script = document.createElement('script');
        script.id = 'json-ld-seo';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.innerText = JSON.stringify(structuredData);
    } else {
      const script = document.getElementById('json-ld-seo');
      if (script) {
        script.remove();
      }
    }
  }, [title, description, image, url, structuredData, keywords, noindex, canonical]);

  return null;
}