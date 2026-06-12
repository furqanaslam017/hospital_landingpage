import React, { useState } from 'react'
import SectionHeading from './SectionHeading'

interface FAQItem {
  question: string
  answer: string
}

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0) // First item open by default

  const faqItems: FAQItem[] = [
    {
      question: 'How does the hospital management system improve patient care?',
      answer: 'Our system streamlines patient data management, reduces waiting times through efficient scheduling, enables quick access to medical histories, and facilitates better coordination between departments. This results in faster diagnoses, reduced errors, and improved overall patient satisfaction.',
    },
    {
      question: 'Is the system compliant with healthcare regulations?',
      answer: 'Yes, our system is fully compliant with HIPAA, GDPR, and other regional healthcare regulations. We implement end-to-end encryption, regular security audits, role-based access controls, and maintain detailed audit logs to ensure complete data protection and regulatory compliance.',
    },
    {
      question: 'Can the system integrate with existing hospital infrastructure?',
      answer: 'Absolutely. Our system is designed with flexibility in mind and supports integration with existing EMR/EHR systems, laboratory equipment, imaging systems, and billing software through standard APIs and HL7 protocols. Our team provides full support during the integration process.',
    },
    {
      question: 'What kind of training and support do you provide?',
      answer: 'We offer comprehensive onboarding including initial system setup, staff training sessions, video tutorials, and documentation. Our 24/7 support team is available via phone, email, and chat. We also provide regular system updates and feature enhancements based on user feedback.',
    },
    {
      question: 'How does the billing and insurance module work?',
      answer: 'The billing module automates invoice generation, tracks payments, manages insurance claims, and handles co-payments. It supports multiple payment methods, generates detailed financial reports, and integrates with major insurance providers for real-time eligibility verification and claim processing.',
    },
    {
      question: 'What measures are in place for data backup and recovery?',
      answer: 'We implement automated daily backups with redundant storage across multiple secure locations. Our disaster recovery plan ensures 99.9% uptime with rapid restoration capabilities. All data is encrypted during storage and transmission, with point-in-time recovery options available.',
    },
  ]

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      className="relative py-2"
      style={{
        width: '100%',
      }}
    >
      <div className="mx-auto  ">
        {/* Section Header */}
        <SectionHeading title="Frequently Asked Questions" subtitle="Everything you need to know about our hospital management system. Can't find the answer? Contact our support team" align="center" />

        {/* FAQ Items */}
        <div className="my-6 mx-auto rounded-2xl space-y-4 px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 py-8 sm:py-12"
          style={{
            backgroundColor: '#F4E8FF',
            width: '100%',
            maxWidth: '1200px',
            borderRadius: '10px',
          }}>
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg transition-all duration-200 hover:shadow-md"

            >
              <button
                onClick={() => toggleAccordion(index)}
                className="flex w-full items-center justify-between px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 text-left transition-colors"
                style={{
                  backgroundColor: '#9d45e6'
                }}>
                <h3 className="pr-4 sm:pr-8 font-poppins text-sm sm:text-base md:text-lg font-semibold text-white leading-tight">
                  {item.question}
                </h3>
                <svg
                  className={`h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 flex-shrink-0 text-white transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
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
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="border-t border-purple-300/30 px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 bg-[#ffffff]">
                  <p className="text-[#a25bdf] leading-relaxed text-xs sm:text-sm md:text-base">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="rounded-2xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 py-8 sm:py-12 text-center text-[#9d45e6]"
                 style={{
                  backgroundColor: '#e5d4f4',
                  width: '100%',
                  maxWidth: '1200px',
                  borderRadius: '10px',
                }}>
          <h3 className="mb-2 font-poppins text-lg sm:text-xl md:text-2xl font-bold">
            Still have questions?
          </h3>
          <p className="mb-4 sm:mb-6 text-[#9d45e6] text-sm sm:text-base">
            Can't find the answer you're looking for? Our support team is here to help.
          </p>
          <button className="rounded-lg px-4 sm:px-6 py-2 sm:py-3 font-semibold text-white transition-all hover:shadow-lg text-sm sm:text-base"
          style={{
            backgroundColor: '#9d45e6'
          }}>
            Contact Support
          </button>
        </div>
      </div>
    </section>
  )
}

export default FAQ
