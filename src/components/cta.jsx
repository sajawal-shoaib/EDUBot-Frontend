import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Container } from "../ui/container";
import Button from "../ui/button";
import { ROUTES } from "../constants/routes";

function Cta() {
  return (
    <section className="py-24">
      <Container>
        <div className="rounded-3xl bg-indigo-600 px-8 py-16 text-center sm:px-16">
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Ready to study smarter?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
            Join thousands of students already using EDUBot to learn faster
            and stress less. It's free to get started.
          </p>

          <div className="mt-8">
            <Link to={ROUTES.REGISTER}>
              <Button
                size="lg"
                icon={ArrowRight}
                className="flex-row-reverse bg-white dark:bg-slate-800 text-indigo-700 hover:bg-indigo-50"
              >
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Cta;
