import React, { useState } from "react";
import "./BlogsPage.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const blogs = [
    {
      id: 1,
      title: "10 Essential Tips for Buying a Used Car in India",
      excerpt:
        "From checking documents to test drives, here are the most important things to consider before purchasing a pre-owned vehicle.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=Buying+Tips",
      author: "Ramesh Kulkarni",
      authorAvatar: "👨",
      date: "Dec 15, 2024",
      readTime: "8 min read",
      category: "buying-tips",
      views: "15.2K",
      likes: 342,
    },
    {
      id: 2,
      title: "Top 5 Most Reliable Used Cars Under ₹10 Lakh",
      excerpt:
        "Looking for a reliable pre-owned car without breaking the bank? Check out our top picks that offer great value for money.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=Budget+Cars",
      author: "Priya Sharma",
      authorAvatar: "👩",
      date: "Dec 12, 2024",
      readTime: "6 min read",
      category: "reviews",
      views: "23.7K",
      likes: 567,
    },
    {
      id: 3,
      title: "Understanding RC Transfer: Step by Step Guide",
      excerpt:
        "Complete guide to transfer vehicle ownership. Learn about required documents, fees, and online process.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=RC+Transfer",
      author: "Amit Singh",
      authorAvatar: "👨‍💼",
      date: "Dec 10, 2024",
      readTime: "5 min read",
      category: "guides",
      views: "9.8K",
      likes: 198,
    },
    {
      id: 4,
      title: "EV vs Petrol vs Diesel: Which Used Car Should You Buy?",
      excerpt:
        "Comparing running costs, maintenance, and resale value of electric, petrol, and diesel used cars.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=EV+Comparison",
      author: "Neha Gupta",
      authorAvatar: "👩‍🎓",
      date: "Dec 8, 2024",
      readTime: "10 min read",
      category: "comparisons",
      views: "31.5K",
      likes: 892,
    },
    {
      id: 5,
      title: "How to Spot a Flood-Damaged Used Car",
      excerpt:
        "Essential inspection tips to avoid buying water-damaged vehicles. Warning signs and red flags to watch out for.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=Flood+Damage",
      author: "Vikram Patel",
      authorAvatar: "👨‍🔧",
      date: "Dec 5, 2024",
      readTime: "7 min read",
      category: "buying-tips",
      views: "12.4K",
      likes: 278,
    },
    {
      id: 6,
      title: "Best SUVs to Buy Used in 2024-2025",
      excerpt:
        "From compact to full-size SUVs, here are the best pre-owned SUV options available right now.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=Best+SUVs",
      author: "Ramesh Kulkarni",
      authorAvatar: "👨",
      date: "Dec 3, 2024",
      readTime: "9 min read",
      category: "reviews",
      views: "18.9K",
      likes: 445,
    },
    {
      id: 7,
      title: "Used Car Loan Guide: Interest Rates & Eligibility",
      excerpt:
        "Everything you need to know about financing your pre-owned car purchase. Compare bank offers and save money.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=Car+Loan",
      author: "Priya Sharma",
      authorAvatar: "👩",
      date: "Nov 28, 2024",
      readTime: "6 min read",
      category: "guides",
      views: "14.3K",
      likes: 312,
    },
    {
      id: 8,
      title: "Maruti Suzuki Swift vs Hyundai i20: Used Comparison",
      excerpt:
        "Which premium hatchback offers better value in the used market? Detailed comparison of both popular models.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=Swift+vs+i20",
      author: "Amit Singh",
      authorAvatar: "👨‍💼",
      date: "Nov 25, 2024",
      readTime: "8 min read",
      category: "comparisons",
      views: "27.1K",
      likes: 634,
    },
    {
      id: 9,
      title: "Essential Documents to Check Before Buying Used Car",
      excerpt:
        "Don't miss these crucial documents when purchasing a pre-owned vehicle. Complete checklist inside.",
      image: "https://placehold.co/600x400/f5f5f5/999?text=Documents",
      author: "Neha Gupta",
      authorAvatar: "👩‍🎓",
      date: "Nov 22, 2024",
      readTime: "5 min read",
      category: "buying-tips",
      views: "11.2K",
      likes: 234,
    },
  ];

  const categories = [
    { id: "all", name: "All Posts", icon: "📰", count: blogs.length },
    {
      id: "buying-tips",
      name: "Buying Tips",
      icon: "💡",
      count: blogs.filter((b) => b.category === "buying-tips").length,
    },
    {
      id: "reviews",
      name: "Car Reviews",
      icon: "⭐",
      count: blogs.filter((b) => b.category === "reviews").length,
    },
    {
      id: "guides",
      name: "Guides",
      icon: "📚",
      count: blogs.filter((b) => b.category === "guides").length,
    },
    {
      id: "comparisons",
      name: "Comparisons",
      icon: "🔄",
      count: blogs.filter((b) => b.category === "comparisons").length,
    },
  ];

  const filteredBlogs =
    activeCategory === "all"
      ? blogs
      : blogs.filter((blog) => blog.category === activeCategory);

  const featuredBlog = blogs[0];

  return (
    <>
      <Header />
      <div className="blogs-page">
        <div className="blogs-header">
          <div className="header-overlay"></div>
          <div className="header-content">
            <h1>Car Blog & Articles</h1>
            <p>
              Expert advice, buying guides, and latest updates from the
              automotive world
            </p>
            <div className="header-stats">
              <span>📖 120+ Articles</span>
              <span>👥 50K+ Readers</span>
              <span>✍️ Expert Authors</span>
            </div>
          </div>
        </div>

        <div className="blogs-container">
          <div className="featured-section">
            <div className="featured-card">
              <div className="featured-image">
                <img src={featuredBlog.image} alt={featuredBlog.title} />
                <span className="featured-label">Featured</span>
              </div>
              <div className="featured-content">
                <div className="featured-category">
                  {featuredBlog.category.replace("-", " ").toUpperCase()}
                </div>
                <h2>{featuredBlog.title}</h2>
                <p>{featuredBlog.excerpt}</p>
                <div className="featured-meta">
                  <span>👤 {featuredBlog.author}</span>
                  <span>📅 {featuredBlog.date}</span>
                  <span>⏱️ {featuredBlog.readTime}</span>
                </div>
                <button className="read-more-btn">Read Full Article →</button>
              </div>
            </div>
          </div>

          <div className="categories-bar">
            <div className="categories-scroll">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-btn ${
                    activeCategory === cat.id ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="cat-count">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="blogs-grid">
            {filteredBlogs.map((blog) => (
              <div className="blog-card" key={blog.id}>
                <div className="blog-image">
                  <img src={blog.image} alt={blog.title} />
                  <div className="blog-category">
                    {blog.category.replace("-", " ")}
                  </div>
                </div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="author">
                      <span className="author-avatar">{blog.authorAvatar}</span>
                      {blog.author}
                    </span>
                    <span className="date">{blog.date}</span>
                  </div>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                  <div className="blog-footer">
                    <div className="blog-stats">
                      <span>👁️ {blog.views}</span>
                      <span>❤️ {blog.likes}</span>
                      <span>⏱️ {blog.readTime}</span>
                    </div>
                    <button className="read-link">Read More →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="no-results">
              <span>📭</span>
              <h3>No articles found</h3>
              <p>Try selecting a different category</p>
            </div>
          )}

          <div className="newsletter-section">
            <div className="newsletter-card">
              <div className="newsletter-icon">📧</div>
              <h3>Subscribe to Our Newsletter</h3>
              <p>
                Get the latest car buying tips and reviews straight to your
                inbox
              </p>
              <div className="newsletter-form">
                <input type="email" placeholder="Enter your email address" />
                <button>Subscribe</button>
              </div>
              <div className="newsletter-note">
                No spam. Unsubscribe anytime.
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default BlogsPage;
