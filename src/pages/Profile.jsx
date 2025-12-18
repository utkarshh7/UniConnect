import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUser, followUser, unfollowUser, deleteUser } from '../api';
import UserProfile from '../components/UserProfile';

const Profile = ({ currentUser }) => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      setIsLoading(true);
      const response = await getUser(id);
      setUser(response.data);
      setIsFollowing(response.data.followers?.includes(currentUser._id));
    } catch (error) {
      console.error('Error fetching user:', error);
      setError('Failed to load user profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      setFollowLoading(true);
      if (isFollowing) {
        await unfollowUser(id, { _id: currentUser._id });
      } else {
        await followUser(id, { _id: currentUser._id });
      }
      setIsFollowing(!isFollowing);
      // Refresh user data
      fetchUser();
    } catch (error) {
      console.error('Error following/unfollowing:', error);
      setError('Failed to update follow status');
    } finally {
      setFollowLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        await deleteUser(id, { _id: currentUser._id, currentUserAdminStatus: currentUser.isAdmin });
        
        // If user deletes their own account
        if (currentUser._id === id) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.dispatchEvent(new Event('userLogin'));
          window.location.href = '/login';
        } else {
          // If admin deletes another user's account
          window.location.href = '/';
        }
      } catch (error) {
        console.error('Error deleting account:', error);
        setError('Failed to delete account');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loader"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">User not found</h3>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
          {error}
        </div>
      )}
      
      <UserProfile
        user={user}
        onFollow={currentUser._id !== id ? handleFollow : null}
        isFollowing={isFollowing}
        isLoading={followLoading}
      />
      
      {/* User CRUD Buttons */}
      {currentUser._id === id && (
        <div className="mt-4 flex space-x-4">
          <Link
            to={`/edit-profile/${id}`}
            className="px-4 py-2 rounded-md text-white font-medium"
            style={{ backgroundColor: BRAND_COLORS.green }}
          >
            Edit Profile
          </Link>
          <button
            onClick={handleDeleteAccount}
            className="px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50"
          >
            Delete Account
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;