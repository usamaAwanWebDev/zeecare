import Hero from "../components/Hero.jsx";
import Biography from "../components/Biography.jsx";
import Departments from "../components/Departments.jsx";
import MessageForm from "../components/MessageForm.jsx";

const Home = () => {
    return (
        <div>
            <Hero
                title="Welcome to Zee Care Medical Institute | Your Trusted Healthcare Provider"
                imageUrl="/hero.png"
                alt="hero"
            />
            <Biography imageUrl="/about.png" alt="about" />
            <Departments />
            <MessageForm />
        </div>
    );
};

export default Home;