import { LayoutDashboard, MessageSquare, FileText, Newspaper, User, LogOut, Pin, Calendar, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export function NewsPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Exam', 'Event', 'Placement', 'General'];

  const newsItems = [
    {
      id: 1,
      title: 'Final Semester Examinations Schedule Released',
      category: 'Exam',
      date: '2026-02-12',
      image: 'https://images.unsplash.com/photo-1760199789464-eff5ba507e32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdzJTIwYXJ0aWNsZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcwODY5NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'The final semester examinations for all departments will commence from March 1, 2026. Students are advised to check the detailed timetable.',
      isPinned: true,
    },
    {
      id: 2,
      title: 'Annual Tech Fest - Innovation Summit 2026',
      category: 'Event',
      date: '2026-02-11',
      image: 'https://images.unsplash.com/photo-1765133469414-02f4e445df19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW1wdXMlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzA4Njk2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Join us for the biggest tech fest of the year featuring workshops, competitions, and guest lectures from industry experts.',
    },
    {
      id: 3,
      title: 'Campus Placement Drive - Top Companies Visiting',
      category: 'Placement',
      date: '2026-02-10',
      image: 'https://images.unsplash.com/photo-1648915880517-64a029f4194a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VyZW1vbnklMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NzA3NDM2MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Leading tech companies including Google, Microsoft, and Amazon will be conducting campus recruitment starting next week.',
    },
    {
      id: 4,
      title: 'Library Hours Extended During Exam Season',
      category: 'General',
      date: '2026-02-09',
      image: 'https://images.unsplash.com/photo-1758270705290-62b6294dd044?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc3MDc3ODc0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'The central library will now remain open until 2 AM to accommodate students preparing for examinations.',
    },
    {
      id: 5,
      title: 'Sports Meet Registration Now Open',
      category: 'Event',
      date: '2026-02-08',
      image: 'https://images.unsplash.com/photo-1765133469414-02f4e445df19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW1wdXMlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzA4Njk2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Annual inter-department sports competition. Register your team by February 20th. Multiple sports categories available.',
    },
    {
      id: 6,
      title: 'Mid-Term Examination Results Published',
      category: 'Exam',
      date: '2026-02-07',
      image: 'https://images.unsplash.com/photo-1760199789464-eff5ba507e32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdzJTIwYXJ0aWNsZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcwODY5NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Mid-term examination results for all semesters are now available on the student portal. Check your grades now.',
    },
  ];

  const filteredNews = activeCategory === 'All' 
    ? newsItems 
    : newsItems.filter(item => item.category === activeCategory);

  const pinnedNews = newsItems.find(item => item.isPinned);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Campus Connect</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => navigate('/student-dashboard')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => navigate('/raise-complaint')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Raise Complaint</span>
          </button>

          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <FileText className="w-5 h-5" />
            <span>My Complaints</span>
          </button>

          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#2563EB] text-white transition-colors"
          >
            <Newspaper className="w-5 h-5" />
            <span>News</span>
          </button>

          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Campus News</h1>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2563EB] rounded-full flex items-center justify-center text-white font-semibold">
                JS
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">John Smith</p>
                <p className="text-xs text-gray-500">Student ID: 2024001</p>
              </div>
            </div>
          </div>
        </header>

        {/* News Content */}
        <main className="flex-1 p-8 overflow-auto">
          {/* Pinned News Highlight */}
          {pinnedNews && (
            <div className="mb-8 bg-gradient-to-br from-[#2563EB] to-[#1e40af] rounded-xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Pin className="w-4 h-4" />
                  <span className="text-sm font-medium">Pinned</span>
                </div>
              </div>
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
                  {pinnedNews.category}
                </span>
                <h2 className="text-3xl font-bold mb-3">{pinnedNews.title}</h2>
                <p className="text-blue-100 mb-4">{pinnedNews.description}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-blue-100">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{pinnedNews.date}</span>
                  </div>
                  <button className="flex items-center gap-2 bg-white text-[#2563EB] px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm font-semibold">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Category Filter */}
          <div className="mb-6">
            <div className="flex gap-3 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-xl font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((news) => (
              <div
                key={news.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-900">
                      {news.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {news.description}
                  </p>
                  <button className="flex items-center gap-2 text-[#2563EB] hover:text-[#1d4ed8] font-medium text-sm transition-colors">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center py-12">
              <Newspaper className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No news found in this category.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
