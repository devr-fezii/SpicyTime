import React, { useState, useMemo } from 'react';
import VideoCard from '../components/VideoCard';
import CategoryTabs from '../components/CategoryTabs';
import { mockVideos, mockTrendingVideos } from '../data/mockData';

const HomePage = ({ searchQuery, selectedSection, onVideoClick }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Filter videos based on search query and category
  const filteredVideos = useMemo(() => {
    let videos = selectedSection === 'trending' ? mockTrendingVideos : mockVideos;
    
    // Filter by search query
    if (searchQuery && searchQuery.trim()) {
      videos = videos.filter(video =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      videos = videos.filter(video => {
        const categoryKeywords = {
          'Programming': ['javascript', 'python', 'react', 'node', 'development', 'coding', 'programming'],
          'Web Development': ['web', 'react', 'css', 'html', 'frontend', 'backend'],
          'Mobile Development': ['flutter', 'mobile', 'app', 'android', 'ios'],
          'Data Science': ['data', 'python', 'machine learning', 'analytics'],
          'Machine Learning': ['ai', 'machine learning', 'algorithms', 'neural'],
          'DevOps': ['docker', 'kubernetes', 'devops', 'deployment'],
          'Design': ['design', 'ui', 'ux', 'figma'],
          'Tutorial': ['tutorial', 'course', 'learn', 'guide'],
        };

        const keywords = categoryKeywords[selectedCategory] || [];
        return keywords.some(keyword => 
          video.title.toLowerCase().includes(keyword) ||
          video.description.toLowerCase().includes(keyword)
        );
      });
    }

    return videos;
  }, [searchQuery, selectedCategory, selectedSection]);

  const getPageTitle = () => {
    if (searchQuery && searchQuery.trim()) {
      return `Search results for "${searchQuery}"`;
    }
    if (selectedSection === 'trending') {
      return 'Trending';
    }
    if (selectedSection === 'subscriptions') {
      return 'Subscriptions';
    }
    return 'Home';
  };

  return (
    <div className="flex-1">
      {/* Category tabs - only show for home section */}
      {!searchQuery && selectedSection === 'home' && (
        <CategoryTabs
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
      )}

      {/* Page title */}
      {(searchQuery || selectedSection !== 'home') && (
        <div className="px-6 py-4">
          <h1 className="text-xl font-semibold text-gray-900">
            {getPageTitle()}
          </h1>
          {filteredVideos.length > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              {filteredVideos.length} {filteredVideos.length === 1 ? 'result' : 'results'}
            </p>
          )}
        </div>
      )}

      {/* Videos grid */}
      <div className="px-6 pb-6">
        {filteredVideos.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No videos found</h3>
            <p className="text-gray-600">
              {searchQuery 
                ? `Try different keywords or browse our categories`
                : `No videos available in this section`
              }
            </p>
          </div>
        ) : (
          <div className={`grid gap-4 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' 
              : 'grid-cols-1 max-w-4xl'
          }`}>
            {filteredVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onVideoClick={onVideoClick}
                layout={viewMode}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;