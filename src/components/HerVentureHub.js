import React, { useState } from 'react';
import { ChevronDown, TrendingUp, Users, DollarSign, Award, Globe, Menu, X } from 'lucide-react';

export default function HerVentureHub() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                HerVenture Hub
              </span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['home', 'research', 'solution', 'impact', 'financials'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize hover:text-purple-600 transition-colors ${
                    activeSection === section ? 'text-purple-600 font-semibold' : 'text-gray-700'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'research', 'solution', 'impact', 'financials'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-3 py-2 capitalize hover:bg-purple-50 rounded-md"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Empowering Women Entrepreneurs in Vietnam
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Closing Vietnam's $6.2 billion credit gap for women-led SMEs through fintech, mentorship, and social commerce
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="bg-white rounded-lg shadow-md p-6 min-w-[200px]">
                <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-gray-800">$6.2B</div>
                <div className="text-sm text-gray-600">Financing Gap</div>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 min-w-[200px]">
                <Users className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-gray-800">6M</div>
                <div className="text-sm text-gray-600">Women-Owned SMEs</div>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 min-w-[200px]">
                <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-gray-800">3x</div>
                <div className="text-sm text-gray-600">Faster Growth</div>
              </div>
            </div>
            <button
              onClick={() => scrollToSection('solution')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all inline-flex items-center space-x-2"
            >
              <span>Explore the Solution</span>
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Research Findings</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-purple-800">Methodology</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>Six deep-dive interviews across tech, retail, agriculture, manufacturing, education, and services</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>21-question survey plus one-hour narrative interviews</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>Quantitative Likert data analyzed in Python</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>Qualitative quotes coded in Excel, clustered into four themes</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-pink-800">Participant Profile</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-pink-600 mr-2">•</span>
                  <span><strong>Average 7 years</strong> in business</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-600 mr-2">•</span>
                  <span><strong>15 employees</strong> per venture on average</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-600 mr-2">•</span>
                  <span><strong>~70%</strong> hold bachelor's degree or higher</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-600 mr-2">•</span>
                  <span>Vietnam's female labor participation: <strong>69%</strong></span>
                </li>
              </ul>
            </div>
          </div>

          {/* Key Barriers */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
              <h4 className="font-bold text-lg mb-2 text-red-800">Access to Finance</h4>
              <div className="text-3xl font-bold text-red-600 mb-2">1.8/5</div>
              <p className="text-gray-700 text-sm">Bank loans rated as "very difficult" due to collateral requirements and skeptical credit officers</p>
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-6">
              <h4 className="font-bold text-lg mb-2 text-orange-800">Gender Bias</h4>
              <div className="text-3xl font-bold text-orange-600 mb-2">50%</div>
              <p className="text-gray-700 text-sm">"Strongly agree" that being a woman hurt fundraising efforts. Women receive smaller loans at higher rates.</p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6">
              <h4 className="font-bold text-lg mb-2 text-green-800">Digital Opportunity</h4>
              <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
              <p className="text-gray-700 text-sm">All founders credit digital tools (Facebook, TikTok, ZaloPay) for double-digit sales growth during COVID</p>
            </div>
          </div>

          <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-6">
            <p className="text-gray-800 italic">
              "I was asked if my husband could co-sign although the assets were in my name."
            </p>
            <p className="text-sm text-gray-600 mt-2">— Vietnamese woman entrepreneur</p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-16 bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">HerVenture Hub Solution</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A hybrid fintech and mentorship platform delivering affordable micro-loans, algorithmic mentor matching, and integrated social-commerce
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Digital Micro-Loans</h3>
              <p className="text-gray-600 text-sm mb-2">₫10-200 million at 6% interest with psychometric scoring and inventory-as-collateral</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Mentor Marketplace</h3>
              <p className="text-gray-600 text-sm mb-2">AI-assisted matching with Vietnamese diaspora experts for market knowledge and guidance</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Social Commerce</h3>
              <p className="text-gray-600 text-sm mb-2">Drag-and-drop storefront that auto-posts to Facebook, TikTok, and Shopee</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Childcare Support</h3>
              <p className="text-gray-600 text-sm mb-2">Micro-grants funded by CSR partners to address time-poverty barriers</p>
            </div>
          </div>

          {/* Market Context */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">Market Opportunity</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">73%</div>
                <div className="text-gray-600">Smartphone Penetration</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-pink-600 mb-2">62%</div>
                <div className="text-gray-600">Social Commerce Share</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">3x</div>
                <div className="text-gray-600">Growth vs Overall SME Sector</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Projected Impact by Year 3</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
              <div className="text-4xl font-bold mb-2">$8M</div>
              <div className="text-purple-100">Loans Disbursed</div>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-2xl p-6 shadow-lg">
              <div className="text-4xl font-bold mb-2">3,000</div>
              <div className="text-pink-100">Founders Supported</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl p-6 shadow-lg">
              <div className="text-4xl font-bold mb-2">1,500</div>
              <div className="text-purple-100">Jobs Created (65% women)</div>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
              <div className="text-4xl font-bold mb-2">25</div>
              <div className="text-pink-100">Childcare Centers</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Economic Multiplier Effect</h3>
            <p className="text-gray-700 mb-4">
              The $8 million in loans is projected to generate an estimated <strong className="text-purple-600">$19 million in incremental GDP</strong> (2.4x multiplier), demonstrating that inclusive capitalism is not charity—it's smart economics.
            </p>
            <p className="text-gray-700">
              By addressing both liquidity (capital) and capability (mentorship, networks) deficits simultaneously, HerVenture Hub tackles the structural barriers that keep women entrepreneurs from scaling their ventures.
            </p>
          </div>
        </div>
      </section>

      {/* Financials Section */}
      <section id="financials" className="py-16 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Financial Projections</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Year 1</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Interest (6%)</span>
                  <span className="font-semibold">$60k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Marketplace Comm (3%)</span>
                  <span className="font-semibold">$40k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Advisory Subscriptions</span>
                  <span className="font-semibold">$20k</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total Revenue</span>
                  <span className="text-purple-600">$120k</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Operating Costs</span>
                  <span>$180k</span>
                </div>
                <div className="flex justify-between font-bold text-red-600">
                  <span>Net Income</span>
                  <span>-$60k</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-300">
              <div className="text-center mb-2">
                <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
                  Break-even Q3
                </span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800">Year 2</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Interest (6%)</span>
                  <span className="font-semibold">$150k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Marketplace Comm (3%)</span>
                  <span className="font-semibold">$140k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Advisory Subscriptions</span>
                  <span className="font-semibold">$60k</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total Revenue</span>
                  <span className="text-purple-600">$350k</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Operating Costs</span>
                  <span>$260k</span>
                </div>
                <div className="flex justify-between font-bold text-green-600">
                  <span>Net Income</span>
                  <span>+$90k</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Year 3</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Interest (6%)</span>
                  <span className="font-semibold">$300k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Marketplace Comm (3%)</span>
                  <span className="font-semibold">$260k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Advisory Subscriptions</span>
                  <span className="font-semibold">$90k</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total Revenue</span>
                  <span className="text-purple-600">$650k</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Operating Costs</span>
                  <span>$380k</span>
                </div>
                <div className="flex justify-between font-bold text-green-600">
                  <span>Net Income</span>
                  <span>+$270k</span>
                </div>
              </div>
            </div>
          </div>

          {/* Funding Ask */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-3xl font-bold mb-4">Seed Round: $500k</h3>
            <p className="text-lg mb-6 text-purple-50">
              18-month runway to fund platform build, credit risk reserve, and 50-founder pilot in Hồ Chí Minh City and Hà Nội
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="font-semibold mb-1">Platform Development</div>
                <div className="text-purple-100">Mobile-first fintech infrastructure</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="font-semibold mb-1">Credit Risk Reserve</div>
                <div className="text-purple-100">Loan default protection buffer</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="font-semibold mb-1">Pilot Program</div>
                <div className="text-purple-100">50 founders across 2 cities</div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="font-bold text-lg mb-3 text-gray-800">Risk Management</h4>
            <p className="text-gray-700 text-sm">
              Sensitivity analysis shows default rates must exceed <strong>9%</strong> to jeopardize solvency—well above Vietnam's typical SME non-performing loan rate of ~3%. The business model remains viable even under stress scenarios.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Recommendations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Policy Recommendations</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-purple-50 rounded-xl p-6 border-l-4 border-purple-600">
              <h3 className="font-bold text-lg mb-3 text-purple-800">Collateral Reform</h3>
              <p className="text-gray-700 text-sm">
                Recognize movable collateral (receivables, inventory) to unlock asset-light female-led firms that lack traditional property assets
              </p>
            </div>

            <div className="bg-pink-50 rounded-xl p-6 border-l-4 border-pink-600">
              <h3 className="font-bold text-lg mb-3 text-pink-800">Gender Data Transparency</h3>
              <p className="text-gray-700 text-sm">
                Mandate banks report sex-disaggregated lending data, mirroring Mexico's "Women's Credit Track" to increase accountability
              </p>
            </div>

            <div className="bg-purple-50 rounded-xl p-6 border-l-4 border-purple-600">
              <h3 className="font-bold text-lg mb-3 text-purple-800">Digital Upskilling</h3>
              <p className="text-gray-700 text-sm">
                Co-finance e-commerce training with private platforms to maximize ROI and accelerate digital adoption among women entrepreneurs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6">
            <div className="inline-flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-2xl font-bold">HerVenture Hub</span>
            </div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Turning Vietnam's multi-billion-dollar credit gap into a catalyst for inclusive growth
            </p>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              Research by Elina Nguyen | Mentor: Dr. McCarter
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Independent Study: Entrepreneurship in Vietnam
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
