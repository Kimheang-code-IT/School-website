const HIGHLIGHTS = [
  {
    title: "Academic Excellence",
    description:
      "Our certified teachers inspire critical thinking, creativity, and collaboration in every classroom.",
  },
  {
    title: "Whole-Child Approach",
    description:
      "From arts to athletics, we cultivate well-rounded students with strong character and confidence.",
  },
  {
    title: "Future-Ready Learning",
    description:
      "Hands-on STEM labs, digital literacy, and entrepreneurship programs prepare students for tomorrow.",
  },
];

const PROGRAMS = [
  {
    name: "Early Years",
    grade: "Pre-K to Grade 2",
    summary:
      "Playful discovery, literacy foundations, and social-emotional learning in a nurturing environment.",
  },
  {
    name: "Elementary",
    grade: "Grades 3 - 5",
    summary:
      "A balanced focus on core academics, arts, and exploratory science with dedicated enrichment blocks.",
  },
  {
    name: "Middle School",
    grade: "Grades 6 - 8",
    summary:
      "Rigorous academics, leadership workshops, and service projects to develop responsible global citizens.",
  },
];

const EVENTS = [
  {
    title: "STEM Discovery Day",
    date: "May 18",
    description:
      "Experience robotics showcases, student-led experiments, and maker-space tours for the whole family.",
  },
  {
    title: "New Family Open House",
    date: "June 2",
    description:
      "Meet our teachers, tour the campus, and learn how we personalize learning pathways.",
  },
  {
    title: "Community Arts Festival",
    date: "June 24",
    description:
      "Celebrate music, drama, and visual arts performances featuring students across all grade levels.",
  },
];

const NEWS = [
  {
    title: "Students Win Regional Science Bowl",
    summary:
      "Our middle school team placed first, showcasing teamwork, perseverance, and passion for STEM.",
  },
  {
    title: "New Innovation Lab Opens",
    summary:
      "The lab features 3D printers, virtual reality stations, and collaborative design studios.",
  },
  {
    title: "Elementary Garden Harvest",
    summary:
      "Students used produce from their garden in a healthy cooking workshop with the school nutritionist.",
  },
];

function Home() {
  return (
    <div className="home">
      <section id="hero" className="hero">
        <div className="container hero-content">
          <div>
            <span className="badge">Inspiring curiosity since 1998</span>
            <h1>Where Every Student Discovers Their Brilliance</h1>
            <p>
              Sunrise Public School is a vibrant learning community where students are empowered to explore
              their passions, excel academically, and lead with heart.
            </p>
            <div className="hero-actions">
              <a className="primary" href="#admissions">
                Schedule a Campus Tour
              </a>
              <a className="secondary" href="#academics">
                Explore Academics
              </a>
            </div>
          </div>
          <div className="hero-card">
            <h2>Why Families Choose Sunrise</h2>
            <ul>
              {HIGHLIGHTS.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="about" className="section alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>Committed to Every Learner</h2>
              <p>
                Our mission is to foster lifelong learners who think critically, act compassionately, and
                contribute meaningfully to their communities. With small class sizes and a culture of respect,
                we ensure each student is seen, supported, and celebrated.
              </p>
            </div>
            <div className="stats">
              <div>
                <strong>12:1</strong>
                <span>Student-Teacher Ratio</span>
              </div>
              <div>
                <strong>95%</strong>
                <span>Families Recommend Us</span>
              </div>
              <div>
                <strong>30+</strong>
                <span>Clubs & Activities</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="academics" className="section">
        <div className="container">
          <h2>Dynamic Academic Programs</h2>
          <p className="lead">
            A growth mindset guides our curriculum, with experiential learning opportunities and authentic
            assessments that highlight student strengths.
          </p>
          <div className="card-grid">
            {PROGRAMS.map((program) => (
              <article key={program.name} className="card">
                <h3>{program.name}</h3>
                <p className="muted">{program.grade}</p>
                <p>{program.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="admissions" className="section alt">
        <div className="container split">
          <div>
            <h2>Your Path to Sunrise</h2>
            <p>
              We partner closely with families throughout the admissions journey. From the first tour to your
              student's first day, our dedicated team is here to answer questions and make enrollment seamless.
            </p>
            <ul className="steps">
              <li>
                <strong>Step 1:</strong> Submit an online inquiry and attend a campus tour.
              </li>
              <li>
                <strong>Step 2:</strong> Complete the application and student shadow day.
              </li>
              <li>
                <strong>Step 3:</strong> Receive your admissions decision and enrollment package.
              </li>
            </ul>
          </div>
          <div className="cta-panel">
            <h3>Ready to begin?</h3>
            <p>Our Admissions Office is just a phone call or email away.</p>
            <a href="mailto:admissions@sunrisepublic.edu" className="primary">
              Email Admissions
            </a>
            <a href="tel:15551234567" className="secondary">
              Call (555) 123-4567
            </a>
          </div>
        </div>
      </section>

      <section id="campus" className="section">
        <div className="container split">
          <div>
            <h2>Life on Campus</h2>
            <p>
              From award-winning arts ensembles to championship athletics and global service trips, students
              find a place to belong and thrive. Our campus features modern science labs, a black box theater,
              collaborative learning commons, and outdoor classrooms.
            </p>
          </div>
          <div className="feature-list">
            <div>
              <h3>Signature Experiences</h3>
              <ul>
                <li>Weekly advisory groups focused on leadership and wellness</li>
                <li>Competitive robotics, debate, and performing arts teams</li>
                <li>Outdoor education program spanning local and national parks</li>
                <li>Service-learning partnerships with community organizations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="news" className="section alt">
        <div className="container">
          <h2>Spotlight Stories</h2>
          <div className="card-grid">
            {NEWS.map((story) => (
              <article key={story.title} className="card">
                <h3>{story.title}</h3>
                <p>{story.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="events" className="section">
        <div className="container">
          <h2>Upcoming Events</h2>
          <div className="event-list">
            {EVENTS.map((event) => (
              <article key={event.title}>
                <h3>{event.title}</h3>
                <p className="muted">{event.date}</p>
                <p>{event.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;