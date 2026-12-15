import { useEffect, useRef, useState } from "react";
import { Send, Loader2, Phone, MapPin, Mail, Linkedin, Github, FileText, Code2 } from "lucide-react";
import { prefersReducedMotion, revealOnScroll } from "@/lib/gsap";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    return revealOnScroll({
      scope: sectionRef,
      targets: ".contact-reveal",
      trigger: ".contact-grid",
      from: { y: 22, opacity: 0 },
      duration: 0.6,
      stagger: 0.1,
    });
  }, []);

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
      isValid = false;
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = "Subject is required";
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setStatus("Please fill in all required fields correctly.");
      return;
    }

    const form = new FormData();
    form.append("access_key", "90f4b8af-e590-42b0-beaf-10b18f66a703");
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("subject", formData.subject || "New Contact Message for Rishikesh");
    form.append("message", formData.message);

    try {
      setIsSubmitting(true);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully! I will reply soon.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
        setErrors({});
      } else {
        setStatus(result.message || "There was an error sending your message.");
      }
    } catch (error) {
      setStatus("An error occurred. Please try again.");
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/rishikesh-c-rpc/",
      icon: Linkedin,
      color: "hover:text-primary",
    },
    {
      name: "GitHub",
      href: "https://github.com/githubrishi321",
      icon: Github,
      color: "hover:text-foreground",
    },
    {
      name: "LeetCode",
      href: "https://leetcode.com/u/rishichavanrpc/",
      icon: Code2,
      color: "hover:text-gold-foreground",
    },
    {
      name: "Resume",
      href: "https://drive.google.com/file/d/1SVHFOyInUE7phC_f22BO35hlZm6N52oC/view?usp=sharing",
      icon: FileText,
      color: "hover:text-primary",
    },
  ];

  return (
    <main ref={sectionRef} className="pt-24 lg:pt-16 bg-background text-foreground min-h-screen pb-16">
      <section className="min-h-screen flex items-center relative px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="contact-grid grid lg:grid-cols-2 gap-12 items-center">
            {/* Contact Info */}
            <div className="contact-reveal space-y-8">
              <div>
                <span className="text-primary text-sm font-semibold tracking-wider uppercase">06. Contact</span>
                <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-4 text-foreground">
                  Let&apos;s Build Something Together
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                  I&apos;m actively seeking Software Engineer, Full Stack Developer, and GenAI / RAG Engineer roles. Have an opportunity or want to collaborate? Drop me a message!
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 border border-primary/20 p-3.5 rounded-xl">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">Email</h3>
                    <a
                      href="mailto:rishichavanrpc64@gmail.com"
                      className="text-foreground hover:text-primary text-sm sm:text-base font-medium transition-colors"
                    >
                      rishichavanrpc64@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 border border-primary/20 p-3.5 rounded-xl">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">Phone</h3>
                    <a
                      href="tel:+918275242744"
                      className="text-foreground hover:text-primary text-sm sm:text-base font-medium transition-colors"
                    >
                      +91-8275242744
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-gold/15 border border-gold/35 p-3.5 rounded-xl">
                    <MapPin className="w-5 h-5 text-gold-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">Location</h3>
                    <p className="text-foreground text-sm sm:text-base">
                      Pune, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Social profile quick links */}
              <div className="pt-4 border-t border-border">
                <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3 font-semibold">
                  Connect &amp; Socials
                </h4>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={idx}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-4 py-2.5 rounded-xl bg-card border border-border text-muted-foreground flex items-center gap-2 text-sm font-medium shadow-sm transition-all hover:scale-105 hover:border-primary/40 ${item.color}`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-reveal bg-card p-8 rounded-2xl shadow-lg border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className={`w-full px-4 py-3 rounded-xl bg-card border ${errors.name ? "border-destructive" : "border-border"
                      } focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all text-foreground placeholder:text-muted-foreground`}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  {errors.name && (
                    <p className="text-destructive text-xs mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className={`w-full px-4 py-3 rounded-xl bg-card border ${errors.email ? "border-destructive" : "border-border"
                      } focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all text-foreground placeholder:text-muted-foreground`}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs mt-1.5">{errors.email}</p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Subject"
                    className={`w-full px-4 py-3 rounded-xl bg-card border ${errors.subject ? "border-destructive" : "border-border"
                      } focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all text-foreground placeholder:text-muted-foreground`}
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  />
                  {errors.subject && (
                    <p className="text-destructive text-xs mt-1.5">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <textarea
                    placeholder="Your Message"
                    rows="4"
                    className={`w-full px-4 py-3 rounded-xl bg-card border ${errors.message ? "border-destructive" : "border-border"
                      } focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground`}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  ></textarea>
                  {errors.message && (
                    <p className="text-destructive text-xs mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 active:scale-[0.98] text-primary-foreground py-3.5 px-6 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all shadow-sm cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Status Message */}
              {status && (
                <div
                  className={`mt-4 text-center text-sm ${status.includes("successfully")
                    ? "text-primary font-medium"
                    : "text-destructive"
                    }`}
                >
                  <p>{status}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
