import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import BlogList from "./components/BlogList";
import Footer from "./components/Footer";

const initialPosts = [
  {
    id: 1,
    category: "Technology",
    date: "NOV 12, 2026",
    readTime: "5 min read",
    title: "Learning to build things, one small project at a time",
    excerpt: "A practical reminder that the best way to understand technology is to create something useful, test it, and improve it.",
    content: "When learning a new technology, it is easy to spend all your time watching tutorials. A small project changes that. You make decisions, meet errors, read documentation, and gradually understand how the pieces connect. Start with a manageable idea, finish the first version, and then improve it. Consistent practice creates stronger skills than waiting for the perfect project.",
    accent: "lavender",
    initials: "01"
  },
  {
    id: 2,
    category: "Productivity",
    date: "NOV 08, 2026",
    readTime: "4 min read",
    title: "A calmer approach to planning your week",
    excerpt: "A simple weekly reset can make a busy schedule feel more focused and achievable.",
    content: "At the beginning of the week, write down the outcomes that matter most. Break large tasks into small actions and leave some open space for unexpected work. A useful plan is not a list that fills every minute; it is a guide that helps you decide what deserves attention next. Review it briefly each evening and adjust without guilt.",
    accent: "peach",
    initials: "02"
  },
  {
    id: 3,
    category: "Design",
    date: "NOV 02, 2026",
    readTime: "6 min read",
    title: "Why simple interfaces are often easier to use",
    excerpt: "Good design is not about adding more elements. It is about making the important actions clear.",
    content: "A clean interface gives every element a purpose. Clear spacing, readable type, consistent colors, and predictable interactions help people understand what to do. Removing unnecessary decoration can be as valuable as adding a new feature. The goal is not to make a page empty; it is to make the experience easier to follow.",
    accent: "sage",
    initials: "03"
  },
  {
    id: 4,
    category: "Learning",
    date: "OCT 26, 2026",
    readTime: "3 min read",
    title: "Keep a learning log, not just a to-do list",
    excerpt: "Recording what you understood and what confused you makes progress visible over time.",
    content: "A to-do list records activity, but a learning log records understanding. At the end of a study session, note one concept you learned, one thing you built, and one question that remains. These short notes make revision easier and show how your thinking changes. They also give you a useful starting point for the next session.",
    accent: "blue",
    initials: "04"
  }
];

export default function App() {
  const [posts] = useState(initialPosts);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(posts.map((post) => post.category))];

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const searchableText =
        `${post.title} ${post.excerpt} ${post.category} ${post.content}`.toLowerCase();
      return matchesCategory && searchableText.includes(query);
    });
  }, [posts, searchTerm, activeCategory]);

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> NOTES ON MAKING & LEARNING</p>
            <h1>Ideas worth<br /><em>thinking about.</em></h1>
            <p className="hero-description">
              A personal space for thoughtful notes on technology, design,
              productivity and the small lessons found along the way.
            </p>
            <a className="hero-link" href="#latest">Explore the journal <span>↘</span></a>
          </div>
          <div className="hero-art" aria-label="Abstract illustration of a notebook and plant">
            <div className="art-sun" />
            <div className="art-arch">
              <div className="art-paper">
                <span className="paper-kicker">FIELDNOTE / 001</span>
                <span className="paper-rule" />
                <span className="paper-rule short" />
                <span className="paper-rule" />
                <span className="paper-stamp">MAKE<br />NOTES</span>
              </div>
            </div>
            <div className="art-plant"><i /><i /><i /><i /><b /></div>
            <span className="art-caption">COLLECT MOMENTS. CONNECT IDEAS.</span>
          </div>
        </section>

        <section className="journal-section" id="latest">
          <div className="section-top">
            <div>
              <p className="eyebrow">THE JOURNAL</p>
              <h2>Latest stories<span>.</span></h2>
            </div>
            <p className="post-count">{filteredPosts.length.toString().padStart(2, "0")} STORIES</p>
          </div>

          <div className="filter-bar">
            <div className="category-list" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-button ${activeCategory === category ? "selected" : ""}`}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search stories..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search blog posts"
              />
            </label>
          </div>

          <BlogList posts={filteredPosts} />
        </section>

        <section className="about-strip">
          <div className="about-mark">F.</div>
          <div>
            <p className="eyebrow">A LITTLE ABOUT THIS SPACE</p>
            <h2>Curiosity is a good place to start.</h2>
            <p>This blog is a growing collection of experiments, useful ideas and notes from the learning process.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
