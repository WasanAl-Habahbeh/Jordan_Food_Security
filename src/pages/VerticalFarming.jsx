import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Building2, Droplets, Zap, TrendingUp, Leaf, Factory, Users, Globe } from 'lucide-react';
import data from '../data/data.json';

const VerticalFarming = () => {
  const techniques = data.verticalFarming.techniques;
  const companies = data.verticalFarming.companies;

  const waterSavingsData = techniques.map(technique => ({
    name: technique.name,
    savings: technique.waterSavings,
    color: technique.name === 'Aeroponics' ? '#10b981' : 
           technique.name === 'Hydroponics' ? '#3b82f6' : '#8b5cf6'
  }));

  const benefits = [
    {
      icon: Droplets,
      title: 'Water Efficiency',
      description: 'Up to 99% less water usage compared to traditional farming',
      value: '99%',
      color: 'text-blue-600'
    },
    {
      icon: Leaf,
      title: 'Year-Round Production',
      description: 'Continuous harvests regardless of weather conditions',
      value: '365',
      color: 'text-green-600'
    },
    {
      icon: Factory,
      title: 'Space Optimization',
      description: 'Vertical stacking maximizes production per square meter',
      value: '10x',
      color: 'text-purple-600'
    },
    {
      icon: Zap,
      title: 'Faster Growth',
      description: 'Controlled environment accelerates plant growth',
      value: '30%',
      color: 'text-orange-600'
    }
  ];

  const challenges = [
    {
      title: 'High Initial Investment',
      description: 'Significant upfront costs for infrastructure and technology',
      severity: 'high'
    },
    {
      title: 'Energy Consumption',
      description: 'LED lighting and climate control require substantial electricity',
      severity: 'medium'
    },
    {
      title: 'Technical Expertise',
      description: 'Requires skilled operators and maintenance personnel',
      severity: 'medium'
    },
    {
      title: 'Limited Crop Variety',
      description: 'Currently most suitable for leafy greens and herbs',
      severity: 'low'
    }
  ];

  const applications = [
    {
      icon: Building2,
      title: 'Urban Agriculture',
      description: 'Growing food in city centers and urban environments',
      examples: ['Rooftop farms', 'Indoor facilities', 'Shipping containers']
    },
    {
      icon: Globe,
      title: 'Desert Farming',
      description: 'Agricultural production in arid regions like Jordan',
      examples: ['Climate-controlled greenhouses', 'Water-efficient systems', 'Solar-powered operations']
    },
    {
      icon: Users,
      title: 'Food Security',
      description: 'Ensuring reliable food production for growing populations',
      examples: ['Local food systems', 'Reduced import dependency', 'Emergency food production']
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Vertical Farming in Jordan</h1>
          <p className="text-xl text-muted-foreground">
            Innovative agricultural solutions for sustainable food production in water-scarce environments.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Icon className={`w-12 h-12 mx-auto mb-2 ${benefit.color}`} />
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-3xl font-bold mb-2 ${benefit.color}`}>
                      {benefit.value}
                    </div>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Techniques and Water Savings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Water Savings Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Water Savings by Technique</CardTitle>
                <CardDescription>Percentage of water saved compared to traditional farming</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={waterSavingsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, 'Water Savings']} />
                    <Bar dataKey="savings" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Techniques Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Vertical Farming Techniques</CardTitle>
                <CardDescription>Modern methods used in Jordan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {techniques.map((technique, index) => (
                    <motion.div
                      key={technique.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.6 }}
                      className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{technique.name}</h3>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {technique.waterSavings}% savings
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{technique.description}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Companies Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Leading Companies in Jordan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {companies.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{company.name}</CardTitle>
                      <Badge variant="outline">{company.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{company.focus}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Applications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Applications & Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {applications.map((application, index) => {
              const Icon = application.icon;
              return (
                <motion.div
                  key={application.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <Icon className="w-8 h-8 text-primary mb-2" />
                      <CardTitle className="text-lg">{application.title}</CardTitle>
                      <CardDescription>{application.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {application.examples.map((example, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-sm text-muted-foreground">{example}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Challenges Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <h2 className="text-2xl font-bold mb-6">Challenges & Considerations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map((challenge, index) => (
              <motion.div
                key={challenge.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className={`h-full border-l-4 ${
                  challenge.severity === 'high' ? 'border-l-red-500' : 
                  challenge.severity === 'medium' ? 'border-l-orange-500' : 'border-l-yellow-500'
                } hover:shadow-lg transition-shadow`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{challenge.title}</CardTitle>
                      <Badge className={
                        challenge.severity === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                        challenge.severity === 'medium' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }>
                        {challenge.severity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{challenge.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default VerticalFarming;

