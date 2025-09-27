import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, Users, Droplets, Wheat, DollarSign, Globe } from 'lucide-react';
import data from '../data/data.json';

const Statistics = () => {
  const agricultureData = [
    { name: 'GDP Contribution', value: data.statistics.agriculture.gdpContribution, color: '#10b981' },
    { name: 'Water Consumption', value: data.statistics.agriculture.waterConsumption, color: '#3b82f6' },
    { name: 'Employment Share', value: 1.7, color: '#f59e0b' }
  ];

  const employmentData = [
    { name: 'Permanent', value: data.statistics.agriculture.employment.permanent, color: '#10b981' },
    { name: 'Seasonal', value: data.statistics.agriculture.employment.seasonal, color: '#3b82f6' },
    { name: 'Occasional', value: data.statistics.agriculture.employment.occasional, color: '#f59e0b' },
    { name: 'Non-Jordanian', value: data.statistics.agriculture.employment.nonJordanian, color: '#ef4444' }
  ];

  const waterUsageData = [
    { name: 'Agriculture', value: data.statistics.water.agricultureShare, color: '#10b981' },
    { name: 'Municipal', value: data.statistics.water.municipalShare, color: '#3b82f6' },
    { name: 'Industrial', value: data.statistics.water.industrialShare, color: '#f59e0b' }
  ];

  const foodSecurityTrend = [
    { year: '2015', index: 58.2 },
    { year: '2017', index: 59.1 },
    { year: '2019', index: 59.8 },
    { year: '2020', index: 60.4 },
    { year: '2022', index: 60.4 }
  ];

  const keyMetrics = [
    {
      icon: TrendingUp,
      title: 'GDP Contribution',
      value: `${data.statistics.agriculture.gdpContribution}%`,
      description: 'Agriculture\'s share of national GDP',
      trend: '+0.2% from last year'
    },
    {
      icon: Users,
      title: 'Employment',
      value: `${(data.statistics.agriculture.employment.total / 1000).toFixed(0)}K`,
      description: 'People employed in agriculture',
      trend: 'Stable workforce'
    },
    {
      icon: Droplets,
      title: 'Water Usage',
      value: `${data.statistics.water.agricultureShare}%`,
      description: 'Of total water consumption',
      trend: 'Down from 75% in 1995'
    },
    {
      icon: Wheat,
      title: 'Cultivated Area',
      value: `${data.statistics.agriculture.cultivatedArea}M`,
      description: 'Million donums under cultivation',
      trend: 'Steady growth'
    },
    {
      icon: Globe,
      title: 'Global Ranking',
      value: `#${data.statistics.foodSecurity.globalRanking}`,
      description: 'Food Security Index ranking',
      trend: 'Out of 113 countries'
    },
    {
      icon: DollarSign,
      title: 'Food Security Score',
      value: `${data.statistics.foodSecurity.globalFoodSecurityIndex}`,
      description: 'Out of 100 points',
      trend: 'Moderate food security'
    }
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Agricultural Statistics</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive data and insights into Jordan's agricultural sector and food security metrics.
          </p>
        </motion.div>

        {/* Key Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {keyMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{metric.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
                    <p className="text-xs text-green-600 mt-2">{metric.trend}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Agriculture Contribution Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Agriculture Sector Overview</CardTitle>
                <CardDescription>Key metrics as percentage of total</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={agricultureData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                    <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Employment Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Employment Distribution</CardTitle>
                <CardDescription>Agricultural workforce breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={employmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {employmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [value.toLocaleString(), 'Workers']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Water Usage Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Water Usage by Sector</CardTitle>
                <CardDescription>Distribution of water consumption</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={waterUsageData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {waterUsageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Food Security Trend */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Food Security Index Trend</CardTitle>
                <CardDescription>Global Food Security Index over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={foodSecurityTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip formatter={(value) => [value, 'Index Score']} />
                    <Line 
                      type="monotone" 
                      dataKey="index" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Additional Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Key Agricultural Facts</CardTitle>
              <CardDescription>Important statistics about Jordan's agricultural sector</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {data.statistics.agriculture.landholdings.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Land Holdings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {data.statistics.agriculture.animalHoldings.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Animal Holdings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {data.statistics.water.perCapitaAnnual}m³
                  </div>
                  <div className="text-sm text-muted-foreground">Water per Capita/Year</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {data.statistics.foodSecurity.undernourishment}%
                  </div>
                  <div className="text-sm text-muted-foreground">Undernourishment Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Statistics;

