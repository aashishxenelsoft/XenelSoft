import blog1 from "@/src/assets/homepage/blog_1.png";
import blog2 from "@/src/assets/homepage/blog_2.png";
import blog3 from "@/src/assets/homepage/blog_3.png";
import blog4 from "@/src/assets/homepage/blog_4.png";
import blog5 from "@/src/assets/homepage/blog_5.png";
import blog6 from "@/src/assets/homepage/blog_6.png";
import blogDetailImage from "@/src/assets/homepage/blog_detail.png";

export const blogPosts = [
  {
    id: "blog-1",
    slug: "amazon-departure-from-google-ads",
    image: blog1,
    title: "Amazon's Departure from Google Ads: Strategic Shift or Power Play?",
    category: "Digital Marketing Agency",
    content: {
      paragraphs: [
        "Amazon's evolving relationship with Google Ads has sparked widespread debate across the digital marketing landscape. As one of the world's largest advertisers, Amazon's strategic decisions carry significant weight for brands, agencies, and platforms alike.",
        "This shift reflects broader changes in how major retailers approach customer acquisition, brand visibility, and data ownership. Understanding the implications helps businesses adapt their paid media strategies for a more diversified future.",
        "At XenelSoft, we help organizations navigate these platform dynamics with data-driven campaigns that reduce dependency on any single channel while maximizing return on ad spend.",
      ],
    },
  },
  {
    id: "blog-2",
    slug: "how-search-engines-chatgpt-ai-search-work",
    image: blog2,
    title: "How Do Search Engines, ChatGPT, and AI Search Actually Work?",
    category: "Artificial Intelligence",
    content: {
      paragraphs: [
        "Search has evolved far beyond traditional keyword matching. Modern search engines and AI-powered tools like ChatGPT use complex models to understand intent, context, and relevance in entirely new ways.",
        "From crawling and indexing to retrieval-augmented generation, each layer plays a role in how information is discovered and presented to users. Businesses that understand these mechanics can create content strategies that perform across both classic SEO and emerging AI search experiences.",
        "Our team at XenelSoft stays at the forefront of these changes, helping clients optimize for visibility wherever their audiences search — whether on Google, Bing, or conversational AI platforms.",
      ],
    },
  },
  {
    id: "blog-3",
    slug: "xenelsoft-featured-on-nyweekly",
    image: blog3,
    title: "Exciting News: XenelSoft Technologies Featured on NyWeekly!",
    category: "App Development",
    content: {
      paragraphs: [
        "At XenelSoft, we are thrilled to announce that our journey and expertise have been highlighted in a recent article on NyWeekly, a renowned platform for news and insights. This recognition is a testament to our unwavering commitment to delivering innovative IT solutions and empowering businesses worldwide.",
        "The article delves into our decade-long experience in the IT industry, showcasing how we have consistently evolved to meet the dynamic needs of our clients. From crafting cutting-edge mobile applications to developing robust web solutions and offering comprehensive digital marketing services, XenelSoft has been at the forefront of technological advancements.",
        "Being featured on NyWeekly not only validates our efforts but also inspires us to continue pushing boundaries and setting new benchmarks in the IT sector. We are grateful to our clients, partners, and team members who have been integral to our success story.",
      ],
      link: {
        href: "https://nyweekly.com",
        label:
          "Exploring a Decade of Digital Solutions: XenelSoft Technologies' Journey – NyWeekly",
      },
      closingParagraph:
        "We invite you to read the full article on NyWeekly and explore how XenelSoft is shaping the future of technology. Stay tuned for more updates as we continue our journey of innovation and excellence!",
      featuredImage: blogDetailImage,
      featuredImageAlt: "XenelSoft team celebrating a decade of digital excellence",
    },
  },
  {
    id: "blog-4",
    slug: "top-app-development-trends-2025",
    image: blog4,
    title: "Top App Development Trends in 2025 That Every Business Should Know",
    category: "App Development",
    content: {
      paragraphs: [
        "The app development landscape in 2025 is shaped by AI integration, cross-platform frameworks, enhanced security, and hyper-personalized user experiences. Businesses that stay ahead of these trends gain a competitive edge in customer engagement and retention.",
        "From on-device machine learning to modular architectures and progressive web apps, the tools available to developers are more powerful than ever. Choosing the right stack and feature set depends on your audience, budget, and long-term product roadmap.",
        "XenelSoft builds scalable mobile and web applications aligned with the latest industry standards, ensuring your product is future-ready from day one.",
      ],
    },
  },
  {
    id: "blog-5",
    slug: "ultimate-guide-mobile-app-development-2025",
    image: blog5,
    title: "The Ultimate Guide to Mobile App Development for Business Owners in 2025",
    category: "App Development",
    content: {
      paragraphs: [
        "Launching a mobile app is one of the most impactful investments a business can make — but success requires careful planning across discovery, design, development, and launch.",
        "This guide covers everything from defining your MVP and selecting the right platform to budgeting, timelines, and post-launch growth strategies. Whether you're building an internal tool or a customer-facing product, clarity at each stage saves time and cost.",
        "Partner with XenelSoft to turn your app idea into a polished, high-performance product that drives real business results.",
      ],
    },
  },
  {
    id: "blog-6",
    slug: "remove-checkout-fields-woocommerce",
    image: blog6,
    title: "How to Remove Checkout Fields from Woo-commerce Checkout page",
    category: "E-Commerce Website Development",
    content: {
      paragraphs: [
        "Streamlining the WooCommerce checkout experience can significantly improve conversion rates. Removing unnecessary fields reduces friction and helps customers complete purchases faster.",
        "Whether you need to hide optional fields, customize the checkout flow with hooks and filters, or use a dedicated plugin, there are several approaches depending on your store's requirements and technical comfort level.",
        "Our e-commerce development team at XenelSoft specializes in WooCommerce customization — from checkout optimization to full storefront redesigns that boost sales.",
      ],
    },
  },
];

export function getBlogBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

export function getBlogById(id) {
  return blogPosts.find((post) => post.id === id) ?? null;
}

export const RELATED_BLOG_ORDER = ["blog-2", "blog-4", "blog-1"];

export function getRelatedBlogPosts() {
  return RELATED_BLOG_ORDER.map((id) => getBlogById(id)).filter(Boolean);
}
