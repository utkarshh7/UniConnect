import React, { useState, useEffect } from 'react';
import { getTimeline } from '../api';
import Post from '../components/Post';

const Home = ({ currentUser }) => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTimeline();
  }, [currentUser]);

  const fetchTimeline = async () => {
    try {
      setIsLoading(true);
      const response = await getTimeline(currentUser._id);
      setPosts(response.data);
    } catch (error) {
      setError('Failed to load posts');
      console.error('Error fetching timeline:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePostDelete = (postId) => {
    setPosts(posts.filter(post => post._id !== postId));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loader"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
          <p className="text-gray-500">Follow some users or create your first post!</p>
        </div>
      ) : (
        posts.map((post) => (
          <Post
            key={post._id}
            post={post}
            currentUser={currentUser}
            onDelete={handlePostDelete}
          />
        ))
      )}
    </div>
  );
};

export default Home;