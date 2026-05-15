import React, { useState } from 'react';
import './App.css';

// NavBar
const Navbar = () => (
    <nav className="navbar">
        <h2>UMNClimbTeam</h2>
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Get In Touch!</a></li>
        </ul>
    </nav>
);

// Hero/Header Component
const Hero = () => (
    <header className="hero">
        <h1>UMN Climb Team</h1>
        <p> TODO: Description </p>
        <button onClick={() => alert('Action Triggered!')}>Get Started</button>
    </header>
);

// Main Content Component with State Example
const Content = () => {
    const [count, setCount] = useState(0);

    return (
        <section className="content">
            <h2>Interactive Section</h2>
            <p> TODO: Main Information </p>
            <div className="counter-box">
                <p>Likes: {count}</p>
                <button onClick={() => setCount(count + 1)}>Click Me</button>
            </div>
        </section>
    );
};

// Main App Wrapper
function App() {
    return (
        <div className="App">
            <Navbar />
            <Hero />
            <main>
                <Content />
            </main>
            <footer className="footer">
                <p>© 2026 UMN Climb Team</p>
            </footer>
        </div>
    );
}

export default App;