import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function BlogDetails() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://admin.karmafinancial.in/api/blog-posts/${slug}`)
      .then((res) => setPost(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <div className="container mx-auto p-6">
      <Link to="/" className="text-blue-500 hover:underline">
        ← Back to Blog
      </Link>
      <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
      {post.thumbnail && (
        <img
          src={`https://admin.karmafinancial.in/storage/${post.thumbnail}`}
          alt={post.title}
          width="1100"
          height="500"
          className="mt-4 rounded"
        />
      )}
      <p className="text-gray-500 mt-2">
        Published on {new Date(post.published_at).toLocaleDateString()}
      </p>
      <div
        className="mt-4 prose"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
}

export default BlogDetails;
