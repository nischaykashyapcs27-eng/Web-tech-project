import { GraduationCap, ShieldAlert, Newspaper, TrendingUp, MessageSquare, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap style={{ color: 'var(--color-primary)' }} className="w-8 h-8" />
              <span className="text-xl font-semibold text-gray-900">Campus Connect</span>
            </div>
            <div className="flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-[#2563EB] transition-colors">Home</a>
              <a href="#" className="text-gray-700 hover:text-[#2563EB] transition-colors">News</a>
              <button 
                onClick={() => navigate('/login')}
                className="text-gray-700 hover:text-[#2563EB] transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/login')}
                className="btn-primary"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--primary-dark))', color: 'white' }}>
        <div className="max-w-[1440px] mx-auto px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                Campus communications made simple — for students and staff
              </h1>
              <p className="text-lg md:text-xl mb-6 text-blue-100/90"> 
                Report issues, share updates, and track university operations from one trusted dashboard. Built for real campuses with real workflows.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('/student-dashboard')}
                  className="bg-white px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-sm"
                  style={{ color: 'var(--color-primary)' }}
                >
                  Get Started
                </button>
                <button
                  onClick={() => navigate('/news')}
                  className="btn-outline"
                >
                  Browse News
                </button>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <div className="text-sm text-blue-100">
                  Trusted by
                  <div className="mt-2 flex items-center gap-4">
                    <div className="px-3 py-1 bg-white/10 rounded">IILM</div>
                    <div className="px-3 py-1 bg-white/10 rounded">Student Union</div>
                    <div className="px-3 py-1 bg-white/10 rounded">Placement Cell</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mockup card */}
              <div className="flex justify-center lg:justify-end">
              <div className="w-[360px] md:w-[460px] card-glass p-6 shadow-2xl">
                <div className="bg-white rounded-lg p-4 text-gray-800">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] rounded-lg" />
                    <div className="text-sm text-gray-500">Dashboard • Today</div>
                  </div>
                  <div className="h-48 bg-gray-50 rounded-md p-3 text-sm text-gray-600">
                    <div className="mb-2 font-medium">Recent complaints</div>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span>Broken projector in A-201</span>
                        <span className="text-xs text-green-600">Resolved</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Water leak near library</span>
                        <span className="text-xs text-yellow-600">In progress</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Hostel Wi‑Fi issues</span>
                        <span className="text-xs text-red-600">New</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-[1440px] mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Platform Features</h2>
          <p className="text-gray-600 text-lg">Everything you need for efficient campus management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <MessageSquare style={{ color: 'var(--color-primary)' }} className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Complaint Tracking</h3>
            <p className="text-gray-600">
              Submit issues with photos, track status and responses, and get notified when a resolution is provided.
            </p>
          </div>

          {/* Feature Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <Newspaper style={{ color: 'var(--color-primary)' }} className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Campus News</h3>
            <p className="text-gray-600">
              Curated announcements and event schedules so you never miss important campus updates.
            </p>
          </div>

          {/* Feature Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <ShieldAlert style={{ color: 'var(--color-primary)' }} className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Anonymous Reporting</h3>
            <p className="text-gray-600">
              Secure, anonymous submissions for sensitive concerns with strict privacy controls.
            </p>
          </div>

          {/* Feature Card 4 */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp style={{ color: 'var(--color-primary)' }} className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Analytics Dashboard</h3>
            <p className="text-gray-600">
              Visual reports and filters to help administrators spot trends and improve response times.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="max-w-[900px] mx-auto px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] flex items-center justify-center text-white font-bold">SU</div>
          <div>
            <div className="text-gray-800 font-semibold">"Campus Connect helped us resolve student issues 3x faster."</div>
            <div className="text-gray-500 text-sm mt-1">— Anjali Sharma, Student Union President</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-[1440px] mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-7 h-7 text-[#2563EB]" />
                <span className="text-xl font-semibold">IILM University, Greater Noida</span>
              </div>
              <p className="text-gray-400">
                Smart Campus Communication & Governance System.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5" />
                  <a href="mailto:dristypal@gmail.com" className="hover:text-white">dristypal@gmail.com</a>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5" />
                  <a href="tel:+917909082367" className="hover:text-white">+91 79090 82367</a>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-5 h-5" />
                  <span>Knowledge Park 2, Greater Noida</span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#2563EB] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#2563EB] transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#2563EB] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#2563EB] transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} IILM University. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
