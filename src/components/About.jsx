import { Award, Lightbulb, Clock, Heart, Shield, Users } from 'lucide-react'

const About = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const team = [
    {
      name: "Marie Dubois",
      role: "CEO & Fondatrice",
      image: "/images/sophie-laurent.jpg",
      description: "10 ans d'expérience dans le digital, passionnée par l'innovation."
    },
    {
      name: "Thomas Martin",
      role: "CTO",
      image: "/images/thomas-martin.jpg",
      description: "Expert en architecture logicielle et nouvelles technologies."
    },
    {
      name: "Sophie Laurent",
      role: "Lead Designer",
      image: "/images/sophie-laurent.jpg",
      description: "Créatrice d'expériences utilisateur exceptionnelles."
    },
    {
      name: "Alexandre Petit",
      role: "Lead Developer",
      image: "/images/alexandre-petit.jpg",
      description: "Développeur full-stack avec une expertise en React et Node.js."
    }
  ]

  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet, en utilisant les meilleures pratiques et technologies."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description: "Toujours à la pointe des nouvelles technologies pour offrir des solutions innovantes."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Ponctualité",
      description: "Respect strict des délais et des engagements pris envers nos clients."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion",
      description: "Une équipe passionnée par le digital et motivée par la réussite de vos projets."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Confiance",
      description: "Transparence totale et communication constante tout au long de nos collaborations."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration",
      description: "Travail en étroite collaboration avec nos clients pour des résultats optimaux."
    }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="mb-6">
              <img
                src="/images/notre-histoire.jpg"
                alt="Notre histoire"
                className="w-full rounded-lg shadow-lg object-cover h-64"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              À propos de ProLanding
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              ProLanding est née d'une vision simple : rendre l'excellence digitale accessible 
              à toutes les entreprises, quelle que soit leur taille. Fondée en 2019 par une équipe 
              de passionnés du web, notre agence s'est rapidement imposée comme un acteur 
              incontournable du digital.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Aujourd'hui, avec plus de 500 projets réalisés et une équipe de 15 experts, 
              nous continuons d'innover pour offrir à nos clients des solutions sur mesure 
              qui dépassent leurs attentes.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Projets réalisés</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                <div className="text-gray-600">Clients satisfaits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">15</div>
                <div className="text-gray-600">Experts</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/equipe-travail.jpg"
              alt="Notre équipe"
              className="w-full h-auto rounded-2xl shadow-xl object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold text-blue-600 mb-1">5 ans</div>
              <div className="text-gray-600 text-sm">D'expertise</div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <div className="mb-6">
              <img
                src="/images/nos-valeurs.jpg"
                alt="Nos valeurs"
                className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover h-48"
              />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h3>
            <p className="text-lg text-gray-600">
              Les principes qui guident notre travail au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="text-blue-600 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-16">
            <div className="mb-6">
              <img
                src="/images/notre-equipe.jpg"
                alt="Notre équipe"
                className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover h-48"
              />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Notre Équipe
            </h3>
            <p className="text-lg text-gray-600">
              Rencontrez les experts qui donnent vie à vos projets
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h4>
                  <div className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
