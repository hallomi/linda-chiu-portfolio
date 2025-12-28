// Project Data
const projectsData = {
    professional: [
        {
            id: 'campaign-system',
            title: 'Campaign Register System',
            subtitle: 'Internal tool that reduced campaign deployment time by 40%',
            imagePlaceholder: '📊',
            tags: ['Product Management', 'User Research', 'Internal Tools'],
            description: `Led the full lifecycle development of an internal campaign management system for Net Protections' BNPL platform.`,
            highlights: [
                'Conducted user research with marketing and ops teams to identify pain points',
                'Reduced campaign deployment time by 40%',
                'Saved business team 30+ hours monthly',
                'Created detailed PRDs and user stories for development'
            ],
            impact: '40% faster deployment, 30 hours saved monthly',
            role: 'Product Manager & Engineer',
            duration: 'Q2 2022 - Q3 2022',
            skills: ['User Research', 'PRD Writing', 'Agile', 'Ruby on Rails', 'PostgreSQL']
        },
        {
            id: 'ab-testing',
            title: 'Checkout Flow Optimization',
            subtitle: 'A/B testing initiative that boosted conversion by 15%',
            imagePlaceholder: '🧪',
            tags: ['A/B Testing', 'UX Optimization', 'Data Analysis'],
            description: `Designed and executed comprehensive A/B testing program to optimize the checkout experience for 1M+ monthly users.`,
            highlights: [
                'Increased coupon utilization by 78%',
                'Boosted checkout completion rates by 15%',
                'Analyzed user behavior data to identify friction points',
                'Collaborated with UX designers on variant designs'
            ],
            impact: '15% conversion increase, 78% higher coupon usage',
            role: 'Product Manager',
            duration: 'Q1 2023 - Q4 2023',
            skills: ['A/B Testing', 'Google Analytics', 'User Behavior Analysis', 'UX Design']
        },
        {
            id: 'risk-system',
            title: 'Digital Risk Assessment',
            subtitle: 'Integrated court data into credit scoring, reducing bad debt by 28%',
            imagePlaceholder: '🛡️',
            tags: ['Risk Management', 'Data Integration', 'System Architecture'],
            description: `Architected a new workflow integrating non-traditional data sources into the BNPL credit scoring model.`,
            highlights: [
                'Reduced bad debt rate by 28%',
                'Integrated court judgment data into risk assessment',
                'Designed API workflows for third-party data sources',
                'Collaborated with data science team on model improvements'
            ],
            impact: '28% reduction in bad debt',
            role: 'Product Manager & Engineer',
            duration: 'Q3 2022 - Q1 2023',
            skills: ['API Integration', 'Risk Management', 'System Design', 'Data Analysis']
        },
        {
            id: 'gas',
            title: 'Genomics Annotation Service (GAS)',
            subtitle: 'Scalable cloud-native SaaS platform on AWS',
            imagePlaceholder: '☁️',
            tags: ['Cloud Architecture', 'AWS', 'Scalability'],
            description: `Built a production-ready genomics annotation platform demonstrating cloud-native architecture patterns.`,
            highlights: [
                'Implemented Auto Scaling for variable workloads',
                'Designed Free vs Premium tier architecture',
                'Used SQS for reliable job processing',
                'Deployed with Terraform for infrastructure as code'
            ],
            impact: 'Successfully handled 10x load spikes during testing',
            role: 'Project Lead',
            duration: 'March 2025 - June 2025',
            skills: ['AWS', 'Python', 'Flask', 'Terraform', 'System Design']
        },
        {
            id: 'distributed-system',
            title: 'Distributed Function-as-a-Service Platform',
            subtitle: 'Built from scratch: REST API, worker pool, and distributed task execution',
            imagePlaceholder: '🔗',
            tags: ['Distributed Systems', 'Consensus', 'Fault Tolerance'],
            description: `Implemented a complete Function-as-a-Service (FaaS) platform from the ground up, enabling users to execute Python functions in a serverless environment.`, 
            highlights: [
                'Complete FaaS architecture: REST API, Redis state store, task dispatcher, worker pool',
                'Built fault tolerance mechanisms: heartbeat monitoring, deadline tracking, automatic failure detection',
                'Optimized for concurrency: handled multiple simultaneous function executions across distributed workers',
              'Performance evaluation: compared latency and throughput across architectures using weak scaling studies'
            ],
            impact: 'Production-ready serverless platform with <200ms fault detection and zero task loss',
            role: 'Individual Project',
            duration: 'December 2025',
            skills: ['Python', 'FastAPI', 'ZMQ', 'Redis', 'Distributed Systems', 'Fault Tolerance', 'System Design', 'Testing'],
        },
        {
            id: 'aimigo',
            title: 'AIMIGO - AI Tool Discovery',
            subtitle: 'Product strategy for AI tools marketplace',
            imagePlaceholder: '🤖',
            tags: ['Product Strategy', 'Market Research', 'Monetization'],
            description: `Developed comprehensive product strategy for an AI discovery platform, including go-to-market and monetization plans.`,
            highlights: [
                'Conducted competitive analysis of AI tool platforms',
                'Defined user personas through research',
                'Created Freemium + Cashback monetization model',
                'Authored detailed PRDs for 3 core features'
            ],
            impact: 'Complete product strategy ready for development',
            role: 'Product Strategist',
            duration: 'March 2025 - June 2025',
            skills: ['Product Strategy', 'User Research', 'Competitive Analysis', 'Monetization']
        },
        {
            id: 'healthcare-hackathon',
            title: 'PHI Shield - Healthcare Data Compliance Monitor',
            subtitle: 'Real-time PHI redaction system for AI-powered healthcare applications',
            imagePlaceholder: '🏥',
            tags: ['Hackathon', 'Healthcare AI', 'HIPAA', 'Product Management'],
            description: `Healthcare AI systems need patient data to function, but storing that data creates compliance risks. 
                          PHI Shield solves this by ensuring 100% PHI redaction before any log storage—making AI-powered healthcare both useful and compliant.
                          I led product strategy and created the pitch deck for this hackathon project. 
                          Our solution combines real-time data streaming, automated PHI detection across 7+ categories (names, SSNs, MRNs, dates, etc.), full redaction, and ML-based risk scoring. `,
            highlights: [
                'Led product ideation and served as Product Manager for hackathon team',
                'Implemented real-time monitoring: intercepts all LLM queries/responses for compliance processing',
                'Built risk severity analysis using historical log patterns and access context',
                'Created comprehensive pitch deck highlighting HIPAA compliance value proposition'
            ],
            impact: 'Enables HIPAA-compliant AI deployment with 100% PHI redaction and comprehensive audit trails',
            role: 'Product Manager',
            duration: 'November 2025',
            skills: ['Product Strategy', 'HIPAA Compliance', 'Healthcare AI', 'System Architecture', 'Pitch Deck Design', 'Team Leadership'],
        githubUrl: 'https://github.com/hallomi/phi_shield'
        }
    ],
    
    side: [
        {
            id: 'sofa-gathering',
            title: 'Linda and Ellie\'s Sofa Talk（琳達與艾莉的沙發時間）🛋️🧸',
            subtitle: 'Community building through intimate conversations',
            // imagePlaceholder: '☕',
            image: 'images/projects/sofa.png',
            description: `My co-founder Eillie and I created a space where people could truly be themselves. 
                          Through countless in-person and virtual gatherings, we built a community where 
                          meaningful conversations happen and lasting friendships form. 
                          Many participants told us they met their closest friends at our events. 💫`,
            highlights: [
                'Hosted 10+ events over 2 years',
                'Built community of 100+ engaged members',
                'Curated themes from innovation to personal growth',
                'Created safe space for authentic connection'
            ],
            impact: 'Fostered lasting connections and collaborations',
            duration: 'January 2021 - present'
        },
        {
            id: 'podcast',
            title: 'PM Hot Mess（PM 少女練痟話）🎙️💬',
            subtitle: 'Five PMs, three continents, one mission: share what we\'ve learned',
            // imagePlaceholder: '🎙️',
            image: 'images/projects/podcast.png',
            description: `I believe we go further together. So I gathered four amazing PM friends 
                          across North America and Europe🌎. And you know PMs — we love to ship things. 
                          Naturally, we decided to launch a podcast. 
                          We discuss overseas careers, PM skills, and the messy, wonderful reality of working abroad. `,
            highlights: [
                'Five PM hosts based across North America and Europe',
                'Topics: PM career development, essential skills, overseas job hunting, expat life',
                'Weekly episodes with authentic, unfiltered conversations',
                '200+ downloads in the first week',
                'Perfect 5.0/5.0 listener rating'
            ],
            impact: '200+ downloads in the first week, 5.0 rating',
            duration: 'Novemeber 2025 - Present',
            // Podcast embed example (Replace with your actual podcast URL)
            spotifyUrl: 'https://open.spotify.com/embed/show/14kdKuHp8IfkaqLhF76ivn?utm_source=generator',
            appleUrl: 'https://embed.podcasts.apple.com/us/podcast/pm-%E5%B0%91%E5%A5%B3%E7%B7%B4%E7%97%9F%E8%A9%B1/id1852838839',
            // For Apple Podcasts: Use iframe from Apple Podcasts embed
            // For SoundCloud: Use iframe from SoundCloud embed
            // podcastUrl: 'https://open.spotify.com/embed/show/5as3aKmN7k11yfDDDSrvaZ', // Example Spotify embed
            // Or use YouTube for video podcast:
            // videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID'
        },
        {
            id: 'design-thinking',
            title: 'Design Thinking Coach💡💭',
            subtitle: 'Guiding teams to innovate through human-centered design',
            // imagePlaceholder: '💡',
            image: 'images/projects/workshop.png',
            description: `This is the work I've done for a decade, and I still light up every single time. 
                          As a part-time coach, I facilitate design thinking workshops  for tech startups 
                          and social innovation teams. What keeps me coming back? Taking care of my participants, 
                          ensuring everyone has a great experience, and witnessing those magical "Eureka!" moments 
                          when brilliant ideas click into place. 💡`,
            highlights: [
                'Coached 35+ teams across 20+ workshops',
                'Achieved 95% participant satisfaction rate'
            ],
            impact: '35 teams coached, 95% satisfaction',
            duration: 'February 2015 - present',
            skills: ['Design Thinking', 'Workshop Facilitation', 'Participant Engagement', 'Team Collaboration']
        }
    ]
};