import React, { useState, useMemo } from 'react';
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
  Search, 
  ChevronRight, 
  ChevronLeft,
  Building2,
  CheckCircle2,
  Filter,
  Layers,
  ArrowLeft
} from 'lucide-react';
import { BlogPost, INITIAL_BLOG_POSTS, BlogPostPhoto } from '../data/blogData';
import { BusinessListing } from '../types/directory';

interface BlogPageProps {
  onNavigateHome?: () => void;
  onSelectCategory?: (categoryId: string) => void;
  onSelectBusiness?: (listingId: string) => void;
  listings?: BusinessListing[];
}

export const BlogPage: React.FC<BlogPageProps> = ({
  onNavigateHome,
  onSelectCategory,
  onSelectBusiness,
  listings = [],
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

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  // Photo Lightbox State
  const [activePhotoModal, setActivePhotoModal] = useState<{
    post: BlogPost;
    photoIndex: number;
  } | null>(null);

  // Create Story Modal
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    categoryId: 'it-tech',
    categoryName: 'IT Companies',
    excerpt: '',
    content: '',
    coverPhoto: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    galleryPhoto1: '',
    galleryPhoto2: '',
    readTime: '5 min read',
    authorName: 'Kathmandu Contributor',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Category redirection
  const handleCategoryRedirect = (catId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
  };

  // Filtered posts
  const filteredPosts = useMemo(() => {
    return posts.filter(p => {
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchNepali = p.nepaliTitle?.toLowerCase().includes(q);
        const matchCat = p.categoryName.toLowerCase().includes(q);
        const matchExcerpt = p.excerpt.toLowerCase().includes(q);
        if (!matchTitle && !matchNepali && !matchCat && !matchExcerpt) {
          return false;
        }
      }
      return true;
    });
  }, [posts, selectedCategory, searchQuery]);

  // Related directory listings for active article
  const relatedListings = useMemo(() => {
    if (!activeArticle) return [];
    return listings.filter(l => {
      const c = (l.category || '').toLowerCase();
      const matchCatId = activeArticle.categoryId.toLowerCase();
      return c.includes(matchCatId) || c.includes(activeArticle.categoryName.toLowerCase());
    }).slice(0, 3);
  }, [activeArticle, listings]);

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim()) return;

    const photos: BlogPostPhoto[] = [
      {
        url: newPost.coverPhoto,
        caption: `${newPost.title} - Cover Photo`,
        location: 'Nepal',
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
      excerpt: newPost.excerpt.trim() || 'A fresh community insight into Nepal’s industry landscape.',
      content: newPost.content.trim() || newPost.excerpt.trim(),
      author: {
        name: newPost.authorName.trim(),
        role: 'Verified Contributor',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
      publishedAt: new Date().toISOString().split('T')[0],
      readTime: newPost.readTime,
      coverPhoto: newPost.coverPhoto,
      photos,
      tags: [newPost.categoryName, 'Nepal Business', 'Community Story'],
      likes: 18,
      views: 95,
    };

    const updated = [created, ...posts];
    setPosts(updated);
    try {
      localStorage.setItem('clickslibrary_blogs', JSON.stringify(updated));
    } catch {
      // ignore
    }

    setIsCreateModalOpen(false);
    showToast('Your story with photo feature has been published!');
  };

  const categoriesList = [
    { id: 'all', name: 'All Categories' },
    { id: 'it-tech', name: 'IT Companies' },
    { id: 'hospitality', name: 'Hotels & Stays' },
    { id: 'restaurants', name: 'Restaurants' },
    { id: 'healthcare', name: 'Hospitals & Clinics' },
    { id: 'education', name: 'Education' },
    { id: 'travel', name: 'Travel Agencies' },
    { id: 'retail', name: 'Shops & Retail' },
  ];

  return (
    <div className="min-h-screen bg-slate-950/40 text-slate-100 pb-20 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-slate-950/60 backdrop-blur-md text-white py-12 sm:py-16 relative overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(30,96,242,0.2),transparent_60%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 text-cyan-300 border border-cyan-800/60 text-xs font-semibold mb-3">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                <span>नेपाल व्यापार तथा संस्कृति जर्नल • Clicks Library Journal</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Business Stories & Photo Essays
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                Field photography, technology advances, hospitality trends, and enterprise interviews across Nepal. Click any category badge to instantly explore verified companies in the directory!
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Write Story with Photos</span>
              </button>
            </div>
          </div>

          {/* Quick Category Filter Bar */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* If viewing a single full article */}
        {activeArticle ? (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in">
            {/* Back button & Category Redirect Banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <button
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Articles</span>
              </button>

              {/* Category Link Button */}
              <button
                onClick={(e) => handleCategoryRedirect(activeArticle.categoryId, e)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 text-[#1e60f2] hover:bg-[#1e60f2] hover:text-white font-extrabold text-xs transition-all border border-blue-200 shadow-xs cursor-pointer"
                title={`Explore ${activeArticle.categoryName} in Nepal Directory`}
              >
                <span>Explore all {activeArticle.categoryName} in Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Article Header */}
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <span>{activeArticle.publishedAt}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
                <span>•</span>
                <span className="font-bold text-blue-600">{activeArticle.categoryName}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] leading-tight">
                {activeArticle.title}
              </h1>
              {activeArticle.nepaliTitle && (
                <p className="text-lg text-slate-600 font-sans mt-2">
                  {activeArticle.nepaliTitle}
                </p>
              )}
            </div>

            {/* Featured Hero Photo */}
            <div className="relative aspect-16/9 rounded-3xl overflow-hidden shadow-lg bg-slate-900 group">
              <img
                src={activeArticle.coverPhoto}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActivePhotoModal({ post: activeArticle, photoIndex: 0 })}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-black/70 backdrop-blur-md text-white text-xs font-bold border border-white/20 hover:bg-black transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4 text-blue-400" />
                <span>View Full Photo Gallery ({activeArticle.photos.length} Photos)</span>
              </button>
            </div>

            {/* Author Byline */}
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <img
                src={activeArticle.author.avatar}
                alt={activeArticle.author.name}
                className="w-12 h-12 rounded-full object-cover border border-slate-200"
              />
              <div>
                <div className="text-sm font-extrabold text-slate-900">{activeArticle.author.name}</div>
                <div className="text-xs text-slate-500">{activeArticle.author.role} • Clicks Library Contributor</div>
              </div>
            </div>

            {/* Photo Feature Gallery Grid inside Article */}
            {activeArticle.photos.length > 1 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-blue-600" />
                    <span>Story Photo Gallery ({activeArticle.photos.length} Photos)</span>
                  </h3>
                  <span className="text-xs text-slate-500">Tap any photo to view full resolution</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {activeArticle.photos.map((photo, pIdx) => (
                    <div
                      key={pIdx}
                      onClick={() => setActivePhotoModal({ post: activeArticle, photoIndex: pIdx })}
                      className="group relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer shadow-xs hover:shadow-md transition-all"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                        <span className="text-[11px] text-white font-medium line-clamp-1">{photo.caption}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Article Content Markdown/Sections */}
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base space-y-4 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xs">
              {activeArticle.content.split('\n\n').map((para, idx) => {
                if (para.startsWith('### ')) {
                  return (
                    <h3 key={idx} className="text-xl font-bold text-slate-900 mt-6 mb-2 font-['Outfit']">
                      {para.replace('### ', '')}
                    </h3>
                  );
                }
                if (para.startsWith('- ')) {
                  const items = para.split('\n- ');
                  return (
                    <ul key={idx} className="list-disc pl-5 space-y-1.5 my-3">
                      {items.map((it, i) => (
                        <li key={i} className="text-slate-700">
                          {it.replace('- ', '')}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return <p key={idx}>{para}</p>;
              })}
            </div>

            {/* Related Verified Directory Listings in this Category */}
            {relatedListings.length > 0 && (
              <div className="bg-brand-teal/10 border border-brand-teal/30 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-brand-orange" />
                    <h3 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                      Verified {activeArticle.categoryName} in Nepal
                    </h3>
                  </div>
                  <button
                    onClick={(e) => handleCategoryRedirect(activeArticle.categoryId, e)}
                    className="text-xs font-bold text-brand-orange hover:text-brand-orange-hover hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>View all directory listings</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedListings.map(listing => (
                    <div
                      key={listing.id}
                      onClick={() => onSelectBusiness && onSelectBusiness(listing.id)}
                      className="bg-white rounded-2xl p-4 border border-blue-100 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="text-xs font-bold text-slate-900 group-hover:text-[#1e60f2] line-clamp-1">
                        {listing.name}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                        📍 {listing.address || listing.city}
                      </div>
                      <div className="mt-2 text-[11px] font-bold text-[#1e60f2] flex items-center gap-1">
                        <span>Check Profile</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Grid View of all Blog Articles */
          <div className="space-y-8">
            {/* Search and Counts Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles by topic, city..."
                  className="w-full bg-slate-900/80 border border-slate-700/80 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-hidden focus:border-cyan-400 shadow-inner"
                />
              </div>

              <div className="text-xs text-slate-400 font-semibold self-start sm:self-auto">
                Showing {filteredPosts.length} business stories & photo essays
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setActiveArticle(post)}
                  className="group bg-slate-900/80 hover:bg-slate-850/95 backdrop-blur-xl rounded-3xl border border-slate-800/80 hover:border-cyan-500/50 overflow-hidden shadow-xl hover:shadow-cyan-950/30 transition-all duration-300 flex flex-col justify-between cursor-pointer text-white"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-16/10 overflow-hidden bg-slate-800">
                    <img
                      src={post.coverPhoto}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

                    {/* Photo Feature Trigger */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePhotoModal({ post, photoIndex: 0 });
                      }}
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold border border-white/20 hover:bg-slate-900 transition-all cursor-pointer"
                      title="View gallery"
                    >
                      <Camera className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{post.photos.length} Photos</span>
                    </button>

                    {/* Category Tag (Redirects to Directory Category!) */}
                    <button
                      onClick={(e) => handleCategoryRedirect(post.categoryId, e)}
                      title={`Go to ${post.categoryName} category directory`}
                      className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-sm text-cyan-300 hover:bg-cyan-600 hover:text-white text-[11px] font-extrabold shadow-md transition-all cursor-pointer border border-cyan-800/60 flex items-center gap-1"
                    >
                      <span>{post.categoryName}</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Text Container */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                        <span>{post.publishedAt}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-cyan-400" />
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

                      <button
                        onClick={(e) => handleCategoryRedirect(post.categoryId, e)}
                        className="text-[11px] font-bold text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>{post.categoryName}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FULLSCREEN PHOTO LIGHTBOX MODAL */}
      {activePhotoModal && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-4 border-b border-slate-800 text-white">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold truncate max-w-md">
                  {activePhotoModal.post.title} • {activePhotoModal.photoIndex + 1} of {activePhotoModal.post.photos.length}
                </span>
              </div>
              <button
                onClick={() => setActivePhotoModal(null)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Lightbox Image View with Previous/Next Arrows */}
            <div className="relative flex-1 bg-black flex items-center justify-center p-2 min-h-[360px]">
              {activePhotoModal.photoIndex > 0 && (
                <button
                  onClick={() => setActivePhotoModal({
                    ...activePhotoModal,
                    photoIndex: activePhotoModal.photoIndex - 1
                  })}
                  className="absolute left-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer z-10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              <img
                src={activePhotoModal.post.photos[activePhotoModal.photoIndex]?.url}
                alt="Preview"
                className="max-h-[60vh] max-w-full object-contain rounded-xl"
              />

              {activePhotoModal.photoIndex < activePhotoModal.post.photos.length - 1 && (
                <button
                  onClick={() => setActivePhotoModal({
                    ...activePhotoModal,
                    photoIndex: activePhotoModal.photoIndex + 1
                  })}
                  className="absolute right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer z-10"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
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

      {/* CREATE STORY MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 rounded-xl bg-blue-50 text-[#1e60f2]">
                <Camera className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
                  Write Business Story with Photo Feature
                </h3>
                <p className="text-xs text-slate-500">
                  Publish a field photo essay linked directly to a directory category.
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
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gallery Photo 3 (Optional)</label>
                  <input
                    type="url"
                    value={newPost.galleryPhoto2}
                    onChange={(e) => setNewPost({ ...newPost, galleryPhoto2: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Short Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  value={newPost.excerpt}
                  onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                  placeholder="One sentence summary for listing cards..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Story Content & Article Body</label>
                <textarea
                  rows={4}
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  placeholder="Write the full story narrative..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  Publish Story
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
