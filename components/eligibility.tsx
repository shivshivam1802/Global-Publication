import { PenLine, BookOpen, ClipboardCheck } from "lucide-react";

const eligibilityItems = [
  {
    icon: PenLine,
    number: "01",
    title: "Basic English Writing",
    description: "You should have basic English writing skills",
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Neat Handwriting",
    description: "Neat and readable handwriting is required",
  },
  {
    icon: ClipboardCheck,
    number: "03",
    title: "Follow Instructions",
    description: "Ability to follow instructions carefully",
  },
];

export function Eligibility() {
  return (
    <section id="eligibility" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Requirements
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Eligibility Criteria
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Check if you meet the basic requirements to join our team
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {eligibilityItems.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-foreground/20 hover:shadow-lg"
            >
              <span className="absolute right-8 top-6 text-6xl font-bold text-muted/50">
                {item.number}
              </span>
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
