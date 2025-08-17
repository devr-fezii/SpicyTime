import React, { useState } from 'react';
import { MoreVertical, Clock } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';

const VideoCard = ({ video, onVideoClick, layout = 'grid' }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleVideoClick = () => {
    if (onVideoClick) {
      onVideoClick(video);
    }
  };

  const formatViews = (views) => {
    if (typeof views === 'string') return views;
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  if (layout === 'list') {
    return (
      <div className="flex space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors" onClick={handleVideoClick}>
        <div className="relative flex-shrink-0">
          <div className="w-40 h-24 bg-gray-200 rounded-lg overflow-hidden">
            {!imageError ? (
              <img
                src={video.thumbnail}
                alt={video.title}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-500 text-xs">No image</span>
              </div>
            )}
          </div>
          <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1 py-0.5 rounded">
            {video.duration}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm line-clamp-2 text-gray-900 mb-1">
            {video.title}
          </h3>
          <div className="text-xs text-gray-600 space-y-1">
            <div>{video.channel}</div>
            <div className="flex items-center space-x-1">
              <span>{formatViews(video.views)} views</span>
              <span>•</span>
              <span>{video.uploadTime}</span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="flex-shrink-0 p-1 hover:bg-gray-200 rounded-full">
          <MoreVertical className="h-4 w-4 text-gray-600" />
        </Button>
      </div>
    );
  }

  return (
    <div className="group cursor-pointer" onClick={handleVideoClick}>
      {/* Thumbnail */}
      <div className="relative mb-3">
        <div className="w-full aspect-video bg-gray-200 rounded-xl overflow-hidden">
          {!imageError ? (
            <img
              src={video.thumbnail}
              alt={video.title}
              className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gray-300 flex items-center justify-center">
              <span className="text-gray-500 text-sm">No image</span>
            </div>
          )}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
          )}
        </div>
        {/* Duration */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </div>
        {/* Watch later button on hover */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            className="bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-1.5 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              // Handle watch later
            }}
          >
            <Clock className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Video info */}
      <div className="flex space-x-3">
        <Avatar className="h-9 w-9 flex-shrink-0">
          <AvatarImage src={video.channelAvatar} />
          <AvatarFallback>{video.channel[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm line-clamp-2 text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
            {video.title}
          </h3>
          <div className="text-xs text-gray-600 space-y-1">
            <div className="hover:text-gray-900 transition-colors cursor-pointer">
              {video.channel}
            </div>
            <div className="flex items-center space-x-1">
              <span>{formatViews(video.views)} views</span>
              <span>•</span>
              <span>{video.uploadTime}</span>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded-full transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            // Handle more options
          }}
        >
          <MoreVertical className="h-4 w-4 text-gray-600" />
        </Button>
      </div>
    </div>
  );
};

export default VideoCard;