/**
 * Home page – landing page for VoteSecure.
 */
import { Link } from 'react-router-dom';
import { Vote, Shield, Eye, Users, ChevronRight, CheckCircle2, Lock, BarChart2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const steps = [
  { icon: Users, title: 'Register', desc: 'Create your secure account using your Aadhaar card number and personal details.' },
  { icon: Vote,  title: 'Vote',     desc: 'Browse candidates and cast your single, secure, anonymous vote.' },
  { icon: BarChart2, title: 'Results', desc: 'View live election results updated in real time after voting closes.' },
];

const features = [
  { icon: Shield, title: 'Role-based Access', desc: 'Separate portals for voters and administrators, enforced at the backend level.' },
  { icon: Lock,   title: 'Encrypted Credentials', desc: 'Passwords are hashed with bcrypt. Your Aadhaar is never sent after login.' },
  { icon: Eye,    title: 'Transparent Results', desc: 'Every vote is recorded in a tamper-resistant database with full audit trails.' },
  { icon: CheckCircle2, title: 'One Vote Per Citizen', desc: 'The backend enforces a strict one-vote-per-registered-voter policy.' },
];

const Home = () => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />

    {/* Hero */}
    <section className="flex-1 relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700">
      {/* subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />
      <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-36 text-center">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-semibold uppercase tracking-widest rounded-full px-4 py-1.5 mb-8">
          <Shield className="w-3.5 h-3.5" />
          Secure · Transparent · Democratic
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
          Your Vote,<br />
          <span className="text-blue-200">Your Voice.</span>
        </h1>

        <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          VoteSecure is a modern, end-to-end secure digital voting platform. Register once,
          verify your identity, and cast your vote — all from any device.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-colors shadow-lg text-base"
          >
            Get Started <ChevronRight className="w-4 h-4" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-base"
          >
            Login to Vote
          </Link>
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-800 mb-3">How It Works</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Three simple steps to participate in the democratic process from anywhere.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <step.icon className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Step {i + 1}</div>
              <h3 className="text-slate-800 font-bold text-xl mb-2">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Security features */}
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-800 mb-3">Built for Security & Transparency</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Every layer of VoteSecure is designed with your trust in mind.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <div key={i} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-200 hover:bg-blue-50/30 transition-colors">
              <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <f.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-slate-800 font-semibold mb-1">{f.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA banner */}
    <section className="py-16 bg-blue-700">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to cast your vote?</h2>
        <p className="text-blue-200 mb-8">Join thousands of verified voters on VoteSecure today.</p>
        <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-colors shadow-lg">
          Register Now <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </section>

    <Footer />
  </div>
);

export default Home;
