import React from 'react';
import { Search, Filter } from 'lucide-react';

const CourseSearchFilter = () => {
  return (
    <div className="bg-white shadow-sm border-b border-gray-100 sticky top-20 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Search Bar */}
          <div className="relative w-full lg:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-brand-blue focus:border-brand-blue sm:text-sm transition-colors"
              placeholder="Search for courses, subjects, or batches..."
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap lg:flex-nowrap gap-3 w-full lg:w-auto">
            <div className="relative flex-1 min-w-[140px]">
              <select className="block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-lg bg-white border cursor-pointer appearance-none">
                <option value="">All Subjects</option>
                <option value="science">Science</option>
                <option value="math">Mathematics</option>
                <option value="english">English</option>
              </select>
            </div>
            
            <div className="relative flex-1 min-w-[140px]">
              <select className="block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-lg bg-white border cursor-pointer appearance-none">
                <option value="">All Classes</option>
                <option value="10th">10th SSC</option>
                <option value="9th">9th SSC</option>
                <option value="foundation">Foundation</option>
              </select>
            </div>
            
            <div className="relative flex-1 min-w-[140px]">
              <select className="block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-lg bg-white border cursor-pointer appearance-none">
                <option value="">Mode</option>
                <option value="offline">Offline</option>
                <option value="online">Online</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            
            <button className="flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-colors">
              <Filter className="h-4 w-4 mr-2 text-gray-500" />
              Filter
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default CourseSearchFilter;
