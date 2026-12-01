export default {
  Header: {
    titleDefault: "IKISAKI Tours Sri Lanka",
    titleEmail: "Send an Email",
    onlineStatus: "Online Now",
    logoAlt: "IkiSaki Logo",
    titleBot: "AI Assistant",
  },
  BotChat: {
    guideBadge: "Your Sri Lanka travel guide",
    initialGreeting: "Hello! I am your IkiSaki AI travel guide. How can I curate your dream Sri Lankan journey today?",
    simulatedReply: "That sounds like an incredible experience! Let me check the best routes and availability for you.",
    inputPlaceholder: "Ask about tours, hotels, wildlife...",
    poweredBy: "Powered by IkiSaki Tours Intelligence • Encrypted & Secure",
    typingLabel: "The guide is typing",
    HeaderTitle: "AI Assistant",
    suggestionsButton: "Suggestions",
  },

  Home: {
    greeting: "Hello there! 👋",
    description: "Need help? Start a new conversation and our travel assistants will guide you.",
    badges: {
      quickReplies: "Quick Replies",
      safeSecure: "Safe & Secure",
      service: "24/7 Service",
      tailoredTours: "Tailored Tours",
    },
    newConversation: "New Conversation",
    replyTime: "We typically reply in a few minutes",
    clickHere: "Click here",
  },
  Messages: {
    startChatTitle: "Start a new chat",
    whatsappTitle: "WhatsApp Chat",
    whatsappSubtitle: "Fastest response",
    lineTitle: "Chat on Line",
    lineSubtitle: "Connect via Line app",
    emailTitle: "Send an Email",
    emailSubtitle: "Detailed inquiries",
    recentTitle: "Recent",
    customerSupport: "Customer Support",
    recentMessage: "👋 Hi! How can we help?",
    timeNow: "now",
    botTitle: "Chat with AI Assistant",
    botSubtitle: "Get instant automated answers",
  },
  MailForm: {
    fullNameLabel: "Full Name *",
    fullNamePlaceholder: "Alexander Knight",
    emailLabel: "Email Address *",
    emailPlaceholder: "alex@example.com",
    phoneLabel: "Phone Number *",
    messageLabel: "Message *",
    messagePlaceholder: "Type Your Message And Hit Enter...",
    messageNote: "* Box will expand automatically as you type.",
    submitButton: "Start Chat",
  },
  Tooltips: {
    sideTooltip: "We're here!",
    bottomHeading: "Hello there!",
    bottomBadge: "New Message",
    bottomBody:
      "Hello! Please feel free to reach out to us regarding your trip to Sri Lanka. We would be happy to help you craft a unique travel experience tailored to your specific wishes.",
    actionHighlight: "Bespoke Experience",
    actionText1: "Customize ",
    actionText2: "Private Tour",
  },
  Widget: {
    documentTitle: "💬 1 New Message!",
    whatsappDefaultText: "Hello! I would like to plan a tour to Sri Lanka.",
    closeTooltipAria: "Close tooltip",
    closeChatAria: "Close chat",
    toggleAria: "Toggle chat",
  },

  // Chat Widget Image Slider Configuration
chatWidgetImages: [
  {
    image: "/ikisaki-images/chat-bot/nine-arch-bridge-ella-blue-train-sri-lanka.webp",
    alt: "The iconic blue train crossing the historic Nine Arch Bridge amidst lush green forests in Ella, Sri Lanka"
  },
  {
    image: "/ikisaki-images/chat-bot/sri-lanka-tea-plantation-sunrise-mist.webp",
    alt: "Golden sunrise breaking over the misty green terraced hills of a tea plantation in Sri Lanka"
  },
  {
    image: "/ikisaki-images/chat-bot/oceanfront-dining-terrace-rocky-beach-sri-lanka.webp",
    alt: "Outdoor dining tables and chairs overlooking the blue ocean waves and rocky shoreline in Sri Lanka"
  },
  {
    image: "/ikisaki-images/chat-bot/luxury-boutique-villa-pool-night-sri-lanka.webp",
    alt: "Illuminated swimming pool and traditional architecture of a luxury boutique villa at night in Sri Lanka"
  },
  {
    image: "/ikisaki-images/chat-bot/sri-lanka-coastal-island-suspension-bridge.webp",
    alt: "Pedestrian suspension bridge leading to a scenic temple island on the sandy coast of Sri Lanka"
  }
]
} as const;
