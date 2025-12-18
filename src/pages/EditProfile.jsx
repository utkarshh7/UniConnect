import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getUser, updateUser, uploadFile } from '../api';
import { BRAND_COLORS } from '../constants';

const EditProfile = ({ currentUser, setCurrentUser }) => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    about: '',
    profilePicture: null,
    coverPicture: null,
  });
  const [profilePreview, setProfilePreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      setIsLoading(true);
      const response = await getUser(id);
      const userData = response.data;
      
      // Check if current user is editing their own profile
      if (userData._id !== currentUser._id) {
        setError('You can only edit your own profile');
        navigate(`/profile/${id}`);
        return;
      }
      
      setFormData({
        firstname: userData.firstname || '',
        lastname: userData.lastname || '',
        about: userData.about || '',
        profilePicture: null,
        coverPicture: null,
      });
    } catch (error) {
      setError('Failed to load user data');
      console.error('Error fetching user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      if (type === 'profile') {
        setFormData({
          ...formData,
          profilePicture: file,
        });
        const reader = new FileReader();
        reader.onloadend = () => {
          setProfilePreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setFormData({
          ...formData,
          coverPicture: file,
        });
        const reader = new FileReader();
        reader.onloadend = () => {
          setCoverPreview(reader.result);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const updateData = {
        firstname: formData.firstname,
        lastname: formData.lastname,
        about: formData.about,
        _id: currentUser._id,
      };

      // Upload profile picture if changed
      if (formData.profilePicture) {
        setUploading(true);
        await uploadFile(formData.profilePicture);
        updateData.profilePicture = formData.profilePicture.name;
        setUploading(false);
      }

      // Upload cover picture if changed
      if (formData.coverPicture) {
        setUploading(true);
        await uploadFile(formData.coverPicture);
        updateData.coverPicture = formData.coverPicture.name;
        setUploading(false);
      }

      const response = await updateUser(id, updateData);
      
      // Update current user in localStorage and state
      const updatedUser = response.data.user;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      if (setCurrentUser) {
        setCurrentUser(updatedUser);
      }
      window.dispatchEvent(new Event('userLogin'));
      
      navigate(`/profile/${id}`);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update profile');
      console.error('Error updating profile:', error);
    } finally {
      setIsLoading(false);
      setUploading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Profile</h1>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Profile Picture */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Picture
              </label>
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {profilePreview ? (
                    <img
                      src={profilePreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl text-gray-600 font-medium">
                      {formData.firstname?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <label className="cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'profile')}
                  />
                  <span className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                    Change Profile Picture
                  </span>
                </label>
              </div>
            </div>

            {/* Cover Picture */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cover Picture (Optional)
              </label>
              <div className="space-y-2">
                {coverPreview && (
                  <div className="w-full h-48 rounded-lg overflow-hidden">
                    <img
                      src={coverPreview}
                      alt="Cover"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <label className="cursor-pointer inline-block">
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'cover')}
                  />
                  <span className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                    {coverPreview ? 'Change Cover Picture' : 'Add Cover Picture'}
                  </span>
                </label>
              </div>
            </div>

            {/* Personal Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-medium text-gray-900">Personal Information</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstname"
                    value={formData.firstname}
                    onChange={handleChange}
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleChange}
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  About (Optional)
                </label>
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  rows={3}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
                  placeholder="Tell us about yourself"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => navigate(`/profile/${id}`)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || uploading}
                className="px-6 py-2 rounded-md text-white font-medium disabled:opacity-50"
                style={{ backgroundColor: BRAND_COLORS.green }}
              >
                {isLoading || uploading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;