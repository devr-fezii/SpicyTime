import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import VideoPlayerPage from './pages/VideoPlayerPage';
import { Toaster } from './components/ui/toaster';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSection, setSelectedSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentVideo, setCurrentVideo] = useState(null);
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false);

  // Handle video click
  const handleVideoClick = (video) => {
    setCurrentVideo(video);
    setIsVideoPlayerOpen(true);
  };

  // Handle back to home
  const handleBackToHome = () => {
    setIsVideoPlayerOpen(false);
    setCurrentVideo(null);
  };

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setSelectedSection('home');
    setIsVideoPlayerOpen(false);
  };

  // Handle section selection
  const handleSectionSelect = (section) => {
    setSelectedSection(section);
    setSearchQuery('');
    setIsVideoPlayerOpen(false);
  };

  // Calculate main content margins based on sidebar state
  const getMainContentMargin = () => {
    if (isVideoPlayerOpen) {
      return 'ml-0'; // Full width for video player
    }
    return sidebarOpen ? 'ml-60' : 'ml-20';
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isVideoPlayerOpen) {
        handleBackToHome();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoPlayerOpen]);

  return (
    <Router>
      <div className="min-h-screen bg-white">
        {/* Header */}
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onSearch={handleSearch}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Sidebar - hide on video player page */}
        {!isVideoPlayerOpen && (
          <Sidebar
            isOpen={sidebarOpen}
            selectedSection={selectedSection}
            onSectionSelect={handleSectionSelect}
          />
        )}

        {/* Main content */}
        <main className={`pt-16 transition-all duration-300 ${!isVideoPlayerOpen ? getMainContentMargin() : ''}`}>
          {isVideoPlayerOpen && currentVideo ? (
            <VideoPlayerPage
              video={currentVideo}
              onVideoClick={handleVideoClick}
              onBackToHome={handleBackToHome}
            />
          ) : (
            <HomePage
              searchQuery={searchQuery}
              selectedSection={selectedSection}
              onVideoClick={handleVideoClick}
            />
          )}
        </main>

        {/* Toast notifications */}
        <Toaster />
      </div>
    </Router>
  );
}

export default App;