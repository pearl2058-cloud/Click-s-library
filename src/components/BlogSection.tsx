import React, { useState } from 'react';
import { 
  Camera, 
  ArrowRight, 
  Clock, 
  Eye, 
  Heart, 
  Sparkles, 
  Plus, 
  X, 
  Share2, 
  ExternalLink, 
  Tag, 
  BookOpen, 
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { BlogPost, INITIAL_BLOG_POSTS, BlogPostPhoto } from '../data/blogData';

interface BlogSectionProps {
  onSelectCategory?: (categoryId: string) => void;
  onOpenArticle?: (post: BlogPost) => void;
  onNavigateToBlogPage?: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  onSelectCategory,
  onOpenArticle,
  onNavigateToBlogPage,
}) => {
  const [posts, setPosts] = useState<BlogPost[]>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_blogs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_BLOG_POSTS;
  });

  const [activePhotoModal, setActivePhotoModal] = useState<{
    post: BlogPost;
    photoIndex: number;
  } | null>(null);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    categoryId: 'it-tech',
    categoryName: 'IT Companies',
    excerpt: '',
    coverPhoto: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    galleryPhoto1: '',
    galleryPhoto2: '',
    readTime: '4 min read',
    authorName: 'Kathmandu Contributor',
  });

  const handleCategoryClick = (categoryId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim()) return;

    const photos: BlogPostPhoto[] = [
      {
        url: newPost.coverPhoto,
        caption: `${newPost.title} - Featured Cover`,
        location: 'Kathmandu, Nepal',
      },
    ];

    if (newPost.galleryPhoto1.trim()) {
      photos.push({
        url: newPost.galleryPhoto1.trim(),
        caption: 'Gallery Highlight 1',
        location: 'Nepal',
      });
    }
    if (newPost.galleryPhoto2.trim()) {
      photos.push({
        url: newPost.galleryPhoto2.trim(),
        caption: 'Gallery Highlight 2',
        location: 'Nepal',
      });
    }

    const created: BlogPost = {
      id: `post-${Date.now()}`,
      slug: newPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newPost.title.trim(),
      categoryId: newPost.categoryId,
      categoryName: newPost.categoryName,
      excerpt: newPost.excerpt.trim() || 'A new perspective on Nepal’s burgeoning business landscape.',
      content: newPost.excerpt.trim(),
      author: {
        name: newPost.authorName.trim(),
        role: 'Verified Contributor',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
      publishedAt: new Date().toISOString().split('T')[0],
      readTime: newPost.readTime,
      coverPhoto: newPost.coverPhoto,
      photos,
      tags: [newPost.categoryName, 'Nepal Business', 'Featured Story'],
      likes: 12,
      views: 140,
    };

    const updated = [created, ...posts];
    setPosts(updated);
    try {
      localStorage.setItem('clickslibrary_blogs', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setIsCreateModalOpen(false);
  };

  return (
    <section className="mt-16 bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-slate-800/80 shadow-2xl relative overflow-hidden text-white">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/15 text-brand-teal-light text-xs font-bold border border-brand-teal/30 mb-2.5">
            <BookOpen className="w-3.5 h-3.5 text-brand-teal-light" />
            <span>Clicks Library Journal • Business, Culture & Stories</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Nepal Business Stories & Photo Features
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Curated field photo essays, hospitality spotlights, and tech insights across the 7 provinces. Click any category tag to instantly filter verified directory listings!
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-800/90 border border-slate-700 hover:border-brand-teal text-slate-200 hover:text-brand-teal-light text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5 text-brand-teal-light" />
            <span>Add Story with Photos</span>
          </button>

          {onNavigateToBlogPage && (
            <button
              onClick={onNavigateToBlogPage}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand-orange to-brand-orange-hover hover:from-brand-orange-hover hover:to-brand-orange text-white text-xs font-bold transition-all shadow-md shadow-brand-orange/20 cursor-pointer"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Featured Blog Cards Grid with Photo Feature */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {posts.slice(0, 3).map((post) => (
          <article
            key={post.id}
            onClick={() => onOpenArticle ? onOpenArticle(post) : onNavigateToBlogPage && onNavigateToBlogPage()}
            className="group bg-slate-900 hover:bg-slate-850 rounded-3xl border border-slate-700/80 hover:border-brand-orange/60 overflow-hidden shadow-2xl hover:shadow-brand-orange/15 transition-all duration-300 flex flex-col justify-between cursor-pointer text-white"
          >
            {/* Top Image with Photo Count & Category Tag (Redirection) */}
            <div className="relative aspect-16/10 overflow-hidden bg-slate-800">
              <img
                src={post.coverPhoto}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-black/30" />

              {/* Photo Feature Badge */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhotoModal({ post, photoIndex: 0 });
                }}
                className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md text-white text-[11px] font-bold border border-white/20 hover:bg-slate-900 transition-all cursor-pointer"
                title="View photo gallery"
              >
                <Camera className="w-3.5 h-3.5 text-brand-teal-light" />
                <span>{post.photos.length} Photos</span>
              </button>

              {/* Category Link (Redirects to category directory!) */}
              <button
                onClick={(e) => handleCategoryClick(post.categoryId, e)}
                title={`Explore ${post.categoryName} category`}
                className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/95 backdrop-blur-sm text-brand-teal-light hover:bg-brand-teal hover:text-white text-[11px] font-extrabold shadow-md transition-all cursor-pointer border border-brand-teal/40 flex items-center gap-1"
              >
                <span>{post.categoryName}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between bg-slate-900/95">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2 font-medium">
                  <span>{post.publishedAt}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-brand-teal-light" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-white group-hover:text-brand-orange transition-colors leading-snug drop-shadow-xs">
                  {post.title}
                </h3>

                {post.nepaliTitle && (
                  <p className="text-xs sm:text-sm font-semibold text-brand-teal-light mt-1.5 leading-snug">
                    {post.nepaliTitle}
                  </p>
                )}

                <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              {/* Author & Category Redirection Action */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-7 h-7 rounded-full object-cover border border-slate-700"
                  />
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-200 leading-none">{post.author.name}</div>
                    <div className="text-[10px] text-slate-400 leading-none mt-0.5">{post.author.role}</div>
                  </div>
                </div>

                {/* Direct category explore trigger */}
                <button
                  onClick={(e) => handleCategoryClick(post.categoryId, e)}
                  className="text-[11px] font-bold text-brand-orange hover:text-brand-orange-light hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <span>In {post.categoryName}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* PHOTO LIGHTBOX MODAL */}
      {activePhotoModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-4 border-b border-slate-800 text-white">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold truncate max-w-md">
                  {activePhotoModal.post.title} • Photo {activePhotoModal.photoIndex + 1} of {activePhotoModal.post.photos.length}
                </span>
              </div>
              <button
                onClick={() => setActivePhotoModal(null)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photo Preview */}
            <div className="relative flex-1 bg-black flex items-center justify-center p-2 overflow-hidden min-h-[360px]">
              <img
                src={activePhotoModal.post.photos[activePhotoModal.photoIndex]?.url}
                alt="Gallery photo"
                className="max-h-[60vh] max-w-full object-contain rounded-xl"
              />
            </div>

            {/* Caption & Thumbnails */}
            <div className="p-4 bg-slate-900 border-t border-slate-800 text-white">
              <p className="text-xs text-slate-300">
                {activePhotoModal.post.photos[activePhotoModal.photoIndex]?.caption}
              </p>
              {activePhotoModal.post.photos[activePhotoModal.photoIndex]?.location && (
                <p className="text-[11px] text-blue-400 mt-0.5">
                  📍 {activePhotoModal.post.photos[activePhotoModal.photoIndex]?.location}
                </p>
              )}

              {/* Thumbnails */}
              <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
                {activePhotoModal.post.photos.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoModal({ ...activePhotoModal, photoIndex: idx })}
                    className={`w-14 h-10 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      idx === activePhotoModal.photoIndex ? 'border-blue-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={p.url} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD STORY WITH PHOTO MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 rounded-xl bg-blue-50 text-[#1e60f2]">
                <Camera className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
                  Add Story with Photo Feature
                </h3>
                <p className="text-xs text-slate-500">
                  Publish a community photo essay linked directly to a directory category.
                </p>
              </div>
            </div>

            <form onSubmit={handleAddPost} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Story Title *</label>
                <input
                  type="text"
                  required
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  placeholder="e.g. Kathmandu Heritage Rooftops: Artisan Dining & Viewpoints"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Directory Category *</label>
                  <select
                    value={newPost.categoryId}
                    onChange={(e) => {
                      const id = e.target.value;
                      const names: Record<string, string> = {
                        'it-tech': 'IT Companies',
                        'hospitality': 'Hotels & Stays',
                        'restaurants': 'Restaurants',
                        'healthcare': 'Hospitals & Clinics',
                        'education': 'Education',
                        'travel': 'Travel Agencies',
                        'retail': 'Shops & Retail',
                      };
                      setNewPost({ ...newPost, categoryId: id, categoryName: names[id] || 'General' });
                    }}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                  >
                    <option value="it-tech">IT Companies</option>
                    <option value="hospitality">Hotels & Stays</option>
                    <option value="restaurants">Restaurants</option>
                    <option value="healthcare">Hospitals & Clinics</option>
                    <option value="education">Education</option>
                    <option value="travel">Travel Agencies</option>
                    <option value="retail">Shops & Retail</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Author Name</label>
                  <input
                    type="text"
                    value={newPost.authorName}
                    onChange={(e) => setNewPost({ ...newPost, authorName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cover Photo URL *</label>
                <input
                  type="url"
                  required
                  value={newPost.coverPhoto}
                  onChange={(e) => setNewPost({ ...newPost, coverPhoto: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gallery Photo 2 (Optional)</label>
                  <input
                    type="url"
                    value={newPost.galleryPhoto1}
                    onChange={(e) => setNewPost({ ...newPost, galleryPhoto1: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gallery Photo 3 (Optional)</label>
                  <input
                    type="url"
                    value={newPost.galleryPhoto2}
                    onChange={(e) => setNewPost({ ...newPost, galleryPhoto2: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Story Summary / Excerpt</label>
                <textarea
                  rows={3}
                  value={newPost.excerpt}
                  onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                  placeholder="Write a brief overview of the story..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  Publish Story
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
