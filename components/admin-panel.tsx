'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Newspaper, 
  Calendar, 
  Rss, 
  Users, 
  BarChart3, 
  Settings,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  EyeOff,
  Star,
  Trash2,
  Edit,
  ExternalLink,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';

interface DashboardStats {
  products: { total: number; active: number; featured: number };
  articles: { total: number; published: number; pending: number };
  events: { total: number; upcoming: number; featured: number };
  rssSources: { total: number; active: number; errors: number };
}

interface RSSSourceStats {
  name: string;
  category: string;
  isActive: boolean;
  lastFetchedAt?: Date;
  errorCount: number;
  totalItems: number;
  successfulFetches: number;
}

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [rssStats, setRssStats] = useState<RSSSourceStats[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'articles', label: 'Articles', icon: Newspaper },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'rss', label: 'RSS Sources', icon: Rss },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  useEffect(() => {
    loadDashboardStats();
    loadRSSStats();
  }, []);

  const loadDashboardStats = async () => {
    // Mock data - replace with actual API calls
    setStats({
      products: { total: 156, active: 142, featured: 12 },
      articles: { total: 1247, published: 1198, pending: 49 },
      events: { total: 28, upcoming: 15, featured: 4 },
      rssSources: { total: 30, active: 28, errors: 2 }
    });
  };

  const loadRSSStats = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/rss/sources');
      const data = await response.json();
      setRssStats(data.sources);
    } catch (error) {
      console.error('Failed to load RSS stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const triggerRSSAggregation = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/rss/aggregate', { method: 'POST' });
      const result = await response.json();
      console.log('RSS Aggregation Result:', result);
      await loadRSSStats(); // Refresh stats
    } catch (error) {
      console.error('RSS aggregation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="p-2 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl mr-4"
              >
                <Settings className="w-6 h-6 text-white" />
              </motion.div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                NerlumaHub Admin
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={triggerRSSAggregation}
                disabled={isLoading}
                className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 transition-colors"
              >
                <motion.div
                  animate={isLoading ? { rotate: 360 } : {}}
                  transition={{ duration: 1, repeat: isLoading ? Infinity : 0 }}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                </motion.div>
                {isLoading ? 'Fetching...' : 'Fetch RSS'}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:w-64"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <nav className="space-y-2">
                {tabs.map((tab, index) => (
                  <motion.button
                    key={tab.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <tab.icon className="w-5 h-5 mr-3" />
                    {tab.label}
                  </motion.button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <OverviewPanel key="overview" stats={stats} />
              )}
              {activeTab === 'rss' && (
                <RSSPanel key="rss" sources={rssStats} isLoading={isLoading} />
              )}
              {activeTab === 'products' && (
                <ProductsPanel key="products" />
              )}
              {activeTab === 'articles' && (
                <ArticlesPanel key="articles" />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewPanel({ stats }: { stats: DashboardStats | null }) {
  if (!stats) return <div>Loading...</div>;

  const statCards = [
    {
      title: 'Products',
      total: stats.products.total,
      subtitle: `${stats.products.active} active, ${stats.products.featured} featured`,
      icon: Package,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Articles',
      total: stats.articles.total,
      subtitle: `${stats.articles.published} published, ${stats.articles.pending} pending`,
      icon: Newspaper,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Events',
      total: stats.events.total,
      subtitle: `${stats.events.upcoming} upcoming, ${stats.events.featured} featured`,
      icon: Calendar,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'RSS Sources',
      total: stats.rssSources.total,
      subtitle: `${stats.rssSources.active} active, ${stats.rssSources.errors} errors`,
      icon: Rss,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {card.title}
                </p>
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                  className="text-3xl font-bold text-gray-900 dark:text-white"
                >
                  {card.total}
                </motion.p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {card.subtitle}
                </p>
              </div>
              <motion.div
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`p-3 bg-gradient-to-r ${card.color} rounded-lg`}
              >
                <card.icon className="w-6 h-6 text-white" />
              </motion.div>
            </div>
            
            {/* Animated background */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${card.color} rounded-full`}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function RSSPanel({ sources, isLoading }: { sources: RSSSourceStats[]; isLoading: boolean }) {
  const [filter, setFilter] = useState('all');
  
  const filteredSources = sources.filter(source => {
    if (filter === 'errors') return source.errorCount > 0;
    if (filter === 'inactive') return !source.isActive;
    if (filter === 'active') return source.isActive && source.errorCount === 0;
    return true;
  });

  const getStatusColor = (source: RSSSourceStats) => {
    if (!source.isActive) return 'text-gray-400';
    if (source.errorCount > 0) return 'text-red-500';
    return 'text-green-500';
  };

  const getStatusIcon = (source: RSSSourceStats) => {
    if (!source.isActive) return <XCircle className="w-4 h-4" />;
    if (source.errorCount > 0) return <XCircle className="w-4 h-4" />;
    return <CheckCircle className="w-4 h-4" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          RSS Sources
        </h2>
        
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Sources</option>
            <option value="active">Active</option>
            <option value="errors">With Errors</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Last Fetch
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Success Rate
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredSources.map((source, index) => (
                <motion.tr
                  key={source.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                  className="transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {source.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-300">
                      {source.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`flex items-center ${getStatusColor(source)}`}>
                      {getStatusIcon(source)}
                      <span className="ml-2 text-sm">
                        {source.isActive ? (source.errorCount > 0 ? 'Error' : 'Active') : 'Inactive'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {source.lastFetchedAt ? (
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {new Date(source.lastFetchedAt).toLocaleDateString()}
                      </div>
                    ) : (
                      'Never'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {source.totalItems}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ 
                            width: `${
                              source.successfulFetches + source.errorCount > 0 
                                ? (source.successfulFetches / (source.successfulFetches + source.errorCount)) * 100 
                                : 0
                            }%`
                          }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="bg-green-500 h-2 rounded-full"
                        />
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {source.successfulFetches + source.errorCount > 0 
                          ? Math.round((source.successfulFetches / (source.successfulFetches + source.errorCount)) * 100)
                          : 0}%
                      </span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function ProductsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Products Management
        </h2>
        
        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </motion.button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            
            <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              <option>All Categories</option>
              <option>Sound Systems</option>
              <option>Lighting Systems</option>
              <option>Event Gear</option>
            </select>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </motion.button>
        </div>
        
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg">Products management interface coming soon...</p>
          <p className="text-sm">This will include product CRUD operations, bulk actions, and CSV import/export.</p>
        </div>
      </div>
    </motion.div>
  );
}

function ArticlesPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Articles & News Management
        </h2>
        
        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Article
          </motion.button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <Newspaper className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg">Article management interface coming soon...</p>
          <p className="text-sm">This will include RSS moderation, manual article creation, and content approval workflow.</p>
        </div>
      </div>
    </motion.div>
  );
}