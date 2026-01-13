import Section from "../components/ui/Section";
import { motion } from "framer-motion";
import Button from "../components/ui/Button";
function Home() {
  return (
    <motion.div 
      initial={{opacity:0,y:12}}
      animate={{opacity:1,y:0}}
      transition={{ duration: 0.4, ease: "easeOut" }}>
      <Section>
       <h1>Creative Frontend Developer</h1>
         <p>
          I design and build web interfaces with a focus on structure,
          clarity, and calm, expressive motion.
          </p>

        <Button>View Projects</Button>
      </Section>

      <Section>
        <h2>Approach</h2>
        <p>
          I believe good frontend work starts with strong structure.
          Layout, spacing, and hierarchy come before visual effects.
        </p>
      </Section>
       <Section>
        <h2>Selected Projects</h2>
        <p>
          A small set of projects that reflect my approach to frontend
          architecture and design thinking.
        </p>
      </Section>
    </motion.div>
  );
}

export default Home;
