import React, { useState } from 'react'
import SectionHeading from './SectionHeading'

interface PricingFeature {
  text: string
  icon?: string
}

interface PricingPlan {
  name: string
  subtitle: string
  price: string
  // period: string
  features: PricingFeature[]
  detailedFeatures: PricingFeature[]
  isPopular?: boolean
  buttonText: string
}

const Pricing: React.FC = () => {
  const [expandedPlans, setExpandedPlans] = useState<{ [key: number]: boolean }>({})

  const toggleExpanded = (index: number) => {
    setExpandedPlans(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const handleWhatsAppMessage = (plan: PricingPlan) => {
    const phoneNumber = "923296273720"
    const message = `Hello! I'm interested in the ${plan.name} for ${plan.price}.

${plan.subtitle}

Main Features:
${plan.features.map(feature => `• ${feature.text}`).join('\n')}

Additional Features:
${plan.detailedFeatures.map(feature => `• ${feature.text}`).join('\n')}

Please provide more information about this package and how to get started.

Thank you!`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank')
  }

  const pricingPlans: PricingPlan[] = [
    {
      name: 'Basic Package',
      subtitle: 'Essential Tools for Healthcare Management',
      price: 'PKR 49k',
      // period: '/Lifetime',
      features: [
        { text: 'Hospital Operations Management' },
        { text: 'Patient Registration & Records' },
        { text: 'Basic Appointment Scheduling' },
        { text: 'Essential Reporting Tools' },
      ],
      detailedFeatures: [
        { text: 'OPD Management' },
        { text: 'Data Backup' },
        { text: 'Receptionist Module' },
        { text: 'Token Generation' },
        { text: 'Report Management' },
        { text: 'Manual Prescription' },
        { text: 'Patient Medical History' },
        { text: 'Doctor Salary Management' },
      ],
      buttonText: 'Choose Your Plan',
    },
    {
      name: 'Professional Package',
      subtitle: 'Cutting-Edge Tools for Effortless Healthcare Management',
      price: 'PKR 449k',
        // period: '/Lifetime',
      features: [
        { text: 'Advanced Hospital Management' },
        { text: 'Multi-Department Coordination' },
        { text: 'Staff & Resource Management' },
        { text: 'Financial Analytics & Tracking' },
      ],
      detailedFeatures: [
        { text: 'All Basic Features' },
        { text: 'Advanced Salary Management' },
        { text: 'Expenses Tracking' },
        { text: 'IPD Management' },
        { text: 'Multi-location Networking' },
        { text: 'Staff Attendance' },
        { text: 'Complete Staff Management' },
        { text: 'Doctor Performance Analytics' },
        { text: 'Total Finance Management' },
      ],
      isPopular: true,
      buttonText: 'Choose Your Plan',
    },
    {
      name: 'Enterprise Package',
      subtitle: 'Vital Tools for Streamlined Healthcare Management',
      price: 'PKR 149k',
      // period: '/Lifetime',
      features: [
        { text: 'Complete Hospital Ecosystem' },
        { text: 'Integrated Laboratory & Pharmacy' },
        { text: 'Advanced Security & Compliance' },
        { text: 'Business Intelligence & Analytics' },
      ],
      detailedFeatures: [
        { text: 'All Pro Features' },
        { text: 'Multi-Panel System' },
        { text: 'Integrated Laboratory' },
        { text: 'Pharmacy Integration' },
        { text: 'Advanced Networking' },
        { text: 'Advanced Finance System' },
        { text: 'Enhanced Security' },
        { text: 'Business Intelligence' },
      ],
      buttonText: 'Choose Your Plan',
    },
  ]

  return (
    <section className="relative py-8 sm:py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <SectionHeading 
          title="Choose Your Perfect Plan" 
          subtitle="Select the package that best fits your healthcare management needs" 
          align="center" 
        />

        {/* Pricing Cards */}
        <div className="mt-8 sm:mt-12 md:mt-16 flex w-full flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative w-full max-w-sm ${
                plan.isPopular 
                  ? 'lg:scale-110 lg:z-10' 
                  : 'lg:scale-100'
              }`}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute mt-6 sm:mt-8 -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <div 
                    className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium text-[#f6f2f9]"
                    style={{ backgroundColor: '#9d45e6' }}
                  >
                    MOST POPULAR PLAN
                  </div>
                </div>
              )}

              {/* Pricing Card */}
              <div
                className={`relative mx-1 sm:mx-1.5 mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl transition-all duration-300 hover:shadow-2xl ${
                  plan.isPopular 
                    ? 'border-2 sm:border-4' 
                    : 'border-2 sm:border-4'
                }`}
                  style={{
                  backgroundColor: plan.isPopular ? '#E5D4F4' : '#E5D4F4',
                  borderColor: '#9d45e6',
                }}
              >
                {/* Plan Header */}
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#34025d] mb-2">
                    {plan.name}
                    {plan.isPopular && (
                      <span className="text-sm sm:text-base md:text-lg font-normal block sm:inline" style={{ color: '#9d45e6' }}>
                        {' '}(Recommended)
                      </span>
                    )}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed px-2">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Price */}
                <div className="text-center mb-6 sm:mb-8">
                  <div className="flex items-baseline justify-center">
                    <span 
                      className="text-3xl sm:text-4xl md:text-5xl font-semibold"
                      style={{ color: '#9d45e6' }}
                    >
                      {plan.price}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div 
                  className="w-full h-px mb-6"
                  style={{ backgroundColor: '#9d45e6', opacity: 0.3 }}
                />

                {/* Features */}
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-2 sm:gap-3">
                      <div 
                        className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center mt-0.5"
                        style={{ backgroundColor: '#9d45e6' }}
                      >
                        <svg
                          className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-800 text-xs sm:text-sm leading-relaxed">
                        {feature.text}
                      </span>
                    </div>
                  ))}

                  {/* Expandable Detailed Features */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      expandedPlans[index] 
                        ? 'max-h-96 opacity-100' 
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="space-y-3 sm:space-y-4 pt-2">
                      {plan.detailedFeatures.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-2 sm:gap-3">
                          <div 
                            className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center mt-0.5"
                            style={{ backgroundColor: '#9d45e6' }}
                          >
                            <svg
                              className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <span className="text-gray-800 text-xs sm:text-sm leading-relaxed">
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleWhatsAppMessage(plan)}
                  className="w-full py-3 sm:py-4 px-4 sm:px-6 rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-base md:text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 text-white hover:opacity-90"
                  style={{
                    backgroundColor: '#9d45e6',
                    border: 'none',
                  }}
                >
                  {plan.buttonText}
                </button>

                {/* Expand Button */}
                <button
                  onClick={() => toggleExpanded(index)}
                  className="w-full mt-3 sm:mt-4 py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl sm:rounded-2xl font-medium text-xs sm:text-sm transition-all duration-300 transform hover:scale-105"
                  style={{ 
                    color: '#9d45e6',
                    backgroundColor: '#e5d4f4',
                    border: '2px solid #9d45e6',
                  }}
                >
                  <div className="flex items-center justify-center gap-1 sm:gap-2">
                    <span>
                      {expandedPlans[index] ? 'Show Less Features' : 'See More Features'}
                    </span>
                    <svg
                      className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 ${
                        expandedPlans[index] ? 'rotate-180' : 'rotate-0'
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            All plans include 24/7 support and regular updates. 
            <span className="font-semibold"> No setup fees.</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Pricing
