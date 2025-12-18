import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPost, updatePost, uploadFile } from '../api';
import { BRAND_COLORS } from '../constants';

const EditPost = ({ currentUser }) => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    desc: '',
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setIsLoading(true);
      const response = await getPost(id);
      const post = response.data;
      
      // Check if current user owns the post
      if (post.userId !== currentUser._id) {
        setError('You are not authorized to edit this post');
        navigate('/');
        return;
      }
      
      setFormData({ desc: post.desc });
      if (post.image) {
        setExistingImage(post.image);
      }
    } catch (error) {
      setError('Failed to load post');
      console.error('Error fetching post:', error);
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
      });
      setExistingImage('');
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      let imageUrl = existingImage;
      
      // Upload new image if exists
      if (formData.image) {
        setUploadingImage(true);
        await uploadFile(formData.image);
        imageUrl = formData.image.name;
        setUploadingImage(false);
      }

      // Update post
      const postData = {
        userId: currentUser._id,
        desc: formData.desc,
        ...(imageUrl && { image: imageUrl }),
      };

      await updatePost(id, postData);
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update post');
      console.error('Error updating post:', error);
    } finally {
      setIsLoading(false);
      setUploadingImage(false);
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, image: null });
    setExistingImage('');
    setImagePreview(null);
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Post</h1>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's on your mind?
              </label>
              <textarea
                name="desc"
                value={formData.desc}
                onChange={handleChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
                placeholder="Share your thoughts..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Update image (optional)
              </label>
              <div className="mt-1 flex items-center space-x-4">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  <span className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                    Choose New Image
                  </span>
                </label>
                {(existingImage || imagePreview) && (
                  <button
                    type="button"
                    onClick={removeImage}
                    className="px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50"
                  >
                    Remove Image
                  </button>
                )}
                {uploadingImage && (
                  <div className="loader"></div>
                )}
              </div>
              
              {existingImage && !imagePreview && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500 mb-2">Current image:</p>
                  <img
                    src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/images/${existingImage}`}
                    alt="Post"
                    className="max-w-full h-64 object-cover rounded-lg"
                  />
                </div>
              )}
              
              {imagePreview && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500 mb-2">New image preview:</p>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-w-full h-64 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || uploadingImage}
                className="px-6 py-2 rounded-md text-white font-medium disabled:opacity-50"
                style={{ backgroundColor: BRAND_COLORS.green }}
              >
                {isLoading ? 'Updating...' : 'Update Post'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPost;