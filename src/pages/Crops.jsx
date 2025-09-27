import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Wheat, Apple, Flower, Leaf, TrendingUp, TrendingDown } from 'lucide-react';
import data from '../data/data.json';

const Crops = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterRarity, setFilterRarity] = useState('all');

  // Combine crops and plants data
  const allItems = [
    ...data.crops.available.map(crop => ({ ...crop, category: 'crop' })),
    ...data.plants.available.map(plant => ({ ...plant, category: 'plant' }))
  ];

  const filteredItems = useMemo(() => {
    return allItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (item.type && item.type.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesType = filterType === 'all' || 
                         (filterType === 'crop' && item.category === 'crop') ||
                         (filterType === 'plant' && item.category === 'plant') ||
                         (item.type && item.type.toLowerCase() === filterType.toLowerCase());
      
      const matchesRarity = filterRarity === 'all' || 
                           (item.rarity && item.rarity.toLowerCase() === filterRarity.toLowerCase());
      
      return matchesSearch && matchesType && matchesRarity;
    });
  }, [searchTerm, filterType, filterRarity, allItems]);

  const getIcon = (item) => {
    if (item.category === 'crop') {
      if (item.type === 'Fruit') return Apple;
      if (item.type === 'Cereal') return Wheat;
      return Leaf;
    }
    if (item.type === 'Flower') return Flower;
    return Leaf;
  };

  const getRarityColor = (rarity) => {
    switch (rarity?.toLowerCase()) {
      case 'rare': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'limited': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'common': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getSelfSufficiencyIcon = (selfSufficiency) => {
    if (selfSufficiency >= 100) return TrendingUp;
    return TrendingDown;
  };

  const getSelfSufficiencyColor = (selfSufficiency) => {
    if (selfSufficiency >= 100) return 'text-green-600';
    if (selfSufficiency >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const cropStats = {
    total: data.crops.available.length,
    rare: data.crops.available.filter(crop => crop.rarity === 'Rare').length,
    selfSufficient: data.crops.available.filter(crop => crop.selfSufficiency >= 100).length,
    avgSelfSufficiency: Math.round(
      data.crops.available.reduce((sum, crop) => sum + crop.selfSufficiency, 0) / data.crops.available.length
    )
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Crops & Plants in Jordan</h1>
          <p className="text-xl text-muted-foreground">
            Explore the diverse range of crops and plants cultivated in Jordan, from common vegetables to rare endemic species.
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Crops</CardTitle>
              <Wheat className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cropStats.total}</div>
              <p className="text-xs text-muted-foreground">Major crop varieties</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rare Varieties</CardTitle>
              <Flower className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cropStats.rare}</div>
              <p className="text-xs text-muted-foreground">Rare or endemic species</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Self-Sufficient</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cropStats.selfSufficient}</div>
              <p className="text-xs text-muted-foreground">Crops with 100%+ sufficiency</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Self-Sufficiency</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cropStats.avgSelfSufficiency}%</div>
              <p className="text-xs text-muted-foreground">Average across all crops</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search and Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Search & Filter</span>
              </CardTitle>
              <CardDescription>
                Find specific crops and plants by name, type, or rarity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search crops and plants..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="crop">Crops</SelectItem>
                    <SelectItem value="plant">Plants</SelectItem>
                    <SelectItem value="vegetable">Vegetables</SelectItem>
                    <SelectItem value="fruit">Fruits</SelectItem>
                    <SelectItem value="cereal">Cereals</SelectItem>
                    <SelectItem value="flower">Flowers</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterRarity} onValueChange={setFilterRarity}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by rarity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rarities</SelectItem>
                    <SelectItem value="common">Common</SelectItem>
                    <SelectItem value="limited">Limited</SelectItem>
                    <SelectItem value="rare">Rare</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm('');
                    setFilterType('all');
                    setFilterRarity('all');
                  }}
                  className="w-full md:w-auto"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              {filteredItems.length} {filteredItems.length === 1 ? 'Result' : 'Results'}
            </h2>
            <div className="text-muted-foreground">
              Showing {filteredItems.length} of {allItems.length} items
            </div>
          </div>
        </motion.div>

        {/* Items Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, index) => {
            const Icon = getIcon(item);
            const SelfSufficiencyIcon = item.selfSufficiency ? getSelfSufficiencyIcon(item.selfSufficiency) : null;
            
            return (
              <motion.div
                key={`${item.name}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{item.name}</CardTitle>
                          <CardDescription>{item.type}</CardDescription>
                        </div>
                      </div>
                      <Badge className={getRarityColor(item.rarity)}>
                        {item.rarity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {item.category === 'crop' && (
                        <>
                          {item.selfSufficiency !== undefined && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Self-Sufficiency</span>
                              <div className="flex items-center space-x-1">
                                {SelfSufficiencyIcon && (
                                  <SelfSufficiencyIcon className={`w-4 h-4 ${getSelfSufficiencyColor(item.selfSufficiency)}`} />
                                )}
                                <span className={`font-semibold ${getSelfSufficiencyColor(item.selfSufficiency)}`}>
                                  {item.selfSufficiency}%
                                </span>
                              </div>
                            </div>
                          )}
                          {item.production && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Production</span>
                              <span className="font-semibold">{item.production.toLocaleString()} tons</span>
                            </div>
                          )}
                        </>
                      )}
                      {item.category === 'plant' && item.status && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Status</span>
                          <Badge variant="outline">{item.status}</Badge>
                        </div>
                      )}
                      <div className="pt-2 border-t">
                        <Badge variant="secondary" className="text-xs">
                          {item.category === 'crop' ? 'Agricultural Crop' : 'Native Plant'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No results found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
                setFilterRarity('all');
              }}
            >
              Clear all filters
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Crops;

