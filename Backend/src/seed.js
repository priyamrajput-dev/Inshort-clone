import mongoose from 'mongoose';
import dotenv from 'dotenv';
import News from './models/news.model.js';

dotenv.config();

const seedArticles = [
  // --- BUSINESS ---
  {
    title: 'Global Markets Rally as Tech Stocks Lead Economic Rebound',
    shortDescription: 'Stock indexes soared to record highs today as heavyweights in the technology sector recorded stellar quarterly earnings.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Market Update: Surpassing Expectations' }]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Major indices rose over 2% globally following a wave of positive quarterly reports. Institutional investors expressed confidence in consumer resilience and steady interest rate projections. Analysts predict that this upward trend could sustain itself through the next fiscal quarter.'
            }
          ]
        },
        {
          type: 'blockquote',
          content: [
            {
              type: 'paragraph',
              content: [{ type: 'text', text: '“The momentum we are seeing in high-growth industries indicates robust underlying market dynamics.”' }]
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Investment portfolios have shifted focus toward clean energy and semiconductor manufacturers. As supply chains normalize, companies are showcasing higher operating margins, delighting retail and institutional stakeholders alike.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80',
    category: 'business',
    author: 'Elena Rostova',
    sourceUrl: 'https://bloomberg.com/news/global-rally-tech',
    publisher: 'Bloomberg Financial'
  },
  {
    title: 'Retail Giants Embrace Decentralized Payment Gateways',
    shortDescription: 'In a bid to reduce transaction fees, major retailers are testing alternative blockchain payment protocols for digital stores.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Leading global merchants are collaborating with decentralized networks to pilot low-fee payment rails. If successful, standard credit card processing fees could drop by up to 75%, saving retailers billions annually.'
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Consumer groups highlight potential privacy benefits, though regulators warn about volatility and identity verification hurdles. The pilot programs are expected to expand to physical checkouts early next year.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    category: 'business',
    author: 'Marcus Vance',
    sourceUrl: 'https://reuters.com/business/retail-blockchain-payments',
    publisher: 'Reuters Business'
  },

  // --- POLITICS ---
  {
    title: 'New Green Infrastructure Bill Clears Senate Committee',
    shortDescription: 'A bipartisan coalition has successfully moved a historic climate adaptation and grid revitalization bill to the main Senate floor.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'A Historic Bipartisan Agreement' }]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'The proposed legislation commits $450 billion over the next decade to upgrade electrical grids, fund flood defenses, and install high-speed charging hubs. The agreement marks a critical milestone for climate policy advocates.'
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Critics argue the spending plans could fuel inflationary pressures, while supporters claim the investments will yield millions of high-paying clean-energy jobs. A final vote is anticipated by Friday afternoon.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80',
    category: 'politics',
    author: 'Sarah Jenkins',
    sourceUrl: 'https://apnews.com/politics/green-infrastructure-bill',
    publisher: 'Associated Press'
  },
  {
    title: 'Historic Summit Aims to Enforce International Cybersecurity Standards',
    shortDescription: 'Leaders from forty nations convened to draft a treaty penalizing state-sponsored digital espionage and server sabotage.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'The cybersecurity summit in Geneva has brought together prominent diplomats and tech advisors. The agenda focuses on defining digital boundaries and establishing joint response systems for zero-day network threats.'
            }
          ]
        },
        {
          type: 'blockquote',
          content: [
            {
              type: 'paragraph',
              content: [{ type: 'text', text: '“Cyberwarfare knows no physical borders. This treaty represents our collective stance against digital disruption.”' }]
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80',
    category: 'politics',
    author: 'David Alby',
    sourceUrl: 'https://bbc.com/news/world-politics-cyber-treaty',
    publisher: 'BBC News'
  },

  // --- TECHNOLOGY ---
  {
    title: 'Next-Generation Quantum Processor Achieves Real-Time Error Correction',
    shortDescription: 'Researchers have demonstrated a logical qubit framework that eliminates computational errors, bringing quantum computing closer to commercial reality.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Breaking Through the Decoherence Barrier' }]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Quantum computing has long been hindered by environmental noise causing computational decoherence. In a landmark study published today, scientists successfully validated a microchip that dynamically corrects errors in sub-milliseconds.'
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'This milestone could dramatically accelerate molecular research, logistics simulations, and encryption security designs. The team intends to open-source the assembly instructions next quarter.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    category: 'technology',
    author: 'Dr. Alan Chen',
    sourceUrl: 'https://wired.com/science/quantum-computing-breakthrough',
    publisher: 'Wired'
  },
  {
    title: 'Autonomous Delivery Drones Get Regulatory Approval for Urban Corridors',
    shortDescription: 'Aviation authorities have cleared flight corridors for drone freight networks, enabling rapid medication and parcel drops.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'After three years of safety trials, commercial drones have been greenlit for autonomous urban operations below 400 feet. The software implements collision-avoidance radar systems to guarantee safety near utility lines.'
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Hospital routes will be prioritized first, delivering critical medical samples and blood bags between regional emergency clinics within ten minutes.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    category: 'technology',
    author: 'Sophia Martinez',
    sourceUrl: 'https://techcrunch.com/drones-approved-urban-flights',
    publisher: 'TechCrunch'
  },

  // --- HEALTH ---
  {
    title: 'Mindfulness Practice Modifies Stress Hormones, Clinical Trial Finds',
    shortDescription: 'A peer-reviewed clinical study proves regular mindfulness practices alter brain chemistry, decreasing chronic stress indicators.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Mapping Cortisol and Calmness' }]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Research conducted across three medical institutes confirms that structured 20-minute daily meditation protocols lead to a measurable drop in serum cortisol levels. The benefits persisted over a six-month monitoring period.'
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Furthermore, neuroimaging scans demonstrated increased density in gray matter regions associated with emotional control, attention span, and empathy.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    category: 'health',
    author: 'Dr. Rebecca Laine',
    sourceUrl: 'https://healthline.com/news/mindfulness-clinical-trial',
    publisher: 'Healthline'
  },
  {
    title: 'New mRNA Vaccine Targets Persistent Pediatric Respiratory Viruses',
    shortDescription: 'Clinical phase II trials report highly encouraging antibody responses against common childhood lung infections.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'A novel mRNA-based vaccine has successfully completed phase II safety evaluations. The candidate stimulates specific immune responses to protect vulnerable infants from severe lower respiratory infections during winter spikes.'
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Manufacturing plans are underway to distribute doses globally at affordable price targets, ensuring equitable access in low-income medical environments.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=800&q=80',
    category: 'health',
    author: 'Jameson Wu',
    sourceUrl: 'https://nature.com/articles/mrna-pediatric-respiratory',
    publisher: 'Nature Medicine'
  },

  // --- SPORTS ---
  {
    title: 'Underdog Squad Clinches League Championship in Dramatic Penalty Shootout',
    shortDescription: 'In a stunning upset, the lowest-seeded team overcame a two-goal deficit to win their first national soccer cup.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'A Match for the History Books' }]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'The tournament concluded with one of the most remarkable comebacks in sports history. Trailing until the 82nd minute, the challengers scored twice in quick succession before triumphing 5-4 in a nail-biting shootout.'
            }
          ]
        },
        {
          type: 'blockquote',
          content: [
            {
              type: 'paragraph',
              content: [{ type: 'text', text: '“We never stopped believing. This victory is for our community and every fan who stood by us.”' }]
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    category: 'sports',
    author: 'Thomas Wright',
    sourceUrl: 'https://espn.go.com/soccer/championship-underdog-upset',
    publisher: 'ESPN'
  },
  {
    title: 'World Record Shattered at International Athletics Meet',
    shortDescription: 'A phenomenal performance in the 100-meter sprint beat a decade-long world record by three hundredths of a second.',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Fans in the stadium witnessed historic sprint times as the track event concluded. The new world record holder crossed the finish line in a blistering burst, attributing the performance to refined posture drills.'
            }
          ]
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Analysts highlight how high-tech track materials and lightweight carbon spikes contributed to reducing drag, paving the way for faster future times.'
            }
          ]
        }
      ]
    },
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
    category: 'sports',
    author: 'Clara Oswald',
    sourceUrl: 'https://sportsillustrated.com/athletics/sprint-world-record',
    publisher: 'Sports Illustrated'
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/Inshorts_clone';
    console.log(`Connecting to database at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('Connected successfully!');

    // First delete existing seed articles for clean state (or just add new ones)
    // To make sure we don't delete user created articles, let's look for matching titles or just add them
    for (const article of seedArticles) {
      const existing = await News.findOne({ title: article.title });
      if (existing) {
        console.log(`Article "${article.title}" already exists, updating...`);
        Object.assign(existing, article);
        await existing.save();
      } else {
        console.log(`Creating article: "${article.title}"`);
        await News.create(article);
      }
    }

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
