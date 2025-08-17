import React from 'react';
import { Home, Compass, PlaySquare, Clock, ThumbsUp, Download, History, User, Flame, Music, Gamepad2, Trophy, Lightbulb, ChevronRight, Settings, HelpCircle, Flag } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { mockSubscriptions } from '../data/mockData';

const Sidebar = ({ isOpen, selectedSection, onSectionSelect }) => {
  const mainMenuItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'shorts', icon: PlaySquare, label: 'Shorts' },
    { id: 'subscriptions', icon: User, label: 'Subscriptions' }
  ];

  const libraryItems = [
    { id: 'history', icon: History, label: 'History' },
    { id: 'watchLater', icon: Clock, label: 'Watch later' },
    { id: 'liked', icon: ThumbsUp, label: 'Liked videos' },
    { id: 'downloads', icon: Download, label: 'Downloads' }
  ];

  const exploreItems = [
    { id: 'trending', icon: Flame, label: 'Trending' },
    { id: 'music', icon: Music, label: 'Music' },
    { id: 'gaming', icon: Gamepad2, label: 'Gaming' },
    { id: 'sports', icon: Trophy, label: 'Sports' },
    { id: 'learning', icon: Lightbulb, label: 'Learning' }
  ];

  const settingsItems = [
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'help', icon: HelpCircle, label: 'Help' },
    { id: 'feedback', icon: Flag, label: 'Send feedback' }
  ];

  if (!isOpen) {
    return (
      <aside className="fixed left-0 top-16 bottom-0 w-20 bg-white border-r border-gray-200 z-40 overflow-y-auto">
        <div className="py-2">
          {mainMenuItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-full h-16 flex flex-col items-center justify-center space-y-1 text-xs hover:bg-gray-100 rounded-none ${
                selectedSection === item.id ? 'bg-gray-100' : ''
              }`}
              onClick={() => onSectionSelect(item.id)}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-60 bg-white border-r border-gray-200 z-40 overflow-y-auto">
      <div className="py-2">
        {/* Main menu */}
        <div className="px-3">
          {mainMenuItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-full justify-start space-x-6 py-2 px-3 mb-1 hover:bg-gray-100 rounded-lg ${
                selectedSection === item.id ? 'bg-gray-100 font-medium' : ''
              }`}
              onClick={() => onSectionSelect(item.id)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Button>
          ))}
        </div>

        <Separator className="my-3" />

        {/* You section */}
        <div className="px-3">
          <div className="flex items-center space-x-2 px-3 py-2 text-sm font-medium">
            <span>You</span>
            <ChevronRight className="h-4 w-4" />
          </div>
          {libraryItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-full justify-start space-x-6 py-2 px-3 mb-1 hover:bg-gray-100 rounded-lg ${
                selectedSection === item.id ? 'bg-gray-100 font-medium' : ''
              }`}
              onClick={() => onSectionSelect(item.id)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Button>
          ))}
        </div>

        <Separator className="my-3" />

        {/* Subscriptions */}
        <div className="px-3">
          <div className="px-3 py-2 text-sm font-medium">
            Subscriptions
          </div>
          {mockSubscriptions.map((sub) => (
            <Button
              key={sub.id}
              variant="ghost"
              className="w-full justify-start space-x-3 py-2 px-3 mb-1 hover:bg-gray-100 rounded-lg"
              onClick={() => onSectionSelect(`channel-${sub.id}`)}
            >
              <div className="relative">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={sub.avatar} />
                  <AvatarFallback>{sub.name[0]}</AvatarFallback>
                </Avatar>
                {sub.isLive && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-red-600 rounded-full border-2 border-white"></div>
                )}
              </div>
              <span className="text-sm">{sub.name}</span>
            </Button>
          ))}
        </div>

        <Separator className="my-3" />

        {/* Explore */}
        <div className="px-3">
          <div className="px-3 py-2 text-sm font-medium">
            Explore
          </div>
          {exploreItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-full justify-start space-x-6 py-2 px-3 mb-1 hover:bg-gray-100 rounded-lg ${
                selectedSection === item.id ? 'bg-gray-100 font-medium' : ''
              }`}
              onClick={() => onSectionSelect(item.id)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Button>
          ))}
        </div>

        <Separator className="my-3" />

        {/* Settings */}
        <div className="px-3">
          {settingsItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-full justify-start space-x-6 py-2 px-3 mb-1 hover:bg-gray-100 rounded-lg ${
                selectedSection === item.id ? 'bg-gray-100 font-medium' : ''
              }`}
              onClick={() => onSectionSelect(item.id)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Button>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 text-xs text-gray-500 space-y-1">
          <div>About Press Copyright</div>
          <div>Contact us Creators</div>
          <div>Advertise Developers</div>
          <div className="pt-2">Terms Privacy Policy & Safety</div>
          <div>How YouTube works</div>
          <div>Test new features</div>
          <div className="pt-2 text-gray-400">© 2025 YouTube Clone</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;