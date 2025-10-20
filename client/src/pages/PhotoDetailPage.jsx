import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { User, Calendar, Image as ImageIcon } from "lucide-react";
import { fetchAPI } from "../api/api";
import Button from "../components/Button"; // your existing Button component

export default function PhotoDetailPage({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const fetchPhoto = async () => {
      try {
        const data = await fetchAPI(`/photos/${id}`);
        setPhoto({
          ...data,
          url: data.url.startsWith("http")
            ? data.url
            : `${import.meta.env.VITE_API_URL}${data.url}`,
        });
      } catch (err) {
        console.error(err);
        showToast?.("Failed to load photo", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchPhoto();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (!photo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <ImageIcon className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Blog Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The blog you're looking for doesn't exist.
          </p>
          <Button onClick={() => navigate("/gallery")} variant="primary">
            Back to Gallery
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Main Content */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-gray-100">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
              {photo.title}
            </h1>

            {/* Author Info */}
            <div className="flex flex-wrap items-center gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Author</p>
                  <p className="font-semibold text-gray-800">
                    {photo.author_name || "Anonymous"}
                  </p>
                </div>
              </div>
              {/* 
              {photo.author_username && (
                <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full">
                  <span className="text-purple-600 font-medium">
                    {photo.author_username}
                  </span>
                </div>
              )} */}

              {photo.created_at && (
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-600">
                    {new Date(photo.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Image Section */}
          <div className="relative bg-gray-100">
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
            <img
              src={photo.url}
              alt={photo.title}
              className={`w-full h-auto max-h-[600px] object-contain transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                console.error("Image load error");
                e.target.src =
                  "https://via.placeholder.com/800x600?text=Image+Not+Available";
              }}
            />
          </div>

          {/* Description Section */}
          <div className="p-6 sm:p-8 lg:p-10">
            {photo.description ? (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
                  {photo.description}
                </p>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 italic">
                  No description provided for this blog.
                </p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 sm:p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-t border-gray-100">
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={() => {
                  // Reset gallery to first page
                  localStorage.setItem("galleryPage_all", "1");
                  localStorage.setItem("galleryOwnerView", "all"); // show all blogs
                  navigate("/gallery"); // go to GalleryPage
                }}
                variant="primary"
              >
                View All Blogs
              </Button>

              <Button
                onClick={() => {
                  navigate(-1);
                }}
                variant="secondary"
              >
                Go Back
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div
          className="absolute top-40 right-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute -bottom-8 left-1/3 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
    </div>
  );
}
