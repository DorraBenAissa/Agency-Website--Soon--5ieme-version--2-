import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { useState } from 'react';

interface CaseStudiesFiltersProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSearchChange: (search: string) => void;
}

export function CaseStudiesFilters({
  categories,
  activeCategory,
  onCategoryChange,
  onSearchChange,
}: CaseStudiesFiltersProps) {
  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearchChange(value);
  };

  return (
    <div className="sticky top-24 z-40 bg-white border-b border-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          {/* Categories */}
          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategoryChange('Tous')}
              className={`px-6 py-2 rounded-full transition-all ${
                activeCategory === 'Tous'
                  ? 'bg-[#e26f57] text-white shadow-lg shadow-[#e26f57]/20'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tous
            </motion.button>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onCategoryChange(category)}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeCategory === category
                    ? 'bg-[#e26f57] text-white shadow-lg shadow-[#e26f57]/20'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-80">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchValue}
              onChange={handleSearchChange}
              placeholder="Rechercher un projet..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:border-[#e26f57] transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
