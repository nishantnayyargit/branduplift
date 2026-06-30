/* ═══════════════════════════════════════════════════════════════════════════
 *  BrandLift IQ — Brand Uplift Intelligence Platform
 *  Complete vanilla JavaScript application
 *  © 2026 BrandLift IQ
 * ═══════════════════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────
 *  1. CASE STUDIES DATA
 * ───────────────────────────────────────────── */
const CASE_STUDIES = [
  {
    id: 1,
    title: "Nike 'Just Do It' Revival",
    brand: 'Nike',
    year: 1988,
    category: 'brand',
    type: 'success',
    summary: 'Repositioned from a running shoe company to an aspirational lifestyle brand. Revenue jumped from $877M to $9.2B in a decade.',
    metrics: [
      { value: '$9.2B', label: 'Revenue Growth' },
      { value: '10x', label: 'Brand Value Increase' },
      { value: '#1', label: 'Athletic Brand Globally' }
    ],
    lessons: [
      'Emotional storytelling transcends product features',
      'Inclusive messaging expands total addressable market',
      'Consistency over decades compounds brand equity'
    ],
    signals: ['Brand Search', 'Social Engagement', 'New Customer Acquisition'],
    icon: '✓'
  },
  {
    id: 2,
    title: "Apple 'Think Different'",
    brand: 'Apple',
    year: 1997,
    category: 'brand',
    type: 'success',
    summary: 'Saved Apple from near-bankruptcy by reframing the brand around creativity and rebellion. Set the stage for iMac, iPod, and iPhone era.',
    metrics: [
      { value: '$3B→$400B+', label: 'Market Cap Trajectory' },
      { value: '92%', label: 'Brand Recall' },
      { value: '#1', label: 'Most Valuable Brand' }
    ],
    lessons: [
      'Brand narrative can precede product innovation',
      'Aligning brand with cultural identity creates loyalty',
      'Simplicity in messaging amplifies reach'
    ],
    signals: ['Brand Search', 'Website Traffic', 'Retention Rate'],
    icon: '🍎'
  },
  {
    id: 3,
    title: "Airbnb 'Belong Anywhere'",
    brand: 'Airbnb',
    year: 2014,
    category: 'brand',
    type: 'success',
    summary: 'Transformed from a room-booking app to a global belonging movement. Complete visual rebrand with the Bélo symbol.',
    metrics: [
      { value: '$31B', label: 'IPO Valuation' },
      { value: '4M+', label: 'Hosts Globally' },
      { value: '220+', label: 'Countries Reached' }
    ],
    lessons: [
      'Purpose-driven brands outperform transactional ones',
      'Community-built brand identity scales authentically',
      'Visual identity must embody the brand promise'
    ],
    signals: ['Brand Search', 'Social Engagement', 'Repeat Purchase'],
    icon: '🏠'
  },
  {
    id: 4,
    title: 'ALS Ice Bucket Challenge',
    brand: 'ALS Association',
    year: 2014,
    category: 'pr',
    type: 'first',
    summary: 'Organic viral campaign that raised $115M for ALS research in 8 weeks. Pioneered user-generated challenge format now standard on social media.',
    metrics: [
      { value: '$115M', label: 'Donations Raised' },
      { value: '17M', label: 'Videos Shared' },
      { value: '440%', label: 'Research Funding Increase' }
    ],
    lessons: [
      'Peer-to-peer mechanics amplify reach exponentially',
      'Low barrier to entry drives mass participation',
      'Combining entertainment with purpose maximizes sharing'
    ],
    signals: ['Social Engagement', 'Earned Media', 'Brand Search'],
    icon: '🧊'
  },
  {
    id: 5,
    title: "Dove 'Real Beauty Sketches'",
    brand: 'Dove',
    year: 2013,
    category: 'pr',
    type: 'success',
    summary: 'FBI-trained sketch artist drew women as they described themselves vs. how others described them. Most-watched ad of 2013 with 180M+ views.',
    metrics: [
      { value: '180M+', label: 'Video Views' },
      { value: '$1B+', label: 'Sales Milestone' },
      { value: '30%', label: 'Sales Uplift' }
    ],
    lessons: [
      'Authentic emotional insight trumps product demonstration',
      'Vulnerability in advertising creates deep connection',
      'Purpose campaigns must align with actual product experience'
    ],
    signals: ['Brand Search', 'Social Engagement', 'Earned Media', 'New Customer Acquisition'],
    icon: '🕊️'
  },
  {
    id: 6,
    title: "Always '#LikeAGirl'",
    brand: 'Always',
    year: 2014,
    category: 'pr',
    type: 'success',
    summary: 'Redefined a common insult into an empowerment movement. Super Bowl ad reached 90M+ viewers and sparked global conversation about gender confidence.',
    metrics: [
      { value: '90M+', label: 'Video Views' },
      { value: '4.4B', label: 'Media Impressions' },
      { value: '76%', label: 'Sentiment Shift' }
    ],
    lessons: [
      'Challenging cultural norms creates massive earned media',
      'Brand activism must be sustained beyond campaign',
      'Social movements create lasting brand associations'
    ],
    signals: ['Earned Media', 'Social Engagement', 'Brand Search'],
    icon: '💪'
  },
  {
    id: 7,
    title: 'Dollar Shave Club Viral Launch',
    brand: 'Dollar Shave Club',
    year: 2012,
    category: 'digital',
    type: 'first',
    summary: '$4,500 YouTube video amassed 12,000 orders in first 48 hours. Disrupted the $13B razor market. Acquired by Unilever for $1B.',
    metrics: [
      { value: '$1B', label: 'Acquisition Price' },
      { value: '12K', label: 'Orders in 48hrs' },
      { value: '27M+', label: 'Video Views' }
    ],
    lessons: [
      'Humor and authenticity can defeat massive ad budgets',
      'Direct-to-consumer model disrupts distribution advantages',
      'Founder storytelling creates instant brand personality'
    ],
    signals: ['Website Traffic', 'New Customer Acquisition', 'Social Engagement'],
    icon: '🪒'
  },
  {
    id: 8,
    title: 'Spotify Wrapped',
    brand: 'Spotify',
    year: 2016,
    category: 'digital',
    type: 'success',
    summary: 'Annual personalized listening data wrapped in shareable graphics. Creates organic viral moment every December with 60M+ shares.',
    metrics: [
      { value: '60M+', label: 'Annual Shares' },
      { value: '30%', label: 'App Downloads Spike' },
      { value: '#1', label: 'Most Shared Brand Content' }
    ],
    lessons: [
      'Personalization at scale creates individual brand moments',
      'Making data beautiful and shareable drives organic reach',
      'Recurring campaigns build anticipatory cultural rituals'
    ],
    signals: ['Social Engagement', 'Retention Rate', 'Repeat Purchase', 'Website Traffic'],
    icon: '🎵'
  },
  {
    id: 9,
    title: "Burger King 'Whopper Detour'",
    brand: 'Burger King',
    year: 2018,
    category: 'digital',
    type: 'success',
    summary: "Geo-fenced McDonald's locations to offer 1-cent Whoppers via BK app when customers were near a McDonald's. 1.5M app downloads in 9 days.",
    metrics: [
      { value: '1.5M', label: 'App Downloads' },
      { value: '37x', label: 'Mobile Sales Increase' },
      { value: '#1', label: 'App Store Ranking' }
    ],
    lessons: [
      'Competitive geo-targeting creates buzz and utility',
      'Friction-free digital mechanics drive conversion',
      'Bold competitive plays earn outsized media coverage'
    ],
    signals: ['Website Traffic', 'New Customer Acquisition', 'Store Walk-ins'],
    icon: '🍔'
  },
  {
    id: 10,
    title: "Wendy's Twitter Roasts",
    brand: "Wendy's",
    year: 2017,
    category: 'digital',
    type: 'first',
    summary: 'First major brand to adopt an irreverent, roast-style social media persona. Redefined brand social media strategy industry-wide.',
    metrics: [
      { value: '3.8M', label: 'Twitter Followers Gained' },
      { value: '49%', label: 'Engagement Rate Lift' },
      { value: '$0', label: 'Paid Media Cost' }
    ],
    lessons: [
      'Distinctive brand voice on social creates organic traction',
      'Real-time engagement outperforms scheduled content',
      'Brand personality must be consistent across touchpoints'
    ],
    signals: ['Social Engagement', 'Brand Search', 'Earned Media'],
    icon: '🔥'
  },
  {
    id: 11,
    title: 'Red Bull Stratos',
    brand: 'Red Bull',
    year: 2012,
    category: 'offline',
    type: 'first',
    summary: "Felix Baumgartner's freefall from the edge of space. 8M concurrent live viewers on YouTube — a record at the time.",
    metrics: [
      { value: '8M', label: 'Concurrent Viewers' },
      { value: '52M+', label: 'Total Views' },
      { value: '7%', label: 'US Sales Increase' }
    ],
    lessons: [
      'Brands can BE the content, not just sponsor it',
      'Experiential marketing creates permanent cultural artifacts',
      'Pushing boundaries physically reinforces brand positioning'
    ],
    signals: ['Brand Search', 'Earned Media', 'Store Walk-ins', 'New Customer Acquisition'],
    icon: '🚀'
  },
  {
    id: 12,
    title: "Coca-Cola 'Share a Coke'",
    brand: 'Coca-Cola',
    year: 2011,
    category: 'offline',
    type: 'success',
    summary: 'Replaced the Coca-Cola logo with 250 popular names on bottles. Reversed a decade-long sales decline in Australia, then rolled out globally.',
    metrics: [
      { value: '7%', label: 'Consumption Increase' },
      { value: '870%', label: 'Social Traffic Increase' },
      { value: '150+', label: 'Countries Rolled Out' }
    ],
    lessons: [
      'Personalization of mass products creates individual ownership',
      'User-generated content extends campaign lifespan',
      'Simple mechanics scale globally across cultures'
    ],
    signals: ['Store Walk-ins', 'Social Engagement', 'Repeat Purchase', 'Website Traffic'],
    icon: '🥤'
  },
  {
    id: 13,
    title: "IKEA 'Bookbook'",
    brand: 'IKEA',
    year: 2014,
    category: 'offline',
    type: 'success',
    summary: "Launched the IKEA catalog as a parody of Apple product launches, calling it the 'Bookbook'. 18M+ views.",
    metrics: [
      { value: '18M+', label: 'Video Views' },
      { value: '8.1M', label: 'Catalogs Distributed' },
      { value: '5x', label: 'Social Engagement vs Prior Year' }
    ],
    lessons: [
      'Self-aware humor humanizes large corporations',
      'Parody of tech culture resonates across demographics',
      'Physical and digital marketing can amplify each other'
    ],
    signals: ['Social Engagement', 'Store Walk-ins', 'Website Traffic'],
    icon: '📕'
  },
  {
    id: 14,
    title: 'Cadbury Gorilla',
    brand: 'Cadbury',
    year: 2007,
    category: 'atl',
    type: 'success',
    summary: "A gorilla playing Phil Collins' 'In the Air Tonight' on drums. No product shown until the final seconds. Won Grand Prix at Cannes and reversed declining sales.",
    metrics: [
      { value: '9%', label: 'Sales Increase' },
      { value: '20M+', label: 'YouTube Views' },
      { value: 'Grand Prix', label: 'Cannes Lions' }
    ],
    lessons: [
      'Entertainment value can outperform product demonstration',
      'Emotional association transfers to the brand without explicit mention',
      'Risk-taking in creative execution earns industry recognition'
    ],
    signals: ['Brand Search', 'Earned Media', 'Store Walk-ins'],
    icon: '🦍'
  },
  {
    id: 15,
    title: "Old Spice 'The Man Your Man Could Smell Like'",
    brand: 'Old Spice',
    year: 2010,
    category: 'atl',
    type: 'turnaround',
    summary: "Revived a 'dad brand' with irreverent humor and rapid-fire social media responses. Sales doubled in 6 months.",
    metrics: [
      { value: '107%', label: 'Sales Increase' },
      { value: '105M+', label: 'YouTube Views' },
      { value: '2700%', label: 'Twitter Growth' }
    ],
    lessons: [
      'Brand repositioning can happen overnight with the right creative',
      'Real-time social media engagement amplifies TV campaigns',
      'Targeting the purchaser (women) rather than the user drove sales'
    ],
    signals: ['Brand Search', 'Website Traffic', 'Store Walk-ins', 'New Customer Acquisition'],
    icon: '🧴'
  },
  {
    id: 16,
    title: 'John Lewis Christmas Ads',
    brand: 'John Lewis',
    year: 2011,
    category: 'atl',
    type: 'success',
    summary: 'Annual emotional storytelling ads that have become a British cultural institution. Each ad generates £5-8M in earned media.',
    metrics: [
      { value: '£5-8M', label: 'Annual Earned Media' },
      { value: '40%', label: 'Christmas Revenue Uplift' },
      { value: '100M+', label: 'Cumulative Views' }
    ],
    lessons: [
      'Consistency in campaign format builds cultural anticipation',
      'Emotional storytelling creates shared cultural moments',
      'Long-term brand building outperforms short-term promotion'
    ],
    signals: ['Brand Search', 'Website Traffic', 'Store Walk-ins', 'Earned Media'],
    icon: '🎄'
  },
  {
    id: 17,
    title: "Nando's Reactive Print",
    brand: "Nando's",
    year: 2010,
    category: 'btl',
    type: 'success',
    summary: 'Rapidly deployed print ads responding to political scandals, celebrity mishaps, and current events with cheeky humor.',
    metrics: [
      { value: '300%', label: 'Social Sharing Spike' },
      { value: '£0', label: 'Media Buy (Earned Only)' },
      { value: '92%', label: 'Brand Likeability Score' }
    ],
    lessons: [
      'Speed of response determines relevance in reactive marketing',
      'Brand voice must be established before reactive opportunities arise',
      'Cultural sensitivity is critical in reactive commentary'
    ],
    signals: ['Social Engagement', 'Earned Media', 'Brand Search'],
    icon: '🐔'
  },
  {
    id: 18,
    title: "KFC 'FCK' Apology",
    brand: 'KFC',
    year: 2018,
    category: 'btl',
    type: 'turnaround',
    summary: "Turned a chicken shortage crisis into marketing gold with a full-page ad rearranging KFC to 'FCK'. Widely considered the greatest crisis response in modern advertising.",
    metrics: [
      { value: '1B+', label: 'Media Impressions' },
      { value: '700%', label: 'Social Mentions Spike' },
      { value: '90%', label: 'Positive Sentiment' }
    ],
    lessons: [
      'Self-deprecating humor disarms customer anger',
      'Transparency in crisis builds long-term trust',
      'Creative crisis response can become a brand asset'
    ],
    signals: ['Earned Media', 'Social Engagement', 'Brand Search', 'Retention Rate'],
    icon: '🍗'
  },
  {
    id: 19,
    title: 'Oatly Guerrilla Campaigns',
    brand: 'Oatly',
    year: 2019,
    category: 'btl',
    type: 'success',
    summary: "Provocative outdoor and experiential campaigns including the 'Wow No Cow!' positioning and deliberate controversy. IPO at $10B.",
    metrics: [
      { value: '$10B', label: 'IPO Valuation' },
      { value: '450%', label: 'US Revenue Growth' },
      { value: '65%', label: 'Brand Awareness Lift' }
    ],
    lessons: [
      'Challenger brand positioning requires consistent provocation',
      'Transparency about ingredients builds trust with health-conscious consumers',
      'Embracing controversy can accelerate brand awareness'
    ],
    signals: ['Brand Search', 'Store Walk-ins', 'New Customer Acquisition'],
    icon: '🥛'
  },
  {
    id: 20,
    title: 'Pepsi Kendall Jenner Ad',
    brand: 'Pepsi',
    year: 2017,
    category: 'pr',
    type: 'failure',
    summary: "Trivialized social justice movements by having Jenner 'solve' a protest with a can of Pepsi. Pulled within 24 hours.",
    metrics: [
      { value: '-4%', label: 'Brand Perception Drop' },
      { value: '$5M+', label: 'Estimated Write-Off' },
      { value: '1.6M', label: 'Dislikes on YouTube' }
    ],
    lessons: [
      'Cultural appropriation of social movements backfires spectacularly',
      'Celebrity endorsement cannot substitute authentic brand purpose',
      'Internal diversity in creative teams prevents tone-deaf campaigns'
    ],
    signals: ['Brand Search (negative)', 'Social Engagement (negative)'],
    icon: '🥫'
  },
  {
    id: 21,
    title: 'New Coke',
    brand: 'Coca-Cola',
    year: 1985,
    category: 'brand',
    type: 'failure',
    summary: "Replaced the original Coca-Cola formula. Consumer backlash was so severe the original returned as 'Coca-Cola Classic' within 79 days.",
    metrics: [
      { value: '79 days', label: 'Time to Reversal' },
      { value: '400K+', label: 'Angry Letters/Calls' },
      { value: '8%', label: 'Sales Rebound After Return' }
    ],
    lessons: [
      'Underestimating emotional attachment to heritage brands is fatal',
      'Market research cannot capture cultural identity',
      'Admitting mistakes quickly can turn failure into loyalty'
    ],
    signals: ['Brand Search', 'Retention Rate (negative)', 'Store Walk-ins (negative)'],
    icon: '🧪'
  },
  {
    id: 22,
    title: 'Balenciaga Campaign Controversy',
    brand: 'Balenciaga',
    year: 2022,
    category: 'brand',
    type: 'failure',
    summary: 'Fashion ad campaign featuring children with BDSM-themed teddy bears. Global backlash, celebrity endorsement pullouts, and legal threats.',
    metrics: [
      { value: '-25%', label: 'Search Interest Drop' },
      { value: '$100M+', label: 'Estimated Revenue Loss' },
      { value: 'Multiple', label: 'Celebrity Exits' }
    ],
    lessons: [
      'Creative boundary-pushing has hard ethical limits',
      'Luxury brand equity can evaporate overnight',
      'Internal review processes must include diverse perspectives'
    ],
    signals: ['Brand Search (negative)', 'Social Engagement (negative)', 'Retention Rate (negative)'],
    icon: '⚠️'
  },
  {
    id: 23,
    title: "McDonald's #McDStories",
    brand: "McDonald's",
    year: 2012,
    category: 'digital',
    type: 'failure',
    summary: 'Promoted hashtag intended for heartwarming stories was hijacked with horror stories about food quality and working conditions.',
    metrics: [
      { value: '72hrs', label: 'Time to Pull Campaign' },
      { value: '#1', label: 'Trending (Wrong Reasons)' },
      { value: '1600+', label: 'Negative Tweets/hr' }
    ],
    lessons: [
      'Open-ended branded hashtags are inherently risky',
      'Brand perception problems must be fixed before being amplified',
      'Social media campaigns need robust contingency plans'
    ],
    signals: ['Social Engagement (negative)', 'Brand Search (negative)'],
    icon: '🍟'
  },
  {
    id: 24,
    title: 'Gap Logo Redesign',
    brand: 'Gap',
    year: 2010,
    category: 'brand',
    type: 'failure',
    summary: 'Replaced its iconic blue box logo with a generic Helvetica design. Reversed the change within 6 days after massive online backlash.',
    metrics: [
      { value: '6 days', label: 'Time to Reversal' },
      { value: '$100M+', label: 'Estimated Waste' },
      { value: '2000+', label: 'Parody Logos Created' }
    ],
    lessons: [
      'Brand equity in visual identity must be respected',
      'Crowdsourcing criticism is instant in the social era',
      'Design decisions need stakeholder validation before launch'
    ],
    signals: ['Social Engagement (negative)', 'Brand Search (negative)'],
    icon: '👖'
  },
  {
    id: 25,
    title: "Domino's Pizza Turnaround",
    brand: "Domino's",
    year: 2009,
    category: 'brand',
    type: 'turnaround',
    summary: "CEO admitted on national TV that their pizza tasted bad, then rebuilt from scratch. Stock went from $3 to $400+ per share.",
    metrics: [
      { value: '$3→$400+', label: 'Stock Price Journey' },
      { value: '14.3%', label: 'Same-Store Sales Growth' },
      { value: '#1', label: 'Pizza Chain in US' }
    ],
    lessons: [
      'Radical transparency can rebuild shattered brand trust',
      'Product improvement must precede brand marketing',
      'Digital transformation of operations creates competitive moats'
    ],
    signals: ['Website Traffic', 'Repeat Purchase', 'Retention Rate', 'LTV Change', 'Store Walk-ins'],
    icon: '🍕'
  },
  {
    id: 26,
    title: 'LEGO Near-Bankruptcy Revival',
    brand: 'LEGO',
    year: 2003,
    category: 'brand',
    type: 'turnaround',
    summary: "From losing $1M/day to becoming the world's most powerful brand. Refocused on core product, licensed IP (Star Wars), and community.",
    metrics: [
      { value: '$800M→$5.5B', label: 'Revenue Growth' },
      { value: '#1', label: 'Most Powerful Brand (2015)' },
      { value: '$1B', label: 'LEGO Movie Revenue' }
    ],
    lessons: [
      'Core product focus trumps diversification in turnarounds',
      'Community engagement creates product evangelists',
      'Content (movies, games) extends brand beyond physical product'
    ],
    signals: ['Brand Search', 'Repeat Purchase', 'LTV Change', 'Cross-sell Rate', 'Retention Rate'],
    icon: '🧱'
  },
  {
    id: 27,
    title: 'Burberry Digital Transformation',
    brand: 'Burberry',
    year: 2006,
    category: 'brand',
    type: 'turnaround',
    summary: 'Angela Ahrendts transformed Burberry from a stale heritage brand into a digital luxury pioneer. First luxury brand to livestream runway shows.',
    metrics: [
      { value: '3x', label: 'Revenue Growth' },
      { value: '$7B+', label: 'Brand Valuation' },
      { value: '1st', label: 'Luxury Brand on Social' }
    ],
    lessons: [
      'Digital-first strategy can revitalize heritage brands',
      'Consistent brand expression across all channels is non-negotiable',
      'Investing in owned digital platforms reduces media dependency'
    ],
    signals: ['Website Traffic', 'Brand Search', 'Social Engagement', 'AOV Change', 'Retention Rate'],
    icon: '👜'
  },
  {
    id: 28,
    title: "Domino's Digital Innovation",
    brand: "Domino's",
    year: 2015,
    category: 'digital',
    type: 'turnaround',
    summary: 'Became a tech company that happens to sell pizza. Emoji ordering, AnyWare platform, GPS delivery tracking. Digital now 75% of sales.',
    metrics: [
      { value: '75%', label: 'Digital Sales Share' },
      { value: '$1B+', label: 'Digital Sales/Year' },
      { value: '15+', label: 'Digital Ordering Platforms' }
    ],
    lessons: [
      'Convenience innovations drive repeat purchase behavior',
      'Reducing friction in ordering increases frequency',
      'Technology investment creates sustainable competitive advantage'
    ],
    signals: ['Website Traffic', 'Repeat Purchase', 'Cross-sell Rate', 'AOV Change'],
    icon: '📱'
  },
  {
    id: 29,
    title: 'Red Bull Media House',
    brand: 'Red Bull',
    year: 2007,
    category: 'brand',
    type: 'first',
    summary: 'Created a full media company producing content across extreme sports, music, and culture. Pioneered the brand-as-publisher model.',
    metrics: [
      { value: '900+', label: 'Events per Year' },
      { value: '$7.5B', label: 'Annual Revenue' },
      { value: '1st', label: 'Brand-Owned Media Company' }
    ],
    lessons: [
      'Brands can own distribution, not just rent attention',
      'Content investment creates self-sustaining audience ecosystems',
      'Aligning content with brand ethos creates authentic positioning'
    ],
    signals: ['Brand Search', 'Social Engagement', 'Website Traffic', 'Earned Media'],
    icon: '📺'
  },
  {
    id: 30,
    title: 'Nike+ Digital Ecosystem',
    brand: 'Nike',
    year: 2006,
    category: 'digital',
    type: 'first',
    summary: 'Pioneered the connected fitness ecosystem with Nike+ Running, FuelBand, and Training Club apps. Created ongoing customer relationship beyond purchase.',
    metrics: [
      { value: '100M+', label: 'App Users' },
      { value: '30%', label: 'Higher LTV for Members' },
      { value: '3x', label: 'Purchase Frequency' }
    ],
    lessons: [
      'Post-purchase digital ecosystems increase customer lifetime value',
      'Data from digital services informs product development',
      'Community features create switching costs and loyalty'
    ],
    signals: ['Retention Rate', 'LTV Change', 'Repeat Purchase', 'Cross-sell Rate', 'Website Traffic'],
    icon: '👟'
  },
  {
    id: 31,
    title: "Blendtec 'Will It Blend?'",
    brand: 'Blendtec',
    year: 2006,
    category: 'digital',
    type: 'first',
    summary: 'CEO blending iPhones, golf balls, and other objects. Pioneered branded content marketing on YouTube. Sales increased 700%.',
    metrics: [
      { value: '700%', label: 'Sales Increase' },
      { value: '300M+', label: 'Total Views' },
      { value: '$0', label: 'Production Budget (per video)' }
    ],
    lessons: [
      'Product demonstration can be entertainment',
      'Consistency in format builds subscriber anticipation',
      'Low-budget authenticity can outperform polished production'
    ],
    signals: ['Website Traffic', 'Brand Search', 'Social Engagement', 'New Customer Acquisition'],
    icon: '⚡'
  },
  {
    id: 32,
    title: "Oreo 'Dunk in the Dark'",
    brand: 'Oreo',
    year: 2013,
    category: 'digital',
    type: 'first',
    summary: "Tweeted 'You can still dunk in the dark' during the Super Bowl blackout. Pioneered real-time marketing and set the standard for brand agility.",
    metrics: [
      { value: '525%', label: 'Retweet Spike' },
      { value: '16K+', label: 'Retweets in Minutes' },
      { value: '$0', label: 'Media Spend' }
    ],
    lessons: [
      'Real-time relevance creates outsized impact',
      'Pre-approved creative teams enable speed',
      'Simple, witty content outperforms elaborate campaigns in moments'
    ],
    signals: ['Social Engagement', 'Earned Media', 'Brand Search'],
    icon: '🌑'
  }
];

/* ─────────────────────────────────────────────
 *  2. SIGNAL DEFINITIONS
 * ───────────────────────────────────────────── */
const EXTERNAL_SIGNALS = [
  { id: 'website-traffic', name: 'Website Traffic Lift', icon: '🌐', unit: '%', min: 0, max: 200, step: 5, default: 0, weight: 0.10, hint: 'Period-over-period change in website sessions' },
  { id: 'organic-search', name: 'Organic Search Volume', icon: '🔍', unit: '%', min: 0, max: 200, step: 5, default: 0, weight: 0.08, hint: 'Growth in branded + non-branded organic search' },
  { id: 'social-engagement', name: 'Social Engagement Rate', icon: '💬', unit: '%', min: 0, max: 20, step: 0.5, default: 0, weight: 0.07, hint: 'Avg engagement rate across social platforms' },
  { id: 'earned-media', name: 'Earned Media Value', icon: '📰', unit: 'score', min: 0, max: 100, step: 5, default: 0, weight: 0.07, hint: 'Relative score of unpaid media impressions (0-100)' },
  { id: 'store-walkins', name: 'Store Walk-in Lift', icon: '🚶', unit: '%', min: 0, max: 100, step: 5, default: 0, weight: 0.06, hint: 'Increase in physical foot traffic' },
  { id: 'new-customers', name: 'New Customer Acquisition', icon: '👤', unit: '%', min: 0, max: 100, step: 5, default: 0, weight: 0.06, hint: 'Rate of new customer acquisition' },
  { id: 'brand-search', name: 'Brand Search Index', icon: '📈', unit: '/10', min: 0, max: 10, step: 1, default: 0, weight: 0.06, hint: 'Google Trends relative search volume (0-10)' }
];

const INTERNAL_SIGNALS = [
  { id: 'repeat-purchase', name: 'Repeat Purchase Rate', icon: '🔄', unit: '%', min: 0, max: 80, step: 2, default: 0, weight: 0.10, hint: '% of customers making 2+ purchases' },
  { id: 'retention-rate', name: 'Customer Retention Rate', icon: '🤝', unit: '%', min: 0, max: 100, step: 2, default: 0, weight: 0.08, hint: 'Period-over-period customer retention' },
  { id: 'nps-change', name: 'NPS Change', icon: '⭐', unit: 'pts', min: -50, max: 50, step: 5, default: 0, weight: 0.07, hint: 'Change in Net Promoter Score' },
  { id: 'ltv-change', name: 'Customer LTV Change', icon: '💰', unit: '%', min: -50, max: 200, step: 10, default: 0, weight: 0.07, hint: 'Change in Customer Lifetime Value' },
  { id: 'leaky-bucket', name: 'Leaky Bucket Ratio', icon: '🪣', unit: ':1', min: 0, max: 5, step: 0.1, default: 0, weight: 0.06, hint: 'Churn-to-acquisition ratio (lower = healthier)' },
  { id: 'aov-change', name: 'Avg Order Value Change', icon: '🛒', unit: '%', min: -30, max: 100, step: 5, default: 0, weight: 0.06, hint: 'Change in average order value' },
  { id: 'crosssell-rate', name: 'Cross-sell / Upsell Rate', icon: '📊', unit: '%', min: 0, max: 50, step: 2, default: 0, weight: 0.06, hint: '% of customers buying additional products' }
];

/* ─────────────────────────────────────────────
 *  3. INTEGRATION DATA
 * ───────────────────────────────────────────── */
const INTEGRATIONS = [
  { id: 'analytics', name: 'Website Analytics', desc: 'Google Analytics, Adobe Analytics, Mixpanel', icon: '🌐', connected: false, webhook: '' },
  { id: 'crm', name: 'CRM', desc: 'Salesforce, HubSpot, Zoho CRM', icon: '👥', connected: false, webhook: '' },
  { id: 'pos', name: 'Point of Sale', desc: 'Shopify POS, Square, Lightspeed', icon: '💳', connected: false, webhook: '' },
  { id: 'erp', name: 'ERP System', desc: 'SAP, Oracle, NetSuite', icon: '🏭', connected: false, webhook: '' },
  { id: 'mis', name: 'MIS / BI', desc: 'PowerBI, Tableau, Looker', icon: '📊', connected: false, webhook: '' },
  { id: 'social', name: 'Social Listening', desc: 'Brandwatch, Sprout Social, Hootsuite', icon: '📡', connected: false, webhook: '' },
  { id: 'email', name: 'Email Marketing', desc: 'Mailchimp, Klaviyo, Braze', icon: '✉️', connected: false, webhook: '' },
  { id: 'ads', name: 'Ad Platforms', desc: 'Google Ads, Meta Ads, DV360', icon: '📢', connected: false, webhook: '' },
  { id: 'ecommerce', name: 'E-Commerce Backend', desc: 'Shopify, Magento, WooCommerce', icon: '🛒', connected: false, webhook: '' },
  { id: 'cdp', name: 'Customer Data Platform', desc: 'Segment, mParticle, Treasure Data', icon: '🧠', connected: false, webhook: '' }
];

/* ─────────────────────────────────────────────
 *  4. UTILITY FUNCTIONS
 * ───────────────────────────────────────────── */

/** Debounce — delays function execution until after `wait` ms of inactivity */
function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

/** Smoothly animate a number from 0 to target, calling `cb(currentValue)` each frame */
function animateNumber(target, duration, cb, easing) {
  const start = performance.now();
  easing = easing || (t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t); // ease-in-out quad
  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easing(progress);
    cb(Math.round(easedProgress * target));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/** Type label + styling map */
const TYPE_LABELS = {
  success: '✓ Success',
  failure: '✗ Failed',
  turnaround: '↺ Turnaround',
  first: '★ First'
};

/** Color helper — pick a color by normalized score (0-100) */
function colorByScore(pct) {
  if (pct < 30) return '#f43f5e';    // rose
  if (pct < 60) return '#f59e0b';    // amber
  if (pct < 80) return '#06b6d4';    // cyan
  return '#10b981';                   // emerald
}

/* ─────────────────────────────────────────────
 *  5. HERO PARTICLES
 * ───────────────────────────────────────────── */
function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const PARTICLE_COUNT = 80;
  const CONNECTION_DISTANCE = 120;

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2,                       // radius 1-3px
        vx: (Math.random() - 0.5) * 0.4,                // slow drift
        vy: (Math.random() - 0.5) * 0.4,
        opacity: 0.15 + Math.random() * 0.25             // 0.15–0.40
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update positions & draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Wrap edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
      ctx.fill();
    }

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DISTANCE) {
          const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
}

/* ─────────────────────────────────────────────
 *  6. SCROLL ANIMATIONS  (Intersection Observer)
 * ───────────────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────────
 *  7. NAVIGATION
 * ───────────────────────────────────────────── */
function initNavigation() {
  const navLinks = document.getElementById('nav-links');
  const hamburger = document.getElementById('hamburger');
  const allLinks = document.querySelectorAll('.nav-link, .nav-logo, .hero-cta a, footer a[href^="#"]');

  // Smooth scroll for all hash links
  document.addEventListener('click', e => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });

    // Close mobile menu if open
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Scroll spy with IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-section') === id);
          });
        }
      });
    },
    { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
  );
  sections.forEach(s => sectionObserver.observe(s));
}

/* ─────────────────────────────────────────────
 *  8. CASE STUDIES — Rendering & Filtering
 * ───────────────────────────────────────────── */
let currentFilter = 'all';
let currentSearch = '';

function renderCaseStudies(filter, searchTerm) {
  filter = filter || 'all';
  searchTerm = (searchTerm || '').toLowerCase().trim();

  const grid = document.getElementById('case-grid');
  const countText = document.getElementById('case-count-text');

  // Build filtered list
  let filtered = CASE_STUDIES;

  if (filter !== 'all') {
    // 'failure', 'turnaround', 'first' filter on type; others filter on category
    if (['failure', 'turnaround', 'first'].includes(filter)) {
      filtered = filtered.filter(c => c.type === filter);
    } else {
      filtered = filtered.filter(c => c.category === filter);
    }
  }

  if (searchTerm) {
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(searchTerm) ||
      c.brand.toLowerCase().includes(searchTerm) ||
      c.summary.toLowerCase().includes(searchTerm)
    );
  }

  // Update count
  countText.textContent = `Showing ${filtered.length} case stud${filtered.length === 1 ? 'y' : 'ies'}`;

  // Render cards
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="case-empty">No case studies match your search.</div>';
    return;
  }

  grid.innerHTML = filtered.map((c, idx) => {
    const realIndex = CASE_STUDIES.indexOf(c);
    return `
      <div class="case-card glass-card" data-index="${realIndex}">
        <div class="case-card-header">
          <span class="case-card-brand">${c.brand}</span>
          <span class="case-card-year">${c.year}</span>
        </div>
        <div class="case-card-body">
          <div style="font-size:2rem;margin-bottom:8px">${c.icon}</div>
          <h3 class="case-card-title">${c.title}</h3>
          <p class="case-card-summary">${c.summary}</p>
        </div>
        <div class="case-card-footer">
          <div class="case-card-tags">
            <span class="tag tag--${c.category}">${c.category}</span>
          </div>
          <span class="case-card-type type--${c.type}">${TYPE_LABELS[c.type]}</span>
        </div>
      </div>`;
  }).join('');

  // Click listeners (via delegation handled in initCaseStudies)
}

function initCaseStudies() {
  // Render initially
  renderCaseStudies('all', '');

  // Filter bar (delegation)
  const filterBar = document.getElementById('filter-bar');
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.category;
    renderCaseStudies(currentFilter, currentSearch);
  });

  // Search input (debounced)
  const searchInput = document.getElementById('case-search');
  searchInput.addEventListener('input', debounce(e => {
    currentSearch = e.target.value;
    renderCaseStudies(currentFilter, currentSearch);
  }, 300));

  // Card click → open modal (delegation on grid)
  const grid = document.getElementById('case-grid');
  grid.addEventListener('click', e => {
    const card = e.target.closest('.case-card');
    if (!card) return;
    const index = parseInt(card.dataset.index, 10);
    openCaseModal(index);
  });
}

/* ─────────────────────────────────────────────
 *  9. CASE STUDY MODAL
 * ───────────────────────────────────────────── */
function openCaseModal(index) {
  const c = CASE_STUDIES[index];
  if (!c) return;

  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <div class="modal-badge-row">
      <span class="tag tag--${c.category}">${c.category}</span>
      <span class="case-card-type type--${c.type}">${TYPE_LABELS[c.type]}</span>
    </div>
    <p class="modal-brand">${c.brand} • ${c.year}</p>
    <h2 class="modal-title">${c.title}</h2>
    <p class="modal-summary">${c.summary}</p>
    <h4 class="modal-section-title">📊 Key Metrics</h4>
    <div class="modal-metrics">
      ${c.metrics.map(m => `<div class="modal-metric glass-card"><span class="modal-metric-value">${m.value}</span><span class="modal-metric-label">${m.label}</span></div>`).join('')}
    </div>
    <h4 class="modal-section-title">💡 Key Lessons</h4>
    <ul class="modal-lessons">${c.lessons.map(l => `<li>${l}</li>`).join('')}</ul>
    <h4 class="modal-section-title">📡 Uplift Signals Demonstrated</h4>
    <div class="modal-signals">${c.signals.map(s => `<span class="tag tag--brand">${s}</span>`).join('')}</div>
  `;

  const modal = document.getElementById('case-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
  document.getElementById('case-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function initModal() {
  // Close button
  document.getElementById('modal-close').addEventListener('click', closeCaseModal);

  // Overlay click (not the content)
  document.getElementById('case-modal').addEventListener('click', e => {
    if (e.target.id === 'case-modal') closeCaseModal();
  });

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCaseModal();
  });
}

/* ─────────────────────────────────────────────
 *  10. CALCULATOR — Signal Inputs
 * ───────────────────────────────────────────── */
function renderSignalInputs() {
  const externalContainer = document.getElementById('external-signals');
  const internalContainer = document.getElementById('internal-signals');

  function buildSliders(signals) {
    return signals.map(s => `
      <div class="signal-group glass-card">
        <div class="signal-header">
          <label class="signal-label" for="sig-${s.id}">${s.icon} ${s.name}</label>
          <span class="signal-value" id="sig-${s.id}-val">${s.default}${s.unit}</span>
        </div>
        <p class="signal-hint">${s.hint}</p>
        <input type="range" class="signal-slider" id="sig-${s.id}" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.default}" data-signal-id="${s.id}">
        <div class="signal-range"><span>${s.min}${s.unit}</span><span>${s.max}${s.unit}</span></div>
      </div>
    `).join('');
  }

  externalContainer.innerHTML = buildSliders(EXTERNAL_SIGNALS);
  internalContainer.innerHTML = buildSliders(INTERNAL_SIGNALS);

  // Live value update on sliders
  document.querySelectorAll('.signal-slider').forEach(slider => {
    slider.addEventListener('input', () => {
      const sid = slider.dataset.signalId;
      const signal = [...EXTERNAL_SIGNALS, ...INTERNAL_SIGNALS].find(s => s.id === sid);
      const valSpan = document.getElementById(`sig-${sid}-val`);
      if (valSpan && signal) {
        valSpan.textContent = `${slider.value}${signal.unit}`;
      }
    });
  });
}

/* ─────────────────────────────────────────────
 *  11. CALCULATOR — Step Navigation
 * ───────────────────────────────────────────── */
function initStepNavigation() {
  const steps = document.querySelectorAll('.calc-step');
  const indicators = document.querySelectorAll('.step-indicator');

  function goToStep(stepNum) {
    steps.forEach(s => s.classList.toggle('active', parseInt(s.dataset.step) === stepNum));
    indicators.forEach(ind => {
      const indStep = parseInt(ind.dataset.step);
      ind.classList.remove('active', 'completed');
      if (indStep < stepNum) ind.classList.add('completed');
      if (indStep === stepNum) ind.classList.add('active');
    });
  }

  // Next buttons
  document.querySelectorAll('.calc-next').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = parseInt(btn.dataset.next);
      goToStep(next);
    });
  });

  // Prev buttons
  document.querySelectorAll('.calc-prev').forEach(btn => {
    btn.addEventListener('click', () => {
      const prev = parseInt(btn.dataset.prev);
      goToStep(prev);
    });
  });

  // Step indicator clicks
  indicators.forEach(ind => {
    ind.addEventListener('click', () => {
      const step = parseInt(ind.dataset.step);
      goToStep(step);
    });
  });

  // Expose for external use
  window._goToCalcStep = goToStep;
}

/* ─────────────────────────────────────────────
 *  12. CALCULATOR — Score Computation
 * ───────────────────────────────────────────── */

/** Read all slider values and return { signalId: rawValue } map */
function readSliderValues() {
  const values = {};
  document.querySelectorAll('.signal-slider').forEach(slider => {
    values[slider.dataset.signalId] = parseFloat(slider.value);
  });
  return values;
}

/** Normalize a signal value to 0-1 */
function normalizeSignal(signal, rawValue) {
  const range = signal.max - signal.min;
  if (range === 0) return 0;
  let norm = (rawValue - signal.min) / range;

  // Invert leaky-bucket (lower is better)
  if (signal.id === 'leaky-bucket') {
    norm = 1 - norm;
  }

  return Math.max(0, Math.min(1, norm));
}

/** Main calculation entry point */
function calculateUpliftScore() {
  const rawValues = readSliderValues();
  const allSignals = [...EXTERNAL_SIGNALS, ...INTERNAL_SIGNALS];

  let weightedSum = 0;
  let totalWeight = 0;
  const signalData = {}; // { signalId: { raw, normalized, signal } }

  allSignals.forEach(sig => {
    const raw = rawValues[sig.id] ?? sig.default;
    const norm = normalizeSignal(sig, raw);
    weightedSum += norm * sig.weight;
    totalWeight += sig.weight;
    signalData[sig.id] = { raw, normalized: norm, signal: sig };
  });

  const score = totalWeight > 0 ? (weightedSum / totalWeight) * 100 : 0;

  // Show results panel
  document.getElementById('results-content').classList.remove('hidden');
  document.getElementById('results-empty').style.display = 'none';
  document.getElementById('results-subtitle').textContent = 'Based on 14 performance signals';

  // Scroll to results
  const resultSection = document.getElementById('results-dashboard');
  const top = resultSection.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: 'smooth' });

  // Animate score counter
  animateNumber(Math.round(score), 1500, val => {
    document.getElementById('score-value').textContent = val;
  });

  // Draw charts & breakdown
  drawGauge(score);
  drawRadar(signalData);
  renderBreakdown('external', signalData);
  generateRecommendations(score, signalData);

  // Mark step 3 active
  document.querySelectorAll('.step-indicator').forEach(ind => {
    const s = parseInt(ind.dataset.step);
    ind.classList.remove('active', 'completed');
    if (s < 3) ind.classList.add('completed');
    if (s === 3) ind.classList.add('active');
  });

  // Store signal data globally for tab switching
  window._lastSignalData = signalData;
  window._lastScore = score;
}

/* ─────────────────────────────────────────────
 *  13. GAUGE CHART (Canvas)
 * ───────────────────────────────────────────── */
function drawGauge(score) {
  const canvas = document.getElementById('score-gauge');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Center is bottom-center of the canvas
  const cx = w / 2;
  const cy = h - 20;
  const radius = 100;
  const lineWidth = 16;

  // Determine color
  let gaugeColor;
  if (score < 30) gaugeColor = '#f43f5e';
  else if (score <= 60) gaugeColor = '#f59e0b';
  else if (score <= 80) gaugeColor = '#06b6d4';
  else gaugeColor = '#10b981';

  // Animate the arc
  const targetAngle = (score / 100) * Math.PI; // 0 to π for semicircle
  const animDuration = 1500;
  const startTime = performance.now();

  function frame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / animDuration, 1);
    const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
    const currentAngle = eased * targetAngle;

    ctx.clearRect(0, 0, w, h);

    // Background arc
    ctx.beginPath();
    ctx.arc(cx, cy, radius, Math.PI, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Foreground arc (left to right → π to π + angle)
    if (currentAngle > 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI, Math.PI + currentAngle);
      ctx.strokeStyle = gaugeColor;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }
  requestAnimationFrame(frame);

  // Update label
  const label = document.getElementById('score-label');
  if (score < 20) { label.textContent = 'Critical — Urgent Attention Needed'; label.style.color = '#f43f5e'; }
  else if (score < 40) { label.textContent = 'Weak — Significant Improvement Required'; label.style.color = '#f43f5e'; }
  else if (score < 60) { label.textContent = 'Moderate — Room for Growth'; label.style.color = '#f59e0b'; }
  else if (score < 75) { label.textContent = 'Strong — Positive Momentum'; label.style.color = '#06b6d4'; }
  else if (score < 90) { label.textContent = 'Excellent — Brand is Thriving'; label.style.color = '#10b981'; }
  else { label.textContent = 'Exceptional — Market Leader'; label.style.color = '#10b981'; }
}

/* ─────────────────────────────────────────────
 *  14. RADAR CHART (Canvas)
 * ───────────────────────────────────────────── */
function drawRadar(signalData) {
  const canvas = document.getElementById('radar-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2 + 10;
  const radius = Math.min(w, h) / 2 - 50;

  // 7 categories — average related signal normalized values
  const categories = [
    {
      label: 'Traffic &\nSearch',
      value: avg([signalData['website-traffic']?.normalized, signalData['organic-search']?.normalized])
    },
    {
      label: 'Social &\nMedia',
      value: avg([signalData['social-engagement']?.normalized, signalData['earned-media']?.normalized])
    },
    {
      label: 'Walk-ins &\nAcquisition',
      value: avg([signalData['store-walkins']?.normalized, signalData['new-customers']?.normalized])
    },
    {
      label: 'Repeat &\nRetention',
      value: avg([signalData['repeat-purchase']?.normalized, signalData['retention-rate']?.normalized])
    },
    {
      label: 'NPS &\nLTV',
      value: avg([signalData['nps-change']?.normalized, signalData['ltv-change']?.normalized])
    },
    {
      label: 'Basket &\nCross-sell',
      value: avg([signalData['aov-change']?.normalized, signalData['crosssell-rate']?.normalized])
    },
    {
      label: 'Bucket\nHealth',
      value: avg([signalData['leaky-bucket']?.normalized, signalData['brand-search']?.normalized])
    }
  ];

  const n = categories.length;
  const angleSlice = (Math.PI * 2) / n;

  // Helper: get (x, y) for a given axis index and distance from center
  function getPoint(index, dist) {
    const angle = angleSlice * index - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * dist,
      y: cy + Math.sin(angle) * dist
    };
  }

  // Draw concentric polygon rings
  const levels = 4;
  for (let lvl = 1; lvl <= levels; lvl++) {
    const r = (radius / levels) * lvl;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, r);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Draw axis lines
  for (let i = 0; i < n; i++) {
    const p = getPoint(i, radius);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Draw labels
  ctx.font = '11px Inter, system-ui, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < n; i++) {
    const p = getPoint(i, radius + 28);
    const lines = categories[i].label.split('\n');
    lines.forEach((line, li) => {
      ctx.fillText(line, p.x, p.y + li * 14 - ((lines.length - 1) * 7));
    });
  }

  // Animate data polygon
  const animDuration = 1000;
  const startTime = performance.now();

  function frame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / animDuration, 1);
    const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;

    // Re-draw data area (clear just the inner area conceptually — redraw rings)
    // Actually, we re-draw everything each frame for simplicity
    ctx.clearRect(0, 0, w, h);

    // Redraw grid
    for (let lvl = 1; lvl <= levels; lvl++) {
      const r = (radius / levels) * lvl;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const p = getPoint(i, r);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Axis lines
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, radius);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Labels
    ctx.font = '11px Inter, system-ui, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, radius + 28);
      const lines = categories[i].label.split('\n');
      lines.forEach((line, li) => {
        ctx.fillText(line, p.x, p.y + li * 14 - ((lines.length - 1) * 7));
      });
    }

    // Data polygon
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const val = categories[i].value * eased;
      const dist = Math.max(val * radius, 2); // minimum so we always see something
      const p = getPoint(i, dist);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(124,58,237,0.2)';
    ctx.fill();
    ctx.strokeStyle = '#7c3aed';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Data dots
    for (let i = 0; i < n; i++) {
      const val = categories[i].value * eased;
      const dist = Math.max(val * radius, 2);
      const p = getPoint(i, dist);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#a78bfa';
      ctx.fill();
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

/** Utility: average an array of numbers, treating undefined/null as 0 */
function avg(arr) {
  const valid = arr.filter(v => v != null);
  if (valid.length === 0) return 0;
  return valid.reduce((sum, v) => sum + v, 0) / valid.length;
}

/* ─────────────────────────────────────────────
 *  15. BREAKDOWN
 * ───────────────────────────────────────────── */
function renderBreakdown(tab, signalData) {
  tab = tab || 'external';
  signalData = signalData || window._lastSignalData || {};

  const grid = document.getElementById('breakdown-grid');
  const signals = tab === 'external' ? EXTERNAL_SIGNALS : INTERNAL_SIGNALS;

  grid.innerHTML = signals.map((sig, i) => {
    const data = signalData[sig.id] || { raw: sig.default, normalized: 0 };
    const pct = Math.round(data.normalized * 100);
    const color = colorByScore(pct);
    return `
      <div class="breakdown-card glass-card" style="animation-delay:${i * 80}ms">
        <div class="breakdown-card-icon">${sig.icon}</div>
        <div class="breakdown-card-info">
          <div class="breakdown-card-name">${sig.name}</div>
          <div class="breakdown-card-value">Input: ${data.raw}${sig.unit} • Score: ${pct}%</div>
          <div class="breakdown-bar"><div class="breakdown-bar-fill" style="width:0%;background:${color}" data-width="${pct}%"></div></div>
        </div>
      </div>`;
  }).join('');

  // Animate bars after a tiny delay
  requestAnimationFrame(() => {
    setTimeout(() => {
      grid.querySelectorAll('.breakdown-bar-fill').forEach(bar => {
        bar.style.transition = 'width 0.8s ease';
        bar.style.width = bar.dataset.width;
      });
    }, 50);
  });
}

function initBreakdownTabs() {
  const tabs = document.querySelectorAll('.breakdown-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderBreakdown(tab.dataset.tab);
    });
  });
}

/* ─────────────────────────────────────────────
 *  16. RECOMMENDATIONS ENGINE
 * ───────────────────────────────────────────── */
function generateRecommendations(score, signalData) {
  const container = document.getElementById('recommendations');
  const recs = [];

  // Helper to read a signal's normalized percentage
  function sigPct(id) {
    return signalData[id] ? Math.round(signalData[id].normalized * 100) : 0;
  }

  // Signal-specific recommendations (weak areas)
  if (sigPct('website-traffic') < 30) {
    recs.push({ icon: '🌐', text: 'Invest in SEO and content marketing to boost organic discovery. Website traffic is critically low.' });
  }
  if (sigPct('organic-search') < 30) {
    recs.push({ icon: '🔍', text: 'Improve search engine optimization — branded and non-branded search visibility needs urgent attention.' });
  }
  if (sigPct('social-engagement') < 30) {
    recs.push({ icon: '💬', text: 'Develop a social-first content strategy with community engagement to build organic social traction.' });
  }
  if (sigPct('earned-media') < 30) {
    recs.push({ icon: '📰', text: 'Pursue PR and thought leadership initiatives to earn organic media coverage and brand mentions.' });
  }
  if (sigPct('store-walkins') < 30) {
    recs.push({ icon: '🚶', text: 'Consider local SEO, geo-targeted campaigns, and in-store experiences to drive foot traffic.' });
  }
  if (sigPct('new-customers') < 30) {
    recs.push({ icon: '👤', text: 'Expand top-of-funnel acquisition channels — trial offers, referral programs, or influencer partnerships.' });
  }
  if (sigPct('retention-rate') < 40) {
    recs.push({ icon: '🤝', text: 'Implement a loyalty program and improve post-purchase experience to reduce customer churn.' });
  }
  if (sigPct('repeat-purchase') < 30) {
    recs.push({ icon: '🔄', text: 'Create repeat-purchase incentives like subscriptions, replenishment reminders, or VIP tiers.' });
  }
  if (sigPct('nps-change') < 40) {
    recs.push({ icon: '⭐', text: 'Prioritize customer experience improvements before scaling acquisition — NPS indicates dissatisfaction.' });
  }
  if (sigPct('ltv-change') < 30) {
    recs.push({ icon: '💰', text: 'Focus on increasing customer lifetime value through upsell sequences and retention automation.' });
  }
  if (sigPct('leaky-bucket') < 40) {
    recs.push({ icon: '🪣', text: 'Address the churn-to-acquisition imbalance with retention marketing — your leaky bucket ratio is too high.' });
  }
  if (sigPct('aov-change') < 30) {
    recs.push({ icon: '🛒', text: 'Increase average order value through smart bundling, upsells at checkout, and minimum-spend incentives.' });
  }
  if (sigPct('crosssell-rate') < 30) {
    recs.push({ icon: '📊', text: 'Create bundle offers and recommendation engines to increase basket size and cross-sell rate.' });
  }

  // General score-based recommendations
  if (score >= 80) {
    recs.push({ icon: '🏆', text: 'Your brand is performing excellently — focus on maintaining momentum and exploring new market opportunities.' });
  } else if (score >= 60) {
    recs.push({ icon: '📈', text: 'Solid brand health overall. Target your weakest 2-3 signals for the highest marginal uplift.' });
  } else if (score >= 40) {
    recs.push({ icon: '⚙️', text: 'Moderate performance — prioritize fixing the weakest signals before investing in already-strong areas.' });
  } else {
    recs.push({ icon: '🚨', text: 'Brand health needs urgent attention. Focus on foundational metrics (retention, traffic, NPS) before growth campaigns.' });
  }

  // Strengths callout
  const allSignals = [...EXTERNAL_SIGNALS, ...INTERNAL_SIGNALS];
  const strongest = allSignals
    .map(s => ({ name: s.name, pct: sigPct(s.id) }))
    .sort((a, b) => b.pct - a.pct)[0];
  if (strongest && strongest.pct > 50) {
    recs.push({ icon: '💎', text: `Your strongest signal is ${strongest.name} (${strongest.pct}%). Leverage this strength in your brand storytelling.` });
  }

  // Limit to 6 recommendations max
  const finalRecs = recs.slice(0, 6);

  container.innerHTML = `
    <h3>🤖 AI-Powered Recommendations</h3>
    <ul class="recommendation-list">
      ${finalRecs.map(r => `<li><span>${r.icon}</span><span>${r.text}</span></li>`).join('')}
    </ul>
  `;
}

/* ─────────────────────────────────────────────
 *  17. INTEGRATION HUB
 * ───────────────────────────────────────────── */
function renderIntegrations() {
  const grid = document.getElementById('integrations-grid');

  grid.innerHTML = INTEGRATIONS.map(int => `
    <div class="integration-card glass-card" data-system="${int.id}">
      <div class="integration-card-top">
        <div class="integration-card-icon">${int.icon}</div>
        <div class="integration-card-info">
          <div class="integration-card-name">${int.name}</div>
          <div class="integration-card-desc">${int.desc}</div>
        </div>
      </div>
      <div class="integration-card-status">
        <span class="status-text"><span class="status-dot ${int.connected ? 'connected' : 'disconnected'}"></span>${int.connected ? 'Connected' : 'Disconnected'}</span>
        <label class="toggle-switch">
          <input type="checkbox" ${int.connected ? 'checked' : ''} data-integration="${int.id}">
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="integration-webhook ${int.connected ? 'visible' : ''}">
        <label class="webhook-label">Webhook URL</label>
        <input type="text" class="webhook-input" placeholder="https://api.yourbrand.com/webhook/${int.id}" value="${int.webhook}">
      </div>
    </div>
  `).join('');

  // Toggle event listeners (delegation)
  grid.addEventListener('change', e => {
    const checkbox = e.target.closest('input[data-integration]');
    if (!checkbox) return;

    const intId = checkbox.dataset.integration;
    const card = checkbox.closest('.integration-card');
    const integration = INTEGRATIONS.find(i => i.id === intId);
    if (!integration) return;

    integration.connected = checkbox.checked;

    // Update status text & dot
    const statusText = card.querySelector('.status-text');
    const statusDot = card.querySelector('.status-dot');
    statusDot.className = `status-dot ${integration.connected ? 'connected' : 'disconnected'}`;
    statusText.innerHTML = `<span class="${statusDot.className}"></span>${integration.connected ? 'Connected' : 'Disconnected'}`;

    // Toggle webhook visibility
    const webhook = card.querySelector('.integration-webhook');
    webhook.classList.toggle('visible', integration.connected);

    // Show a brief toast
    showToast(`${integration.name} ${integration.connected ? 'connected' : 'disconnected'}`);
  });

  // Webhook value persistence
  grid.addEventListener('input', e => {
    const input = e.target.closest('.webhook-input');
    if (!input) return;
    const card = input.closest('.integration-card');
    const intId = card.dataset.system;
    const integration = INTEGRATIONS.find(i => i.id === intId);
    if (integration) integration.webhook = input.value;
  });
}

/** Simple toast notification */
function showToast(message) {
  // Remove existing toast
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: rgba(124,58,237,0.9);
    color: #fff;
    padding: 12px 24px;
    border-radius: 12px;
    font-size: 0.875rem;
    font-weight: 500;
    z-index: 10000;
    backdrop-filter: blur(10px);
    animation: toastIn 0.3s ease, toastOut 0.3s ease 2s forwards;
    box-shadow: 0 8px 32px rgba(124,58,237,0.3);
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

// Inject toast keyframes once
(function injectToastStyles() {
  if (document.getElementById('toast-keyframes')) return;
  const style = document.createElement('style');
  style.id = 'toast-keyframes';
  style.textContent = `
    @keyframes toastIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes toastOut { from { opacity:1; transform:translateY(0); } to { opacity:0; transform:translateY(20px); } }
  `;
  document.head.appendChild(style);
})();

/* ─────────────────────────────────────────────
 *  18. ACTION BUTTONS (Recalculate / Export)
 * ───────────────────────────────────────────── */
function initActionButtons() {
  // Recalculate
  const recalcBtn = document.getElementById('recalculate-btn');
  if (recalcBtn) {
    recalcBtn.addEventListener('click', () => {
      // Hide results, show empty
      document.getElementById('results-content').classList.add('hidden');
      document.getElementById('results-empty').style.display = '';
      document.getElementById('results-subtitle').textContent = 'Complete the calculator above to see your results';
      document.getElementById('score-value').textContent = '0';
      document.getElementById('score-label').textContent = '—';

      // Navigate back to step 1
      if (window._goToCalcStep) window._goToCalcStep(1);

      // Scroll to calculator
      const calc = document.getElementById('uplift-calculator');
      const top = calc.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  // Export
  const exportBtn = document.getElementById('export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const score = window._lastScore != null ? Math.round(window._lastScore) : 0;
      const signalData = window._lastSignalData || {};
      const allSignals = [...EXTERNAL_SIGNALS, ...INTERNAL_SIGNALS];

      let report = '════════════════════════════════════════════\n';
      report += '  BrandLift IQ — Brand Uplift Report\n';
      report += '════════════════════════════════════════════\n\n';
      report += `Overall Uplift Score: ${score} / 100\n`;
      report += `Generated: ${new Date().toLocaleString()}\n\n`;
      report += '────────────────────────────────────────────\n';
      report += '  SIGNAL BREAKDOWN\n';
      report += '────────────────────────────────────────────\n\n';

      report += '  EXTERNAL SIGNALS\n';
      EXTERNAL_SIGNALS.forEach(sig => {
        const data = signalData[sig.id];
        if (data) {
          report += `  ${sig.icon} ${sig.name}: ${data.raw}${sig.unit} (Score: ${Math.round(data.normalized * 100)}%)\n`;
        }
      });

      report += '\n  INTERNAL SIGNALS\n';
      INTERNAL_SIGNALS.forEach(sig => {
        const data = signalData[sig.id];
        if (data) {
          report += `  ${sig.icon} ${sig.name}: ${data.raw}${sig.unit} (Score: ${Math.round(data.normalized * 100)}%)\n`;
        }
      });

      report += '\n────────────────────────────────────────────\n';
      report += '  RECOMMENDATIONS\n';
      report += '────────────────────────────────────────────\n\n';

      const recsEl = document.querySelectorAll('#recommendations .recommendation-list li');
      recsEl.forEach(li => {
        report += `  • ${li.textContent.trim()}\n`;
      });

      report += '\n════════════════════════════════════════════\n';
      report += '  © 2026 BrandLift IQ\n';
      report += '════════════════════════════════════════════\n';

      // Trigger download
      const blob = new Blob([report], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `brandlift-iq-report-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast('Report exported successfully!');
    });
  }

  // Calculate button
  const calcBtn = document.getElementById('calculate-btn');
  if (calcBtn) {
    calcBtn.addEventListener('click', calculateUpliftScore);
  }
}

/* ─────────────────────────────────────────────
 *  19. INITIALIZATION
 * ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Core UI
  initNavigation();
  initHeroParticles();
  initScrollAnimations();

  // Case studies
  initCaseStudies();
  initModal();

  // Calculator
  renderSignalInputs();
  initStepNavigation();
  initBreakdownTabs();

  // Integration hub
  renderIntegrations();

  // Action buttons
  initActionButtons();
});
