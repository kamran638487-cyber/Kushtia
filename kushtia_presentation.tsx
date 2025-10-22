import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Droplets, Sun, Building, AlertTriangle, TrendingDown, Users, MapPin, Sprout, Shield, Waves, ThermometerSun, Home, FileX, Lightbulb } from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Recent Challenges and Solutions in Kushtia District",
      subtitle: "Khulna Division, Bangladesh",
      type: "title",
      gradient: "from-blue-600 via-purple-600 to-pink-500"
    },
    {
      title: "Introduction",
      type: "intro",
      stats: [
        { icon: <MapPin className="w-8 h-8" />, label: "Location", value: "Khulna Division" },
        { icon: <Users className="w-8 h-8" />, label: "Impact", value: "Thousands Affected" },
        { icon: <Sprout className="w-8 h-8" />, label: "Economy", value: "Agriculture-Based" },
        { icon: <AlertTriangle className="w-8 h-8" />, label: "Challenges", value: "4 Major Issues" }
      ]
    },
    {
      title: "Problem 1: Flooding & Water Inundation",
      type: "problem-header",
      icon: <Waves className="w-20 h-20" />,
      color: "blue",
      stats: [
        { value: "40,000", label: "People Marooned (Aug 2025)" },
        { value: "241mm", label: "Rainfall in 48 Hours" },
        { value: "13", label: "Schools Shut Down" }
      ]
    },
    {
      title: "Flooding: Impact Analysis",
      type: "impact-visual",
      color: "blue",
      items: [
        { icon: <Home className="w-12 h-12" />, title: "Displacement", desc: "Thousands stranded, homes flooded", severity: 90 },
        { icon: <Sprout className="w-12 h-12" />, title: "Crop Loss", desc: "Vegetables, banana, chilli destroyed", severity: 85 },
        { icon: <Users className="w-12 h-12" />, title: "Education", desc: "Schools closed, learning disrupted", severity: 70 },
        { icon: <TrendingDown className="w-12 h-12" />, title: "Economy", desc: "Transport and work affected", severity: 80 }
      ]
    },
    {
      title: "Flooding: Solutions Framework",
      type: "solutions-visual",
      color: "blue",
      solutions: [
        { icon: <Shield className="w-10 h-10" />, title: "Infrastructure", points: ["Strengthen embankments", "Improve drainage systems"] },
        { icon: <AlertTriangle className="w-10 h-10" />, title: "Early Warning", points: ["River level monitoring", "Evacuation planning"] },
        { icon: <Sprout className="w-10 h-10" />, title: "Agriculture", points: ["Flood-tolerant crops", "Raised bed farming"] },
        { icon: <Users className="w-10 h-10" />, title: "Support", points: ["Farmer insurance", "Compensation schemes"] }
      ]
    },
    {
      title: "Problem 2: Drought, Heatwave & Water Shortage",
      type: "problem-header",
      icon: <ThermometerSun className="w-20 h-20" />,
      color: "orange",
      stats: [
        { value: "38.7°C", label: "Peak Temperature (Apr 2024)" },
        { value: "1000s", label: "Bighas Uncultivated" },
        { value: "Dried", label: "Rivers & Tubewells" }
      ]
    },
    {
      title: "Drought: Impact Analysis",
      type: "impact-visual",
      color: "orange",
      items: [
        { icon: <Droplets className="w-12 h-12" />, title: "Water Crisis", desc: "Rivers, ponds, tubewells dried up", severity: 95 },
        { icon: <Sprout className="w-12 h-12" />, title: "Failed Crops", desc: "Unable to irrigate farmlands", severity: 90 },
        { icon: <Users className="w-12 h-12" />, title: "Labor Impact", desc: "Reduced job opportunities", severity: 75 },
        { icon: <ThermometerSun className="w-12 h-12" />, title: "Health Risk", desc: "Heat stress on vulnerable groups", severity: 80 }
      ]
    },
    {
      title: "Drought: Solutions Framework",
      type: "solutions-visual",
      color: "orange",
      solutions: [
        { icon: <Droplets className="w-10 h-10" />, title: "Water Management", points: ["Rainwater harvesting", "Community storage"] },
        { icon: <Sprout className="w-10 h-10" />, title: "Resilient Crops", points: ["Drought-tolerant varieties", "Diversified farming"] },
        { icon: <Lightbulb className="w-10 h-10" />, title: "Training", points: ["IPM techniques", "Sustainable practices"] },
        { icon: <Shield className="w-10 h-10" />, title: "Prevention", points: ["Heat-wave awareness", "Health campaigns"] }
      ]
    },
    {
      title: "Problem 3: Infrastructure Deficiencies",
      type: "problem-header",
      icon: <Building className="w-20 h-20" />,
      color: "gray",
      stats: [
        { value: "Poor", label: "Building Condition" },
        { value: "Damaged", label: "Court Infrastructure" },
        { value: "At Risk", label: "Files & Documents" }
      ]
    },
    {
      title: "Infrastructure: Impact & Solutions",
      type: "split-visual",
      color: "gray",
      left: [
        { icon: <FileX className="w-10 h-10" />, text: "Legal process delays" },
        { icon: <Home className="w-10 h-10" />, text: "Unsafe work conditions" },
        { icon: <TrendingDown className="w-10 h-10" />, text: "Eroded public trust" }
      ],
      right: [
        { icon: <Building className="w-10 h-10" />, text: "Renovate public buildings" },
        { icon: <Droplets className="w-10 h-10" />, text: "Improve drainage systems" },
        { icon: <Shield className="w-10 h-10" />, text: "Digital filing systems" }
      ]
    },
    {
      title: "Problem 4: Agricultural Input Errors",
      type: "problem-header",
      icon: <AlertTriangle className="w-20 h-20" />,
      color: "red",
      stats: [
        { value: "10", label: "Farmers Affected (Sep 2025)" },
        { value: "100%", label: "Crop Loss (Wrong Herbicide)" },
        { value: "Inadequate", label: "Compensation Received" }
      ]
    },
    {
      title: "Agricultural Inputs: Impact & Solutions",
      type: "split-visual",
      color: "red",
      left: [
        { icon: <TrendingDown className="w-10 h-10" />, text: "Complete financial ruin" },
        { icon: <Users className="w-10 h-10" />, text: "Family food insecurity" },
        { icon: <AlertTriangle className="w-10 h-10" />, text: "Lost trust in dealers" }
      ],
      right: [
        { icon: <Shield className="w-10 h-10" />, text: "Regulate agro-dealers" },
        { icon: <Lightbulb className="w-10 h-10" />, text: "Farmer education programs" },
        { icon: <Users className="w-10 h-10" />, text: "Farmer cooperatives" }
      ]
    },
    {
      title: "Integrated Solutions Roadmap",
      type: "roadmap",
      phases: [
        { phase: "Immediate", items: ["Emergency relief", "Early warning systems", "Crisis management"], color: "red" },
        { phase: "Short-term", items: ["Infrastructure repair", "Farmer compensation", "Dealer regulation"], color: "orange" },
        { phase: "Medium-term", items: ["Irrigation development", "Training programs", "Building renovation"], color: "blue" },
        { phase: "Long-term", items: ["Climate resilience", "Community planning", "Sustainable systems"], color: "green" }
      ]
    },
    {
      title: "Building a Resilient Kushtia",
      type: "conclusion",
      gradient: "from-green-600 via-blue-600 to-purple-600"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const colorSchemes = {
    blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", accent: "bg-blue-600" },
    orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200", accent: "bg-orange-600" },
    gray: { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200", accent: "bg-gray-600" },
    red: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200", accent: "bg-red-600" },
    green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200", accent: "bg-green-600" }
  };

  const renderSlide = (slide) => {
    const colors = slide.color ? colorSchemes[slide.color] : colorSchemes.blue;

    switch (slide.type) {
      case 'title':
        return (
          <div className={`flex flex-col items-center justify-center h-full text-center px-8 bg-gradient-to-br ${slide.gradient} relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10">
              <MapPin className="w-24 h-24 text-white mx-auto mb-8 animate-bounce" />
              <h1 className="text-6xl font-bold text-white mb-6 drop-shadow-lg">{slide.title}</h1>
              <h2 className="text-3xl text-white/90 mb-8 drop-shadow">{slide.subtitle}</h2>
              <div className="inline-block px-8 py-3 bg-white/20 backdrop-blur-sm rounded-full text-white text-xl border-2 border-white/30">
                A Comprehensive Analysis
              </div>
            </div>
          </div>
        );
      
      case 'intro':
        return (
          <div className="p-12 bg-gradient-to-br from-gray-50 to-blue-50">
            <h2 className="text-5xl font-bold text-gray-800 mb-12 text-center">Kushtia District Overview</h2>
            <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
              {slide.stats.map((stat, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border-l-4 border-blue-500">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 bg-blue-100 rounded-xl text-blue-600">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
                      <div className="text-gray-600 text-lg">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Rich cultural heritage and agricultural importance, now facing interconnected challenges affecting livelihoods, education, infrastructure, and environment.
              </p>
            </div>
          </div>
        );
      
      case 'problem-header':
        return (
          <div className={`flex flex-col items-center justify-center h-full px-12 bg-gradient-to-br ${colors.bg} relative overflow-hidden`}>
            <div className={`absolute inset-0 opacity-5`}>
              <div className="absolute top-10 left-10 w-72 h-72 bg-current rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-96 h-96 bg-current rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10 text-center">
              <div className={`inline-block p-8 ${colors.accent} rounded-3xl text-white mb-8 shadow-2xl`}>
                {slide.icon}
              </div>
              <h2 className="text-5xl font-bold text-gray-800 mb-12">{slide.title}</h2>
              <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
                {slide.stats.map((stat, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className={`text-4xl font-bold ${colors.text} mb-2`}>{stat.value}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'impact-visual':
        return (
          <div className="p-12 bg-gradient-to-br from-gray-50 to-white">
            <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-6 max-w-6xl mx-auto">
              {slide.items.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-red-500">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 ${colors.bg} rounded-xl ${colors.text}`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                      <p className="text-gray-600 mb-3">{item.desc}</p>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`${colors.accent} h-3 rounded-full transition-all duration-1000`}
                          style={{ width: `${item.severity}%` }}
                        ></div>
                      </div>
                      <div className="text-right text-sm text-gray-500 mt-1">Severity: {item.severity}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'solutions-visual':
        return (
          <div className={`p-12 bg-gradient-to-br ${colors.bg}`}>
            <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-6 max-w-6xl mx-auto">
              {slide.solutions.map((sol, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-green-100 rounded-xl text-green-600">
                      {sol.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">{sol.title}</h3>
                      <ul className="space-y-2">
                        {sol.points.map((point, pidx) => (
                          <li key={pidx} className="flex items-start gap-2">
                            <span className="text-green-500 text-xl mt-0.5">✓</span>
                            <span className="text-gray-700">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'split-visual':
        return (
          <div className="p-12 bg-gradient-to-br from-gray-50 to-white">
            <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
                <h3 className="text-2xl font-bold text-red-600 mb-6 flex items-center gap-3">
                  <AlertTriangle className="w-8 h-8" />
                  Impact on People
                </h3>
                <div className="space-y-4">
                  {slide.left.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white rounded-xl p-4 shadow">
                      <div className="text-red-600">{item.icon}</div>
                      <span className="text-gray-800 font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-200">
                <h3 className="text-2xl font-bold text-green-600 mb-6 flex items-center gap-3">
                  <Lightbulb className="w-8 h-8" />
                  Proposed Solutions
                </h3>
                <div className="space-y-4">
                  {slide.right.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white rounded-xl p-4 shadow">
                      <div className="text-green-600">{item.icon}</div>
                      <span className="text-gray-800 font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'roadmap':
        return (
          <div className="p-12 bg-gradient-to-br from-purple-50 to-blue-50">
            <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">{slide.title}</h2>
            <div className="grid grid-cols-4 gap-4 max-w-7xl mx-auto">
              {slide.phases.map((phase, idx) => {
                const phaseColors = {
                  red: 'bg-red-500',
                  orange: 'bg-orange-500',
                  blue: 'bg-blue-500',
                  green: 'bg-green-500'
                };
                return (
                  <div key={idx} className="relative">
                    <div className={`${phaseColors[phase.color]} text-white rounded-t-2xl p-4 text-center font-bold text-xl`}>
                      {phase.phase}
                    </div>
                    <div className="bg-white rounded-b-2xl p-6 shadow-lg min-h-64">
                      <ul className="space-y-3">
                        {phase.items.map((item, iidx) => (
                          <li key={iidx} className="flex items-start gap-2">
                            <span className={`${phaseColors[phase.color]} w-2 h-2 rounded-full mt-2`}></span>
                            <span className="text-gray-700 text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {idx < 3 && (
                      <div className="absolute top-1/2 -right-2 transform translate-x-1/2 -translate-y-1/2 text-gray-400 text-4xl z-10">
                        →
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      
      case 'conclusion':
        return (
          <div className={`flex flex-col items-center justify-center h-full text-center px-12 bg-gradient-to-br ${slide.gradient} relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10">
              <Shield className="w-32 h-32 text-white mx-auto mb-8 animate-pulse" />
              <h2 className="text-6xl font-bold text-white mb-8 drop-shadow-lg">{slide.title}</h2>
              <p className="text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed mb-12 drop-shadow">
                Through coordinated efforts by government agencies, local authorities, NGOs, and the community, these challenges can become opportunities for sustainable development.
              </p>
              <div className="flex gap-6 justify-center">
                <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-white/30">
                  <div className="text-white text-4xl font-bold">4</div>
                  <div className="text-white/80">Problems</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-white/30">
                  <div className="text-white text-4xl font-bold">∞</div>
                  <div className="text-white/80">Solutions</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-white/30">
                  <div className="text-white text-4xl font-bold">1</div>
                  <div className="text-white/80">Kushtia</div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col">
      <div className="flex-1 bg-white m-4 rounded-2xl shadow-2xl overflow-hidden relative">
        <div className="h-full overflow-auto">
          {renderSlide(slides[currentSlide])}
        </div>
        
        <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>
      
      <div className="flex items-center justify-between px-8 pb-6">
        <button
          onClick={prevSlide}
          className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-xl hover:bg-gray-100 transition-all shadow-lg disabled:opacity-30 disabled:cursor-not-allowed font-medium"
          disabled={currentSlide === 0}
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>
        
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? 'bg-white w-8' : 'bg-white/30 w-2 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={nextSlide}
          className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-xl hover:bg-gray-100 transition-all shadow-lg disabled:opacity-30 disabled:cursor-not-allowed font-medium"
          disabled={currentSlide === slides.length - 1}
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Presentation;