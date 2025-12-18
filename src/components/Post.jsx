import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { likePost, deletePost } from '../api';
import { BRAND_COLORS } from '../constants';

const Post = ({ post, currentUser, onDelete }) => {
  const [isLiked, setIsLiked] = useState(post.likes?.includes(currentUser._id));
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleLike = async () => {
    try {
      await likePost(post._id, { userId: currentUser._id });
      setIsLiked(!isLiked);
      setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setIsDeleting(true);
      try {
        await deletePost(post._id, { userId: currentUser._id });
        if (onDelete) onDelete(post._id);
      } catch (error) {
        console.error('Error deleting post:', error);
        setIsDeleting(false);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 mb-4">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
            {post.userId?.profilePicture ? (
              <img
                src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/images/${post.userId.profilePicture}`}
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-gray-600 font-medium">
                {post.userId?.firstname?.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-medium text-gray-900">
              {post.userId?.firstname} {post.userId?.lastname}
            </h3>
            <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
          </div>
        </div>
        
        {/* CRUD Buttons - Only show if current user owns the post */}
        {currentUser._id === post.userId?._id && (
          <div className="flex space-x-2">
            <Link
              to={`/edit-post/${post._id}`}
              className="text-blue-500 hover:text-blue-700 text-sm"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        )}
      </div>

      {post.image && (
        <div className="mb-4">
          <img
            src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/images/${post.image}`}
            alt="Post"
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>
      )}

      <p className="text-gray-800 mb-4 whitespace-pre-line">{post.desc}</p>

      <div className="flex items-center justify-between pt-4 border-t">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 ${
            isLiked ? 'text-red-500' : 'text-gray-500'
          }`}
        >
          <svg
            className="w-5 h-5"
            fill={isLiked ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <span>{likeCount} {likeCount === 1 ? 'Like' : 'Likes'}</span>
        </button>
        
        <div className="text-sm text-gray-500">
          {post.comments?.length || 0} comments
        </div>
      </div>
    </div>
  );
};

export default Post;