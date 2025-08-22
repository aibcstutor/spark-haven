import { ArrowUpRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    date: "24 AUG. 2024",
    author: "Ann Miller",
    title: "How can I get started with Artificial Intelligence for my business?",
    category: "/ AI / Business /",
    image: "gradient-bg",
    featured: true
  },
  {
    id: 2, 
    date: "24 AUG. 2024",
    author: "Ann Miller",
    title: "AI and Robotics: Advancing Automation and Human-Robot Collaboration",
    category: "/ AI / Neural Networks /",
    image: "robot-bg"
  },
  {
    id: 3,
    date: "24 AUG. 2024", 
    author: "Ann Miller",
    title: "How Natural Language Processing is revolutionizing Text Analysis",
    category: "/ AI / Business /",
    image: "brain-bg"
  }
];

export default function Blog() {
  return (
    <section className="py-20 mt-16">
      {/* Section Header */}
      <div className="flex justify-between items-end mb-16">
        <div>
          <p className="text-gray-600 text-sm tracking-wider mb-8">[ blog ]</p>
          <h2 className="font-sora text-[60px] leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[863px]">
            Exploring the world of artificial intelligence with Aiero blogging
          </h2>
        </div>
        
        {/* More Articles Button */}
        <button className="border border-gradient-btn-1 rounded-2xl px-8 py-4 flex items-center gap-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          More articles
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="group cursor-pointer">
            {/* Post Image */}
            <div className="relative w-full max-w-[575px] h-[342px] rounded-t-[25px] overflow-hidden mb-0">
              {/* Image Background */}
              <div className={`w-full h-full ${
                post.image === 'gradient-bg' ? 'bg-gradient-to-br from-blue-400 to-purple-500' :
                post.image === 'robot-bg' ? 'bg-gradient-to-br from-gray-600 to-gray-800' :
                'bg-gradient-to-br from-indigo-500 to-blue-600'
              }`} />
              
              {/* Date Badge */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-white rounded-b-[25px] px-8 py-3 z-10">
                <p className="text-gray-500 text-sm text-center whitespace-nowrap">
                  {post.date} / {post.author}
                </p>
              </div>
              
              {/* Corner decorations for date badge */}
              <div className="absolute bottom-0 left-[calc(50%-140px)] w-6 h-6 bg-white transform"
                   style={{clipPath: "polygon(0 0, 100% 100%, 0 100%)"}} />
              <div className="absolute bottom-0 right-[calc(50%-140px)] w-6 h-6 bg-white transform"
                   style={{clipPath: "polygon(100% 0, 100% 100%, 0 100%)"}} />
            </div>

            {/* Post Content */}
            <div className="bg-white border border-gray-200 border-t-0 rounded-b-[25px] p-12 pt-16">
              {/* Featured indicator */}
              {post.featured && (
                <div className="absolute top-[320px] right-8">
                  <div className="w-10 h-8 bg-gray-200 rounded flex items-center justify-center">
                    <div className="w-3 h-3 bg-gray-400 rounded-full" />
                  </div>
                </div>
              )}
              
              {/* Post Title */}
              <h3 className="font-sora text-[25px] leading-[35px] font-normal text-gray-900 tracking-[-0.75px] mb-6 group-hover:text-blue-600 transition-colors">
                {post.featured ? (
                  <span className="underline decoration-2 underline-offset-4">
                    {post.title}
                  </span>
                ) : (
                  post.title
                )}
              </h3>
              
              {/* Category */}
              <p className="text-gray-500 text-sm leading-[30px]">
                {post.category}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
