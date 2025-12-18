import React from 'react';
import { BRAND_COLORS } from '../constants';

const UserProfile = ({ user, onFollow, isFollowing, isLoading }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
      <div className="flex items-center space-x-6">
        {/* Profile Picture */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {user.profilePicture ? (
              <img
                src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/images/${user.profilePicture}`}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl text-gray-600 font-medium">
                {user.firstname?.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
        </div>
        
        {/* User Info */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">
            {user.firstname} {user.lastname}
          </h1>
          <p className="text-gray-600 mb-2">{user.email}</p>
          
          {/* About Section */}
          {user.about && (
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-700 mb-1">About</h3>
              <p className="text-gray-700">{user.about}</p>
            </div>
          )}
          
          {/* Stats */}
          <div className="flex space-x-6">
            <div className="text-center">
              <span className="block font-bold text-gray-900">{user.followers?.length || 0}</span>
              <span className="text-sm text-gray-600">Followers</span>
            </div>
            <div className="text-center">
              <span className="block font-bold text-gray-900">{user.following?.length || 0}</span>
              <span className="text-sm text-gray-600">Following</span>
            </div>
            <div className="text-center">
              <span className="block font-bold text-gray-900">{user.posts?.length || 0}</span>
              <span className="text-sm text-gray-600">Posts</span>
            </div>
          </div>
        </div>
        
        {/* Follow Button (only shown if onFollow prop is provided) */}
        {onFollow && (
          <button
            onClick={onFollow}
            disabled={isLoading}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              isFollowing 
                ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                : 'text-white hover:opacity-90'
            }`}
            style={{ backgroundColor: isFollowing ? undefined : BRAND_COLORS.green }}
          >
            {isLoading ? (
              <div className="loader mx-auto"></div>
            ) : isFollowing ? (
              'Following'
            ) : (
              'Follow'
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default UserProfile;