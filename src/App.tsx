import './App.css'
import Navbar from './components/Navbar'
import HeroParallax from './components/parallax/HeroParallax.jsx'
import OverviewSection from './components/OverviewSection'
import SectionHeading from './components/SectionHeading'
import OverviewSectionleft from './components/OverviewSectionleft'
import CoreFeatures from './components/CoreFeatures'
import FAQ from './components/FAQ'
import Pricing from './components/Pricing'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import Performance from './assets/dashboard/Performance overview.jpeg'
import Settings from './assets/dashboard/Settings.jpeg'
import reports from './assets/dashboard/Doctor reports.jpeg'
import ipd from './assets/dashboard/ipd dashboard.jpeg'
import todaystoken from './assets/dashboard/todays token.jpeg'
import generate from './assets/dashboard/generate token.jpeg'
import backup from './assets/dashboard/Backup.jpeg'



// removed unused heroimage import

function App() {
  return (
    <>
      <Navbar />
      <div id="home">
        <HeroParallax />
      </div>
      <div id="overview">
        <SectionHeading title="Dashboard Overview" subtitle="Hospital Operations with Smart Management" align="center" />
      </div>
      <OverviewSection
        imageSrc={Performance}
        title="Doctors Performance Overview"
        lighttitle="Doctors"
        subtitle="Track performance metrics and trends for every physician."
        list1="Revenue and commission analytics"
        list2="Total and returning patients"
        list3="Growth rate and appointment conversion"
      />
      <OverviewSectionleft
        imageSrc={todaystoken}
        title="Today's Token Status"
        lighttitle="Today's Tokens"
        subtitle="Live view of patient token generation and service flow."
        list1="Tokens generated and assigned"
        list2="Currently served vs waiting"
        list3="Average wait and handling time"
      />
      <OverviewSection
        imageSrc={generate}
        title="Generate Tokens"
        lighttitle="Tokens"
        subtitle="Create and manage patient tokens across departments."
        list1="Instant token creation with priority"
        list2="QR codes and SMS notifications"
        list3="Department-wise counters and routing"
      />
      <OverviewSectionleft
        imageSrc={backup}
        title="Backup & Restore"
        lighttitle="Backup"
        subtitle="Protect your data with automated secure backups."
        list1="Scheduled daily and on-demand backups"
        list2="Restore points with integrity checks"
        list3="End-to-end encryption and audit logs"
      />
      <OverviewSection
        imageSrc={reports}
        title="Doctor Reports"
        lighttitle="Reports"
        subtitle="Comprehensive reporting for outcomes and finances."
        list1="Per-doctor revenue and commission"
        list2="Patient volume and satisfaction indices"
        list3="Procedure mix and referral sources"
      />
      <OverviewSectionleft
        imageSrc={ipd}
        title="IPD Dashboard"
        lighttitle="IPD"
        subtitle="In‑patient department operations at a glance."
        list1="Admissions, discharges, and transfers"
        list2="Bed occupancy and availability"
        list3="Average length of stay and turnaround"
      />
      <OverviewSection
        imageSrc={Settings}
        title="Hospital Settings"
        lighttitle="Settings"
        subtitle="Manage and customize every module to your workflow."
        list1="Role-based access and permissions"
        list2="Department and service configuration"
        list3="Branding, notifications, and billing"
      />

<div id="features">
<SectionHeading title="Core Features" subtitle="Everything Your Hospital Needs in One Platform, Here Our Core Features" align="center" />
<CoreFeatures />
</div>

<div id="pricing">
<Pricing />
</div>

<div id="faqs">
<FAQ />
</div>

<div id="contact">
<ContactUs />
</div>

<Footer />

    </>
  )
}

export default App  