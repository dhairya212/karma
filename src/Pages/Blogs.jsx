import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Blogs() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://admin.karmafinancial.in/api/blog-posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#23262F]">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#23262F] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-10 text-white text-center">
          Welcome to Our Blog
        </h1>
        <p className="text-[#b0b3bb] text-xl mb-16 text-center max-w-2xl mx-auto">
          Explore the latest insights, trends, and tips from our experts. Stay
          up-to-date with technology, business, cybersecurity, and more!
        </p>
        {posts.length === 0 ? (
          <p className="text-white text-center">No posts available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-[#23262F] rounded-xl shadow-lg flex flex-col overflow-hidden border border-[#353945] hover:shadow-2xl transition-shadow duration-300"
              >
                {post.thumbnail && (
                  <img
                    src={`https://admin.karmafinancial.in/storage/${post.thumbnail}`}
                    alt={post.title}
                    className="w-full h-56 object-cover"
                  />
                )}
                <div className="p-8 flex flex-col flex-1">
                  {/* Example badge - adapt as needed */}
                  {post.category && (
                    <span className="self-end mb-4 px-4 py-1 rounded-full text-white bg-[#4F46E5] text-sm font-semibold shadow">
                      {post.category}
                    </span>
                  )}
                  <h2 className="text-2xl font-bold text-white mb-4 leading-snug hover:text-[#4F46E5] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-[#b0b3bb] text-base mb-8">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto text-sm text-[#8b8e99]">
                    Published on{" "}
                    {post.published_at
                      ? new Date(post.published_at).toLocaleDateString()
                      : "Unknown"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Blogs;
