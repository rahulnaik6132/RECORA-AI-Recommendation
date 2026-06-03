import React, { useState, useEffect, useRef } from "react";

/* ===== ENTERTAINMENT CATEGORIES ===== */
const CATEGORIES = [
  { key: "all", label: "All", icon: "\u{2728}" },
  { key: "song", label: "Song", icon: "\u{1F3B5}" },
  { key: "game", label: "Gaming", icon: "\u{1F3AE}" },
  { key: "shortform", label: "Short Form", icon: "\u{1F4F1}" },
  { key: "joke", label: "Joke / Meme", icon: "\u{1F602}" },
  { key: "dance", label: "Dance", icon: "\u{1F483}" },
  { key: "art", label: "Art / Creative", icon: "\u{1F3A8}" },
  { key: "vlog", label: "Vlog", icon: "\u{1F4F7}" },
  { key: "tutorial", label: "Tutorial", icon: "\u{1F4DA}" },
];

/* ===== POST CATEGORIES (without "all") ===== */
const POST_CATEGORIES = CATEGORIES.filter((c) => c.key !== "all");

/* ===== GET ADMIN SETTINGS ===== */
const getAdminSettings = () => {
  try {
    return (
      JSON.parse(localStorage.getItem("adminSettings")) || {
        allowAdult: false,
        allowAccident: false,
        enableEntertainment: true,
      }
    );
  } catch {
    return { enableEntertainment: true };
  }
};

/* ===== FORMAT DATE ===== */
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
};

const normalizePosts = (data) =>
  data.map((p) => ({
    ...p,
    id: p._id.toString(),
    likes: Number(p.likes || 0),
  }));

export default function Entertainment({ userName, userRole, isBlocked }) {
  const [posts, setPosts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  const [selectedPost, setSelectedPost] = useState(null);
  const adminSettings = getAdminSettings();

  /* ===== POST CREATION STATE ===== */
  const [showPostModal, setShowPostModal] = useState(false);
  const [postTitle, setPostTitle] = useState("");
  const [postDescription, setPostDescription] = useState("");
  const [postCategory, setPostCategory] = useState("");
  const [postMedia, setPostMedia] = useState(null);
  const [postMediaPreview, setPostMediaPreview] = useState(null);
  const [postMediaType, setPostMediaType] = useState(null);
  const [isPosting, setIsPosting] = useState(false);
  const [postSuccess, setPostSuccess] = useState(false);
  const fileInputRef = useRef(null);

  /* ===== EDIT/DELETE STATE ===== */
  const [editingPost, setEditingPost] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const isAdmin = userRole === "admin";

  const [likedUI, setLikedUI] = useState({});
  useEffect(() => {
    const map = {};
    posts.forEach((p) => {
      if (p.likedBy?.includes(userName)) {
        map[p.id] = true;
      }
    });
    setLikedUI(map);
  }, [posts, userName]);

  /* ===== LOAD POSTS FROM LOCALSTORAGE ===== */
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/posts");
        const data = await res.json();

        const formatted = data.map((p) => ({
          ...p,
          id: p._id.toString(), // ✅ normalized id
          likes: Number(p.likes || 0), // ✅ prevents NaN / -1
        }));

        setPosts(normalizePosts(data));
      } catch (err) {
        console.error("Failed to load posts", err);
      }
    };

    fetchPosts();
    // const interval = setInterval(fetchPosts, 30000);

    // return () => clearInterval(interval);
  }, []);

  /* ===== HANDLE LIKE ===== */
  const handleLike = async (postId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/posts/${postId}/like`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userName }), // 🔥 REQUIRED
        }
      );

      const updated = await res.json();

      setPosts((prev) =>
        prev.map((p) =>
          p.id === updated._id ? { ...updated, id: updated._id } : p
        )
      );
    } catch (err) {
      console.error("Like failed", err);
    }
  };
  useEffect(() => {
    const map = {};
    posts.forEach((p) => {
      if (p.likedBy?.includes(userName)) {
        map[p.id] = true;
      }
    });
    setLikedUI(map);
  }, [posts, userName]);

  useEffect(() => {
    console.log("POSTS STATE:", posts);
  }, [posts]);

  /* ===== CHECK IF POST IS LIKED ===== */

  /* ===== HANDLE FILE UPLOAD ===== */
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");

    if (!isVideo && !isImage) {
      alert("Please upload an image or video file");
      return;
    }

    const maxSize = isVideo ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxSize) {
      alert(`File too large. Max size: ${isVideo ? "50MB" : "10MB"}`);
      return;
    }

    setPostMedia(file);
    setPostMediaType(isVideo ? "video" : "image");

    const reader = new FileReader();
    reader.onloadend = () => setPostMediaPreview(reader.result);
    reader.readAsDataURL(file);
  };

  /* ===== CLEAR POST FORM ===== */
  const clearPostForm = () => {
    setPostTitle("");
    setPostDescription("");
    setPostCategory("");
    setPostMedia(null);
    setPostMediaPreview(null);
    setPostMediaType(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  /* ===== SUBMIT POST ===== */
  const handleSubmitPost = async () => {
    if (!postTitle.trim() || !postCategory || !postMedia) {
      alert("All required fields must be filled");
      return;
    }

    setIsPosting(true);

    const newPost = {
      title: postTitle.trim(),
      description: postDescription.trim(),
      category: postCategory,
      mediaUrl: postMediaPreview,
      mediaType: postMediaType,
      author: userName || "Anonymous",
      authorInitial: (userName || "A")[0].toUpperCase(),
    };

    try {
      await fetch("http://localhost:5000/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPost),
      });

      // re-fetch posts from backend
      const res = await fetch("http://localhost:5000/api/posts");
      const data = await res.json();
      setPosts(normalizePosts(data));

      setPostSuccess(true);
      clearPostForm();

      setTimeout(() => {
        setPostSuccess(false);
        setShowPostModal(false);
      }, 1500);
    } catch (err) {
      console.error("Post failed", err);
      alert("Failed to create post");
    } finally {
      setIsPosting(false);
    }
  };

  /* ===== START EDITING POST ===== */
  const startEditPost = (post) => {
    setEditingPost(post);
    setEditTitle(post.title);
    setEditDescription(post.description || "");
  };

  /* ===== SAVE EDITED POST ===== */
  const saveEditPost = async () => {
    if (!editTitle.trim()) {
      alert("Title cannot be empty");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/posts/${editingPost.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: editTitle.trim(),
            description: editDescription.trim(),
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      const updated = await res.json();

      // update UI
      const normalized = {
        ...updated,
        id: updated._id.toString(),
      };

      setPosts((prev) =>
        prev.map((p) =>
          p.id === updated._id ? normalizePosts([updated])[0] : p
        )
      );

      setEditingPost(null);
      setEditTitle("");
      setEditDescription("");
    } catch (err) {
      console.error(err);
      alert("Failed to update post");
    }
  };

  /* ===== DELETE POST ===== */
  const deletePost = async (postId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName,
          userRole,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.message);
        return;
      }

      setPosts((prev) => prev.filter((p) => p.id !== postId));
      setShowDeleteConfirm(null);
    } catch (err) {
      console.error(err);
    }
  };

  /* ===== CHECK IF USER OWNS POST ===== */
  const isOwnPost = (post) => {
    return post.author === userName || userRole === "admin";
  };

  /* ===== FILTER POSTS ===== */
  const searchTerm = searchText.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    // Get category info for this post
    const postCategory = CATEGORIES.find((c) => c.key === post.category);
    const categoryLabel = postCategory?.label?.toLowerCase() || "";
    const categoryKey = post.category?.toLowerCase() || "";

    // If searching, ignore the active category filter and search across all posts
    if (searchTerm) {
      return (
        post.title.toLowerCase().includes(searchTerm) ||
        (post.description &&
          post.description.toLowerCase().includes(searchTerm)) ||
        post.author.toLowerCase().includes(searchTerm) ||
        categoryLabel.includes(searchTerm) ||
        categoryKey.includes(searchTerm)
      );
    }

    // If not searching, use category filter
    const matchesCategory =
      activeCategory === "all" || post.category === activeCategory;
    return matchesCategory;
  });

  /* ===== CHECK IF ENTERTAINMENT IS ENABLED ===== */
  if (!adminSettings.enableEntertainment && !isAdmin) {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center">
        <div className="text-center glass-card p-8 max-w-md">
          <span className="text-6xl block mb-4">{"\u{1F6AB}"}</span>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Entertainment Disabled
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Entertainment section has been disabled by the administrator.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mesh transition-colors relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 right-20 w-64 h-64 bg-pink-500/15 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* ===== HEADER ===== */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 animate-fade-in-up">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-3xl">{"\u{1F3AC}"}</span>
              <span className="gradient-text">Entertainment</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Discover amazing content from our community
            </p>
          </div>

          {/* View Toggle & Search */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative z-20">
              <input
                id="entertainment-search"
                name="entertainment-search"
                type="text"
                placeholder="Search posts..."
                value={searchText}
                onChange={(e) => {
                  e.stopPropagation();
                  setSearchText(e.target.value);
                }}
                onKeyDown={(e) => e.stopPropagation()}
                className="pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-gray-800
                           border border-gray-200 dark:border-gray-700
                           focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                           outline-none text-gray-900 dark:text-white
                           placeholder-gray-500 w-48 md:w-64"
                style={{ WebkitAppearance: "none", appearance: "none" }}
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none select-none">
                {"\u{1F50D}"}
              </span>
              {searchText && (
                <button
                  onClick={() => setSearchText("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
                             hover:text-gray-600 dark:hover:text-gray-200 transition-colors z-10"
                  type="button"
                >
                  {"\u{2715}"}
                </button>
              )}
            </div>

            {/* View Toggle */}
            <div className="flex items-center bg-white/50 dark:bg-gray-800/50 rounded-xl p-1 border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-purple-500 text-white"
                    : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {"\u{25A6}"}
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-purple-500 text-white"
                    : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {"\u{2630}"}
              </button>
            </div>
          </div>
        </div>

        {/* ===== ADMIN: SHARE SOMETHING BAR ===== */}
        {isAdmin && (
          <div
            className="mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.05s" }}
          >
            <div className="glass-card p-5 hover:shadow-glow-lg transition-all duration-300">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600
                                flex items-center justify-center text-white font-bold text-lg"
                >
                  {(userName || "A")[0].toUpperCase()}
                </div>
                <button
                  onClick={() => setShowPostModal(true)}
                  className="flex-1 text-left px-5 py-3.5 rounded-2xl bg-gray-100 dark:bg-gray-800/50
                             text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700/50
                             transition-all duration-200 border border-transparent hover:border-purple-500/30"
                >
                  Share something amazing, {userName || "Admin"}...
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setShowPostModal(true);
                      setTimeout(() => fileInputRef.current?.click(), 100);
                    }}
                    className="p-3 rounded-xl glass-subtle hover:bg-green-500/10 hover:text-green-500
                               transition-all duration-200 group"
                    title="Upload Photo"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform inline-block">
                      {"\u{1F4F7}"}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setShowPostModal(true);
                      setTimeout(() => fileInputRef.current?.click(), 100);
                    }}
                    className="p-3 rounded-xl glass-subtle hover:bg-red-500/10 hover:text-red-500
                               transition-all duration-200 group"
                    title="Upload Video"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform inline-block">
                      {"\u{1F3AC}"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===== CATEGORY TABS ===== */}
        <div
          className="mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-200
                           flex items-center gap-2 ${
                             activeCategory === cat.key
                               ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-glow"
                               : "glass-subtle hover:bg-purple-500/10 text-gray-700 dark:text-gray-300"
                           }`}
              >
                <span>{cat.icon}</span>
                <span className="hidden sm:inline">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===== POSTS GRID/LIST ===== */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="text-6xl mb-4">
              {searchTerm ? "\u{1F50D}" : "\u{1F4ED}"}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {searchTerm ? `No results for "${searchTerm}"` : "No Posts Yet"}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              {searchTerm
                ? "Try different keywords or clear the search."
                : activeCategory !== "all"
                ? `No posts in ${
                    CATEGORIES.find((c) => c.key === activeCategory)?.label
                  } category yet.`
                : "Be the first to share something! Click the + button to create a post."}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchText("")}
                className="mt-4 px-6 py-2 rounded-xl bg-purple-500 text-white font-medium
                           hover:bg-purple-600 transition-colors"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div
            className={`animate-fade-in-up ${
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            {filteredPosts.map((post, index) => {
              const owner = isOwnPost(post);

              console.log("OWNER CHECK", {
                postAuthor: post.author,
                loggedInUser: userName,
                userRole,
                isOwner: owner,
              });

              return (
                <PostCard
                  key={post.id}
                  post={post}
                  viewMode={viewMode}
                  isLiked={post.likedBy?.includes(userName)}
                  index={index}
                  onLike={() => handleLike(post.id)}
                  onView={() => setSelectedPost(post)}
                  isOwner={owner}
                  onEdit={() => startEditPost(post)}
                  onDelete={() => setShowDeleteConfirm(post.id)}
                  liked={likedUI[post.id]} // ✅ PASS HERE
                />
              );
            })}
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          {searchTerm ? (
            <span>
              Found {filteredPosts.length} results for "{searchTerm}"
            </span>
          ) : (
            <span>
              Showing {filteredPosts.length} of {posts.length} posts
            </span>
          )}
        </div>
      </div>

      {/* ===== POST DETAIL MODAL ===== */}
      {selectedPost && (
        <PostDetailModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onLike={() => handleLike(selectedPost.id)}
          isLiked={selectedPost.likedBy?.includes(userName)}
        />
      )}

      {/* ===== USER: FLOATING + BUTTON (hidden for blocked users) ===== */}
      {!isAdmin && !isBlocked && (
        <button
          onClick={() => setShowPostModal(true)}
          className="fixed bottom-8 right-8 w-16 h-16 rounded-full
                     bg-gradient-to-r from-purple-600 to-pink-600
                     text-white text-3xl font-bold shadow-2xl
                     hover:shadow-glow-purple hover:scale-110
                     active:scale-95 transition-all duration-300
                     flex items-center justify-center z-40
                     animate-bounce-slow"
          title="Create Post"
        >
          +
        </button>
      )}

      {/* ===== CREATE POST MODAL ===== */}
      {showPostModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4
                        bg-black/60 backdrop-blur-sm animate-fade-in"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl" />

            <div className="relative glass-card p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <span className="text-2xl">{"\u{270F}"}</span>
                  Create Post
                </h2>
                <button
                  onClick={() => {
                    setShowPostModal(false);
                    clearPostForm();
                  }}
                  className="w-10 h-10 rounded-full glass-subtle flex items-center justify-center
                             text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200
                             hover:bg-red-500/10 transition-all"
                >
                  {"\u{2715}"}
                </button>
              </div>

              {/* Success Message */}
              {postSuccess && (
                <div
                  className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20
                                text-green-600 dark:text-green-400 flex items-center gap-3 animate-fade-in"
                >
                  <span className="text-2xl">{"\u{2705}"}</span>
                  <span className="font-medium">
                    Post created successfully!
                  </span>
                </div>
              )}

              {/* User Info */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600
                                flex items-center justify-center text-white font-bold text-lg"
                >
                  {(userName || "U")[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {userName || "User"}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Posting to Entertainment
                  </p>
                </div>
              </div>

              {/* Title Input */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Give your post a title..."
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800/50
                             border border-gray-200 dark:border-gray-700
                             focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                             outline-none transition-all text-gray-900 dark:text-white
                             placeholder-gray-500"
                  maxLength={100}
                />
              </div>

              {/* Description */}
              <div className="mb-4">
                <textarea
                  placeholder="Write a description... (optional)"
                  value={postDescription}
                  onChange={(e) => setPostDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800/50
                             border border-gray-200 dark:border-gray-700
                             focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                             outline-none transition-all text-gray-900 dark:text-white
                             placeholder-gray-500 resize-none"
                  rows={3}
                  maxLength={500}
                />
              </div>

              {/* Category Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Select Category <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {POST_CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setPostCategory(cat.key)}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-1
                                ${
                                  postCategory === cat.key
                                    ? "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400"
                                    : "border-gray-200 dark:border-gray-700 hover:border-purple-500/50 hover:bg-gray-100 dark:hover:bg-gray-800/50"
                                }`}
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <span className="text-xs font-medium">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Media Upload */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Upload Image or Video <span className="text-red-500">*</span>
                </label>

                {!postMediaPreview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 dark:border-gray-600
                               rounded-2xl p-8 text-center cursor-pointer
                               hover:border-purple-500 hover:bg-purple-500/5 transition-all duration-200"
                  >
                    <div className="text-4xl mb-3">{"\u{1F4E4}"}</div>
                    <p className="text-gray-600 dark:text-gray-400 mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      Images (max 10MB) or Videos (max 50MB)
                    </p>
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                    {postMediaType === "image" ? (
                      <img
                        src={postMediaPreview}
                        alt="Preview"
                        className="w-full max-h-80 object-contain"
                      />
                    ) : (
                      <video
                        src={postMediaPreview}
                        controls
                        className="w-full max-h-80"
                      />
                    )}
                    <button
                      onClick={() => {
                        setPostMedia(null);
                        setPostMediaPreview(null);
                        setPostMediaType(null);
                        if (fileInputRef.current)
                          fileInputRef.current.value = "";
                      }}
                      className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60
                                 flex items-center justify-center text-white hover:bg-red-500
                                 transition-colors"
                    >
                      {"\u{2715}"}
                    </button>
                    <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-medium">
                      {postMediaType === "image"
                        ? "\u{1F4F7} Image"
                        : "\u{1F3AC} Video"}
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmitPost}
                disabled={
                  isPosting || !postTitle.trim() || !postCategory || !postMedia
                }
                className="w-full py-4 rounded-xl font-semibold text-white
                           bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600
                           hover:shadow-glow-purple transition-all duration-300
                           hover:-translate-y-0.5 active:translate-y-0
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
                           flex items-center justify-center gap-2"
              >
                {isPosting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Posting...
                  </>
                ) : (
                  <>
                    <span>{"\u{1F680}"}</span>
                    Share Post
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== EDIT POST MODAL ===== */}
      {editingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4
                        bg-black/60 backdrop-blur-sm animate-fade-in"
        >
          <div className="relative w-full max-w-lg animate-scale-in">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl" />

            <div className="relative glass-card p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <span className="text-2xl">{"\u{270F}"}</span>
                  Edit Post
                </h2>
                <button
                  onClick={() => {
                    setEditingPost(null);
                    setEditTitle("");
                    setEditDescription("");
                  }}
                  className="w-10 h-10 rounded-full glass-subtle flex items-center justify-center
                             text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200
                             hover:bg-red-500/10 transition-all"
                >
                  {"\u{2715}"}
                </button>
              </div>

              {/* Title Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800/50
                             border border-gray-200 dark:border-gray-700
                             focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                             outline-none transition-all text-gray-900 dark:text-white"
                  maxLength={100}
                />
              </div>

              {/* Description Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800/50
                             border border-gray-200 dark:border-gray-700
                             focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                             outline-none transition-all text-gray-900 dark:text-white resize-none"
                  rows={3}
                  maxLength={500}
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setEditingPost(null);
                    setEditTitle("");
                    setEditDescription("");
                  }}
                  className="flex-1 py-3 rounded-xl font-semibold
                             bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300
                             hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEditPost}
                  className="flex-1 py-3 rounded-xl font-semibold text-white
                             bg-gradient-to-r from-blue-600 to-purple-600
                             hover:shadow-glow-lg transition-all duration-300
                             flex items-center justify-center gap-2"
                >
                  <span>{"\u{2714}"}</span>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== DELETE CONFIRMATION MODAL ===== */}
      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4
                        bg-black/60 backdrop-blur-sm animate-fade-in"
        >
          <div className="relative w-full max-w-md animate-scale-in">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 blur-3xl" />

            <div className="relative glass-card p-6 text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10
                              flex items-center justify-center text-4xl"
              >
                {"\u{1F5D1}"}
              </div>

              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Delete Post?
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                This action cannot be undone. Are you sure you want to delete
                this post?
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 py-3 rounded-xl font-semibold
                             bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300
                             hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => deletePost(showDeleteConfirm)}
                  className="flex-1 py-3 rounded-xl font-semibold text-white
                             bg-gradient-to-r from-red-600 to-orange-600
                             hover:shadow-glow transition-all duration-300
                             flex items-center justify-center gap-2"
                >
                  <span>{"\u{1F5D1}"}</span>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== POST CARD COMPONENT ===== */
function PostCard({
  post,
  viewMode,
  index,
  onLike,
  onView,
  isOwner,
  onEdit,
  onDelete,
  liked, // ✅ ADD
}) {
  const categoryInfo =
    CATEGORIES.find((c) => c.key === post.category) || CATEGORIES[0];
  const [showMenu, setShowMenu] = useState(false);

  if (viewMode === "list") {
    return (
      <div
        className="glass-card p-4 hover:shadow-glow-lg transition-all duration-300
                   animate-fade-in-up flex gap-4"
        style={{ animationDelay: `${index * 0.05}s` }}
      >
        {/* Media Preview */}
        <div
          className="w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 cursor-pointer"
          onClick={onView}
        >
          {post.mediaType === "image" ? (
            <img
              src={post.mediaUrl}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full">
              <video
                src={post.mediaUrl}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <span className="text-3xl text-white">{"\u{25B6}"}</span>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3
              className="font-bold text-gray-900 dark:text-white line-clamp-1 cursor-pointer
                         hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              onClick={onView}
            >
              {post.title}
            </h3>
            <div className="flex items-center gap-2">
              <span
                className="flex-shrink-0 px-2 py-1 text-xs font-medium rounded-full
                             bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center gap-1"
              >
                {categoryInfo.icon} {categoryInfo.label}
              </span>
              {/* Owner Menu */}
              {isOwner && (
                <div className="relative">
                  <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    {"\u{22EE}"}
                  </button>
                  {showMenu && (
                    <div className="absolute right-0 top-full mt-1 w-32 glass-card p-1 shadow-xl z-20 animate-fade-in">
                      <button
                        onClick={() => {
                          onEdit();
                          setShowMenu(false);
                        }}
                        className="w-full px-3 py-2 text-left text-sm rounded-lg
                                   hover:bg-blue-500/10 text-gray-700 dark:text-gray-300
                                   flex items-center gap-2"
                      >
                        {"\u{270F}"} Edit
                      </button>
                      <button
                        onClick={() => {
                          onDelete();
                          setShowMenu(false);
                        }}
                        className="w-full px-3 py-2 text-left text-sm rounded-lg
                                   hover:bg-red-500/10 text-red-600 dark:text-red-400
                                   flex items-center gap-2"
                      >
                        {"\u{1F5D1}"} Delete
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {post.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
              {post.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500
                              flex items-center justify-center text-white text-xs font-bold"
              >
                {post.authorInitial}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {post.author}
              </span>
              <span className="text-gray-400 dark:text-gray-500">•</span>
              <span className="text-sm text-gray-500 dark:text-gray-500">
                {formatDate(post.createdAt)}
              </span>
            </div>

            <button
              onClick={!liked ? onLike : undefined}
              disabled={liked}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full
    ${
      liked
        ? "bg-red-500/10 text-red-500 cursor-not-allowed"
        : "hover:bg-red-500/10 text-gray-500 hover:text-red-500"
    }`}
            >
              <span>{liked ? "❤️" : "🤍"}</span>
              <span className="font-semibold">{post.likes}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div
      className="glass-card overflow-hidden hover:shadow-glow-lg transition-all duration-500
                 hover:-translate-y-2 animate-fade-in-up group"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Category Badge */}
      <div
        className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full glass text-xs font-bold
                      flex items-center gap-1.5 text-white"
      >
        {categoryInfo.icon} {categoryInfo.label}
      </div>

      {/* Owner Menu (Grid) */}
      {isOwner && (
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="w-8 h-8 rounded-full glass flex items-center justify-center
                       text-white hover:bg-white/20 transition-colors"
          >
            {"\u{22EE}"}
          </button>
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 w-32 glass-card p-1 shadow-xl animate-fade-in">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit();
                  setShowMenu(false);
                }}
                className="w-full px-3 py-2 text-left text-sm rounded-lg
                           hover:bg-blue-500/10 text-gray-700 dark:text-gray-300
                           flex items-center gap-2"
              >
                {"\u{270F}"} Edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                  setShowMenu(false);
                }}
                className="w-full px-3 py-2 text-left text-sm rounded-lg
                           hover:bg-red-500/10 text-red-600 dark:text-red-400
                           flex items-center gap-2"
              >
                {"\u{1F5D1}"} Delete
              </button>
            </div>
          )}
        </div>
      )}

      {/* Media */}
      <div
        className="relative aspect-square cursor-pointer overflow-hidden"
        onClick={onView}
      >
        {post.mediaType === "image" ? (
          <img
            src={post.mediaUrl}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="relative w-full h-full bg-gray-900">
            <video src={post.mediaUrl} className="w-full h-full object-cover" />
            <div
              className="absolute inset-0 flex items-center justify-center bg-black/40
                            group-hover:bg-black/30 transition-colors"
            >
              <div
                className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center
                              group-hover:scale-110 transition-transform"
              >
                <span className="text-4xl text-white ml-1">{"\u{25B6}"}</span>
              </div>
            </div>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-bold text-white line-clamp-2 text-lg drop-shadow-lg">
            {post.title}
          </h3>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500
                            flex items-center justify-center text-white text-sm font-bold"
            >
              {post.authorInitial}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {post.author}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {formatDate(post.createdAt)}
              </p>
            </div>
          </div>

          <button
            onClick={onLike}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 
              ${
                liked
                  ? "bg-red-500/10 text-red-500"
                  : "hover:bg-red-500/10 text-gray-500 hover:text-red-500"
              }`}
          >
            <span className="text-lg">{liked ? "❤️" : "🤍"}</span>
            <span className="font-semibold">{post.likes}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===== POST DETAIL MODAL ===== */
function PostDetailModal({ post, onClose, onLike, isLiked }) {
  const categoryInfo =
    CATEGORIES.find((c) => c.key === post.category) || CATEGORIES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl
                   bg-white dark:bg-gray-900 shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            console.log("CLOSE CLICKED");
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50
                     flex items-center justify-center text-white hover:bg-black/70
                     transition-colors"
        >
          {"\u{2715}"}
        </button>

        <div className="flex flex-col md:flex-row max-h-[90vh]">
          {/* Media Section */}
          <div className="md:w-2/3 bg-black flex items-center justify-center">
            {post.mediaType === "image" ? (
              <img
                src={post.mediaUrl}
                alt={post.title}
                className="max-w-full max-h-[60vh] md:max-h-[90vh] object-contain"
              />
            ) : (
              <video
                src={post.mediaUrl}
                controls
                autoPlay
                className="max-w-full max-h-[60vh] md:max-h-[90vh]"
              />
            )}
          </div>

          {/* Details Section */}
          <div className="md:w-1/3 p-6 overflow-y-auto">
            {/* Author Info */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500
                              flex items-center justify-center text-white font-bold text-lg"
              >
                {post.authorInitial}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {post.author}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(post.createdAt)}
                </p>
              </div>
            </div>

            {/* Category */}
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                           bg-purple-500/10 text-purple-600 dark:text-purple-400 mb-4"
            >
              {categoryInfo.icon} {categoryInfo.label}
            </span>

            {/* Title */}
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              {post.title}
            </h2>

            {/* Description */}
            {post.description && (
              <p className="text-gray-600 dark:text-gray-400 mb-6 whitespace-pre-wrap">
                {post.description}
              </p>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={onLike}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl
    font-semibold transition-all duration-200 ${
      isLiked
        ? "bg-red-500 text-white"
        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-red-500/10 hover:text-red-500"
    }`}
              >
                <span className="text-xl">{isLiked ? "❤️" : "🤍"}</span>
                <span>{post.likes} Likes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
