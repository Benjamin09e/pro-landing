import { Code, Smartphone, Zap, Shield, Users, TrendingUp } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Développement Web",
      description: "Sites web modernes et applications sur mesure avec les dernières technologies."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Design Responsive",
      description: "Interfaces adaptées à tous les écrans pour une expérience utilisateur optimale."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimisée",
      description: "Code optimisé et temps de chargement ultra-rapides pour vos utilisateurs."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Sécurité Renforcée",
      description: "Protection avancée de vos données et de celles de vos utilisateurs."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Support Dédié",
      description: "Accompagnement personnalisé et support technique disponible 24/7."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Évolutivité",
      description: "Solutions scalables qui grandissent avec votre entreprise."
    }
  ]

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos Services Professionnels
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre gamme complète de services pour donner vie à vos projets digitaux
            avec expertise et innovation.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 hover:border-blue-200"
            >
              <div className="text-blue-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold">
            Découvrir tous nos services
          </button>
        </div>
      </div>
    </section>
  )
}

export default Features
