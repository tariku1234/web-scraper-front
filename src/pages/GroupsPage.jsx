import React, { useState, useEffect } from 'react';
import { useGroups } from '../context/GroupsContext';
import GroupCard from '../components/GroupCard';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaSearch, FaFilter, FaTimes, FaSort } from 'react-icons/fa';

const GroupsPage = () => {
  const { 
    groups, 
    loading, 
    searchTerm, 
    setSearchTerm, 
    searchGroups,
    pagination,
    goToPage,
    resetFilters
  } = useGroups();
  
  const [localSearch, setLocalSearch] = useState(searchTerm);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setLocalSearch(searchTerm);
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    searchGroups(localSearch.trim(), 1);
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    setSearchTerm('');
    searchGroups('', 1);
  };

  const handlePageChange = (page) => {
    goToPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    const pages = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, pagination.currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(pagination.totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    if (startPage > 1) {
      pages.push(
        <button key={1} onClick={() => handlePageChange(1)} className="page-btn">
          1
        </button>
      );
      if (startPage > 2) {
        pages.push(<span key="ellipsis1" className="page-ellipsis">...</span>);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`page-btn ${pagination.currentPage === i ? 'active' : ''}`}
        >
          {i}
        </button>
      );
    }

    if (endPage < pagination.totalPages) {
      if (endPage < pagination.totalPages - 1) {
        pages.push(<span key="ellipsis2" className="page-ellipsis">...</span>);
      }
      pages.push(
        <button
          key={pagination.totalPages}
          onClick={() => handlePageChange(pagination.totalPages)}
          className="page-btn"
        >
          {pagination.totalPages}
        </button>
      );
    }

    return pages;
  };

  return (
    <div className="groups-page">
      <div className="page-header">
        <h1>All Telegram Groups</h1>
        <p>Browse and discover business communities on Telegram</p>
      </div>

      <div className="container">
        <div className="content-grid">
          {/* Desktop Sidebar */}
          <aside className="sidebar desktop-only">
            <CategoryFilter />
          </aside>

          <main className="main-content">
            {/* Search and Filter Bar */}
            <div className="search-filter-bar">
              <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-group">
                  <FaSearch className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search groups by name, description, or keywords..."
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    className="search-input"
                  />
                  {localSearch && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="clear-search-btn"
                      title="Clear search"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
                <button type="submit" className="btn btn-primary">
                  Search
                </button>
              </form>

              <div className="filter-actions">
                <button
                  className="btn btn-secondary mobile-filter-btn"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={resetFilters}
                  title="Reset all filters"
                >
                  <FaTimes /> Reset
                </button>
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="mobile-filters">
                <CategoryFilter />
              </div>
            )}

            {/* Results Info */}
            <div className="results-info">
              <div className="results-stats">
                <span className="results-count">
                  Showing {groups.length} of {pagination.totalItems} groups
                </span>
                {searchTerm && (
                  <span className="search-term">
                    for "<strong>{searchTerm}</strong>"
                  </span>
                )}
              </div>
              <div className="results-sort">
                <FaSort className="sort-icon" />
                <span>Page {pagination.currentPage} of {pagination.totalPages}</span>
              </div>
            </div>

            {/* Groups Grid */}
            {loading ? (
              <div className="loading-container">
                <LoadingSpinner text="Loading groups..." />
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

                        <div className="page-numbers">
                          {renderPagination()}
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
                    <FaSearch className="no-results-icon" />
                    <h3>No groups found</h3>
                    <p>Try adjusting your search criteria or filters.</p>
                    <button className="btn btn-primary" onClick={resetFilters}>
                      Reset Filters
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default GroupsPage;