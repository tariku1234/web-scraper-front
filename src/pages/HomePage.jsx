import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGroups } from '../context/GroupsContext';
import { useAuth } from '../context/AuthContext';
import GroupCard from '../components/GroupCard';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaSearch, FaFilter, FaChartLine, FaBolt, FaRocket, FaUsers, FaStar } from 'react-icons/fa';

const HomePage = () => {
  const { groups, loading, fetchGroups, categories } = useGroups();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchGroups(1);
  }, [fetchGroups]);

  const featuredGroups = groups.slice(0, 6);
  const trendingCategories = categories.slice(0, 5);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover Business Opportunities on Telegram</h1>
          <p>Find, explore, and join thousands of business communities by category. Connect with professionals worldwide.</p>
          <div className="hero-actions">
            <Link to="/groups" className="btn btn-primary btn-lg">
              <FaRocket /> Explore Groups
            </Link>
            {!isAuthenticated && (
              <Link to="/register" className="btn btn-secondary btn-lg">
                <FaUsers /> Join Community
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <FaUsers className="stat-icon" />
              <div className="stat-content">
                <h3>10,000+</h3>
                <p>Active Groups</p>
              </div>
            </div>
            <div className="stat-item">
              <FaFilter className="stat-icon" />
              <div className="stat-content">
                <h3>{categories.length}+</h3>
                <p>Categories</p>
              </div>
            </div>
            <div className="stat-item">
              <FaStar className="stat-icon" />
              <div className="stat-content">
                <h3>50,000+</h3>
                <p>Monthly Visitors</p>
              </div>
            </div>
            <div className="stat-item">
              <FaBolt className="stat-icon" />
              <div className="stat-content">
                <h3>Real-time</h3>
                <p>Updates</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Our Platform?</h2>
            <p>Discover the best Telegram business groups with our powerful features</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <FaSearch className="feature-icon" />
              <h3>Smart Search</h3>
              <p>Find groups by keywords, category, or member count with advanced filtering options.</p>
            </div>
            <div className="feature-card">
              <FaFilter className="feature-icon" />
              <h3>Advanced Filtering</h3>
              <p>Filter groups by type, activity status, member count, and engagement metrics.</p>
            </div>
            <div className="feature-card">
              <FaChartLine className="feature-icon" />
              <h3>Analytics & Insights</h3>
              <p>View detailed statistics, growth trends, and engagement metrics for each group.</p>
            </div>
            <div className="feature-card">
              <FaBolt className="feature-icon" />
              <h3>Real-time Updates</h3>
              <p>Get fresh data from Telegram groups with our automated scraping system.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container">
        <div className="content-grid">
          <aside className="sidebar">
            <CategoryFilter />
            
            {/* Trending Categories */}
            <div className="trending-categories">
              <h3>Trending Categories</h3>
              <div className="trending-list">
                {trendingCategories.map((cat) => (
                  <Link 
                    key={cat._id || cat.id}
                    to={`/categories/${cat.slug}`}
                    className="trending-item"
                  >
                    <span className="trending-icon">{cat.icon || '📁'}</span>
                    <span className="trending-name">{cat.name}</span>
                    <span className="trending-arrow">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          <main className="main-content">
            {/* Featured Groups */}
            <div className="section-header">
              <h2>Featured Groups</h2>
              <Link to="/groups" className="view-all-link">
                View All Groups →
              </Link>
            </div>

            {loading ? (
              <div className="loading-container">
                <LoadingSpinner text="Loading featured groups..." />
              </div>
            ) : (
              <>
                {featuredGroups.length > 0 ? (
                  <div className="groups-grid">
                    {featuredGroups.map((group, index) => (
                      <GroupCard key={group._id || group.id} item={group} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="no-results">
                    <FaSearch className="no-results-icon" />
                    <h3>No groups found</h3>
                    <p>Try adjusting your search criteria or check back later.</p>
                  </div>
                )}

                {/* Quick Links */}
                <div className="quick-links">
                  <h3>Quick Navigation</h3>
                  <div className="links-grid">
                    <Link to="/groups?type=group" className="link-card">
                      <div className="link-icon">👥</div>
                      <div className="link-content">
                        <h4>Public Groups</h4>
                        <p>Join interactive community groups</p>
                      </div>
                    </Link>
                    <Link to="/groups?type=channel" className="link-card">
                      <div className="link-icon">📢</div>
                      <div className="link-content">
                        <h4>Channels</h4>
                        <p>Subscribe to broadcast channels</p>
                      </div>
                    </Link>
                    <Link to="/categories/e-commerce" className="link-card">
                      <div className="link-icon">🛍️</div>
                      <div className="link-content">
                        <h4>E-commerce</h4>
                        <p>Find shopping and marketplace groups</p>
                      </div>
                    </Link>
                    <Link to="/categories/technology" className="link-card">
                      <div className="link-icon">💻</div>
                      <div className="link-content">
                        <h4>Technology</h4>
                        <p>Connect with tech communities</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Grow Your Business Network?</h2>
            <p>Join thousands of professionals who have found valuable connections through our platform.</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started Free
              </Link>
              <Link to="/categories" className="btn btn-secondary btn-lg">
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;