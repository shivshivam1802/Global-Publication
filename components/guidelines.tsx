import { FileText, PenLine, Sparkles, Clock, AlertCircle } from "lucide-react";

const guidelines = [
  {
    icon: FileText,
    title: "Use A4 Size Paper",
    description: "Only use the A4 size paper provided by us",
  },
  {
    icon: PenLine,
    title: "Follow Format",
    description: "Write according to the provided format",
  },
  {
    icon: Sparkles,
    title: "Maintain Quality",
    description: "Maintain cleanliness and accuracy in your work",
  },
  {
    icon: Clock,
    title: "Submit on Time",
    description: "Submit work within the given deadline",
  },
];

export function Guidelines() {
  return (
    <section id="guidelines" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Instructions
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Work Guidelines
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Please follow these guidelines to ensure your work is accepted
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guidelines.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center rounded-2xl border border-border bg-background p-8 text-center transition-all hover:border-foreground/20 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-primary/20 bg-primary/5 p-8">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Important Reminder</h3>
              <p className="mt-2 text-muted-foreground">
                Only Blue Ball Pen is allowed for writing. Gel pen or Whitener are strictly not permitted. 
                Pages not following these rules will not be accepted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
