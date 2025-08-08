import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulation d'envoi du formulaire
    setTimeout(() => {
      setIsSubmitted(true)
      // Reset après 3 secondes
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          service: '',
          budget: '',
          message: ''
        })
      }, 3000)
    }, 1000)
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      info: "contact@prolanding.fr",
      description: "Réponse sous 24h"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Téléphone",
      info: "+33 1 23 45 67 89",
      description: "Lun-Ven 9h-18h"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Adresse",
      info: "123 Avenue des Champs-Élysées",
      description: "75008 Paris, France"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Horaires",
      info: "Lundi - Vendredi",
      description: "9h00 - 18h00"
    }
  ]

  const services = [
    "Développement Web",
    "Application Mobile",
    "Design UI/UX",
    "E-commerce",
    "SEO & Marketing",
    "Analytics & Data",
    "Autre"
  ]

  const budgets = [
    "Moins de 5 000€",
    "5 000€ - 15 000€",
    "15 000€ - 50 000€",
    "50 000€ - 100 000€",
    "Plus de 100 000€"
  ]

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-6">
            <img
              src="/images/informations-contact.jpg"
              alt="Contactez-nous"
              className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover h-48"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Contactez-nous
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Prêt à démarrer votre projet ? Notre équipe est là pour vous accompagner 
            et répondre à toutes vos questions.
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {info.title}
              </h3>
              <p className="text-gray-900 font-medium mb-1">
                {info.info}
              </p>
              <p className="text-gray-600 text-sm">
                {info.description}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Form & Map */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <div className="mb-6">
              <img
                src="/images/formulaire-contact.jpg"
                alt="Formulaire de contact"
                className="w-full rounded-lg shadow-lg object-cover h-48"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Parlez-nous de votre projet
            </h3>
            
            {isSubmitted ? (
              <div className="text-center p-8 bg-green-50 rounded-lg">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Message envoyé avec succès !
                </h4>
                <p className="text-gray-600">
                  Merci pour votre message. Notre équipe vous contactera dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Entreprise
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Service souhaité *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionnez un service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget estimé
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionnez votre budget</option>
                      {budgets.map((budget, index) => (
                        <option key={index} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Décrivez votre projet en détail..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Envoyer le message
                </button>
              </form>
            )}
          </div>

          {/* Map & Additional Info */}
          <div>
            <div className="mb-6">
              <img
                src="/images/venez-nous-rencontrer.jpg"
                alt="Venez nous rencontrer"
                className="w-full rounded-lg shadow-lg object-cover h-48"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Venez nous rencontrer
            </h3>
            
            {/* Map Placeholder */}
            <div className="bg-gray-200 h-64 rounded-lg mb-8 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Carte interactive</p>
                <p className="text-sm text-gray-500">123 Avenue des Champs-Élysées, Paris</p>
              </div>
            </div>

            {/* FAQ */}
            <div className="space-y-6">
              <div className="mb-4">
                <img
                  src="/images/faq.jpg"
                  alt="Questions fréquentes"
                  className="w-full max-w-xs rounded-lg shadow-md object-cover h-32"
                />
              </div>
              <h4 className="text-xl font-semibold text-gray-900">
                Questions fréquentes
              </h4>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h5 className="font-semibold text-gray-900 mb-2">
                    Quel est le délai moyen pour un projet ?
                  </h5>
                  <p className="text-gray-600 text-sm">
                    Le délai varie selon la complexité, généralement entre 4 à 12 semaines 
                    pour un projet standard.
                  </p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h5 className="font-semibold text-gray-900 mb-2">
                    Proposez-vous un devis gratuit ?
                  </h5>
                  <p className="text-gray-600 text-sm">
                    Oui, nous offrons une consultation gratuite et un devis détaillé 
                    pour tous vos projets.
                  </p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h5 className="font-semibold text-gray-900 mb-2">
                    Assurez-vous la maintenance ?
                  </h5>
                  <p className="text-gray-600 text-sm">
                    Nous proposons des contrats de maintenance et support technique 
                    adaptés à vos besoins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
