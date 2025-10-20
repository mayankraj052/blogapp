import { useState, useEffect, memo } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { Upload, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom"; // ✅ Add this
import { authFetch } from "../api/api";

const UploadPage = memo(({ onNavigate, showToast }) => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate(); // ✅ Add this

  // ✅ Redirect if user logs out (token becomes null)
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !title) {
      showToast("File and title are required", "error");
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);
    formData.append("title", title);
    formData.append("description", description);

    setLoading(true);
    try {
      await authFetch("/photos", { method: "POST", body: formData }, token);
      showToast("Blog uploaded successfully! 🎉", "success");

      // ✅ Reset gallery page to 1 when new blog is uploaded
      localStorage.setItem("galleryPage_all", "1");
      localStorage.setItem("galleryPage_mine", "1");

      // ✅ Stay on /upload page after upload
      setFile(null);
      setTitle("");
      setDescription("");
      setPreview(null);
    } catch (err) {
      console.error("Upload error:", err);
      showToast("Upload failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-4 py-8">
      <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-8">
          Upload Blog
        </h2>

        <div className="space-y-6">
          {!preview ? (
            <label className="block border-2 border-dashed border-gray-300 rounded-2xl p-8 hover:border-purple-400 transition-all cursor-pointer bg-gradient-to-br from-purple-50/50 to-pink-50/50">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="text-center">
                <Upload className="w-16 h-16 mx-auto mb-4 text-purple-600" />
                <p className="text-gray-700 font-semibold mb-1">
                  Click to upload
                </p>
                <p className="text-sm text-gray-500">
                  PNG, JPG, GIF up to 10MB
                </p>
              </div>
            </label>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border-2 border-purple-200">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-64 object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setPreview(null);
                }}
                className="absolute top-3 right-3 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          <Input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <Button
            onClick={handleSubmit}
            disabled={loading || !file || !title}
            className="w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              "Uploading..."
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Upload Blog
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
});

export default UploadPage;
