import { ArrowRight, Mail, Phone } from 'lucide-react'

const CTA = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à transformer votre vision en réalité ?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir 
            comment nous pouvons vous aider à atteindre vos objectifs digitaux.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Démarrer un projet
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Demander un devis gratuit
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-white">
              <Mail className="w-6 h-6" />
              <span className="text-lg">contact@prolanding.fr</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white">
              <Phone className="w-6 h-6" />
              <span className="text-lg">+33 1 23 45 67 89</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
