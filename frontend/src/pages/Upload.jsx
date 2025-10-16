import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import "../styles/pages/Upload.css";
import { uploadToPinata } from "../utils/uploadToPinata";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [recentUpload, setRecentUpload] = useState(null);
  const [showUploadForm, setShowUploadForm] = useState(true);
  const [showUploadsList, setShowUploadsList] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  // Load uploads from localStorage
  useEffect(() => {
    const storedFiles = localStorage.getItem("uploadedFiles");
    if (storedFiles) {
      setUploadedFiles(JSON.parse(storedFiles));
    }
  }, []);

  // Update localStorage whenever uploadedFiles changes
  useEffect(() => {
    localStorage.setItem("uploadedFiles", JSON.stringify(uploadedFiles));
  }, [uploadedFiles]);

  const handleUpload = async () => {
    if (!file || !title) {
      alert("Please select a file and enter a title!");
      return;
    }

    setLoading(true);

    try {
      const url = await uploadToPinata(file, title, description);
      const newFile = {
        name: file.name,
        type: file.type,
        size: file.size,
        ipfsUrl: url,
        fileObject: file,
      };

      setUploadedFiles([newFile, ...uploadedFiles]);
      setRecentUpload(newFile);

      console.log("Uploaded to Pinata:", url);

      setFile(null);
      setTitle("");
      setDescription("");
      setShowUploadForm(false);
      setShowUploadsList(false);
      triggerSuccessPopup();
    } catch (err) {
      alert("Upload failed: " + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const triggerSuccessPopup = () => {
    setShowSuccessPopup(true);
    setTimeout(() => setShowSuccessPopup(false), 2500);
  };

  const copyLink = (url) => {
    navigator.clipboard
      .writeText(url)
      .then(() => alert("IPFS link copied to clipboard!"))
      .catch((err) => alert("Failed to copy link: " + err));
  };

  // ✅ SweetAlert2 Delete Confirmation
  const deleteFile = async (index) => {
    const result = await Swal.fire({
      title: "Delete this file?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      const updated = [...uploadedFiles];
      updated.splice(index, 1);
      setUploadedFiles(updated);

      Swal.fire({
        title: "Deleted!",
        text: "Your file has been removed.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  const renderPreview = (fileObj, ipfsUrl) => {
    const localUrl = URL.createObjectURL(fileObj);

    if (fileObj.type.startsWith("image/")) {
      return <img src={localUrl} alt="Preview" className="file-preview" />;
    }
    if (fileObj.type.startsWith("audio/")) {
      return <audio controls src={localUrl} className="file-preview" />;
    }
    if (fileObj.type.startsWith("video/")) {
      return <video controls src={localUrl} className="file-preview" />;
    }

    const docTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/plain",
    ];

    if (docTypes.includes(fileObj.type)) {
      return (
        <div className="file-preview-doc">
          <p>
            📄 {fileObj.name} ({(fileObj.size / 1024 / 1024).toFixed(2)} MB)
          </p>
        </div>
      );
    }

    return <p>No preview available for this file type.</p>;
  };

  return (
    <>
      <div className="page upload-page">
        <h1>Upload Your Content</h1>

        {/* ✅ Success Popup */}
        {showSuccessPopup && (
          <div className="success-popup">✅ File Uploaded Successfully!</div>
        )}

        {/* Upload Form */}
        {showUploadForm && !showUploadsList && (
          <div className="upload-form">
            <label>File</label>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              accept="audio/*,video/*,image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
            />

            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title"
            />

            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description"
            />

            <button onClick={handleUpload} disabled={loading}>
              {loading ? "Uploading..." : "Upload"}
            </button>

            <button
              style={{ marginTop: "10px" }}
              onClick={() => {
                setShowUploadsList(true);
                setShowUploadForm(false);
              }}
            >
              View My Uploads
            </button>
          </div>
        )}

        {loading && <Spinner />}

        {/* ✅ After Upload - Recent File */}
        {!showUploadForm && !loading && recentUpload && !showUploadsList && (
          <div className="upload-success">
            <h2>✅ File uploaded successfully!</h2>

            <div className="uploaded-file-card">
              <p>
                <strong>Name:</strong> {recentUpload.name}
              </p>
              <p>
                <strong>Type:</strong> {recentUpload.type}
              </p>
              <p>
                <strong>Size:</strong>{" "}
                {(recentUpload.size / 1024 / 1024).toFixed(2)} MB
              </p>

              {renderPreview(recentUpload.fileObject, recentUpload.ipfsUrl)}

              <button
                onClick={() => window.open(recentUpload.ipfsUrl, "_blank")}
                className="view-file-button"
              >
                View File
              </button>

              <p>
                <strong>IPFS URL:</strong>{" "}
                <a
                  href={recentUpload.ipfsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {recentUpload.ipfsUrl}
                </a>
              </p>

              <button onClick={() => copyLink(recentUpload.ipfsUrl)}>
                Copy IPFS Link
              </button>
            </div>

            <div style={{ marginTop: "20px" }}>
              <button
                onClick={() => {
                  setShowUploadForm(true);
                  setRecentUpload(null);
                }}
              >
                Upload New Item
              </button>
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => {
                  setShowUploadsList(true);
                  setRecentUpload(null);
                }}
              >
                View My Uploads
              </button>
            </div>
          </div>
        )}

        {/* ✅ View All Uploaded Files */}
        {showUploadsList && (
          <div className="uploaded-files">
            <h2>My Uploaded Files</h2>
            {uploadedFiles.length === 0 ? (
              <p>No files uploaded yet.</p>
            ) : (
              uploadedFiles.map((f, index) => (
                <div key={index} className="uploaded-file-card">
                  <h3>#{uploadedFiles.length - index}</h3>
                  <p>
                    <strong>Name:</strong> {f.name}
                  </p>
                  <p>
                    <strong>Type:</strong> {f.type}
                  </p>
                  <p>
                    <strong>Size:</strong>{" "}
                    {(f.size / 1024 / 1024).toFixed(2)} MB
                  </p>

                  {renderPreview(f.fileObject, f.ipfsUrl)}

                  <button
                    onClick={() => window.open(f.ipfsUrl, "_blank")}
                    className="view-file-button"
                  >
                    View File
                  </button>

                  <p>
                    <strong>IPFS URL:</strong>{" "}
                    <a
                      href={f.ipfsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {f.ipfsUrl}
                    </a>
                  </p>

                  <button onClick={() => copyLink(f.ipfsUrl)}>
                    Copy IPFS Link
                  </button>

                  {/* 🗑️ SweetAlert Delete Button */}
                  <button
                    onClick={() => deleteFile(index)}
                    className="delete-button"
                    title="Delete file"
                  >
                    🗑️ Delete
                  </button>
                </div>
              ))
            )}

            <button
              style={{ marginTop: "20px" }}
              onClick={() => {
                setShowUploadsList(false);
                setShowUploadForm(true);
              }}
            >
              Back to Upload Page
            </button>
          </div>
        )}
      </div>

      {/* ✅ Inline Styles */}
      <style>{`
        .success-popup {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: #28a745;
          color: white;
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: bold;
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
          animation: fadeInOut 2.5s ease-in-out forwards;
          z-index: 9999;
        }

        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
          10%, 80% { opacity: 1; transform: translateX(-50%) translateY(0); }
          100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        }

        .view-file-button {
          background-color: #007bff;
          color: white;
          border: none;
          padding: 8px 14px;
          border-radius: 8px;
          cursor: pointer;
          margin-bottom: 10px;
        }

        .view-file-button:hover {
          background-color: #0056b3;
        }

        .delete-button {
          background-color: #dc3545;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 8px;
        }

        .delete-button:hover {
          background-color: #b02a37;
        }

        .uploaded-file-card {
          border: 1px solid #ddd;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        h3 {
          margin-top: 0;
          color: #555;
        }
      `}</style>
    </>
  );
}
