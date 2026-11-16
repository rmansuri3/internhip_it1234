import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Greeting from "./components/Greeting.jsx";
import ProfileCard from "./components/ProfileCard.jsx";

const profiles = [
  {
    id: 1,
    name: "Arjun Kumar",
    role: "Frontend Developer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    description: "Builds clean, accessible user interfaces."
  },
  {
    id: 2,
    name: "Sneha Verma",
    role: "UI/UX Designer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    description: "Turns ideas into thoughtful user experiences."
  },
  {
    id: 3,
    name: "Rehan Mansuri",
    role: "MERN Stack Learner",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    description: "Learning React, Node.js, Express and MongoDB."
  }
];

function App() {
  return (
    <div className="app-shell">
      <Header />

      <main className="container">
        <section className="hero">
          <p className="eyebrow">WEEK 3 · DAY 2 PRACTICAL</p>
          <h2>Welcome to My React Portfolio!</h2>
          <p className="hero-copy">
            A small portfolio demonstrating JSX, reusable components, props,
            list rendering and component imports/exports.
          </p>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TASK 2 · PROPS</p>
              <h2>Dynamic greetings</h2>
            </div>
            <span className="pill">Parent → Child</span>
          </div>
          <div className="greeting-grid">
            <Greeting name="Priya" topic="React Components" />
            <Greeting name="Rohan" topic="JSX & Props" />
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TASK 3 + BONUS</p>
              <h2>Meet the team</h2>
              <p className="muted">These cards are generated from an array using .map().</p>
            </div>
            <span className="pill">{profiles.length} profiles</span>
          </div>
          <div className="profile-grid">
            {profiles.map((profile) => (
              <ProfileCard
                key={profile.id}
                name={profile.name}
                role={profile.role}
                image={profile.image}
                description={profile.description}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;