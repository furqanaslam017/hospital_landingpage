import { useEffect, useState } from 'react'
import logo from '../assets/careplus.png'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function Navbar() {
  const [scrolled, setScrolled] = useState(true)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'overview', 'features', 'pricing', 'faqs', 'contact']
      const scrollPosition = window.scrollY + 150 // Offset for navbar height

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    handleScroll() // Check initial position
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (mobileMenuOpen && !target.closest('header')) {
        setMobileMenuOpen(false)
      }
      if (productsDropdownOpen && !target.closest('.products-dropdown')) {
        setProductsDropdownOpen(false)
      }
    }

    if (mobileMenuOpen || productsDropdownOpen) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [mobileMenuOpen, productsDropdownOpen])

  const links = [
    { href: '#home', label: 'Home', id: 'home' },
    { href: '#overview', label: 'Overview', id: 'overview' },
    { href: '#features', label: 'Features', id: 'features' },
    { href: '#pricing', label: 'Pricing', id: 'pricing' },
    { href: '#faqs', label: "FAQ's", id: 'faqs' },
    { href: '#contact', label: 'Contact Us', id: 'contact' },
  ]

  return (
    <>
    <header
      className={cn(
        'sticky top-2 z-50 backdrop-blur-2xl border border-white/20 bg-white/60 transition-all duration-300',
        scrolled
          ? 'mx-[10%] w-[80%] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden'
          : 'w-full rounded-none border-b shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
      )}
    >
      <div className="relative">
        {/* dispersion tint + highlight sweep */}
        <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]">
          <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/10 via-white/10 to-indigo-500/10"></div>
          <div className="absolute -inset-x-8 -top-24 h-48 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(255,255,255,0.35),transparent)]"></div>
        </div>

        <div className="relative mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3">
          {/* Brand */}
          <a href="#home" className="group flex items-center gap-3">
            <img
              src={logo}
              alt="CarePlus Logo"
              className="h-11 w-11 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="hidden sm:block">
              <span className="block text-base font-bold tracking-tight text-[#49267E] drop-shadow-sm">CarePlus</span>
              <span className="block text-xs font-medium text-[#9178A5]">Powering the Future of Care</span>
            </div>
          </a>

          {/* Links */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/40 p-1 ring-1 ring-white/40 backdrop-blur-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35),0_6px_20px_rgba(99,102,241,0.1)]">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  activeSection === link.id
                    ? 'relative inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold text-purple-900 shadow-[0_6px_24px_rgba(168,85,247,0.35)] ring-1 ring-white/50 bg-[linear-gradient(135deg,#e9d5ff_0%,#f3e8ff_50%,#e9d5ff_100%)] transition-all duration-300'
                    : 'inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium text-slate-700/90 hover:text-slate-900 transition-all duration-300'
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Products Dropdown */}
            <div className="relative hidden sm:inline-block products-dropdown">
              <button
                            style={productsDropdownOpen ?  { backgroundColor: 'transparent' } : { backgroundColor: '#decff5' }}
                onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#9c68ea] hover:text-[#845dbd] transition-colors"
              >
                Products
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${productsDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button >

            </div>
            
            <a href="#contact" className="hidden sm:block">
              <Button className="rounded-full shadow-[0_8px_24px_rgba(109,40,217,0.35)]" size="sm">
                Get in Touch
              </Button>
            </a>
            
            {/* Mobile menu button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                console.log('Mobile menu clicked, current state:', mobileMenuOpen)
                setMobileMenuOpen(!mobileMenuOpen)
              }}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-[#49267E] hover:bg-slate-100/50 transition-colors border border-red-500"
              aria-label="Toggle mobile menu"
              type="button"
            style={
              mobileMenuOpen ? { backgroundColor: 'transparent' } : { backgroundColor: '#6d28d9' }
            }>
              <svg
                className={`w-6 h-6 transition-transform duration-200 ${mobileMenuOpen ? 'rotate-90' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

    </header>
    
    {/* Products Dropdown - Outside header to avoid width constraints */}
    {productsDropdownOpen && (
      <div 
        className="fixed z-50 bg-white rounded-xl shadow-xl border border-gray-200 w-80"
        style={{ 
          top: scrolled ? '80px' : '70px',
          right: scrolled ? '12%' : '4%'
        }}
      >
        <div className="p-4">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
            Comprehensive Healthcare Solutions for Every Need
          </div>
          
          <div className="space-y-3">
            <a href="#" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-semibold text-slate-800 mb-1">Hospital</div>
              <div className="text-sm text-gray-600">Complete Review of Hospital Management System</div>
            </a>
            
            <a href="#" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-semibold text-slate-800 mb-1">Pharmacy</div>
              <div className="text-sm text-gray-600">Advance Pharmacy operations Platforms</div>
            </a>
            
            <a href="#" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-semibold text-slate-800 mb-1">Labs</div>
              <div className="text-sm text-gray-600">Laboratory information Management System</div>
            </a>
          </div>
        </div>
      </div>
    )}
    
    {/* Mobile Menu - Outside header to avoid width constraints */}
    <div
      className={`md:hidden fixed left-0 right-0 z-40 bg-white/100 border-t border-purple-700 shadow-xl ${
        mobileMenuOpen ? 'block' : 'hidden'
      }`}
      style={{ top: scrolled ? '80px' : '70px' }}
    >
        <nav className="px-6 py-4">
          <div className="space-y-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeSection === link.id
                    ? 'bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-900 shadow-sm'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          
          {/* Mobile Actions */}
          <div className="mt-4 pt-4 border-t border-slate-200/50 space-y-3">
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center text-sm font-semibold text-slate-800 hover:text-slate-900 py-2"
            >
              Book a Demo
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block"
            >
              <Button className="w-full rounded-xl shadow-[0_8px_24px_rgba(109,40,217,0.35)]" size="sm">
                Get in Touch
              </Button>
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}

export default Navbar
