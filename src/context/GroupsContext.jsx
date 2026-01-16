import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { itemsService, categoriesService } from '../services/api';
import toast from 'react-hot-toast';

const GroupsContext = createContext();

export const GroupsProvider = ({ children }) => {
  const [groups, setGroups] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 12,
  });
  const [filters, setFilters] = useState({
    type: '',
    sort: '-memberCount',
    isActive: 'true',
    search: '',
  });

  const fetchGroups = useCallback(async (page = 1, customFilters = {}) => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: pagination.itemsPerPage,
        ...filters,
        ...customFilters,
        search: searchTerm || undefined,
      };

      const response = await itemsService.getAll(params);
      
      if (response.success) {
        setGroups(response.data || []);
        setPagination(response.pagination || {
          currentPage: page,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: 12,
        });
      }
    } catch (error) {
      console.error('Error fetching groups:', error);
      toast.error(error.message || 'Failed to load groups');
    } finally {
      setLoading(false);
    }
  }, [filters, searchTerm, pagination.itemsPerPage]);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await categoriesService.getAll();
      if (response.success) {
        setCategories(response.data || []);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast.error('Failed to load categories');
    }
  }, []);

  const searchGroups = useCallback(async (term, page = 1) => {
    setLoading(true);
    setSearchTerm(term);
    try {
      const params = {
        page,
        limit: pagination.itemsPerPage,
        ...filters,
        search: term,
      };

      const response = await itemsService.getAll(params);
      
      if (response.success) {
        setGroups(response.data || []);
        setPagination(response.pagination || {
          currentPage: page,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: 12,
        });
      }
    } catch (error) {
      console.error('Error searching groups:', error);
      toast.error(error.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.itemsPerPage]);

  const fetchByCategory = useCallback(async (categorySlug, page = 1) => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: pagination.itemsPerPage,
        ...filters,
      };

      const response = await itemsService.getByCategory(categorySlug, params);
      
      if (response.success) {
        setGroups(response.data || []);
        setPagination(response.pagination || {
          currentPage: page,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: 12,
        });
        setSelectedCategory(categorySlug);
      }
    } catch (error) {
      console.error('Error fetching category groups:', error);
      toast.error(error.message || 'Failed to load category groups');
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.itemsPerPage]);

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      type: '',
      sort: '-memberCount',
      isActive: 'true',
      search: '',
    });
    setSearchTerm('');
    setSelectedCategory('all');
  }, []);

  const goToPage = useCallback((page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      if (selectedCategory && selectedCategory !== 'all') {
        fetchByCategory(selectedCategory, page);
      } else {
        fetchGroups(page);
      }
    }
  }, [selectedCategory, pagination.totalPages, fetchByCategory, fetchGroups]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    if (selectedCategory === 'all') {
      fetchGroups(1);
    }
  }, [selectedCategory, fetchGroups]);

  const value = {
    groups,
    categories,
    loading,
    searchTerm,
    selectedCategory,
    pagination,
    filters,
    setSearchTerm,
    setSelectedCategory,
    fetchGroups,
    fetchCategories,
    searchGroups,
    fetchByCategory,
    updateFilters,
    resetFilters,
    goToPage,
  };

  return (
    <GroupsContext.Provider value={value}>
      {children}
    </GroupsContext.Provider>
  );
};

export const useGroups = () => {
  const context = useContext(GroupsContext);
  if (!context) {
    throw new Error('useGroups must be used within a GroupsProvider');
  }
  return context;
};