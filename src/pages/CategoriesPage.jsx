import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGroups } from '../context/GroupsContext';
import GroupCard from '../components/GroupCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaArrowLeft, FaExternalLinkAlt, FaUsers, FaHashtag } from 'react-icons/fa';

const CategoriesPage = () => {
  const { slug } = useParams();
  const { 
    groups, 
    loading, 
    categories, 
    fetchByCategory, 
    pagination, 
    goToPage,
    selectedCategory 
  } = useGroups();
  
  const [category, setCategory] = useState(null);

  useEffect(() => {
    if (slug) {
      fetchByCategory(slug, 1);
      const foundCategory = categories.find(cat => cat.slug === slug);
      setCategory(foundCategory || null);
    }
  }, [slug, categories, fetchByCategory]);

  const handlePageChange = (page) => {
    goToPage(page);
  };

  const renderCategoryStats = () => {
    if (!category) return null;

    return (
      <div className="category-stats">
        <div className="stat-item">
          <FaUsers className="stat-icon" />
          <div className="stat-content">
            <h3>{pagination.totalItems}</h3>
            <p>Total Groups</p>
          </div>
        </div>
        <div className="stat-item">
          <FaHashtag className="stat-icon" />
          <div className="stat-content">
            <h3>{category.avgMembers || 'N/A'}</h3>
            <p>Avg. Members</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="categories-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-item">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/categories" className="breadcrumb-item">Categories</Link>
          {slug && (
            <>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item active">
                {category?.name || slug}
              </span>
            </>
          )}
        </div>

        {/* Category Header */}
        <div className="category-header">
          {category ? (
            <>
              <div className="category-info">
                <div className="category-icon-large">
                  {category.icon || '📁'}
                </div>
                <div className="category-details">
                  <h1>{category.name}</h1>
                  <p className="category-description">
                    {category.description || 'Explore groups in this category'}
                  </p>
                  {renderCategoryStats()}
                </div>
              </div>
              <Link to="/categories" className="btn btn-secondary">
                <FaArrowLeft /> All Categories
              </Link>
            </>
          ) : (
            <div className="category-info">
              <div className="category-icon-large">📂</div>
              <div className="category-details">
                <h1>All Categories</h1>
                <p className="category-description">
                  Browse Telegram groups by category
                </p>
              </div>
            </div>
          )}
        </div>

        {!slug ? (
          /* Categories Grid */
          <div className="categories-grid-page">
            <div className="categories-list-grid">
              {categories.map((cat) => (
                <Link
                  key={cat._id || cat.id}
                  to={`/categories/${cat.slug}`}
                  className="category-card-link"
                >
                  <div className="category-card">
                    <div className="category-card-header">
                      <div className="category-card-icon">
                        {cat.icon || '📁'}
                      </div>
                      <div className="category-card-actions">
                        <FaExternalLinkAlt className="external-icon" />
                      </div>
                    </div>
                    <div className="category-card-content">
                      <h3>{cat.name}</h3>
                      <p>{cat.description || 'Explore groups in this category'}</p>
                    </div>
                    <div className="category-card-footer">
                      <span className="category-count">
                        {cat.groupCount || 0} groups
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          /* Groups in Category */
          <>
            <div className="category-content">
              {loading ? (
                <div className="loading-container">
                  <LoadingSpinner text={`Loading ${category?.name} groups...`} />
                </div>
              ) : (
                <>
                  {groups.length > 0 ? (
                    <>
                      <div className="groups-grid">
                        {groups.map((group, index) => (
                          <GroupCard key={group._id || group.id} item={group} index={index} />
                        ))}
                      </div>

                      {/* Pagination */}
                      {pagination.totalPages > 1 && (
                        <div className="pagination">
                          <button
                            onClick={() => handlePageChange(pagination.currentPage - 1)}
                            disabled={pagination.currentPage === 1}
                            className="page-btn prev"
                          >
                            Previous
                          </button>
                          
                          <div className="page-info">
                            Page {pagination.currentPage} of {pagination.totalPages}
                          </div>
                          
                          <button
                            onClick={() => handlePageChange(pagination.currentPage + 1)}
                            disabled={pagination.currentPage === pagination.totalPages}
                            className="page-btn next"
                          >
                            Next
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="no-results">
                      <div className="no-results-icon">📭</div>
                      <h3>No groups found in this category</h3>
                      <p>Check back later or explore other categories.</p>
                      <Link to="/categories" className="btn btn-primary">
                        Browse Categories
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Related Categories */}
            {categories.length > 1 && (
              <div className="related-categories">
                <h3>Related Categories</h3>
                <div className="related-list">
                  {categories
                    .filter(cat => cat.slug !== slug)
                    .slice(0, 4)
                    .map(cat => (
                      <Link
                        key={cat._id || cat.id}
                        to={`/categories/${cat.slug}`}
                        className="related-item"
                      >
                        <span className="related-icon">{cat.icon || '📁'}</span>
                        <span className="related-name">{cat.name}</span>
                      </Link>
                    ))
                  }
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;