import React, { useState, useEffect } from 'react';
import { FaCloudUploadAlt, FaTrash } from 'react-icons/fa';

export const ImageUpload = ({ value, onChange, existingUrl }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (value && typeof value !== 'string') {
      const objectUrl = URL.createObjectURL(value);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreview(null);
    }
  }, [value]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onChange(file);
      } else {
        alert('Only image files are allowed!');
      }
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        onChange(file);
      } else {
        alert('Only image files are allowed!');
      }
    }
  };

  const removeFile = (e) => {
    e.stopPropagation();
    onChange(null);
  };

  const displayedImage = preview || existingUrl;

  return (
    <div className="w-full">
      <input
        type="file"
        id="image-upload-input"
        accept="image/*"
        className="hidden"
        onChange={handleFileInput}
      />
      <label htmlFor="image-upload-input">
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-300 min-h-[160px] ${
            dragActive
              ? 'border-primary-500 bg-primary-50/50'
              : 'border-slate-300 bg-slate-50 hover:border-primary-400 hover:bg-slate-100/50'
          }`}
        >
          {displayedImage ? (
            <div className="relative w-full flex flex-col items-center">
              <img
                src={displayedImage}
                alt="Upload Preview"
                className="max-h-[150px] max-w-full object-contain rounded-lg shadow-sm"
              />
              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="text-xs font-semibold text-slate-500 max-w-[200px] truncate">
                  {value ? value.name : 'Current Image'}
                </span>
                <button
                  type="button"
                  onClick={removeFile}
                  className="text-rose-500 hover:text-rose-600 p-1.5 hover:bg-rose-50 rounded-full transition-colors"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <FaCloudUploadAlt className="w-12 h-12 text-primary-500 mb-2 animate-pulse" />
              <p className="text-sm font-bold text-slate-700 mb-1">
                Drag and drop your image here
              </p>
              <p className="text-xs text-slate-500">
                Or click to browse files (max 5MB)
              </p>
            </>
          )}
        </div>
      </label>
    </div>
  );
};

export default ImageUpload;
