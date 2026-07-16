import { Badge } from "../ui/badge";
import { Container } from "../ui/container";
import Mascot from "./mascot";

function About() {
  return (
    <section id="about" className="bg-indigo-50/60 py-24 dark:bg-indigo-950/20">
      <Container className="grid items-center gap-16 lg:grid-cols-2">

        <div className="flex justify-center lg:justify-start">
          <Mascot size={170} />
        </div>

        <div>
          <Badge color="indigo">About EDUBot</Badge>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 dark:text-white">
            Built in the library, not the boardroom.
          </h2>

          <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
            EDUBot started as a way to survive one very rough exam season.
            Instead of another generic chatbot, we built a tutor that
            understands how students actually study — mixed-language
            questions, night-before panic, and all.
          </p>

          <blockquote className="mt-6 border-l-4 border-indigo-500 pl-4 italic text-slate-700 dark:text-slate-200">
            "It doesn't just answer — it explains until it clicks."
          </blockquote>
        </div>

      </Container>
    </section>
  );
}

export default About;
