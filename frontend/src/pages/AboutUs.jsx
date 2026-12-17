import Hero from "../components/Hero.jsx";
import Biography from "../components/Biography.jsx";

const AboutUs = () => {
    return (
        <div>
            <Hero
                title="Learn More About Us | Zee Care Medical Institute"
                imageUrl="/about.png"
                alt="about"
            />
            <Biography imageUrl="/whoweare.png" alt="who we are" />
        </div>
    );
};

export default AboutUs;