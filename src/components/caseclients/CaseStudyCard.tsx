import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CaseStudyCardProps {
  image: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  href: string;
}

export function CaseStudyCard({ image, title, date, excerpt, category, href }: CaseStudyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-xl transition-all"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden rounded-tl-[4rem] rounded-br-[4rem]">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-[#e26f57] text-white rounded-full text-sm">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Calendar size={16} />
          <span>{date}</span>
        </div>

        <h3 className="text-2xl mb-3 group-hover:text-[#e26f57] transition-colors">
          {title}
        </h3>

        <p className="text-gray-600 mb-6 line-clamp-3">
          {excerpt}
        </p>

        <Link
          to={href}
          className="inline-flex items-center gap-2 text-[#e26f57] hover:text-[#d45a42] hover:translate-x-1 transition-transform"
        >
          Voir le cas client
          <ArrowRight size={18} />
        </Link>
      </div>
    </motion.article>
  );
}
