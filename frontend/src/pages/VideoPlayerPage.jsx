import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, Bell, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import { Textarea } from '../components/ui/textarea';
import VideoCard from '../components/VideoCard';
import { mockVideos, mockComments } from '../data/mockData';

const VideoPlayerPage = ({ video, onVideoClick, onBackToHome }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState(mockComments);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);

  // Generate YouTube embed URL (using a demo video for now)
  const getVideoEmbedUrl = (videoId) => {
    // For demo purposes, using a sample YouTube video
    return `https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0`;
  };

  const suggestedVideos = mockVideos.filter(v => v.id !== video.id).slice(0, 10);

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (isDisliked) setIsDisliked(false);
  };

  const handleDislike = () => {
    setIsDisliked(!isDisliked);
    if (isLiked) setIsLiked(false);
  };

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: `comment${Date.now()}`,
        user: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
        comment: newComment,
        likes: 0,
        timestamp: 'now',
        replies: []
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const formatNumber = (num) => {
    if (typeof num === 'string') return num;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="flex-1 max-w-screen-2xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Main video section */}
        <div className="flex-1 max-w-4xl">
          {/* Video player */}
          <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden mb-4">
            <iframe
              src={getVideoEmbedUrl(video.id)}
              title={video.title}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Video title */}
          <h1 className="text-xl font-semibold text-gray-900 mb-4 leading-tight">
            {video.title}
          </h1>

          {/* Video stats and actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>{video.views} views</span>
              <span>•</span>
              <span>{video.uploadTime}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-gray-100 rounded-full">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-l-full px-4 py-2 flex items-center space-x-2 ${
                    isLiked ? 'bg-blue-100 text-blue-600' : ''
                  }`}
                  onClick={handleLike}
                >
                  <ThumbsUp className="h-4 w-4" />
                  <span className="text-sm">125K</span>
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-r-full px-4 py-2 ${
                    isDisliked ? 'bg-red-100 text-red-600' : ''
                  }`}
                  onClick={handleDislike}
                >
                  <ThumbsDown className="h-4 w-4" />
                </Button>
              </div>
              
              <Button variant="ghost" size="sm" className="bg-gray-100 rounded-full px-4 py-2">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              
              <Button variant="ghost" size="sm" className="bg-gray-100 rounded-full px-4 py-2">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              
              <Button variant="ghost" size="sm" className="bg-gray-100 rounded-full p-2">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Channel info */}
          <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl mb-6">
            <Avatar className="h-10 w-10">
              <AvatarImage src={video.channelAvatar} />
              <AvatarFallback>{video.channel[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{video.channel}</h3>
                  <p className="text-sm text-gray-600">2.1M subscribers</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={isSubscribed ? "outline" : "default"}
                    size="sm"
                    className={`px-6 py-2 rounded-full font-medium ${
                      isSubscribed 
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}
                    onClick={handleSubscribe}
                  >
                    {isSubscribed ? (
                      <>
                        <Bell className="h-4 w-4 mr-2" />
                        Subscribed
                      </>
                    ) : (
                      'Subscribe'
                    )}
                  </Button>
                </div>
              </div>
              
              {/* Description */}
              <div className="mt-3">
                <div className={`text-sm text-gray-700 ${showFullDescription ? '' : 'line-clamp-2'}`}>
                  {video.description}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 p-0 h-auto text-sm font-medium text-gray-600 hover:text-gray-900"
                  onClick={() => setShowFullDescription(!showFullDescription)}
                >
                  {showFullDescription ? (
                    <>
                      Show less
                      <ChevronUp className="h-4 w-4 ml-1" />
                    </>
                  ) : (
                    <>
                      Show more
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Comments section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <h3 className="text-lg font-semibold">{comments.length} Comments</h3>
            </div>

            {/* Add comment */}
            <div className="flex space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                <AvatarFallback>You</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <Textarea
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-[80px] resize-none border-b border-gray-300 rounded-none border-x-0 border-t-0 focus:border-blue-500 focus:ring-0"
                />
                <div className="flex justify-end space-x-2 mt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setNewComment('')}
                    disabled={!newComment.trim()}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Comment
                  </Button>
                </div>
              </div>
            </div>

            {/* Comments list */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-3">
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarImage src={comment.avatar} />
                    <AvatarFallback>{comment.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-sm">{comment.user}</span>
                      <span className="text-xs text-gray-500">{comment.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{comment.comment}</p>
                    <div className="flex items-center space-x-4">
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-xs">
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        {comment.likes > 0 && comment.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-xs">
                        <ThumbsDown className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-xs font-medium">
                        Reply
                      </Button>
                    </div>
                    
                    {/* Replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="mt-3 space-y-3">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex space-x-3">
                            <Avatar className="h-6 w-6 flex-shrink-0">
                              <AvatarImage src={reply.avatar} />
                              <AvatarFallback>{reply.user[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="font-medium text-sm">{reply.user}</span>
                                <span className="text-xs text-gray-500">{reply.timestamp}</span>
                              </div>
                              <p className="text-sm text-gray-700">{reply.comment}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Suggested videos sidebar */}
        <div className="w-full lg:w-96 space-y-2">
          <h3 className="font-semibold text-lg mb-4">Up next</h3>
          {suggestedVideos.map((suggestedVideo) => (
            <VideoCard
              key={suggestedVideo.id}
              video={suggestedVideo}
              onVideoClick={onVideoClick}
              layout="list"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerPage;