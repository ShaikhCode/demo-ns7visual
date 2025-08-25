import { 
  Palette, 
  Monitor, 
  Smartphone, 
  Printer, 
  TrendingUp, 
  Code,
  Users,
  Award,
  Target,
  Lightbulb
} from 'lucide-react';

export const mockData = {
  // Company Stats
  stats: [
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '15+', label: 'Awards Won' }
  ],

  // Services
  services: [
    {
      title: 'Brand Identity',
      description: 'Complete brand identity design including logos, color palettes, typography, and brand guidelines that capture your essence.',
      icon: Palette,
      features: ['Logo Design', 'Brand Guidelines', 'Color Palette', 'Typography', 'Business Cards', 'Stationery']
    },
    {
      title: 'Web Design',
      description: 'Modern, responsive websites that convert visitors into customers with stunning visual design and seamless user experience.',
      icon: Monitor,
      features: ['Responsive Design', 'UI/UX Design', 'E-commerce', 'Landing Pages', 'CMS Development', 'SEO Optimization']
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered design approach creating intuitive interfaces that enhance user satisfaction and drive engagement.',
      icon: Smartphone,
      features: ['User Research', 'Wireframing', 'Prototyping', 'User Testing', 'Mobile Apps', 'Web Applications']
    },
    {
      title: 'Print Design',
      description: 'Professional print materials that make lasting impressions, from business cards to large-format displays.',
      icon: Printer,
      features: ['Brochures', 'Flyers', 'Posters', 'Packaging', 'Annual Reports', 'Trade Show Materials']
    },
    {
      title: 'Digital Marketing',
      description: 'Strategic digital marketing campaigns that boost brand awareness and drive measurable business results.',
      icon: TrendingUp,
      features: ['Social Media Design', 'Email Templates', 'Ad Campaigns', 'Content Strategy', 'Analytics', 'Campaign Management']
    },
    {
      title: 'Web Development',
      description: 'Custom web development solutions that bring designs to life with clean code and optimal performance.',
      icon: Code,
      features: ['Frontend Development', 'Backend Development', 'CMS Integration', 'E-commerce Solutions', 'API Development', 'Maintenance']
    }
  ],

  // Portfolio Projects
  portfolio: [
    {
      title: 'TechStart Brand Identity',
      category: 'Brand Identity',
      description: 'Complete rebrand for innovative tech startup including logo, website, and marketing materials.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
      client: 'TechStart Inc.',
      year: '2024'
    },
    {
      title: 'EcoLife Website Redesign',
      category: 'Web Design',
      description: 'Modern, eco-friendly website design for sustainable lifestyle brand with e-commerce integration.',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&h=300&fit=crop',
      client: 'EcoLife Solutions',
      year: '2024'
    },
    {
      title: 'FinanceApp Mobile Design',
      category: 'UI/UX Design',
      description: 'Intuitive mobile app design for personal finance management with advanced user experience.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
      client: 'FinanceApp LLC',
      year: '2023'
    },
    {
      title: 'RestaurantPro Branding',
      category: 'Brand Identity',
      description: 'Complete brand identity for upscale restaurant chain including logos, menus, and signage.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=300&fit=crop',
      client: 'RestaurantPro Group',
      year: '2023'
    },
    {
      title: 'HealthCare Portal',
      category: 'Web Design',
      description: 'User-friendly healthcare portal design with patient management and appointment booking.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop',
      client: 'HealthCare Solutions',
      year: '2023'
    },
    {
      title: 'EventPro App Design',
      category: 'UI/UX Design',
      description: 'Comprehensive event management app with ticketing, scheduling, and networking features.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&h=300&fit=crop',
      client: 'EventPro Technologies',
      year: '2024'
    }
  ],

  // Team Members
  team: [
    {
      name: 'Sarah Johnson',
      position: 'CEO & Creative Director',
      bio: 'With over 10 years of experience in design and business strategy, Sarah leads DesignCraft with vision and passion. She has worked with Fortune 500 companies and innovative startups, helping them create compelling brand experiences that drive growth.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
      expertise: ['Strategic Planning', 'Creative Direction', 'Client Relations', 'Team Leadership'],
      education: 'MBA in Marketing, Design Institute',
      experience: '10+ Years',
      email: 'sarah@designcraft.com'
    },
    {
      name: 'Michael Chen',
      position: 'Lead UI/UX Designer',
      bio: 'Michael brings a user-centered approach to every project, combining research with intuitive design to create exceptional digital experiences.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      expertise: ['User Research', 'Wireframing', 'Prototyping', 'Mobile Design'],
      education: 'MS in Human-Computer Interaction',
      experience: '7 Years'
    },
    {
      name: 'Emily Rodriguez',
      position: 'Brand Identity Specialist',
      bio: 'Emily crafts memorable brand identities that resonate with audiences and stand the test of time.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
      expertise: ['Logo Design', 'Brand Strategy', 'Visual Identity', 'Print Design'],
      education: 'BFA in Graphic Design',
      experience: '6 Years'
    },
    {
      name: 'David Park',
      position: 'Senior Web Developer',
      bio: 'David transforms creative designs into functional, high-performance websites and applications.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
      expertise: ['Frontend Development', 'Backend Development', 'CMS Development', 'Performance Optimization'],
      education: 'BS in Computer Science',
      experience: '8 Years'
    },
    {
      name: 'Lisa Thompson',
      position: 'Digital Marketing Strategist',
      bio: 'Lisa develops comprehensive digital marketing strategies that amplify brand reach and engagement.',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop',
      expertise: ['Social Media Strategy', 'Content Marketing', 'SEO', 'Analytics'],
      education: 'MS in Digital Marketing',
      experience: '5 Years'
    },
    {
      name: 'James Wilson',
      position: 'Project Manager',
      bio: 'James ensures every project runs smoothly from concept to delivery, maintaining quality and timeline standards.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop',
      expertise: ['Project Management', 'Client Communication', 'Quality Assurance', 'Team Coordination'],
      education: 'PMP Certification',
      experience: '9 Years'
    }
  ],

  // Testimonials
  testimonials: [
    {
      name: 'Jennifer Martinez',
      position: 'CEO, TechStart Inc.',
      quote: 'DesignCraft transformed our brand identity completely. Their creative vision and professional execution exceeded our expectations.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
      company: 'TechStart Inc.',
      rating: 5
    },
    {
      name: 'Robert Kim',
      position: 'Marketing Director, EcoLife',
      quote: 'The website redesign increased our conversion rate by 40%. The team was professional, creative, and delivered on time.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      company: 'EcoLife Solutions',
      rating: 5
    },
    {
      name: 'Amanda Foster',
      position: 'Founder, FinanceApp',
      quote: 'Outstanding UI/UX design work. Our app users love the new interface and engagement has increased significantly.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
      company: 'FinanceApp LLC',
      rating: 5
    },
    {
      name: 'Carlos Rodriguez',
      position: 'Owner, RestaurantPro',
      quote: 'The brand identity they created perfectly captures our restaurant\'s personality. Customers immediately notice the difference.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      company: 'RestaurantPro Group',
      rating: 5
    },
    {
      name: 'Dr. Patricia Lee',
      position: 'Director, HealthCare Solutions',
      quote: 'Professional, creative, and results-driven. The healthcare portal design improved patient satisfaction scores dramatically.',
      avatar: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=100&h=100&fit=crop',
      company: 'HealthCare Solutions',
      rating: 5
    },
    {
      name: 'Alex Thompson',
      position: 'CTO, EventPro',
      quote: 'The app design is intuitive and beautiful. DesignCraft understood our vision and brought it to life perfectly.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      company: 'EventPro Technologies',
      rating: 5
    }
  ],

  // Company Information
  company: {
    name: 'DesignCraft Agency',
    tagline: 'Crafting Exceptional Digital Experiences',
    description: 'We are a full-service design agency specializing in brand identity, web design, and digital marketing. Our team of creative professionals is dedicated to helping businesses stand out in today\'s competitive market.',
    mission: 'To empower businesses through exceptional design and creative solutions that drive growth and success.',
    values: [
      {
        title: 'Creativity',
        description: 'We push creative boundaries to deliver innovative solutions.',
        icon: Lightbulb
      },
      {
        title: 'Quality',
        description: 'Excellence in every project, no matter the size or scope.',
        icon: Award
      },
      {
        title: 'Collaboration',
        description: 'We work closely with clients to achieve shared goals.',
        icon: Users
      },
      {
        title: 'Results',
        description: 'Focused on delivering measurable business outcomes.',
        icon: Target
      }
    ],
    contact: {
      address: '123 Design Street, Creative City, DC 12345',
      phone: '+1 (555) 123-4567',
      email: 'hello@designcraft.com',
      hours: 'Monday - Friday: 9:00 AM - 6:00 PM'
    }
  }
};