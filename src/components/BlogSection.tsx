import blogCleaning from "@/assets/blog-cleaning.jpg";
import blogGarage from "@/assets/blog-garage.jpg";
import blogHandyman from "@/assets/blog-handyman.jpg";
import blogTile from "@/assets/blog-tile.jpg";

const articles = [
  {
    title: "How Do I Find a Reliable Cleaning Pro in 2025?",
    author: "Renosy Team",
    image: blogCleaning,
  },
  {
    title: "How Do I Find a Reliable Garage Door Pro in 2025?",
    author: "Renosy Team",
    image: blogGarage,
  },
  {
    title: "How Do I Find a Reliable Handyman in 2025?",
    author: "Renosy Team",
    image: blogHandyman,
  },
  {
    title: "How Do I Find a Reliable Tile Pro in 2025?",
    author: "Renosy Team",
    image: blogTile,
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-20 bg-secondary/50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
          Articles
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <a
              key={article.title}
              href="#"
              className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  width={800}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-foreground text-sm leading-snug mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-muted-foreground">by {article.author}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
