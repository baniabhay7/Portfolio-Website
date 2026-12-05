import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Hi, I&apos;m Abhay Bani, a backend-focused full-stack developer from
          Uttarakhand, India, building secure APIs, real-time systems, and
          full-stack web applications. I like working on the parts of a product
          that users never see but always depend on, with a focus on software
          that is reliable, secure, and ready for production.
        </p>
        <p className="para">
          I currently work as a freelance full-stack developer, building
          UttarakhandMatches, a matrimonial platform for the Uttarakhand
          community. I handle everything from Supabase authentication and secure
          PostgreSQL access to deployment on Netlify. I also hold a B.Tech in
          Computer Science and Engineering from Graphic Era Hill University, and
          I&apos;ve worked on responsive interfaces as a frontend intern at
          Cognifyz Technologies.
        </p>
        <p className="para">
          My core stack includes Node.js, Express.js, PostgreSQL, MongoDB, REST
          APIs, Socket.io, JWT auth, and React. I enjoy building products end to
          end, from raw SQL queries and rate-limited APIs to real-time chat and
          AI-powered tools like a code reviewer built on the Gemini API. Lately
          I&apos;ve been digging deeper into backend security and performance.
        </p>
        <p className="para">
          When I&apos;m away from the screen, you&apos;ll usually find me
          traveling and exploring new places. It keeps me curious, and that
          curiosity carries into how I learn new technologies.
        </p>
      </div>
    </div>
  );
};

export default About;
