import { memo, useState, useEffect } from "react";
import { Edit2, Trash2 } from "lucide-react";
import Button from "./Button";
import Input from "./Input";
import { useAuth } from "../context/AuthContext";
import { authFetch, API_URL } from "../api/api";

const PhotoCard = memo(({ photo, onUpdate, onDelete, showToast, viewType }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(photo.title);
  const [description, setDescription] = useState(photo.description);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(photo.url);
  const [imageKey, setImageKey] = useState(Date.now());

  const { user, token } = useAuth();
  const isOwner = user && photo.user_id === user.id;

  // Update state when photo prop changes
  useEffect(() => {
    setTitle(photo.title);
    setDescription(photo.description);
    setPreviewUrl(photo.url);
    setImageKey(Date.now());
  }, [photo]);

  // Preview new file
  useEffect(() => {
    if (!file) {
      setPreviewUrl(photo.url);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file, photo.url]);

  // Update photo handler
  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (file) formData.append("photo", file);

    try {
      const data = await authFetch(`/photos/${photo.id}`, { method: "PUT", body: formData }, token);

      const updatedPhoto = {
        ...photo,
        ...data,
        title: data.title || title,
        description: data.description || description,
        url: data.url
          ? data.url.startsWith("http")
            ? `${data.url}?t=${Date.now()}`
            : `${API_URL}${data.url}?t=${Date.now()}`
          : `${photo.url}?t=${Date.now()}`,
      };

      onUpdate(updatedPhoto);
      setTitle(updatedPhoto.title);
      setDescription(updatedPhoto.description);
      setPreviewUrl(updatedPhoto.url);
      setFile(null);
      setEditing(false);
      showToast("Photo updated successfully!", "success");
    } catch (err) {
      console.error("Update error:", err);
      showToast(err.message || "Failed to update photo", "error");
      setTitle(photo.title);
      setDescription(photo.description);
      setPreviewUrl(photo.url);
      setFile(null);
    }
  };

  // Delete photo handler
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this photo?")) return;
    try {
      await onDelete(photo.id);
      showToast("Photo deleted successfully!", "success");
    } catch (err) {
      console.error("Delete error:", err);
      showToast(err.message || "Failed to delete photo", "error");
    }
  };

  const handleCancel = () => {
    setTitle(photo.title);
    setDescription(photo.description);
    setFile(null);
    setPreviewUrl(photo.url);
    setEditing(false);
  };

  const handleOpenDetail = () => {
    if (!editing) window.open(`/photos/${photo.id}`, "_self");
  };

  return (
    <div
      onClick={handleOpenDetail}
      className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all flex ${
        viewType === "list" ? "flex-row gap-4" : "flex-col"
      } ${!editing ? "cursor-pointer" : ""}`}
    >
      <div>
        <img
          key={imageKey}
          src={previewUrl}
          alt={title}
          className={viewType === "list" ? "w-48 h-48 object-cover" : "w-full h-64 object-cover"}
          onError={(e) => {
            console.error("Image load error:", e);
            e.target.src = "/placeholder.jpg";
          }}
        />
      </div>

      <div className="p-6 flex-1">
        {!editing ? (
          <>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-600 mb-4">@{photo.author_username || photo.author_name}</p>

            {isOwner && (
              <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                <Button onClick={() => setEditing(true)} variant="secondary" className="flex items-center gap-2">
                  <Edit2 className="w-4 h-4" /> Edit
                </Button>
                <Button onClick={handleDelete} variant="danger" className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4" /> Delete
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-3">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} className="text-sm" />
            {file && <p className="text-sm text-gray-600">New image selected: {file.name}</p>}
            <div className="flex gap-2">
              <Button onClick={handleUpdate} variant="success">Save Changes</Button>
              <Button onClick={handleCancel} variant="secondary">Cancel</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

export default PhotoCard;
