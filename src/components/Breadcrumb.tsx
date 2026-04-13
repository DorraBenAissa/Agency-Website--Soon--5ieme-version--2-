import { motion } from 'motion/react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router';
import { useEffect } from 'react';

interface BreadcrumbProps {
  items: { label: string; href: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  // Generate Breadcrumb Schema for SEO
  useEffect(() => {
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Accueil",
          "item": "https://soon-agency.com"
        },
        ...items.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 2,
          "name": item.label,
          "item": `https://soon-agency.com${item.href}`
        }))
      ]
    };

    let script = document.getElementById('breadcrumb-schema') as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.id = 'breadcrumb-schema';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.innerText = JSON.stringify(breadcrumbSchema);

    return () => {
      const existingScript = document.getElementById('breadcrumb-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [items]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-50 border-b border-gray-100 p-[24px] mx-[0px] mt-[115px] mb-[0px]"
    >
      <div className="max-w-7xl mx-auto">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link to="/" className="flex items-center text-gray-600 hover:text-[#e26f57] transition-colors">
              <Home size={16} />
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight size={16} className="text-gray-400" />
              {index === items.length - 1 ? (
                <span className="text-gray-900">{item.label}</span>
              ) : (
                <Link to={item.href} className="text-gray-600 hover:text-[#e26f57] transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </motion.nav>
  );
}