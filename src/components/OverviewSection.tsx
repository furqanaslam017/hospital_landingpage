import React from 'react'
interface OverviewSectionProps {
  title?: string
  subtitle?: string
  imageSrc?: string
  lighttitle?: string
  list1?: string
  list2?: string
  list3?: string
}

const OverviewSection: React.FC<OverviewSectionProps> = ({
  imageSrc = '',
  title = 'Dashboard Overview',
  subtitle = 'Hospital Operations with Smart Management',
  lighttitle = 'Doctors',
  list1 = 'List 1',
  list2 = 'List 2',
  list3 = 'List 3',
}) => {
  return (
    <section
      id="overview"
      className="relative py-4"
      style={{
        width: '80%',
        marginLeft: '15%', // 15% left offset
        marginRight: '3%', // 5% right offset
      }}
    >
      <div className="rounded-2xl h-[400px] border border-purple-200/50 bg-purple-50/80 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-20 items-stretch">
          {/* Image 65% */}
          <div className="relative p-3 md:p-4 border-radius-2xl col-span-12 md:col-span-13 bg-gradient-to-br from-purple-50 to-violet-100/60">
            <img
              src={imageSrc}
              alt="Dashboard overview"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Text 35% */}
          <div className="col-span-12 md:col-span-7 flex flex-col justify-center gap-1 px-6 md:px-8 bg-purple-50/90">
          <div className="mt-1 inline-flex self-start rounded-full bg-purple-600/10 px-3 py-1 text-[16px] font-semibold uppercase tracking-wider text-purple-700 ring-1 ring-purple-600/20">
                {lighttitle}
              </div>
              <h3 className="font-poppins text-2xl font-extrabold leading-tight text-[#6f2adc] md:text-3xl">
              {title}
            </h3>
            <p className="text-sm md:text-base text-slate-600">{subtitle}</p>

            <ul className="mt-1 space-y-1 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-purple-600">✓</span>
                    {list1}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-purple-600">✓</span>
                {list2}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-purple-600">✓</span>
                {list3}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OverviewSection
