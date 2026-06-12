import React from 'react'
import graphics from '../assets/graphics.png'

interface FeatureCard {
  icon: string
  title: string
  description: string
  points: string[]
}

const CoreFeatures: React.FC = () => {
  const features: FeatureCard[] = [
    {
      icon: '🏥',
      title: 'Patient Management',
      description: 'Comprehensive patient care tracking system',
      points: [
        'Electronic health records',
        'Appointment scheduling',
        'Treatment history',
      ],
    },
    {
      icon: '💊',
      title: 'Pharmacy Integration',
      description: 'Seamless medication and inventory management',
      points: [
        'Drug inventory tracking',
        'Prescription management',
        'Automatic refill alerts',
      ],
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Real-time insights and performance metrics',
      points: [
        'Revenue analytics',
        'Patient flow metrics',
        'Department KPIs',
      ],
    },
    {
      icon: '🔔',
      title: 'Smart Notifications',
      description: 'Automated alerts and reminder system',
      points: [
        'Appointment reminders',
        'Critical alerts',
        'Staff notifications',
      ],
    },
    {
      icon: '💰',
      title: 'Billing & Finance',
      description: 'Complete financial management solution',
      points: [
        'Automated invoicing',
        'Insurance claims',
        'Payment tracking',
      ],
    },
    {
      icon: '👥',
      title: 'Staff Management',
      description: 'Efficient workforce scheduling and tracking',
      points: [
        'Shift scheduling',
        'Attendance tracking',
        'Performance monitoring',
      ],
    },
  ]

  return (
    <section className="w-full px-[1%] mt-8">
      <div
        className="rounded-2xl"
        style={{
          backgroundColor: '#F4E8FF',
          paddingTop: '48px',
          paddingBottom: '48px',
          paddingLeft: '24px',
          paddingRight: '24px',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Card Header with Icon and Graphics */}
              <div className="flex items-start justify-between mb-4">
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                
                {/* Decorative Graphics */}
                <div className= "rounded-full bg-gradient-to-br from-purple-200/30 to-pink-200/30" />
                <img className='h-18 w-auto' src={graphics} alt="" />

              </div>

              {/* Title */}
              <h3 className="mb-2 font-poppins text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="mb-4 text-sm text-gray-600">{feature.description}</p>

              {/* Points */}
              <ul className="mb-6 space-y-2">
                {feature.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-1 text-purple-500">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>


            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CoreFeatures
