import React, { useState } from 'react';
import { Search, Menu, Mic, User, Bell, Upload } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const Header = ({ onMenuClick, onSearch, searchQuery, setSearchQuery }) => {
  const [showMic, setShowMic] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-4 py-2">
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuClick}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div 
            className="flex items-center space-x-1 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => window.location.href = '/'}
          >
            <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-sm">▶</span>
            </div>
            <span className="text-xl font-semibold">YouTube</span>
          </div>
        </div>

        {/* Center section - Search */}
        <div className="flex-1 max-w-2xl mx-8">
          <form onSubmit={handleSearch} className="flex items-center">
            <div className="flex flex-1 max-w-lg mx-auto">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-4 pl-4 py-2 border border-gray-300 rounded-l-full focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
              <Button
                type="submit"
                className="px-6 py-2 bg-gray-50 border border-l-0 border-gray-300 hover:bg-gray-100 rounded-r-full"
                variant="ghost"
              >
                <Search className="h-5 w-5 text-gray-600" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="ml-2 p-2 hover:bg-gray-100 rounded-full"
              onMouseEnter={() => setShowMic(true)}
              onMouseLeave={() => setShowMic(false)}
            >
              <Mic className="h-5 w-5 text-gray-600" />
            </Button>
          </form>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <Upload className="h-5 w-5 text-gray-600" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-gray-100 rounded-full relative"
          >
            <Bell className="h-5 w-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </Button>
          <Avatar className="h-8 w-8 cursor-pointer hover:opacity-80 transition-opacity">
            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
            <AvatarFallback>
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
};

export default Header;