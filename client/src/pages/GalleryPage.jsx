import { useState, useEffect, useCallback, memo } from "react";
import Button from "../components/Button";
import PhotoCard from "../components/PhotoCard";
import { fetchAPI, authFetch } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const GalleryPage = memo(({ showToast }) => {
  // Load limit and viewType from localStorage or use default
  const [limit, setLimit] = useState(() => {
    return Number(localStorage.getItem("galleryLimit")) || 6;
  });
  const [viewType, setViewType] = useState(() => {
    return localStorage.getItem("galleryView") || "grid";
  });
  // Owner view: 'all' or 'mine' (persisted)
  const [ownerView, setOwnerView] = useState(() => {
    return localStorage.getItem("galleryOwnerView") || "all";
  });

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(() => {
    const stored = localStorage.getItem(`galleryPage_${ownerView}`);
    return stored ? Number(stored) : 1;
  });
  const [totalPages, setTotalPages] = useState(1);
  const [totalPhotos, setTotalPhotos] = useState(0);
  const [refetchTrigger, setRefetchTrigger] = useState(0); // Trigger refetch after delete
  const navigate = useNavigate();
  const { token, user, isAuthenticated, loading: authLoading } = useAuth();

  // If ownerView == 'mine', we'll fetch all photos and filter client-side by user.id

  // Fetch photos from API
  const fetchPhotos = useCallback(async () => {
    setLoading(true);
    try {
      if (ownerView === "all") {
        const data = await fetchAPI(`/photos?page=${page}&limit=${limit}`);
        setPhotos(
          data.photos.map((p) => ({
            ...p,
            url: p.url.startsWith("http")
              ? p.url
              : `${import.meta.env.VITE_API_URL}${p.url}`,
          }))
        );

        setTotalPages(data.totalPages);
        setTotalPhotos(data.total || data.photos.length);
      } else {
        // 'mine' view: fetch a large page (get all) and filter client-side
        const ALL_LIMIT = 10000;
        const data = await fetchAPI(`/photos?page=1&limit=${ALL_LIMIT}`);
        const all = data.photos || [];
        const mine = all.filter((p) => user && p.user_id === user.id);

        const mapped = mine.map((p) => ({
          ...p,
          url: p.url.startsWith("http")
            ? p.url
            : `${import.meta.env.VITE_API_URL}${p.url}`,
        }));

        const computedTotal = mapped.length;
        const computedTotalPages = Math.max(
          1,
          Math.ceil(computedTotal / limit)
        );
        // ensure page is within bounds
        if (page > computedTotalPages) setPage(1);

        // slice for current page
        const start = (page - 1) * limit;
        const paged = mapped.slice(start, start + limit);

        setPhotos(paged);
        setTotalPages(computedTotalPages);
        setTotalPhotos(computedTotal);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      showToast?.("Failed to fetch blogs", "error");
    } finally {
      setLoading(false);
    }
  }, [page, limit, refetchTrigger, ownerView, user]);

  // If user logs out, ensure gallery resets to 'all' and refetches
  useEffect(() => {
    if (!isAuthenticated && ownerView === "mine") {
      setOwnerView("all");
      localStorage.setItem("galleryOwnerView", "all");
      setPage(1);
      setRefetchTrigger((p) => p + 1);
    }
  }, [isAuthenticated]);

  // If the gallery is set to 'mine' but the user wasn't available at initial
  // load (e.g. on refresh), re-trigger a fetch once auth finishes/loading
  // or once the user becomes authenticated.
  useEffect(() => {
    // if ownerView is 'mine' and we now have an authenticated user, refetch
    if (ownerView === "mine" && isAuthenticated) {
      const storedPage = Number(localStorage.getItem("galleryPage_mine")) || 1;
      setPage(storedPage);
      setRefetchTrigger((p) => p + 1);
    }

    // if ownerView is 'mine' but user is not authenticated after auth finished,
    // fall back to 'all' to avoid showing an empty list forever.
    if (ownerView === "mine" && !isAuthenticated && authLoading === false) {
      setOwnerView("all");
      localStorage.setItem("galleryOwnerView", "all");
      const storedPage = Number(localStorage.getItem("galleryPage_all")) || 1;
      setPage(storedPage);
      setRefetchTrigger((p) => p + 1);
    }
  }, [ownerView, isAuthenticated, authLoading, user]);

  // Sync ownerView across tabs/windows via storage event
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "galleryOwnerView") {
        const val = e.newValue || "all";
        setOwnerView(val);
        const storedPage =
          Number(localStorage.getItem(`galleryPage_${val}`)) || 1;
        setPage(storedPage);
        setRefetchTrigger((p) => p + 1);
      }
      if (e.key === "token" && !e.newValue) {
        // logged out in another tab
        setOwnerView("all");
        const storedPage = Number(localStorage.getItem("galleryPage_all")) || 1;
        setPage(storedPage);
        setRefetchTrigger((p) => p + 1);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);
  /**useCallback → Memoizes fetchPhotos to prevent recreating the function on every render.

Fetches blogs from /photos endpoint with pagination and limit.

Maps the url of each photo to include the base VITE_API_URL.

Updates totalPages and totalPhotos based on API response.

Handles errors with showToast.

useEffect calls fetchPhotos when page, limit, or refetchTrigger changes. */

  // Call fetchPhotos but avoid fetching 'mine' view before auth/user is available.
  useEffect(() => {
    // If user chose 'mine' but auth is still loading, wait until auth resolves.
    if (ownerView === "mine" && !user && authLoading) return;

    // If ownerView is 'mine' but auth finished and user is not authenticated,
    // fall back to 'all' to avoid showing an empty list indefinitely.
    if (ownerView === "mine" && !user && authLoading === false) {
      setOwnerView("all");
      localStorage.setItem("galleryOwnerView", "all");
      const storedPage = Number(localStorage.getItem("galleryPage_all")) || 1;
      setPage(storedPage);
      setRefetchTrigger((p) => p + 1);
      return;
    }

    fetchPhotos();
  }, [fetchPhotos, ownerView, user, authLoading]);

  // Save limit to localStorage
  useEffect(() => {
    localStorage.setItem("galleryLimit", limit);
  }, [limit]);

  // Persist page per ownerView
  useEffect(() => {
    localStorage.setItem(`galleryPage_${ownerView}`, String(page));
  }, [page, ownerView]);

  // Save viewType to localStorage
  useEffect(() => {
    localStorage.setItem("galleryView", viewType);
  }, [viewType]);

  // Update a photo in the gallery (for optimistic updates)
  const handleUpdate = (updatedPhoto) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === updatedPhoto.id ? updatedPhoto : p))
    );
  };

  // Delete a photo

  const handleDelete = async (id) => {
    const currentPhotosCount = photos.length;
    setPhotos((prev) => prev.filter((p) => p.id !== id));

    const newTotalPhotos = totalPhotos - 1;
    const newTotalPages = Math.ceil(newTotalPhotos / limit);
    setTotalPhotos(newTotalPhotos);
    setTotalPages(newTotalPages);

    try {
      if (!token) {
        showToast?.("You must be logged in to delete this blog", "error");
        setRefetchTrigger((prev) => prev + 1);
        return;
      }

      // ✅ use authFetch instead of fetchAPI
      await authFetch(`/photos/${id}`, { method: "DELETE" }, token);
      showToast("Blog deleted successfully!", "success");

      if (currentPhotosCount === 1 && page > 1) setPage(page - 1);
      else setRefetchTrigger((prev) => prev + 1);
    } catch (err) {
      console.error("Delete failed:", err);
      const msg =
        err?.message ||
        (err?.body && err.body.message) ||
        "Failed to delete blog";
      showToast?.(msg, "error");
      setRefetchTrigger((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 px-6 py-10">
      <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
        Blog Gallery
      </h1>

      {/* Controls: limit + view toggle */}
      <div className="flex justify-between items-center mb-6 max-w-7xl mx-auto flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <label className="font-semibold">Blogs per page:</label>
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            className="border-2 border-gray-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            {[3, 6, 9, 12].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="font-semibold">Show:</label>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => {
                const storedPage =
                  Number(localStorage.getItem("galleryPage_all")) || 1;
                setOwnerView("all");
                localStorage.setItem("galleryOwnerView", "all");
                setPage(storedPage);
                // ensure we re-fetch immediately after switching to 'all'
                setRefetchTrigger((p) => p + 1);
              }}
              variant={ownerView === "all" ? "primary" : "secondary"}
              className="flex items-center gap-2"
            >
              All
            </Button>
            <Button
              onClick={() => {
                if (!isAuthenticated) {
                  showToast?.("Please login to view your blogs", "error");
                  localStorage.setItem("galleryOwnerView", "mine");
                  navigate("/login");
                  return;
                }
                const storedPage =
                  Number(localStorage.getItem("galleryPage_mine")) || 1;
                setOwnerView("mine");
                localStorage.setItem("galleryOwnerView", "mine");
                setPage(storedPage);
                // ensure we re-fetch immediately after switching to 'mine'
                setRefetchTrigger((p) => p + 1);
              }}
              variant={ownerView === "mine" ? "primary" : "secondary"}
              className="flex items-center gap-2"
            >
              My blogs
            </Button>
          </div>

          <label className="font-semibold">View:</label>
          <Button
            onClick={() => setViewType(viewType === "grid" ? "list" : "grid")}
            variant="secondary"
            className="flex items-center gap-2"
          >
            {viewType === "grid" ? "📋 List View" : "🔲 Grid View"}
          </Button>
        </div>
      </div>

      {/* Loading spinner */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : photos.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64">
          <p className="text-2xl text-gray-500 mb-4">No blogs found</p>
          <p className="text-gray-400">
            Upload your first blog to get started!
          </p>
        </div>
      ) : (
        <div
          className={
            viewType === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
              : "flex flex-col gap-4 max-w-3xl mx-auto"
          }
        >
          {photos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              onUpdate={handleUpdate}
              onDelete={handleDelete} // Pass updated handleDelete
              showToast={showToast}
              viewType={viewType}
            />
          ))}
        </div>
      )}

      {/* Pagination buttons */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-10 gap-2 flex-wrap">
          <Button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            variant="secondary"
          >
            ← Prev
          </Button>
          {[...Array(totalPages)].map((_, i) => (
            <Button
              key={i + 1}
              onClick={() => setPage(i + 1)}
              variant={page === i + 1 ? "primary" : "secondary"}
              className="min-w-[40px]"
            >
              {i + 1}
            </Button>
          ))}
          <Button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            variant="secondary"
          >
            Next →
          </Button>
        </div>
      )}

      {/* Total count indicator */}
      {totalPhotos > 0 && (
        <div className="text-center mt-6 text-gray-600">
          Showing {photos.length} of {totalPhotos} blog
          {totalPhotos !== 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
});

export default GalleryPage;
