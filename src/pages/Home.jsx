/**
 * Home page – landing page for VoteSecure.
 */
import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Vote, Shield, Eye, Users, ChevronRight, CheckCircle2, Lock, BarChart2, Sparkles, ArrowRight, Star, AlertCircle, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CandidateCard from '../components/CandidateCard';
import CandidateProfileModal from '../components/CandidateProfileModal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getCandidates } from '../services/candidateService';
import votingHero from '../assets/voting-hero.jpg';

const steps = [
  {
    icon: Users,
    num: '01',
    title: 'Register',
    desc: 'Create your secure account using your Aadhaar card number and personal details.',
    color: 'from-violet-500 to-purple-600',
    shadow: 'shadow-violet-200',
    light: 'bg-violet-100/80',
    text: 'text-violet-700',
  },
  {
    icon: Vote,
    num: '02',
    title: 'Vote',
    desc: 'Browse candidates and cast your single, secure, anonymous vote.',
    color: 'from-blue-500 to-indigo-600',
    shadow: 'shadow-blue-200',
    light: 'bg-blue-100/80',
    text: 'text-blue-700',
  },
  {
    icon: BarChart2,
    num: '03',
    title: 'Results',
    desc: 'View live election results updated in real time after voting closes.',
    color: 'from-purple-500 to-indigo-600',
    shadow: 'shadow-purple-200',
    light: 'bg-purple-100/80',
    text: 'text-purple-700',
  },
];

const features = [
  {
    icon: Shield,
    tag: 'RBAC',
    title: 'Role-based Access',
    desc: 'Separate portals for voters and administrators, enforced at the backend level.',
    color: 'bg-violet-100',
    iconColor: 'text-violet-600',
    tagClass: 'bg-violet-50 text-violet-700 border-violet-200/70',
  },
  {
    icon: Lock,
    tag: 'bcrypt',
    title: 'Encrypted Credentials',
    desc: 'Passwords are hashed with bcrypt. Your Aadhaar is never sent after login.',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
    tagClass: 'bg-blue-50 text-blue-700 border-blue-200/70',
  },
  {
    icon: Eye,
    tag: 'Audit Trail',
    title: 'Transparent Results',
    desc: 'Every vote is recorded in a tamper-resistant database with full audit trails.',
    color: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    tagClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  },
  {
    icon: CheckCircle2,
    tag: '1 Vote Policy',
    title: 'One Vote Per Citizen',
    desc: 'The backend enforces a strict one-vote-per-registered-voter policy.',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600',
    tagClass: 'bg-purple-50 text-purple-700 border-purple-200/70',
  },
];

const stats = [
  { label: 'Secure Votes Cast', value: '10,000+' },
  { label: 'Registered Voters', value: '5,000+' },
  { label: 'Elections Held', value: '50+' },
];

const Home = () => {
  const [candidates, setCandidates] = useState([]);
  const [loadingCandidates, setLoadingCandidates] = useState(true);
  const [candidatesError, setCandidatesError] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const fetchCandidates = useCallback(async () => {
    setLoadingCandidates(true);
    setCandidatesError('');
    try {
      const data = await getCandidates();
      setCandidates(Array.isArray(data) ? data : []);
    } catch {
      setCandidatesError('Unable to load candidates right now.');
    } finally {
      setLoadingCandidates(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getCandidates();
        if (!cancelled) {
          setCandidates(Array.isArray(data) ? data : []);
          setCandidatesError('');
        }
      } catch {
        if (!cancelled) {
          setCandidatesError('Unable to load candidates right now.');
        }
      } finally {
        if (!cancelled) {
          setLoadingCandidates(false);
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const previewCandidates = candidates.slice(0, 4);

  return (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />

    {/* Hero */}
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 py-12 sm:py-20 lg:py-28">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '40px 40px, 60px 60px' }} />
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="relative page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column: Heading, copy, CTAs & stats */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-bold uppercase tracking-widest rounded-full px-5 py-2 mb-7">
              <Sparkles className="w-3.5 h-3.5" />
              Secure · Transparent · Democratic
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Your Vote,<br />
              <span className="text-purple-200">Your Voice.</span>
            </h1>

            <p className="text-purple-100 text-base sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-9 leading-relaxed">
              VoteSecure is a modern, end-to-end secure digital voting platform. Register once,
              verify your identity, and cast your vote — all from any device.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Link
                to="/signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-violet-700 font-bold rounded-2xl hover:bg-violet-50 hover:shadow-2xl hover:scale-105 transition-all duration-200 shadow-xl text-base"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-2xl hover:bg-white/10 hover:border-white/60 transition-all duration-200 text-base backdrop-blur-sm"
              >
                Login to Vote
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 min-[375px]:grid-cols-3 gap-2.5 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl px-3 sm:px-4 py-3 border border-white/20">
                  <div className="text-white font-extrabold text-base sm:text-xl">{stat.value}</div>
                  <div className="text-purple-200 text-[11px] sm:text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Voting illustration */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-full">
              <div className="absolute -inset-4 bg-blue-300/20 rounded-[2rem] blur-2xl" />
              <div className="relative rounded-3xl p-2.5 sm:p-3 bg-white/15 backdrop-blur-md border border-white/25 shadow-2xl shadow-indigo-950/30">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={votingHero}
                    alt="Person casting a secure vote into a ballot box"
                    className="w-full h-auto object-cover rounded-2xl block"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/20 via-transparent to-blue-200/10 pointer-events-none rounded-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Our Candidates */}
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white via-blue-50/35 to-violet-50/50">
      <div className="page-container">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-1.5 mb-4 border border-blue-200/70">
            <Users className="w-3.5 h-3.5" />
            Election Candidates
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-indigo-950 mb-4 tracking-tight">
            Our Candidates
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Meet the candidates participating in this election.
          </p>
        </div>

        {loadingCandidates ? (
          <LoadingSpinner message="Loading candidates…" />
        ) : candidatesError ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl border border-red-100 shadow-sm p-7 text-center">
            <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="w-6 h-6 text-red-500" />
            </div>
            <p className="text-sm text-gray-600 mb-4">{candidatesError}</p>
            <button
              type="button"
              onClick={fetchCandidates}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold rounded-2xl shadow-sm hover:shadow-md transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              Retry
            </button>
          </div>
        ) : previewCandidates.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No candidates registered yet"
            description="Candidates will appear here automatically once added by the election administrator."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {previewCandidates.map((candidate) => (
              <CandidateCard
                key={candidate._id}
                candidate={candidate}
                showVoteButton={false}
                showVoteCount={false}
                onViewProfile={setSelectedCandidate}
              />
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            to="/candidates"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-violet-200/70 hover:shadow-xl hover:scale-105 transition-all duration-200 text-sm sm:text-base"
          >
            View All Candidates
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="relative py-24 bg-gradient-to-b from-violet-50 via-purple-50/40 to-white overflow-hidden">
      <div className="page-container relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-1.5 mb-4 border border-violet-200/60">
            <Star className="w-3.5 h-3.5" />
            Simple Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-indigo-950 mb-4 tracking-tight">How It Works</h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Three simple steps to participate in the democratic process from anywhere.
          </p>
        </div>

        <div className="relative">
          {/* Subtle connector line on desktop */}
          <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-violet-200 via-blue-200 to-purple-200" />

          <div className="grid md:grid-cols-3 gap-7 lg:gap-8 relative">
            {steps.map((step, i) => (
              <div
                key={i}
                className="relative bg-white/95 backdrop-blur-sm rounded-3xl p-8 border border-violet-100 shadow-sm hover:shadow-xl hover:shadow-violet-100/80 hover:-translate-y-1.5 transition-all duration-300 text-center group"
              >
                <span className="absolute top-5 right-6 text-4xl font-black text-violet-100 select-none group-hover:text-violet-200/80 transition-colors">
                  {step.num}
                </span>

                <div className={`relative w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg ${step.shadow} group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                <div className={`text-xs font-bold ${step.text} uppercase tracking-widest mb-3 ${step.light} rounded-full px-3.5 py-1 inline-block`}>
                  Step {i + 1}
                </div>
                <h3 className="text-indigo-950 font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Security features */}
    <section className="py-24 bg-gradient-to-b from-white via-blue-50/30 to-violet-50/40">
      <div className="page-container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-1.5 mb-4 border border-blue-200/70">
            <Shield className="w-3.5 h-3.5" />
            Enterprise Security
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-indigo-950 mb-4 tracking-tight">Built for Security &amp; Transparency</h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Every layer of VoteSecure is designed with your trust in mind.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-7">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row gap-5 p-7 bg-white rounded-3xl border border-violet-100/90 shadow-sm hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 ${f.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                <f.icon className={`w-6 h-6 ${f.iconColor}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-indigo-950 font-bold text-lg">{f.title}</h4>
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${f.tagClass}`}>
                    {f.tag}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA banner */}
    <section className="py-20 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="relative page-container text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-6">🗳️</div>
          <h2 className="text-4xl font-extrabold text-white mb-4">Ready to cast your vote?</h2>
          <p className="text-purple-200 mb-10 text-lg">Join thousands of verified voters on VoteSecure today.</p>
          <Link to="/signup" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-violet-700 font-bold rounded-2xl hover:bg-violet-50 hover:scale-105 transition-all duration-200 shadow-2xl text-lg">
            Register Now <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>

    <Footer />

    <CandidateProfileModal
      candidate={selectedCandidate}
      onClose={() => setSelectedCandidate(null)}
    />
  </div>
  );
};

export default Home;
