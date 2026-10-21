import { useState } from 'react';
import { Navigate, NavLink, Route, Routes, useParams } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Dashboard', to: '/dashboard' },
];

function Header() {
  return (
    <header className="site-header">
      <NavLink className="wordmark" to="/" aria-label="Circle home">
        <span className="wordmark-mark">p</span>
        <span>piwtter<span className="wordmark-period">.</span></span>
      </NavLink>
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <span className="header-note"><span className="status-dot" /> 12 friends online</span>
    </header>
  );
}

function PageFrame({ eyebrow, title, children, className = '' }) {
  return (
    <main className={`page ${className}`}>
      <div className="page-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      {children}
    </main>
  );
}

function Home() {
  const [liked, setLiked] = useState(false);

  return (
    <PageFrame eyebrow="YOUR CIRCLE · TODAY" title={<> feed<span className="title-dot">.</span></>} className="home-page">
      <section className="feed-layout">
        <div className="feed-column">
          <NavLink className="composer" to="/contact">
            <span className="avatar avatar-self">R</span>
            <span className="composer-prompt">What's on your mind, Rehan?</span>
            <span className="composer-icon" aria-hidden="true">＋</span>
          </NavLink>
          <article className="post-card social-post">
            <header className="post-author">
              <span className="avatar avatar-jules">r</span>
              <span className="author-copy"><strong>ram</strong><span>@ram sekhavat</span></span>
              <span className="post-audience">● Friends</span>
            </header>
            <p className="post-copy">Took the long way home today. Turns out the light gets pretty good when you stop checking the time.</p>
            <figure className="post-photo">
              <img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=85" alt="Warm evening light across a green hillside" />
              <figcaption>Somewhere on the way back</figcaption>
            </figure>
            <div className="post-reactions"><span className="reaction-bubbles"><i>♥</i><i>✦</i></span><span>{28 + Number(liked)} likes</span><NavLink to="/post/42">4 comments</NavLink></div>
            <div className="post-actions">
              <button className={`post-action${liked ? ' liked' : ''}`} type="button" aria-pressed={liked} onClick={() => setLiked(!liked)}><span aria-hidden="true">♥</span>{liked ? 'Liked' : 'Like'}</button>
              <NavLink className="post-action" to="/post/42"><span aria-hidden="true">▢</span>Comment</NavLink>
              <button className="post-action" type="button" onClick={() => navigator.clipboard?.writeText(window.location.origin + '/post/42')}><span aria-hidden="true">↗</span>Share</button>
            </div>
          </article>
          <article className="text-post">
            <span className="avatar avatar-lee">L</span>
            <div><strong>himmat</strong><span className="text-post-time"> · 1 hr</span><p>Small reminder: you don't have to turn every hobby into a side project.</p><NavLink to="/post/18">View conversation <span aria-hidden="true">→</span></NavLink></div>
          </article>
        </div>
        <aside className="social-sidebar">
          <section className="profile-card">
            <div className="profile-cover" />
            <span className="avatar avatar-self profile-avatar">R</span>
            <div className="profile-copy"><strong>Rehan</strong><span>@Rehan786</span></div>
            <div className="profile-stats"><span><strong>128</strong> posts</span><span><strong>846</strong> friends</span></div>
            <NavLink className="profile-link" to="/dashboard">Your dashboard <span aria-hidden="true">↗</span></NavLink>
          </section>
          <section className="sidebar-section">
            <div className="sidebar-heading"><h2>On your radar</h2><span>THIS WEEK</span></div>
            <NavLink className="trend-row" to="/about"><span className="trend-number">01</span><span><strong>Slow mornings</strong><small>2.4k conversations</small></span><span aria-hidden="true">↗</span></NavLink>
            <NavLink className="trend-row" to="/about"><span className="trend-number">02</span><span><strong>Out of office</strong><small>1.8k conversations</small></span><span aria-hidden="true">↗</span></NavLink>
            <NavLink className="trend-row" to="/about"><span className="trend-number">03</span><span><strong>Made by hand</strong><small>956 conversations</small></span><span aria-hidden="true">↗</span></NavLink>
          </section>
          <div className="social-footnote">A quieter corner of the internet.<br /></div>
        </aside>
      </section>
    </PageFrame>
  );
}

function About() {
  return (
    <PageFrame eyebrow="The idea" title={<>prem mansuri<br />lets do it<span className="title-dot">.</span></>} className="story-page">
      <div className="story-layout">
        <p className="story-lead">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus commodi facere unde expedita accusantium sit harum repellat ducimus numquam voluptas, debitis iste fuga, illum dolorem reiciendis obcaecati ipsum aperiam iure!
        Consequuntur sapiente itaque optio beatae repellat et perferendis possimus obcaecati </p>
        <div className="story-body">
          <p>Hello everyone! i am prem  may be i am super but i`m no hero</p>
          <p>i am bca student currently working on a new project related to React development</p>
          <NavLink className="text-link" to="/post/7">See a dynamic page <span aria-hidden="true">→</span></NavLink>
        </div>
      </div>
      <div className="numbered-note"><span>01</span><span>Four pages. One little map.</span><span>React Router</span></div>
    </PageFrame>
  );
}

function Contact() {
  return (
    <PageFrame eyebrow="Say hello" title={<>Good things start<br />with a note<span className="title-dot">.</span></>} className="contact-page">
      <div className="contact-layout">
        <p className="story-lead">Have a question or an idea to share? There is always room for one more conversation.</p>
        <a className="contact-address" href="mailto:hello@circle.example">hello@circle.example <span aria-hidden="true">↗</span></a>
      </div>
      <div className="contact-footer"><span>Usually replies within a day</span><span className="contact-line" /><span>Somewhere on the internet</span></div>
    </PageFrame>
  );
}

function Dashboard() {
  return (
    <PageFrame eyebrow="Your overview" title={<>A clear view<br />of things<span className="title-dot">.</span></>} className="dashboard-page">
      <div className="dashboard-topline"><p>Wednesday, October 14</p><span className="dashboard-status"><span className="status-dot" /> All caught up</span></div>
      <section className="stats-grid" aria-label="Dashboard summary">
        <article className="stat-item"><span className="stat-label">PAGES</span><strong>04</strong><span className="stat-foot">Connected and ready</span></article>
        <article className="stat-item"><span className="stat-label">POST ROUTE</span><strong className="stat-route">/post/:id</strong><span className="stat-foot">Dynamic page enabled</span></article>
        <article className="stat-item"><span className="stat-label">STATUS</span><strong className="stat-live">Live</strong><span className="stat-foot">Navigation is working</span></article>
      </section>
      <section className="recent-section">
        <div className="section-heading"><h2>Recent routes</h2><span>Pick up where you left off</span></div>
        <NavLink className="recent-row" to="/"><span className="recent-index">01</span><span className="recent-name">Home</span><code>/</code><span className="recent-open">↗</span></NavLink>
        <NavLink className="recent-row" to="/about"><span className="recent-index">02</span><span className="recent-name">About</span><code>/about</code><span className="recent-open">↗</span></NavLink>
        <NavLink className="recent-row" to="/post/42"><span className="recent-index">03</span><span className="recent-name">Post 42</span><code>/post/42</code><span className="recent-open">↗</span></NavLink>
      </section>
    </PageFrame>
  );
}

function Post() {
  const { postId } = useParams();

  return (
    <PageFrame eyebrow="From the archive" title={<>own<br />page<span className="title-dot">.</span></>} className="post-page">
      <div className="post-card">
        <span className="post-card-label">CURRENT POST</span>
        <p className="post-id">{postId}</p>
        <p className="post-explanation">This ID comes from the URL parameter <code>postId</code>.</p>
      </div>
      <NavLink className="text-link post-back" to="/">Back to home <span aria-hidden="true">→</span></NavLink>
    </PageFrame>
  );
}

function NotFound() {
  return (
    <PageFrame eyebrow="That route is a blank page" title={<>Lost your<br />place<span className="title-dot">?</span></>} className="not-found-page">
      <p className="intro-copy">We couldn't find a page at this address. Try one of the main routes instead.</p>
      <NavLink className="button button-dark" to="/">Return home <span aria-hidden="true">↗</span></NavLink>
    </PageFrame>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/task.html" element={<Navigate to="/" replace />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/post/:postId" element={<Post />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer"><span>piwtter <span className="wordmark-period">.</span></span><span>A quieter corner of the internet</span><span>WEEK 03 / DAY 01</span></footer>
    </div>
  );
}