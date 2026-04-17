import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Package, Users, RotateCcw, Phone, Mail, Clock, MapPin } from "lucide-react";

const quickHelp = [
  { icon: Package, title: "Track Your Order", desc: "Enter your order number to get real-time shipping updates." },
  { icon: Users, title: "Wholesale Inquiries", desc: "Interested in wholesale pricing? Apply for a wholesale account." },
  { icon: RotateCcw, title: "Returns & Refunds", desc: "30-day satisfaction guarantee. Easy returns and full refunds." },
];

const ContactPage = () => (
  <div className="min-h-screen">
    <Navbar />

    <section className="bg-surface-dark py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-surface-dark-foreground mb-4">How Can We Help?</h1>
        <p className="text-surface-dark-foreground/60 max-w-lg mx-auto">
          Our team is here to help with product questions, order support, and wholesale partnerships for JUST HEMP IT.
        </p>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickHelp.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card rounded-lg border border-border p-8 text-center hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-card rounded-xl border border-border p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">First Name</label>
                  <input type="text" className="w-full border border-border rounded-md px-4 py-3 text-sm bg-background text-foreground focus:outline-none focus:border-primary" placeholder="John" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Last Name</label>
                  <input type="text" className="w-full border border-border rounded-md px-4 py-3 text-sm bg-background text-foreground focus:outline-none focus:border-primary" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                <input type="email" className="w-full border border-border rounded-md px-4 py-3 text-sm bg-background text-foreground focus:outline-none focus:border-primary" placeholder="john@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Subject</label>
                <select className="w-full border border-border rounded-md px-4 py-3 text-sm bg-background text-foreground focus:outline-none focus:border-primary">
                  <option>General Inquiry</option>
                  <option>Wholesale Application</option>
                  <option>Order Support</option>
                  <option>Returns</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
                <textarea rows={5} className="w-full border border-border rounded-md px-4 py-3 text-sm bg-background text-foreground focus:outline-none focus:border-primary resize-none" placeholder="How can we help you?" />
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded-md font-semibold hover:bg-primary/90 transition-colors">
                Send Message
              </button>
            </form>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Contact Information</h2>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <p className="text-sm text-muted-foreground">1-800-HEMP-IT</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">hello@justhempit.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Business Hours</p>
                  <p className="text-sm text-muted-foreground">Mon-Fri: 9AM - 6PM EST</p>
                  <p className="text-sm text-muted-foreground">Sat: 10AM - 4PM EST</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Address</p>
                  <p className="text-sm text-muted-foreground">1234 Hemp Way, Suite 100<br />Denver, CO 80202</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border h-64 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Map Placeholder</p>
                <p className="text-xs">Denver, Colorado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default ContactPage;
