import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Bug, AlertTriangle, Shield, Microscope, Leaf, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import data from '../data/data.json';

const Diseases = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterSeverity, setFilterSeverity] = useState('all');

  const diseases = data.plantDiseases;

  const filteredDiseases = useMemo(() => {
    return diseases.filter(disease => {
      const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           disease.affectedCrops.some(crop => crop.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesType = filterType === 'all' || disease.type.toLowerCase() === filterType.toLowerCase();
      const matchesSeverity = filterSeverity === 'all' || disease.severity.toLowerCase() === filterSeverity.toLowerCase();
      
      return matchesSearch && matchesType && matchesSeverity;
    });
  }, [searchTerm, filterType, filterSeverity, diseases]);

  // Statistics
  const diseaseStats = {
    total: diseases.length,
    bacterial: diseases.filter(d => d.type === 'Bacterial').length,
    viral: diseases.filter(d => d.type === 'Viral').length,
    fungal: diseases.filter(d => d.type === 'Fungal').length,
    high: diseases.filter(d => d.severity === 'High').length,
    medium: diseases.filter(d => d.severity === 'Medium').length
  };

  const diseaseTypeData = [
    { name: 'Bacterial', value: diseaseStats.bacterial, color: '#ef4444' },
    { name: 'Viral', value: diseaseStats.viral, color: '#f59e0b' },
    { name: 'Fungal', value: diseaseStats.fungal, color: '#8b5cf6' }
  ];

  const severityData = [
    { name: 'High', value: diseaseStats.high, color: '#ef4444' },
    { name: 'Medium', value: diseaseStats.medium, color: '#f59e0b' }
  ];

  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'bacterial': return Microscope;
      case 'viral': return Zap;
      case 'fungal': return Leaf;
      default: return Bug;
    }
  };

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'bacterial': return 'text-red-600';
      case 'viral': return 'text-orange-600';
      case 'fungal': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'low': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const preventionMeasures = [
    {
      icon: Shield,
      title: 'Crop Rotation',
      description: 'Rotating crops to break disease cycles and reduce pathogen buildup',
      effectiveness: 'High'
    },
    {
      icon: Leaf,
      title: 'Resistant Varieties',
      description: 'Using disease-resistant crop varieties and cultivars',
      effectiveness: 'High'
    },
    {
      icon: Microscope,
      title: 'Early Detection',
      description: 'Regular monitoring and early identification of disease symptoms',
      effectiveness: 'Medium'
    },
    {
      icon: Bug,
      title: 'Integrated Pest Management',
      description: 'Combining biological, cultural, and chemical control methods',
      effectiveness: 'High'
    }
  ];

  const COLORS = ['#ef4444', '#f59e0b', '#8b5cf6', '#10b981'];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Plant Diseases in Jordan</h1>
          <p className="text-xl text-muted-foreground">
            Common plant diseases affecting crops in Jordan and their management strategies.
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
              <CardTitle className="text-sm font-medium">Total Diseases</CardTitle>
              <Bug className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{diseaseStats.total}</div>
              <p className="text-xs text-muted-foreground">Documented diseases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Severity</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{diseaseStats.high}</div>
              <p className="text-xs text-muted-foreground">Require immediate attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bacterial</CardTitle>
              <Microscope className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{diseaseStats.bacterial}</div>
              <p className="text-xs text-muted-foreground">Bacterial infections</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Viral</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{diseaseStats.viral}</div>
              <p className="text-xs text-muted-foreground">Viral diseases</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Disease Types Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Disease Types Distribution</CardTitle>
                <CardDescription>Breakdown by pathogen type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={diseaseTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {diseaseTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Severity Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Severity Distribution</CardTitle>
                <CardDescription>Disease severity levels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={severityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Search & Filter Diseases</span>
              </CardTitle>
              <CardDescription>
                Find specific diseases by name, affected crops, type, or severity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search diseases or affected crops..."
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
                    <SelectItem value="bacterial">Bacterial</SelectItem>
                    <SelectItem value="viral">Viral</SelectItem>
                    <SelectItem value="fungal">Fungal</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm('');
                    setFilterType('all');
                    setFilterSeverity('all');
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
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              {filteredDiseases.length} {filteredDiseases.length === 1 ? 'Disease' : 'Diseases'}
            </h2>
            <div className="text-muted-foreground">
              Showing {filteredDiseases.length} of {diseases.length} diseases
            </div>
          </div>
        </motion.div>

        {/* Diseases Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {filteredDiseases.map((disease, index) => {
            const TypeIcon = getTypeIcon(disease.type);
            
            return (
              <motion.div
                key={`${disease.name}-${index}`}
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
                          <TypeIcon className={`w-5 h-5 ${getTypeColor(disease.type)}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{disease.name}</CardTitle>
                          <CardDescription>{disease.type}</CardDescription>
                        </div>
                      </div>
                      <Badge className={getSeverityColor(disease.severity)}>
                        {disease.severity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-medium text-muted-foreground">Affected Crops:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {disease.affectedCrops.map((crop, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {crop}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Prevention Measures */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <h2 className="text-2xl font-bold mb-6">Prevention & Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {preventionMeasures.map((measure, index) => {
              const Icon = measure.icon;
              return (
                <motion.div
                  key={measure.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full text-center hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <Icon className="w-8 h-8 text-primary mx-auto mb-2" />
                      <CardTitle className="text-lg">{measure.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{measure.description}</p>
                      <Badge className={
                        measure.effectiveness === 'High' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                        'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                      }>
                        {measure.effectiveness} Effectiveness
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {filteredDiseases.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No diseases found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
                setFilterSeverity('all');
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

export default Diseases;

