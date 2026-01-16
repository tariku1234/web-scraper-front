export const CATEGORIES = [
  { id: '1', name: 'E-commerce', slug: 'e-commerce', icon: '🛍️', description: 'Online shopping and marketplace groups' },
  { id: '2', name: 'Jobs & Employment', slug: 'jobs-employment', icon: '💼', description: 'Job opportunities and career groups' },
  { id: '3', name: 'Real Estate', slug: 'real-estate', icon: '🏠', description: 'Property buying, selling, and rental groups' },
  { id: '4', name: 'Education', slug: 'education', icon: '🎓', description: 'Learning and educational groups' },
  { id: '5', name: 'Services', slug: 'services', icon: '🔧', description: 'Service providers and freelancers' },
  { id: '6', name: 'Technology', slug: 'technology', icon: '💻', description: 'Tech news, development, and startups' },
  { id: '7', name: 'Finance & Crypto', slug: 'finance-crypto', icon: '💰', description: 'Finance, investments, and cryptocurrency' },
  { id: '8', name: 'Health & Wellness', slug: 'health-wellness', icon: '🏥', description: 'Health, fitness, and wellness groups' },
  { id: '9', name: 'Entertainment', slug: 'entertainment', icon: '🎬', description: 'Movies, music, and entertainment' },
  { id: '10', name: 'News & Media', slug: 'news-media', icon: '📰', description: 'News updates and media groups' },
  { id: '11', name: 'Others', slug: 'others', icon: '📦', description: 'Other business groups' },
];

export const SORT_OPTIONS = [
  { value: '-memberCount', label: 'Most Members' },
  { value: 'memberCount', label: 'Fewest Members' },
  { value: '-createdAt', label: 'Newest' },
  { value: 'createdAt', label: 'Oldest' },
  { value: 'name', label: 'Name A-Z' },
  { value: '-name', label: 'Name Z-A' },
];

export const GROUP_TYPES = [
  { value: 'group', label: 'Groups' },
  { value: 'channel', label: 'Channels' },
];

export const STATUS_OPTIONS = [
  { value: 'true', label: 'Active' },
  { value: 'false', label: 'Inactive' },
];