import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjyvrjdl";

const contactFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name must be under 100 characters"),
    email: z
      .string()
      .trim()
      .email("Invalid email address")
      .max(254, "Email is too long"),
    message: z
      .string()
      .trim()
      .min(10, "Message must be at least 10 characters")
      .max(2000, "Message must be under 2000 characters"),
    website: z.string().optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.website && data.website.trim().length > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["website"],
        message: "Potential spam detected",
      });
    }
  });

type ContactFormValues = z.infer<typeof contactFormSchema>;

type Project = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  details: string[];
  linkLabel: string;
  linkHref: string;
};

const navItems = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
] as const;

const experience = [
  {
    company: "Crest Data",
    role: "Software Developer",
    date: "Nov 2023 – Dec 2025",
    testId: "crest",
  },
  {
    company: "Cactus Labs",
    role: "Software Developer Intern",
    date: "June 2023 – August 2023",
    testId: "cactus",
  },
];

const projects: Project[] = [
  {
    id: "goodword",
    title: "Goodword",
    subtitle: "AI-powered reviews",
    summary:
      "A multilingual review-writing assistant that helps local businesses turn customer feedback into polished, customer-approved reviews.",
    tags: ["Generative AI", "Voice Input", "Multilingual", "QR"],
    details: [
      "Lets customers share feedback by voice or text, then turns it into a natural, ready-to-post review.",
      "Generates customer-editable drafts in English, Hindi, and Hinglish, with short, balanced, and detailed options.",
      "Uses QR-based business pages and direct links to help customers post reviews to Google, Just Dial, and other platforms.",
      "Provides businesses with visibility into scans, drafts, copies, ratings, and service-level feedback.",
    ],
    linkLabel: "Visit Goodword",
    linkHref: "https://goodword-5hwf.vercel.app/",
  },
  {
    id: "udemy-case-study",
    title: "Udemy Case Study",
    subtitle: "Product Management",
    summary:
      "Suggested some ideas to improve user engagement and course completion rates on Udemy platform.",
    tags: ["Product", "Case Study", "Improvement", "Discovery"],
    details: [
      "Defined Problem discovery and metrics",
      "Designed a solution to improve user engagement and course completion rate.",
      "Suggested UI/UX improvements .",
      "Defined RICE framework for prioritization of features.",
    ],
    linkLabel: "View Slide Deck",
    linkHref:
      "https://drive.google.com/file/d/1G-AfbbCgeuQuxqpv6-1aVQDdO9UlAaeD/view?usp=sharing",
  },
  {
    id: "jiomart-improvement",
    title: "Jiomart teardown & Improvement",
    subtitle: "Product Management",
    summary: "A teardown and improvement of Jiomart's App.",
    tags: ["Wireframing", "UX", "Components", "Teardown", "Improvement"],
    details: [
      "Conducted a detailed teardown of Jiomart's app to identify pain points.",
      "Suggested wireframe improvements to enhance user experience.",
      "Suggested few features to improve app like multilanguage support, voice search etc.",
    ],
    linkLabel: "Open case study",
    linkHref:
      "https://pitch.com/v/jiomart-teardown-and-improvement-bpwtmv/fe1e71c1-3d7c-4bea-aeef-e01cec4fdfc8",
  },
  {
    id: "promptcue-improvement",
    title: "Promptcue Improvement",
    subtitle: "Product & UX Review",
    summary:
      "A detailed review of the Promptcue platform, including suggested user experience (UX) and user interface (UI) improvements, and proposals for key new features like LLM comparison and custom model support.",
    tags: ["UX Improvement", "Onboarding", "Product Features", "LLM"],
    details: [
      "Streamline onboarding by allowing 2-3 free prompts before requiring an API key.",
      "Improve model selection UI with grouping, nested dropdowns, and a search bar.",
      "Declutter the prompt input bar by moving less-used features to the sidebar.",
      "Propose LLM Comparison feature for side-by-side response testing.",
      "Propose enabling support for connecting custom in-house LLM models via an API endpoint.",
    ],
    linkLabel: "See Document",
    linkHref:
      "https://docs.google.com/document/d/1fTcGLFzXCYETR0NB_vDz4-k-b4DwkGZNo_J7brsNi_0/edit",
  },
  {
    id: "url-shortner",
    title: "Url Shortner",
    subtitle: "Technical",
    summary:
      "Url shortner to shorten long urls with features like custom alias, analytics etc.",
    tags: ["NextJS", "Javascript", "ReactJS", "URL", "Analytics"],
    details: [
      "Implemented login/signup using JWT authentication.",
      "User can track clicks based on location, browser, device etc.",
      "QR code generation for each shortened URL.",
    ],
    linkLabel: "Open Repository",
    linkHref: "https://github.com/siddharthrangnani/urlshortner",
  },
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    subtitle: "Technical",
    summary:
      "Ai resume analyzer. Upload your resume and get insights on how to improve it for better chances of getting shortlisted.",
    tags: ["Typescript", "ReactJS", "Puter"],
    details: [
      "Implemented login/signup using Puter.",
      "Users can upload their resume and JD and get insights on how to improve their resume.",
      "Analyzed resume can be saved for future reference.",
    ],
    linkLabel: "Open Website",
    linkHref: "https://ai-resume-analyzer-three-beta.vercel.app/",
  },
  {
    id: "blinkit-teardown",
    title: "Blinkit teardown",
    subtitle: "Product management",
    summary:
      "Ai resume analyzer. Upload your resume and get insights on how to improve it for better chances of getting shortlisted.",
    tags: ["teardown", "PM", "feature"],
    details: [
      "About blinkit",
      "Blinkit business study and key metrics",
      "New feature suggestions",
    ],
    linkLabel: "Open Website",
    linkHref:
      "https://drive.google.com/file/d/1EpvIzJvG4G3dtJSlzOg6xU_3GQX5wOoC/view?usp=sharing",
  },
];

const skills = [
  "Product Management",
  "Product Sense",
  "Product improvement",
  "Wireframing",
  "Google Analytics",
  "ReactJS",
  "JavaScript",
  "NodeJS",
  "Python",
  "FASTAPI",
  "MongoDB",
  "Docker",
  "Kubernetes",
];

const certifications = [
  {
    title: "Product Management",
    issuer: "Udemy",
    link: "https://www.udemy.com/certificate/UC-ca8597dc-a90d-45b0-8739-f1efede334e6/",
  },
  {
    title: "Product Analytics",
    issuer: "Product School",
    link: "https://productschool.teachable.com/courses/1373833/certificate?utm_source=student_mailer&utm_medium=email&utm_campaign=issued_certificate_notification",
  },
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    link: "https://www.udemy.com/certificate/UC-58c66cc6-e4c9-426b-9c9f-32577f06e772/",
  },
  {
    title: "AI Fluency: Frameworks & foundations",
    issuer: "Anthropic",
    link: "https://verify.skilljar.com/c/abzh3ncuvzhg",
  },
  {
    title: "Claude 101",
    issuer: "Anthropic",
    link: "https://verify.skilljar.com/c/mfznogoaurmc",
  },
  {
    title: "Introduction to MCP",
    issuer: "Anthropic",
    link: "https://verify.skilljar.com/c/zp53rjqufu5k",
  },
];

const education = [
  {
    school: "Nirma University, Ahmedabad",
    degree: "BTech in Computer Science",
    date: "2021 – 2024",
    testId: "nirma",
  },
  {
    school: "Gujarat Technological University",
    degree: "Diploma in Computer Science",
    date: "2018 – 2021",
    testId: "gtu",
  },
];

function scrollToId(id: string) {
  const element = document.getElementById(id);
  if (!element) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  element.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  testIdTitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  testIdTitle: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="grid gap-6 border-t border-white/10 pt-6 md:grid-cols-[8rem_1fr]"
    >
      <div className="font-mono text-xs font-semibold tracking-[0.2em] text-primary" aria-hidden="true">
        / {index}
      </div>
      <div className="max-w-3xl">
        <p
          className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
          data-testid={"text-eyebrow-" + eyebrow.replace(/\s+/g, "-").toLowerCase()}
        >
          {eyebrow}
        </p>
        <h2
          className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl"
          data-testid={testIdTitle}
        >
          {title}
        </h2>
        {description ? (
          <p
            className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground"
            data-testid={
              "text-section-desc-" + title.replace(/\s+/g, "-").toLowerCase()
            }
          >
            {description}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative flex min-h-80 flex-col border border-white/10 bg-card p-6 transition-colors hover:border-primary/60 sm:p-8"
      data-testid={"card-project-" + project.id}
    >
      <div className="flex items-start justify-between gap-4">
        <p
          className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary"
          data-testid={"text-project-subtitle-" + project.id}
        >
          {project.subtitle}
        </p>
        <button
          type="button"
          onClick={(event) => onOpen(project, event.currentTarget)}
          className="grid h-11 w-11 shrink-0 place-items-center border border-white/15 bg-background text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:border-primary"
          aria-label={"Open " + project.title + " details"}
          aria-haspopup="dialog"
          data-testid={"button-open-project-" + project.id}
        >
          <ArrowUpRight aria-hidden="true" />
        </button>
      </div>

      <h3
        className="mt-8 font-serif text-2xl font-semibold leading-tight tracking-[-0.025em] transition-colors group-hover:text-primary"
        data-testid={"text-project-title-" + project.id}
      >
        {project.title}
      </h3>
      <p
        className="mt-4 text-base leading-7 text-muted-foreground"
        data-testid={"text-project-summary-" + project.id}
      >
        {project.summary}
      </p>

      <div
        className="mt-auto flex flex-wrap gap-2 pt-8"
        data-testid={"list-project-tags-" + project.id}
      >
        {project.tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="rounded-none border border-white/10 bg-muted/70 px-3 py-1 font-mono text-[0.7rem] text-muted-foreground"
            data-testid={
              "badge-project-tag-" +
              project.id +
              "-" +
              tag.replace(/\s+/g, "-").toLowerCase()
            }
          >
            {tag}
          </Badge>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const projectTriggerRef = useRef<HTMLButtonElement | null>(null);
  const successTitleRef = useRef<HTMLHeadingElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    const sectionIds = [...navItems.map((item) => item.id), "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.25, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isSubmitted) {
      window.requestAnimationFrame(() => successTitleRef.current?.focus());
    }
  }, [isSubmitted]);

  function openProject(project: Project, trigger: HTMLButtonElement) {
    projectTriggerRef.current = trigger;
    setActiveProject(project);
  }

  function navigateTo(id: string) {
    setMobileMenuOpen(false);
    scrollToId(id);
  }

  async function onSubmit(values: ContactFormValues) {
    const sanitizedValues = {
      name: values.name.trim().replace(/[<>]/g, ""),
      email: values.email.trim().toLowerCase(),
      message: values.message.trim().replace(/<[^>]*>/g, ""),
      website: values.website?.trim() ?? "",
    };

    if (sanitizedValues.website.length > 0) {
      toast({
        title: "Submission blocked",
        description: "Your message looks suspicious and was not sent.",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", sanitizedValues.name);
      formData.append("email", sanitizedValues.email);
      formData.append("message", sanitizedValues.message);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.error || "Unable to send message right now.",
        );
      }

      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Message sent successfully",
        description: "Thank you for reaching out. I’ll get back to you shortly!",
      });
    } catch (error) {
      console.error("Contact form submission error:", error);
      toast({
        title: "Message not sent",
        description:
          "Something went wrong while sending your message. Please try again or email me directly.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="site-grid absolute inset-0 opacity-80" />
        <div className="noise absolute inset-0 opacity-[0.08]" />
      </div>

      <a
        href="#main-content"
        className="sr-only z-[100] bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => navigateTo("home")}
            className="group inline-flex items-center gap-3 text-left"
            aria-label="Go to home"
            data-testid="button-nav-brand"
          >
            <span className="grid h-9 w-9 place-items-center border border-primary bg-primary font-mono text-xs font-bold text-primary-foreground transition-transform group-hover:-rotate-3">
              S
            </span>
            <span
              className="hidden text-sm font-bold tracking-tight sm:block"
              data-testid="text-brand-name"
            >
              Siddharth Rangnani
            </span>
          </button>

          <nav
            className="desktop-nav items-center gap-5"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const current = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={current ? "location" : undefined}
                  className={
                    "relative py-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.13em] transition-colors " +
                    (current
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground")
                  }
                  data-testid={"button-nav-" + item.id}
                >
                  {item.label}
                  <span
                    className={
                      "absolute inset-x-0 -bottom-[17px] h-0.5 bg-primary transition-transform " +
                      (current ? "scale-x-100" : "scale-x-0")
                    }
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="desktop-contact">
              <Button
                type="button"
                onClick={() => navigateTo("contact")}
                className="min-h-11 rounded-none border-primary bg-primary px-5 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
                data-testid="button-nav-contact"
              >
                <Mail aria-hidden="true" />
                Contact
              </Button>
            </div>

            <div className="mobile-nav">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-11 w-11 rounded-none border-white/15 bg-card text-foreground lg:hidden"
                  aria-label="Open navigation menu"
                  aria-expanded={mobileMenuOpen}
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[min(88vw,24rem)] border-l-white/10 bg-background p-0"
              >
                <SheetHeader className="border-b border-white/10 px-6 py-6 text-left">
                  <SheetTitle className="font-serif text-2xl">
                    Siddharth Rangnani
                  </SheetTitle>
                </SheetHeader>
                <nav
                  className="flex flex-col px-4 py-6"
                  aria-label="Mobile navigation"
                >
                  {navItems.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className="flex min-h-14 items-center justify-between border-b border-white/10 px-2 text-left text-base font-bold transition-colors hover:text-primary"
                    >
                      <span>{item.label}</span>
                      <span
                        className="font-mono text-xs text-muted-foreground"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => navigateTo("contact")}
                    className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-5 font-bold text-primary-foreground"
                  >
                    <Mail aria-hidden="true" />
                    Contact
                  </button>
                </nav>
              </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10">
        <section
          id="home"
          className="scroll-mt-24 border-b border-white/10"
          aria-label="Home"
        >
          <div className="mx-auto grid min-h-[calc(100svh-74px)] max-w-7xl items-center gap-16 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-20 lg:py-20">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <p
                className="mb-8 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
                data-testid="text-hero-badge"
              >
                <span
                  className="h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                Portfolio
              </p>

              <h1
                className="font-serif text-[clamp(3.1rem,8vw,7.75rem)] font-semibold leading-[0.87] tracking-[-0.055em]"
                data-testid="text-hero-name"
              >
                Siddharth
                <span className="mt-2 block">
                  <span className="text-highlight">Rangnani</span>
                </span>
              </h1>

              <p
                className="mt-8 text-xl font-bold text-accent sm:text-2xl"
                data-testid="text-hero-title"
              >
                Aspiring PM
              </p>
              <p
                className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
                data-testid="text-hero-summary"
              >
                I build product thinking into clear, structured experiences —
                from problem framing and research to wireframes, metrics, and
                iteration.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="https://github.com/siddharthrangnani"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 border border-white/15 bg-card px-5 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
                  data-testid="link-github"
                >
                  <Github aria-hidden="true" />
                  GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/srangnani/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 border border-white/15 bg-card px-5 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
                  data-testid="link-linkedin"
                >
                  <Linkedin aria-hidden="true" />
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href="/siddharth-rangnani-resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 border border-primary bg-primary px-5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  data-testid="button-download-cv"
                >
                  <Download aria-hidden="true" />
                  Download/view CV
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.95, rotate: 1.5 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.12, duration: 0.7, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-80"
            >
              <div
                className="absolute -right-4 -top-4 h-full w-full border border-primary/70"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-card">
                <img
                  src="/siddharth-rangnani.jpg"
                  alt="Head-and-shoulders portrait of Siddharth Rangnani."
                  width="400"
                  height="400"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center grayscale-[0.12] transition duration-700 hover:scale-[1.03] hover:grayscale-0"
                />
                <div
                  className="noise absolute inset-0 opacity-20"
                  aria-hidden="true"
                />
              </div>
              <div
                className="absolute -bottom-5 -left-5 h-14 w-20 border-b border-l border-primary"
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </section>

        <section
          id="experience"
          className="scroll-mt-24"
          aria-label="Experience"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHeading
              index="01"
              eyebrow="Experience"
              title="Where I’ve worked"
              description="Roles and internships that shaped my product + engineering perspective."
              testIdTitle="text-section-experience"
            />

            <div
              className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:ml-32"
              data-testid="list-experience"
            >
              {experience.map((item, index) => (
                <motion.article
                  key={item.company}
                  initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    delay: reduceMotion ? 0 : index * 0.08,
                    duration: 0.5,
                  }}
                  className="grid gap-5 bg-card p-6 transition-colors hover:bg-muted/60 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
                  data-testid={"card-experience-" + item.testId}
                >
                  <div>
                    <p
                      className="font-serif text-2xl font-semibold"
                      data-testid={"text-company-" + item.testId}
                    >
                      {item.company}
                    </p>
                    <p
                      className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-primary"
                      data-testid={"text-role-" + item.testId}
                    >
                      {item.role}
                    </p>
                  </div>
                  <p
                    className="font-mono text-xs font-semibold text-muted-foreground"
                    data-testid={"text-date-" + item.testId}
                  >
                    {item.date}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-24 border-y border-white/10 bg-white/[0.02]"
          aria-label="Projects"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHeading
              index="02"
              eyebrow="Projects"
              title="Selected work"
              description="Clickable cards with details — open any project to see notes + a link."
              testIdTitle="text-section-projects"
            />

            <div
              className="mt-14 grid gap-5 md:grid-cols-2 lg:ml-32"
              data-testid="grid-projects"
            >
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={openProject}
                />
              ))}
            </div>

            <Dialog
              open={Boolean(activeProject)}
              onOpenChange={(open) => {
                if (!open) setActiveProject(null);
              }}
            >
              {activeProject ? (
                <DialogContent
                  className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-none border-white/15 bg-card p-0 shadow-2xl"
                  data-testid="modal-project"
                  onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    projectTriggerRef.current?.focus();
                  }}
                >
                  <div className="border-b border-white/10 p-6 pr-14 sm:p-8 sm:pr-16">
                    <DialogHeader>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                        {activeProject.subtitle}
                      </p>
                      <DialogTitle
                        className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl"
                        data-testid="text-modal-project-title"
                      >
                        {activeProject.title}
                      </DialogTitle>
                      <DialogDescription
                        className="pt-3 text-base leading-7 text-muted-foreground"
                        data-testid="text-modal-project-summary"
                      >
                        {activeProject.summary}
                      </DialogDescription>
                    </DialogHeader>
                  </div>

                  <div className="space-y-7 p-6 sm:p-8">
                    <div
                      className="flex flex-wrap gap-2"
                      data-testid="list-modal-project-tags"
                    >
                      {activeProject.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="rounded-none border border-white/10 bg-muted px-3 py-1 font-mono text-[0.7rem]"
                          data-testid={
                            "badge-modal-tag-" +
                            tag.replace(/\s+/g, "-").toLowerCase()
                          }
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div
                      className="border border-white/10 bg-background/55 p-5 sm:p-6"
                      data-testid="panel-modal-project-details"
                    >
                      <p
                        className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary"
                        data-testid="text-modal-details-heading"
                      >
                        Key Details
                      </p>
                      <ul
                        className="mt-5 space-y-4"
                        data-testid="list-modal-details"
                      >
                        {activeProject.details.map((detail, index) => (
                          <li
                            key={detail}
                            className="flex gap-3 text-sm leading-6 text-muted-foreground"
                            data-testid={"text-modal-detail-" + index}
                          >
                            <Sparkles
                              className="mt-1 h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                      <a
                        href={activeProject.linkHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-6 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
                        data-testid="link-project-external"
                      >
                        {activeProject.linkLabel}
                        <ArrowUpRight aria-hidden="true" />
                        <span className="sr-only">
                          {" "}
                          (opens in a new tab)
                        </span>
                      </a>
                      <Button
                        type="button"
                        variant="outline"
                        className="min-h-12 rounded-none border-white/15 bg-transparent px-6"
                        onClick={() => setActiveProject(null)}
                        data-testid="button-close-project"
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              ) : null}
            </Dialog>
          </div>
        </section>

        <section id="tech" className="scroll-mt-24" aria-label="Skills">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHeading
              index="03"
              eyebrow="Skills"
              title="Tools & skills"
              description="A mix of product fundamentals and hands-on engineering."
              testIdTitle="text-section-tech"
            />

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="mt-14 flex flex-wrap gap-3 lg:ml-32"
              data-testid="list-tech"
            >
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  className="inline-flex min-h-11 items-center border border-white/15 bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  data-testid={"pill-tech-" + index}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </section>

        <section
          id="certifications"
          className="scroll-mt-24 border-y border-white/10 bg-white/[0.02]"
          aria-label="Certifications"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHeading
              index="04"
              eyebrow="Credentials"
              title="Certifications"
              description="Professional certifications and learning milestones."
              testIdTitle="text-section-certifications"
            />

            <div
              className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:ml-32"
              data-testid="list-certifications"
            >
              {certifications.map((certification, index) => (
                <motion.a
                  key={certification.title}
                  href={certification.link}
                  target="_blank"
                  rel="noreferrer"
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    delay: reduceMotion ? 0 : (index % 2) * 0.06,
                    duration: 0.45,
                  }}
                  className="group flex min-h-32 items-center justify-between gap-5 bg-card p-6 transition-colors hover:bg-muted/70 sm:p-7"
                >
                  <span>
                    <span className="block font-serif text-xl font-semibold transition-colors group-hover:text-primary">
                      {certification.title}
                    </span>
                    <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {certification.issuer}
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section
          id="education"
          className="scroll-mt-24"
          aria-label="Education"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHeading
              index="05"
              eyebrow="Education"
              title="Academic background"
              description="Where I studied and what I focused on."
              testIdTitle="text-section-education"
            />

            <div
              className="mt-14 grid gap-5 lg:ml-32"
              data-testid="list-education"
            >
              {education.map((item, index) => (
                <motion.article
                  key={item.school}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{
                    delay: reduceMotion ? 0 : index * 0.08,
                    duration: 0.5,
                  }}
                >
                  <Card
                    className="grid gap-5 rounded-none border-white/10 bg-card p-6 shadow-none transition-colors hover:border-primary/50 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
                    data-testid={"card-edu-" + item.testId}
                  >
                    <div>
                      <p
                        className="font-serif text-2xl font-semibold"
                        data-testid={"text-edu-school-" + item.testId}
                      >
                        {item.school}
                      </p>
                      <p
                        className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-primary"
                        data-testid={"text-edu-degree-" + item.testId}
                      >
                        {item.degree}
                      </p>
                    </div>
                    <p
                      className="font-mono text-xs font-semibold text-muted-foreground"
                      data-testid={"text-edu-date-" + item.testId}
                    >
                      {item.date}
                    </p>
                  </Card>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/10 bg-white/[0.02]"
          aria-label="Contact"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHeading
              index="06"
              eyebrow="Contact"
              title="Contact me"
              description="Send a message — I’ll get back to you as soon as I can."
              testIdTitle="text-section-contact"
            />

            <div
              className="mt-14 grid gap-5 lg:ml-32 lg:grid-cols-[0.8fr_1.2fr]"
              data-testid="grid-contact"
            >
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
              >
                <Card
                  className="h-full rounded-none border-white/10 bg-card p-6 shadow-none sm:p-8"
                  data-testid="card-contact-info"
                >
                  <p
                    className="font-serif text-3xl font-semibold"
                    data-testid="text-contact-heading"
                  >
                    Let’s talk
                  </p>
                  <p
                    className="mt-5 text-base leading-7 text-muted-foreground"
                    data-testid="text-contact-copy"
                  >
                    If you’re hiring for Product roles or want to collaborate,
                    feel free to reach out. I'm always open to discussing new
                    opportunities and interesting projects.
                  </p>

                  <div className="mt-10 space-y-4">
                    <div
                      className="flex items-start gap-4 border-t border-white/10 pt-5"
                      data-testid="row-contact-email"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center border border-primary/40 bg-primary/10 text-primary">
                        <Mail aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted-foreground"
                          data-testid="text-contact-email-label"
                        >
                          Email
                        </p>
                        <p
                          className="mt-1 break-all text-base font-semibold"
                          data-testid="text-contact-email-value"
                        >
                          shrangnani@gmail.com
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex items-start gap-4 border-t border-white/10 pt-5"
                      data-testid="row-contact-social"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center border border-accent/40 bg-accent/10 text-accent">
                        <Phone aria-hidden="true" />
                      </span>
                      <div>
                        <p
                          className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted-foreground"
                          data-testid="text-contact-social-label"
                        >
                          Mobile
                        </p>
                        <p
                          className="mt-1 text-base font-semibold"
                          data-testid="text-contact-social-value"
                        >
                          +91 7698938566
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
              >
                <Card
                  className="rounded-none border-white/10 bg-card p-6 shadow-none sm:p-8"
                  data-testid="card-contact-form"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isSubmitted ? (
                      <motion.div
                        key="success"
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                        className="flex min-h-[27rem] flex-col items-center justify-center text-center"
                        role="status"
                        aria-live="polite"
                        data-testid="status-success"
                      >
                        <div className="mb-5 grid h-16 w-16 place-items-center border border-primary bg-primary/10 text-primary">
                          <CheckCircle2
                            className="h-9 w-9"
                            aria-hidden="true"
                          />
                        </div>
                        <h3
                          ref={successTitleRef}
                          tabIndex={-1}
                          className="font-serif text-3xl font-semibold"
                        >
                          Message sent successfully
                        </h3>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                          Thank you for reaching out. I'll get back to you
                          shortly!
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          className="mt-7 min-h-11 rounded-none border-white/15 px-5"
                          onClick={() => setIsSubmitted(false)}
                        >
                          Send another message
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="form"
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0 }}
                      >
                        <Form {...form}>
                          <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-6"
                            data-testid="form-contact"
                          >
                            <FormField
                              control={form.control}
                              name="website"
                              render={({ field }) => (
                                <FormItem className="hidden" aria-hidden="true">
                                  <FormControl>
                                    <Input
                                      type="text"
                                      tabIndex={-1}
                                      autoComplete="off"
                                      className="sr-only"
                                      data-testid="input-website"
                                      {...field}
                                    />
                                  </FormControl>
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="name"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-sm font-bold">
                                    Name
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="Your name"
                                      autoComplete="name"
                                      maxLength={100}
                                      required
                                      className="h-12 rounded-none border-white/15 bg-background/45 px-4 text-base focus-visible:border-primary focus-visible:ring-primary"
                                      data-testid="input-name"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-sm font-bold">
                                    Email
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      type="email"
                                      placeholder="your@email.com"
                                      autoComplete="email"
                                      maxLength={254}
                                      required
                                      className="h-12 rounded-none border-white/15 bg-background/45 px-4 text-base focus-visible:border-primary focus-visible:ring-primary"
                                      data-testid="input-email"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="message"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-sm font-bold">
                                    Message
                                  </FormLabel>
                                  <FormControl>
                                    <Textarea
                                      placeholder="Write your message..."
                                      autoComplete="off"
                                      maxLength={2000}
                                      required
                                      className="min-h-40 resize-y rounded-none border-white/15 bg-background/45 px-4 py-3 text-base focus-visible:border-primary focus-visible:ring-primary"
                                      data-testid="input-message"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <Button
                              type="submit"
                              disabled={form.formState.isSubmitting}
                              className="min-h-13 w-full rounded-none border-primary bg-primary text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
                              data-testid="button-submit"
                            >
                              {form.formState.isSubmitting
                                ? "Sending..."
                                : "Send message"}
                            </Button>
                          </form>
                        </Form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
