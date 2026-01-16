import React from 'react';
import { useGroups } from '../context/GroupsContext';
import { SORT_OPTIONS, GROUP_TYPES, STATUS_OPTIONS } from '../utils/constants';

const CategoryFilter = () => {
  const { 
    categories, 
    selectedCategory, 
    fetchByCategory, 
    fetchGroups,
    filters,
    updateFilters,
    resetFilters
  } = useGroups();

  const handleCategoryClick = (categorySlug) => {
    if (categorySlug === 'all') {
      fetchGroups(1);
    } else {
      fetchByCategory(categorySlug, 1);
    }
  };

  const handleTypeChange = (e) => {
    updateFilters({ type: e.target.value });
  };

  const handleSortChange = (e) => {
    updateFilters({ sort: e.target.value });
  };

  const handleStatusChange = (e) => {
    updateFilters({ isActive: e.target.value });
  };

  return (
    <div className="category-filter">
      <div className="filter-section">
        <h3>Categories</h3>
        <div className="categories-list">
          <button
            className={`category-item ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryClick('all')}
          >
            📂 All Groups
          </button>
          {categories.map((category) => (
            <button
              key={category._id || category.id}
              className={`category-item ${selectedCategory === category.slug ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category.slug)}
              title={category.description}
            >
              {category.icon || '📁'} {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Filters</h3>
        
        <div className="filter-group">
          <label>Type</label>
          <select 
            value={filters.type} 
            onChange={handleTypeChange}
            className="filter-select"
          >
            <option value="">All Types</option>
            {GROUP_TYPES.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Status</label>
          <select 
            value={filters.isActive} 
            onChange={handleStatusChange}
            className="filter-select"
          >
            {STATUS_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select 
            value={filters.sort} 
            onChange={handleSortChange}
            className="filter-select"
          >
            {SORT_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <button 
          className="btn btn-sm btn-secondary btn-block"
          onClick={resetFilters}
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default CategoryFilter;