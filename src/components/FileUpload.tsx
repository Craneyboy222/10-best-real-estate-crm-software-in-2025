import React, { useRef } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (files: FileList | null) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className = '' }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUpload(event.target.files);
  };

  return (
    <div className={`file-upload ${className}`} aria-label="File Upload">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="bg-blue-500 text-white py-2 px-4 rounded"
      >
        Upload File
      </button>
    </div>
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;
