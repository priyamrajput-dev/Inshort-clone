import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loader from '../../components/Loader/Loader.jsx';
import TipTapEditor from '../../components/TipTapEditor/TipTapEditor.jsx';
import ImageUpload from '../../components/ImageUpload/ImageUpload.jsx';
import { useArticle } from '../../hooks/useNewsQueries.js';
import { useUpdateNews } from '../../hooks/useNewsMutations.js';

export const EditNews = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: article, isLoading, isError, error } = useArticle(id);
  const updateNewsMutation = useUpdateNews();

  const [form, setForm] = useState({
    title: '',
    author: '',
    shortDescription: '',
    content: null,
    imageFile: null,
    existingImageUrl: '',
    sourceUrl: '',
    category: '',
  });

  // Populate form once data is loaded
  useEffect(() => {
    if (article) {
      setForm({
        title: article.title || '',
        author: article.author || '',
        shortDescription: article.shortDescription || article.description || '',
        content: article.content || null,
        imageFile: null,
        existingImageUrl: article.imageUrl || article.url || '',
        sourceUrl: article.sourceUrl || article.link || '',
        category: article.category || '',
      });
    }
  }, [article]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditorChange = (jsonContent) => {
    setForm((prev) => ({
      ...prev,
      content: jsonContent,
    }));
  };

  const handleImageChange = (file) => {
    setForm((prev) => ({
      ...prev,
      imageFile: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.author || !form.shortDescription || !form.content || !form.sourceUrl || !form.category) {
      alert('Required fields are missing');
      return;
    }

    // Build multi-part Form Data
    const formData = new FormData();
    formData.append('id', id);
    formData.append('title', form.title);
    formData.append('author', form.author);
    formData.append('shortDescription', form.shortDescription);
    formData.append('content', JSON.stringify(form.content)); // Save TipTap JSON structure as string
    formData.append('sourceUrl', form.sourceUrl);
    formData.append('category', form.category);
    
    if (form.imageFile) {
      formData.append('image', form.imageFile); // Attach Multer file for new upload
    }

    updateNewsMutation.mutate({ id, formData }, {
      onSuccess: () => {
        alert('Article updated successfully');
        navigate('/getnews');
      },
      onError: (err) => {
        alert(`Failed to update news: ${err.message}`);
      },
    });
  };

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-center text-rose-600 font-semibold text-sm my-6">
        Error loading article: {error.message}
      </div>
    );
  }

  const inputClass = "block w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none text-slate-800 text-sm";

  return (
    <div className="max-w-3xl mx-auto px-4 py-4">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 md:p-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight text-center mb-6">
          Edit News Article
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Article Title
              </label>
              <input
                type="text"
                name="title"
                required
                value={form.title}
                onChange={handleChange}
                placeholder="E.g. Breaking News Headline"
                className={inputClass}
              />
            </div>
            {/* Author */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Author Name
              </label>
              <input
                type="text"
                name="author"
                required
                value={form.author}
                onChange={handleChange}
                placeholder="E.g. Jane Doe"
                className={inputClass}
              />
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Short Description / Summary
            </label>
            <input
              type="text"
              name="shortDescription"
              required
              value={form.shortDescription}
              onChange={handleChange}
              placeholder="Provide a quick summary sentence..."
              className={inputClass}
            />
          </div>
          
          {/* Image */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Article Image
            </label>
            <ImageUpload
              value={form.imageFile}
              onChange={handleImageChange}
              existingUrl={form.existingImageUrl}
            />
          </div>

          {/* Editor */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Rich Text Content Editor
            </label>
            <TipTapEditor
              value={form.content}
              onChange={handleEditorChange}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Source URL */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Source Article URL
              </label>
              <input
                type="url"
                name="sourceUrl"
                required
                value={form.sourceUrl}
                onChange={handleChange}
                placeholder="https://..."
                className={inputClass}
              />
            </div>
            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Category
              </label>
              <input
                type="text"
                name="category"
                required
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. technology, business"
                className={inputClass}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={updateNewsMutation.isLoading}
            className="w-full py-3 px-4 font-bold text-white bg-primary-500 hover:bg-primary-600 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            {updateNewsMutation.isLoading ? 'Updating Article...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditNews;
