import React, { useState, useEffect } from 'react';
import { SurveillanceHeroScene, HardwareCoreScene } from './components/SurveillanceScene';
import { PrivilegeHierarchyDiagram, SubversionTimeline, VPNFailureRecord } from './components/PanopticonDiagrams';
import { ArrowDown, Menu, X, Eye, Shield, Lock, AlertCircle, Terminal, Globe, Cpu } from 'lucide-react';

const MetricCard = ({ label, value, trend }: { label: string, value: string, trend: string }) => {
  return (
    <div className="flex flex-col p-6 bg-panopticon-slate border border-panopticon-line rounded-lg font-mono">
      <span className="text-[10px] text-panopticon-accent uppercase tracking-widest mb-2">{label}</span>
      <span className="text-3xl font-bold text-white mb-1">{value}</span>
      <span className="text-xs text-stone-500 italic">{trend}</span>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-panopticon-bg text-stone-300 selection:bg-panopticon-accent selection:text-black font-sans">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-panopticon-bg/90 backdrop-blur-md border-b border-panopticon-line py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-panopticon-accent rounded flex items-center justify-center text-black font-mono font-bold text-xl shadow-[0_0_10px_rgba(0,255,65,0.5)]">P</div>
            <span className={`font-mono font-bold text-lg tracking-tighter transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              PANOPTICON <span className="text-panopticon-accent">PARADIGM</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500">
            <a href="#preface" onClick={scrollToSection('preface')} className="hover:text-panopticon-accent transition-colors cursor-pointer">Preface</a>
            <a href="#hardware" onClick={scrollToSection('hardware')} className="hover:text-panopticon-accent transition-colors cursor-pointer">Hardware</a>
            <a href="#subversion" onClick={scrollToSection('subversion')} className="hover:text-panopticon-accent transition-colors cursor-pointer">Subversion</a>
            <a href="#theater" onClick={scrollToSection('theater')} className="hover:text-panopticon-accent transition-colors cursor-pointer">Theater</a>
            <a 
              href="#conclusion" 
              onClick={scrollToSection('conclusion')}
              className="px-5 py-2 border border-panopticon-accent text-panopticon-accent rounded hover:bg-panopticon-accent hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,65,0.2)] cursor-pointer"
            >
              The Glass House
            </a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-panopticon-bg flex flex-col items-center justify-center gap-8 text-xl font-mono animate-fade-in">
            <a href="#preface" onClick={scrollToSection('preface')} className="hover:text-panopticon-accent transition-colors cursor-pointer uppercase">Preface</a>
            <a href="#hardware" onClick={scrollToSection('hardware')} className="hover:text-panopticon-accent transition-colors cursor-pointer uppercase">Hardware</a>
            <a href="#subversion" onClick={scrollToSection('subversion')} className="hover:text-panopticon-accent transition-colors cursor-pointer uppercase">Subversion</a>
            <a href="#theater" onClick={scrollToSection('theater')} className="hover:text-panopticon-accent transition-colors cursor-pointer uppercase">Theater</a>
            <a 
              href="#conclusion" 
              onClick={scrollToSection('conclusion')}
              className="px-6 py-3 border border-panopticon-accent text-panopticon-accent rounded uppercase"
            >
              The Glass House
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden grid-bg">
        <SurveillanceHeroScene />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-6 px-4 py-1 border border-panopticon-warning text-panopticon-warning text-[10px] tracking-[0.3em] uppercase font-bold rounded bg-panopticon-warning/10 backdrop-blur-sm">
            SYSTEM STATUS: TOTAL VISIBILITY
          </div>
          <h1 className="font-serif text-5xl md:text-8xl font-bold leading-tight mb-8 text-white tracking-tighter">
            The Panopticon <br/><span className="italic font-normal text-panopticon-accent">Paradigm</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-stone-400 font-mono leading-relaxed mb-12">
            "Privacy's a Lie and Your Laptop's a Rat." <br/>
            <span className="text-sm opacity-60">— A structural subversion of digital privacy by P.R. Manjee</span>
          </p>
          
          <div className="flex justify-center">
             <a href="#preface" onClick={scrollToSection('preface')} className="group flex flex-col items-center gap-4 text-[10px] font-bold tracking-[0.3em] text-stone-500 hover:text-panopticon-accent transition-colors cursor-pointer">
                <span>INITIALIZE MAPPING</span>
                <div className="p-3 border border-stone-800 rounded-full group-hover:border-panopticon-accent transition-all bg-black/50 group-hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]">
                    <ArrowDown size={18} />
                </div>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Preface */}
        <section id="preface" className="py-32 border-t border-panopticon-line relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Terminal size={400} />
          </div>
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-4">
              <div className="inline-block mb-4 text-[10px] font-bold tracking-[0.3em] text-panopticon-accent uppercase">01. PREFACE</div>
              <h2 className="font-serif text-5xl mb-8 leading-tight text-white italic">The House was Built Without Walls</h2>
              <div className="w-24 h-1 bg-panopticon-accent"></div>
            </div>
            <div className="md:col-span-8 text-lg text-stone-400 leading-relaxed space-y-8 font-light">
              <p>
                <span className="text-6xl float-left mr-4 mt-1 font-serif text-panopticon-accent leading-none">F</span>or most of my professional life, I have argued that digital privacy is not a right under siege but an illusion under management. The comforting story we tell ourselves is that encryption and regulation are locked doors. The record suggests something far starker.
              </p>
              <p className="border-l-2 border-panopticon-line pl-8 italic text-stone-500">
                On January 22, 2026, Microsoft was documented handing BitLocker recovery keys to the FBI. This is not an aberration; it is a contemporary expression of a pattern that runs from the Clipper Chip to PRISM.
              </p>
              <p>
                This paper is an attempt to treat that fact not as a conspiracy theory, but as a system to be mapped. When the architecture is designed to preserve state visibility, your "choice" about privacy is largely ceremonial.
              </p>
            </div>
          </div>
        </section>

        {/* Hardware Sovereignty */}
        <section id="hardware" className="py-32 bg-panopticon-slate border-y border-panopticon-line relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <div className="inline-flex items-center gap-3 px-4 py-1 bg-red-900/20 text-red-500 text-[10px] font-bold tracking-[0.2em] uppercase rounded border border-red-500/30 mb-8">
                            <Cpu size={14}/> 02. HARDWARE SOVEREIGNTY
                        </div>
                        <h2 className="font-serif text-5xl md:text-6xl mb-8 text-white tracking-tighter">The Silicon Core</h2>
                        <p className="text-xl text-stone-400 mb-8 leading-relaxed font-light">
                           Every Intel processor since 2008 contains the <strong>Intel Management Engine (ME)</strong>, a "hidden operating system" operating at <span className="text-panopticon-accent font-mono">Ring -3</span>.
                        </p>
                        <p className="text-lg text-stone-500 mb-8 leading-relaxed">
                            It has autonomous access to system memory, the network stack, and peripherals, functioning independently of the host OS—even when the computer is "off."
                        </p>
                        <div className="p-6 bg-black/40 border-l-4 border-panopticon-warning rounded font-mono text-sm text-panopticon-warning">
                            <AlertCircle className="mb-2" size={20} />
                            "If the CPU itself is compromised, no amount of encryption can prevent capture at the endpoint."
                        </div>
                    </div>
                    <div className="relative aspect-square">
                        <HardwareCoreScene />
                        <div className="absolute inset-0 border border-panopticon-line pointer-events-none rounded-xl"></div>
                    </div>
                </div>
                
                <div className="mt-24">
                    <PrivilegeHierarchyDiagram />
                </div>
            </div>
        </section>

        {/* Cryptographic Subversion */}
        <section id="subversion" className="py-32 bg-panopticon-bg relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <div className="inline-block mb-4 text-[10px] font-bold tracking-[0.3em] text-panopticon-accent uppercase">03. CRYPTOGRAPHIC SUBVERSION</div>
                    <h2 className="font-serif text-5xl md:text-7xl mb-8 text-white tracking-tighter">Algorithmic Corruption</h2>
                    <p className="text-xl text-stone-400 leading-relaxed font-light">
                        State pursuit of access is not a post-9/11 anomaly but a structural feature. Tactics have shifted from overt mandates to clandestine subversion embedded in standards.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="p-8 bg-panopticon-slate border border-panopticon-line rounded-lg">
                        <h4 className="text-panopticon-accent font-mono mb-4 uppercase text-xs tracking-widest">The Clipper Chip</h4>
                        <p className="text-sm text-stone-500 leading-relaxed">The 1993 attempt to institutionalize decryption via hardware key escrow. Public backlash led to a tactical pivot toward secrecy.</p>
                    </div>
                    <div className="p-8 bg-panopticon-slate border border-panopticon-line rounded-lg">
                        <h4 className="text-panopticon-accent font-mono mb-4 uppercase text-xs tracking-widest">BULLRUN</h4>
                        <p className="text-sm text-stone-500 leading-relaxed">A classified initiative to operationalize cryptographic defeat through computer network exploitation and weakened standards.</p>
                    </div>
                    <div className="p-8 bg-panopticon-slate border border-panopticon-line rounded-lg">
                        <h4 className="text-panopticon-accent font-mono mb-4 uppercase text-xs tracking-widest">Dual_EC_DRBG</h4>
                        <p className="text-sm text-stone-500 leading-relaxed">A NIST-standardized algorithm containing a "rather obvious" kleptographic backdoor, paid for by a secret $10M deal with RSA Security.</p>
                    </div>
                </div>

                <SubversionTimeline />
            </div>
        </section>

        {/* Perception Management */}
        <section id="theater" className="py-32 bg-panopticon-slate border-y border-panopticon-line">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="grid grid-cols-2 gap-4">
                            <MetricCard label="Section 702 Compliance" value="98%" trend="Per FBI Query Standard" />
                            <MetricCard label="PRISM Traffic" value="91%" trend="Of all acquired internet comms" />
                            <MetricCard label="Skype Request Growth" value="+248%" trend="Year-over-year (2012)" />
                            <MetricCard label="NSL Abuse Rate" value="22%" trend="In examined warrantless searches" />
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-3 px-4 py-1 bg-panopticon-accent/10 text-panopticon-accent text-[10px] font-bold tracking-[0.2em] uppercase rounded border border-panopticon-accent/30 mb-8">
                            <Eye size={14}/> 04. PERCEPTION MANAGEMENT
                        </div>
                        <h2 className="font-serif text-5xl md:text-6xl mb-8 text-white tracking-tighter italic">The Theater of "Going Dark"</h2>
                        <p className="text-xl text-stone-400 mb-8 leading-relaxed font-light">
                            The durability of surveillance depends on staged conflict. Staged impotence achieves political objectives: validating tech brands as "defenders" while they remain integrated with state access.
                        </p>
                        <p className="text-lg text-stone-500 leading-relaxed">
                            The Apple vs FBI dispute (2015) read as juridical theater: a public struggle that manufactured legitimacy while preserving the public belief that encryption is formidable.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Controlled Dissidence */}
        <section className="py-32 bg-panopticon-bg">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <div className="inline-block mb-4 text-[10px] font-bold tracking-[0.3em] text-panopticon-warning uppercase">05. CONTROLLED DISSIDENCE</div>
                    <h2 className="font-serif text-5xl md:text-7xl mb-8 text-white tracking-tighter">The Tor Paradox</h2>
                    <p className="text-xl text-stone-400 leading-relaxed font-light">
                        A mature surveillance ecosystem does not merely suppress resistance. It funds, shapes, and steers it.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div className="p-10 bg-panopticon-slate border border-panopticon-line rounded-xl">
                        <h3 className="text-2xl text-white font-serif mb-6 italic">State-Sponsored Anonymity</h3>
                        <p className="text-stone-400 mb-6 leading-relaxed">
                            Tor's origins reflect state strategy. Onion routing was developed at the U.S. Naval Research Laboratory. Its original purpose: to protect U.S. intelligence communications.
                        </p>
                        <p className="text-stone-500 text-sm italic">
                            "Anonymity loves company." By promoting Tor, the U.S. government cultivated a global infrastructure that provides concealment for its own operations.
                        </p>
                        <div className="mt-8 pt-8 border-t border-panopticon-line">
                            <div className="flex justify-between items-center text-xs font-mono">
                                <span className="text-stone-500">U.S. State Dept Funding (2024)</span>
                                <span className="text-panopticon-accent">35% ($2.6M)</span>
                            </div>
                        </div>
                    </div>
                    
                    <VPNFailureRecord />
                </div>
            </div>
        </section>

        {/* Conclusion */}
        <section id="conclusion" className="py-40 bg-panopticon-slate border-t border-panopticon-line relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20"></div>
            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="max-w-4xl mx-auto">
                    <h2 className="font-serif text-6xl md:text-8xl mb-12 text-white tracking-tighter italic">Managed Privacy in the Glass House</h2>
                    <p className="text-2xl text-panopticon-accent font-mono mb-12 leading-relaxed tracking-tighter">
                        "Access is the baseline, privacy the carve-out, granted conditionally and withdrawn quietly."
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mb-20">
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <Shield className="text-panopticon-accent shrink-0" />
                                <p className="text-stone-400 text-sm">Reform efforts focused solely on backdoors will remain inadequate if the underlying architecture is unchanged.</p>
                            </div>
                            <div className="flex gap-4">
                                <Globe className="text-panopticon-accent shrink-0" />
                                <p className="text-stone-400 text-sm">Meaningful privacy requires open and verifiable hardware and resilient cryptographic standard-setting.</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <Lock className="text-panopticon-accent shrink-0" />
                                <p className="text-stone-400 text-sm">We are not living in a fortress under siege. We are living in an instrumented environment.</p>
                            </div>
                            <div className="flex gap-4">
                                <Eye className="text-panopticon-accent shrink-0" />
                                <p className="text-stone-400 text-sm">The question is no longer how to lock the door, but whether we are willing to rebuild the house.</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="inline-block p-1 border border-panopticon-accent rounded">
                        <button 
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="px-12 py-4 bg-panopticon-accent text-black font-bold uppercase tracking-[0.4em] hover:bg-white transition-all"
                        >
                            RESTART MAPPING
                        </button>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="bg-black text-stone-600 py-20 border-t border-panopticon-line">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-center md:text-left">
                <div className="text-white font-mono font-bold text-2xl mb-4 tracking-tighter">THE PANOPTICON <span className="text-panopticon-accent">PARADIGM</span></div>
                <p className="text-xs max-w-md leading-relaxed uppercase tracking-widest opacity-50">
                    A structural mapping of digital subversion and the managed illusion of privacy.
                </p>
            </div>
            <div className="flex gap-8 text-[10px] font-bold tracking-widest uppercase">
                <span className="text-panopticon-accent">P.R. MANJEE</span>
                <span>© 2026</span>
                <span className="text-panopticon-warning">CLASSIFIED DATA</span>
            </div>
        </div>
        <div className="text-center mt-20 text-[8px] uppercase tracking-[0.5em] opacity-20">
            Once you see the glass, you can at least decide how you will live inside it.
        </div>
      </footer>
    </div>
  );
};

export default App;
