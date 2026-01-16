import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useGroups } from '../context/GroupsContext';
import { scrapeService, categoriesService, statsService } from '../services/api';
import toast from 'react-hot-toast';
import { 
  FaCog, 
  FaDatabase, 
  FaChartLine, 
  FaSearch, 
  FaSync, 
  FaTrash, 
  FaEdit,
  FaPlus,
  FaTelegram,
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaLink
} from 'react-icons/fa';

const AdminPage = () => {
  const { user, isAdmin } = useAuth();
  const { categories, fetchCategories } = useGroups();
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [scrapingStatus, setScrapingStatus] = useState(null);
  const [stats, setStats] = useState(null);
  const [scrapingJobs, setScrapingJobs] = useState([]);
  const [loading, setLoading] = useState({
    stats: false,
    status: false,
    categories: false,
    scraping: false,
  });
  
  // Forms
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
    icon: '📁',
    slug: '',
  });
  
  const [scrapeForm, setScrapeForm] = useState({
    telegramLink: '',
    categoryId: '',
  });
  
  const [bulkScrape, setBulkScrape] = useState({
    links: '',
    categoryId: '',
  });

  useEffect(() => {
    if (isAdmin) {
      loadDashboardData();
    }
  }, [isAdmin]);

  const loadDashboardData = async () => {
    try {
      setLoading(prev => ({ ...prev, stats: true, status: true }));
      
      const [statsRes, statusRes] = await Promise.all([
        statsService.getPlatformStats(),
        scrapeService.getStatus(),
      ]);
      
      if (statsRes.success) setStats(statsRes.data);
      if (statusRes.success) setScrapingStatus(statusRes.data);
      
      // Load recent jobs
      const jobsRes = await scrapeService.getJobs();
      if (jobsRes.success) setScrapingJobs(jobsRes.data || []);
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(prev => ({ ...prev, stats: false, status: false }));
    }
  };

  const handleScrapeSingle = async () => {
    if (!scrapeForm.telegramLink || !scrapeForm.categoryId) {
      toast.error('Please provide both link and category');
      return;
    }

    setLoading(prev => ({ ...prev, scraping: true }));
    try {
      const response = await scrapeService.scrapeSingle(scrapeForm);
      if (response.success) {
        toast.success('Scraping job started successfully!');
        setScrapeForm({ telegramLink: '', categoryId: '' });
        loadDashboardData(); // Refresh jobs list
      }
    } catch (error) {
      toast.error(error.message || 'Scraping failed');
    } finally {
      setLoading(prev => ({ ...prev, scraping: false }));
    }
  };

  const handleBulkScrape = async () => {
    if (!bulkScrape.links || !bulkScrape.categoryId) {
      toast.error('Please provide links and category');
      return;
    }

    const linksArray = bulkScrape.links
      .split('\n')
      .map(link => link.trim())
      .filter(link => link)
      .map(url => ({ url, categoryId: bulkScrape.categoryId }));

    if (linksArray.length === 0) {
      toast.error('Please enter valid links');
      return;
    }

    setLoading(prev => ({ ...prev, scraping: true }));
    try {
      const response = await scrapeService.scrapeBulk({ links: linksArray });
      if (response.success) {
        toast.success(`Started scraping ${linksArray.length} links!`);
        setBulkScrape({ links: '', categoryId: '' });
        loadDashboardData();
      }
    } catch (error) {
      toast.error(error.message || 'Bulk scraping failed');
    } finally {
      setLoading(prev => ({ ...prev, scraping: false }));
    }
  };

  const handleCreateCategory = async () => {
    if (!newCategory.name.trim()) {
      toast.error('Category name is required');
      return;
    }

    setLoading(prev => ({ ...prev, categories: true }));
    try {
      const response = await categoriesService.create(newCategory);
      if (response.success) {
        toast.success('Category created successfully!');
        setNewCategory({ name: '', description: '', icon: '📁', slug: '' });
        fetchCategories();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to create category');
    } finally {
      setLoading(prev => ({ ...prev, categories: false }));
    }
  };

  const handleRefreshAll = async () => {
    if (!confirm('This will refresh all groups data. This may take a while. Continue?')) {
      return;
    }

    setLoading(prev => ({ ...prev, scraping: true }));
    try {
      const response = await scrapeService.refreshAll();
      if (response.success) {
        toast.success('Refresh job started! Check the jobs list for progress.');
        loadDashboardData();
      }
    } catch (error) {
      toast.error(error.message || 'Refresh failed');
    } finally {
      setLoading(prev => ({ ...prev, scraping: false }));
    }
  };

  const handleTestConnection = async () => {
    setLoading(prev => ({ ...prev, status: true }));
    try {
      const response = await scrapeService.connect();
      if (response.success) {
        toast.success('Telegram connection successful!');
        loadDashboardData();
      }
    } catch (error) {
      toast.error(error.message || 'Connection failed');
    } finally {
      setLoading(prev => ({ ...prev, status: false }));
    }
  };

  if (!isAdmin) {
    return (
      <div className="admin-page">
        <div className="access-denied">
          <FaTimesCircle className="denied-icon" />
          <h2>Access Denied</h2>
          <p>You need administrator privileges to access this page.</p>
          <p className="small">Contact your system administrator if you believe this is an error.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-subheader">
          <p>Welcome back, <strong>{user?.username}</strong>! Manage your Telegram directory.</p>
          <span className="admin-badge">Administrator</span>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={`admin-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <FaChartLine /> Dashboard
        </button>
        <button
          className={`admin-tab ${activeTab === 'scraping' ? 'active' : ''}`}
          onClick={() => setActiveTab('scraping')}
        >
          <FaSearch /> Scraping
        </button>
        <button
          className={`admin-tab ${activeTab === 'categories' ? 'active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          <FaDatabase /> Categories
        </button>
        <button
          className={`admin-tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <FaCog /> Settings
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard-tab">
            {/* Stats Cards */}
            <div className="stats-cards">
              <div className="stat-card">
                <div className="stat-icon"><FaDatabase /></div>
                <div className="stat-content">
                  <h3>Total Groups</h3>
                  <p className="stat-number">{loading.stats ? '...' : stats?.totalItems || 0}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><FaCheckCircle /></div>
                <div className="stat-content">
                  <h3>Active Groups</h3>
                  <p className="stat-number">{loading.stats ? '...' : stats?.activeItems || 0}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><FaDatabase /></div>
                <div className="stat-content">
                  <h3>Categories</h3>
                  <p className="stat-number">{loading.stats ? '...' : stats?.totalCategories || 0}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><FaTelegram /></div>
                <div className="stat-content">
                  <h3>Scraping Status</h3>
                  <p className={`status-indicator ${scrapingStatus?.connected ? 'connected' : 'disconnected'}`}>
                    {loading.status ? <FaSpinner className="spin" /> : 
                     scrapingStatus?.connected ? 'Connected' : 'Disconnected'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions-section">
              <h3>Quick Actions</h3>
              <div className="actions-grid">
                <button 
                  className="action-card"
                  onClick={handleRefreshAll}
                  disabled={loading.scraping}
                >
                  <FaSync className={loading.scraping ? 'spin' : ''} />
                  <span>Refresh All Data</span>
                </button>
                <button 
                  className="action-card"
                  onClick={handleTestConnection}
                  disabled={loading.status}
                >
                  <FaTelegram className={loading.status ? 'spin' : ''} />
                  <span>Test Connection</span>
                </button>
                <button 
                  className="action-card"
                  onClick={() => setActiveTab('scraping')}
                >
                  <FaPlus />
                  <span>Add New Group</span>
                </button>
                <button 
                  className="action-card"
                  onClick={() => setActiveTab('categories')}
                >
                  <FaDatabase />
                  <span>Manage Categories</span>
                </button>
              </div>
            </div>

            {/* Recent Jobs */}
            <div className="recent-jobs-section">
              <h3>Recent Scraping Jobs</h3>
              {scrapingJobs.length > 0 ? (
                <div className="jobs-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Job ID</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Started</th>
                        <th>Progress</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scrapingJobs.map(job => (
                        <tr key={job.jobId}>
                          <td>{job.jobId.substring(0, 8)}...</td>
                          <td>{job.type}</td>
                          <td>
                            <span className={`status-badge ${job.status}`}>
                              {job.status}
                            </span>
                          </td>
                          <td>{new Date(job.createdAt).toLocaleString()}</td>
                          <td>{job.progress || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="no-data">No recent jobs</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'scraping' && (
          <div className="scraping-tab">
            <div className="scraping-sections">
              {/* Single Scrape */}
              <div className="scraping-section">
                <h3><FaLink /> Scrape Single Group/Channel</h3>
                <div className="form-group">
                  <label>Telegram Link</label>
                  <input
                    type="text"
                    value={scrapeForm.telegramLink}
                    onChange={(e) => setScrapeForm({ ...scrapeForm, telegramLink: e.target.value })}
                    placeholder="https://t.me/groupname or @username"
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={scrapeForm.categoryId}
                    onChange={(e) => setScrapeForm({ ...scrapeForm, categoryId: e.target.value })}
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <button 
                  className="btn btn-primary"
                  onClick={handleScrapeSingle}
                  disabled={loading.scraping}
                >
                  {loading.scraping ? <FaSpinner className="spin" /> : 'Start Scraping'}
                </button>
              </div>

              {/* Bulk Scrape */}
              <div className="scraping-section">
                <h3><FaDatabase /> Bulk Scrape</h3>
                <div className="form-group">
                  <label>Telegram Links (one per line)</label>
                  <textarea
                    value={bulkScrape.links}
                    onChange={(e) => setBulkScrape({ ...bulkScrape, links: e.target.value })}
                    placeholder="https://t.me/group1&#10;https://t.me/channel1&#10;@username2"
                    rows="5"
                  />
                  <small className="form-hint">
                    Enter one link per line. Supports both URLs and usernames.
                  </small>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={bulkScrape.categoryId}
                    onChange={(e) => setBulkScrape({ ...bulkScrape, categoryId: e.target.value })}
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <button 
                  className="btn btn-primary"
                  onClick={handleBulkScrape}
                  disabled={loading.scraping}
                >
                  {loading.scraping ? <FaSpinner className="spin" /> : 'Bulk Scrape'}
                </button>
              </div>
            </div>

            {/* Connection Status */}
            <div className="connection-status">
              <h3><FaTelegram /> Telegram Connection Status</h3>
              {scrapingStatus ? (
                <div className="status-details">
                  <div className={`status-indicator ${scrapingStatus.connected ? 'connected' : 'disconnected'}`}>
                    <div className="status-dot"></div>
                    {scrapingStatus.connected ? 'Connected' : 'Disconnected'}
                  </div>
                  {scrapingStatus.connected && (
                    <div className="status-info">
                      <p><strong>Last Connected:</strong> {new Date(scrapingStatus.lastConnected).toLocaleString()}</p>
                      <p><strong>Session:</strong> {scrapingStatus.session ? 'Active' : 'Inactive'}</p>
                    </div>
                  )}
                  <button 
                    className="btn btn-secondary"
                    onClick={handleTestConnection}
                    disabled={loading.status}
                  >
                    {loading.status ? <FaSpinner className="spin" /> : 'Test Connection'}
                  </button>
                </div>
              ) : (
                <p>Loading status...</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="categories-tab">
            {/* Create Category */}
            <div className="create-category-section">
              <h3><FaPlus /> Create New Category</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    placeholder="Category name"
                  />
                </div>
                <div className="form-group">
                  <label>Slug</label>
                  <input
                    type="text"
                    value={newCategory.slug}
                    onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })}
                    placeholder="auto-generated"
                  />
                </div>
                <div className="form-group">
                  <label>Icon</label>
                  <input
                    type="text"
                    value={newCategory.icon}
                    onChange={(e) => setNewCategory({ ...newCategory, icon: e.target.value })}
                    placeholder="Emoji or icon"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea
                    value={newCategory.description}
                    onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                    placeholder="Category description"
                    rows="3"
                  />
                </div>
              </div>
              <button 
                className="btn btn-primary"
                onClick={handleCreateCategory}
                disabled={loading.categories}
              >
                {loading.categories ? <FaSpinner className="spin" /> : 'Create Category'}
              </button>
            </div>

            {/* Categories List */}
            <div className="categories-list-section">
              <h3><FaDatabase /> Existing Categories ({categories.length})</h3>
              {categories.length > 0 ? (
                <div className="categories-grid-admin">
                  {categories.map(cat => (
                    <div key={cat._id} className="category-card-admin">
                      <div className="category-card-header">
                        <div className="category-icon">{cat.icon || '📁'}</div>
                        <div className="category-actions">
                          <button className="btn-icon" title="Edit">
                            <FaEdit />
                          </button>
                          <button className="btn-icon btn-danger" title="Delete">
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                      <div className="category-card-body">
                        <h4>{cat.name}</h4>
                        <p className="category-slug">/{cat.slug}</p>
                        <p className="category-description">{cat.description}</p>
                      </div>
                      <div className="category-card-footer">
                        <span className="category-count">{cat.groupCount || 0} groups</span>
                        <span className="category-date">
                          Updated: {new Date(cat.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">No categories found</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-tab">
            <h3><FaCog /> System Settings</h3>
            <p className="settings-description">
              Configure system settings and scraping behavior
            </p>
            
            <div className="settings-sections">
              <div className="settings-section">
                <h4>Auto-Scraping Settings</h4>
                <div className="form-group">
                  <label className="checkbox">
                    <input type="checkbox" defaultChecked />
                    <span>Enable Auto-Scraping</span>
                  </label>
                </div>
                <div className="form-group">
                  <label>Interval (Hours)</label>
                  <select defaultValue="6">
                    <option value="1">1 Hour</option>
                    <option value="3">3 Hours</option>
                    <option value="6">6 Hours</option>
                    <option value="12">12 Hours</option>
                    <option value="24">24 Hours</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Request Delay (Seconds)</label>
                  <input type="number" min="1" max="10" defaultValue="4" />
                  <small className="form-hint">Delay between scraping requests to avoid bans</small>
                </div>
              </div>

              <div className="settings-section">
                <h4>Data Management</h4>
                <div className="form-group">
                  <label className="checkbox">
                    <input type="checkbox" defaultChecked />
                    <span>Auto-delete inactive groups after 30 days</span>
                  </label>
                </div>
                <div className="form-group">
                  <label>Data Retention Period (Days)</label>
                  <input type="number" min="7" max="365" defaultValue="90" />
                </div>
                <button className="btn btn-secondary">
                  <FaTrash /> Clear Old Data
                </button>
              </div>

              <div className="settings-section">
                <h4>Export Data</h4>
                <p>Export your data in various formats</p>
                <div className="export-buttons">
                  <button className="btn btn-secondary">Export as CSV</button>
                  <button className="btn btn-secondary">Export as JSON</button>
                  <button className="btn btn-secondary">Backup Database</button>
                </div>
              </div>
            </div>

            <div className="settings-actions">
              <button className="btn btn-primary">Save Settings</button>
              <button className="btn btn-secondary">Reset to Defaults</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;