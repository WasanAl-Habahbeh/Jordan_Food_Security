import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Droplets, Zap, Recycle, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';
import data from '../data/data.json';

const Irrigation = () => {
  const irrigationData = data.irrigationSystems.map(system => ({
    name: system.type,
    value: system.percentage,
    description: system.description
  }));

  const waterEfficiencyData = [
    { method: 'Traditional Irrigation', efficiency: 40, color: '#ef4444' },
    { method: 'Drip Irrigation', efficiency: 90, color: '#10b981' },
    { method: 'Sprinkler Systems', efficiency: 75, color: '#3b82f6' },
    { method: 'Micro-irrigation', efficiency: 95, color: '#8b5cf6' }
  ];

  const challenges = [
    {
      icon: AlertTriangle,
      title: 'Water Scarcity',
      description: 'Jordan has less than 100m³ per capita annually, well below the water scarcity threshold',
      severity: 'high'
    },
    {
      icon: TrendingDown,
      title: 'Declining Water Table',
      description: 'Groundwater levels are dropping due to over-extraction and climate change',
      severity: 'high'
    },
    {
      icon: Droplets,
      title: 'Water Loss',
      description: 'High proportion of water loss in distribution networks and inefficient usage',
      severity: 'medium'
    }
  ];

  const solutions = [
    {
      icon: CheckCircle,
      title: 'Drip Irrigation',
      description: 'Highly efficient water delivery system that reduces water usage by up to 50%',
      impact: 'High water savings'
    },
    {
      icon: Recycle,
      title: 'Wastewater Treatment',
      description: 'Treating and reusing wastewater for agricultural irrigation',
      impact: 'Sustainable water source'
    },
    {
      icon: Zap,
      title: 'Smart Irrigation',
      description: 'IoT-enabled systems that optimize water usage based on soil moisture and weather',
      impact: 'Precision agriculture'
    }
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b'];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Irrigation Systems in Jordan</h1>
          <p className="text-xl text-muted-foreground">
            Exploring water management and irrigation technologies used in Jordan's agricultural sector.
          </p>
        </motion.div>

        {/* Key Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <Card className="text-center">
            <CardHeader>
              <Droplets className="w-12 h-12 text-blue-500 mx-auto mb-2" />
              <CardTitle>Water per Capita</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {data.statistics.water.perCapitaAnnual}m³
              </div>
              <p className="text-sm text-muted-foreground">
                Annual water availability per person (Global average: {data.statistics.water.globalAverage.toLocaleString()}m³)
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <TrendingDown className="w-12 h-12 text-orange-500 mx-auto mb-2" />
              <CardTitle>Agricultural Water Use</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {data.statistics.water.agricultureShare}%
              </div>
              <p className="text-sm text-muted-foreground">
                Of total water consumption (down from 75% in 1995)
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Recycle className="w-12 h-12 text-green-500 mx-auto mb-2" />
              <CardTitle>Treated Wastewater</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 mb-2">6%</div>
              <p className="text-sm text-muted-foreground">
                Of irrigation water comes from treated wastewater
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Irrigation Sources */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Irrigation Water Sources</CardTitle>
                <CardDescription>Distribution of water sources for irrigation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={irrigationData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {irrigationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Water Efficiency */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Irrigation Method Efficiency</CardTitle>
                <CardDescription>Water use efficiency by irrigation method</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={waterEfficiencyData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="method" type="category" width={120} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Efficiency']} />
                    <Bar dataKey="efficiency" fill="#10b981" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Irrigation Sources Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Irrigation Water Sources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.irrigationSystems.map((system, index) => (
              <motion.div
                key={system.type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{system.type}</CardTitle>
                      <div className="text-2xl font-bold text-primary">{system.percentage}%</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{system.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Challenges Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Water Management Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <motion.div
                  key={challenge.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className={`h-full border-l-4 ${
                    challenge.severity === 'high' ? 'border-l-red-500' : 'border-l-orange-500'
                  } hover:shadow-lg transition-shadow`}>
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-6 h-6 ${
                          challenge.severity === 'high' ? 'text-red-500' : 'text-orange-500'
                        }`} />
                        <CardTitle className="text-lg">{challenge.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{challenge.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Solutions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <h2 className="text-2xl font-bold mb-6">Innovative Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <Icon className="w-6 h-6 text-green-500" />
                        <CardTitle className="text-lg">{solution.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-3">{solution.description}</p>
                      <div className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                        {solution.impact}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Irrigation;

