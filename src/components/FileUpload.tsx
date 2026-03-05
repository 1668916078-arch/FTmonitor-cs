import React, { useCallback, useState } from 'react';
import { UploadCloud } from 'lucide-react';

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    isLoading: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, isLoading }) => {
    const [isDragActive, setIsDragActive] = useState(false);

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragActive(true);
        } else if (e.type === 'dragleave') {
            setIsDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.name.endsWith('.csv') || file.name.endsWith('.txt')) {
                onFileSelect(file);
            } else {
                alert('Please upload a valid CSV or TXT file.');
            }
        }
    }, [onFileSelect]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.name.endsWith('.csv') || file.name.endsWith('.txt')) {
                onFileSelect(file);
            } else {
                alert('Please upload a valid CSV or TXT file.');
            }
        }
    };

    return (
        <div className="card animate-fade-in">
            <h2 className="card-title">Upload Test Data</h2>
            <div
                className={`upload-area ${isDragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-upload')?.click()}
            >
                <UploadCloud className="upload-icon" size={48} />
                {isLoading ? (
                    <div className="upload-text">Processing Data...</div>
                ) : (
                    <>
                        <div className="upload-text">Drag & drop your test data here</div>
                        <div className="upload-subtext">or click to browse from files (CSV, TXT)</div>
                    </>
                )}
                <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    style={{ display: 'none' }}
                    accept=".csv,.txt"
                    onChange={handleChange}
                    disabled={isLoading}
                />
            </div>
        </div>
    );
};
