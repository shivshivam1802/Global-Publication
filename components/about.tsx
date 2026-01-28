import { BookOpen, FileText, PenLine, Ban, Home, Clock, CheckCircle, Users } from "lucide-react";

const benefits = [
  {
    icon: Home,
    title: "Work from home",
    description: "Complete comfort of your home",
  },
  {
    icon: Clock,
    title: "Flexible timing",
    description: "Work at your own pace",
  },
  {
    icon: PenLine,
    title: "Simple task",
    description: "Just handwriting work",
  },
  {
    icon: Users,
    title: "No experience",
    description: "No prior experience required",
  },
];

export function About() {
  return (
    <section id="about" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            About The Work
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What You Need To Know
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            This is an English handwriting-based work-from-home opportunity
            provided by Global Publication.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="group rounded-2xl border border-border bg-background p-8 transition-all hover:border-foreground/20 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                We Will Provide
              </h3>
            </div>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <BookOpen className="h-5 w-5 text-foreground" />
                </div>
                <span className="text-foreground">A novel from Global Publication</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <FileText className="h-5 w-5 text-foreground" />
                </div>
                <span className="text-foreground">A4 size paper sheets</span>
              </li>
            </ul>
          </div>

          <div className="group rounded-2xl border border-border bg-background p-8 transition-all hover:border-foreground/20 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <PenLine className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Your Task
              </h3>
            </div>
            <p className="mt-6 text-muted-foreground">
              Write selected pages of the novel neatly in English handwriting.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
                <CheckCircle className="h-5 w-5 text-foreground" />
                <span className="font-medium text-foreground">Only Blue Ball Pen allowed</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-destructive/10 p-4">
                <Ban className="h-5 w-5 text-destructive" />
                <span className="font-medium text-foreground">Gel pen or Whitener not allowed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-center text-2xl font-semibold tracking-tight text-foreground">
            Why Choose This Work?
          </h3>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <div 
                key={item.title}
                className="group flex flex-col items-center rounded-2xl border border-border bg-background p-8 text-center transition-all hover:border-foreground/20 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon className="h-6 w-6" />
                </div>
                <h4 className="mt-6 font-semibold text-foreground">{item.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
