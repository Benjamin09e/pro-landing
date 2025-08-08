import { Code, Smartphone, Palette, ShoppingCart, Search, BarChart3, Globe, Database, Shield, Users } from 'lucide-react'

const Services = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const mainServices = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Développement Web",
      description: "Sites web modernes et applications sur mesure avec les dernières technologies.",
      features: ["React, Vue.js, Angular", "Node.js, PHP, Python", "Bases de données", "API REST & GraphQL"],
      price: "À partir de 2 500€"
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Applications Mobile",
      description: "Applications natives et hybrides pour iOS et Android.",
      features: ["React Native", "Flutter", "Swift & Kotlin", "Publication sur stores"],
      price: "À partir de 5 000€"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Design UI/UX",
      description: "Interfaces utilisateur modernes et expérience utilisateur optimisée.",
      features: ["Maquettes Figma", "Prototypage", "Tests utilisateurs", "Design system"],
      price: "À partir de 1 500€"
    },
    {
      icon: <ShoppingCart className="w-12 h-12" />,
      title: "E-commerce",
      description: "Boutiques en ligne performantes et sécurisées.",
      features: ["Shopify, WooCommerce", "Paiements sécurisés", "Gestion des stocks", "Analytics avancés"],
      price: "À partir de 3 500€"
    },
    {
      icon: <Search className="w-12 h-12" />,
      title: "SEO & Marketing",
      description: "Optimisation pour les moteurs de recherche et stratégies marketing.",
      features: ["Audit SEO complet", "Optimisation technique", "Content marketing", "Google Ads"],
      price: "À partir de 800€/mois"
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Analytics & Data",
      description: "Analyse de données et tableaux de bord personnalisés.",
      features: ["Google Analytics", "Dashboards custom", "Rapports automatisés", "KPI tracking"],
      price: "À partir de 1 200€"
    }
  ]

  const additionalServices = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Hébergement & Domaine",
      description: "Solutions d'hébergement performantes et gestion des domaines."
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Migration de données",
      description: "Migration sécurisée de vos données vers de nouvelles plateformes."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Sécurité & Maintenance",
      description: "Protection et maintenance continue de vos applications."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Formation équipes",
      description: "Formation de vos équipes aux nouveaux outils et technologies."
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-6">
            <img
              src="/images/services-professionnels.jpg"
              alt="Services professionnels"
              className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover h-48"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos Services Professionnels
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre gamme complète de services pour donner vie à vos projets digitaux
            avec expertise et innovation.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainServices.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group"
            >
              <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="border-t pt-6">
                <div className="text-2xl font-bold text-blue-600 mb-4">
                  {service.price}
                </div>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Demander un devis
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="bg-gray-50 rounded-3xl p-12">
          <div className="text-center mb-12">
            <div className="mb-6">
              <img
                src="/images/services-complementaires.jpg"
                alt="Services complémentaires"
                className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover h-48"
              />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Services Complémentaires
            </h3>
            <p className="text-lg text-gray-600">
              Des services additionnels pour un accompagnement complet
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="text-blue-600 mb-4">
                  {service.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  {service.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <div className="mb-6">
              <img
                src="/images/processus-travail.jpg"
                alt="Notre processus de travail"
                className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover h-48"
              />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Notre Processus
            </h3>
            <p className="text-lg text-gray-600">
              Une méthodologie éprouvée pour garantir le succès de vos projets
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Analyse",
                description: "Étude approfondie de vos besoins et objectifs"
              },
              {
                step: "02",
                title: "Conception",
                description: "Création des maquettes et architecture technique"
              },
              {
                step: "03",
                title: "Développement",
                description: "Réalisation avec les meilleures technologies"
              },
              {
                step: "04",
                title: "Livraison",
                description: "Tests, formation et mise en production"
              }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {process.title}
                </h4>
                <p className="text-gray-600">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
