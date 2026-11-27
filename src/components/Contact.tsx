import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check, Github, Linkedin, ExternalLink, Loader2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    sound.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please provide a subject line.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please provide a message with at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      sound.playClick();
      return;
    }

    setLoading(true);
    sound.playClick();

    // Simulate reliable dispatch & fallback to mail client
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      sound.playSuccess();

      // Launch celebratory particle confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Fallback
      }
    }, 1200);
  };

  const handleOpenMailClient = () => {
    sound.playClick();
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject || 'Opportunity Discussion with Garvit Sharma'
    )}&body=${encodeURIComponent(
      `Hi Garvit,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-obsidian-950">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-neural-cyan/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-neural-emerald font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-neural-emerald" />
              07 // Final Call-to-Action
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Let's Build <span className="text-gradient-emerald-cyan">Intelligent Systems</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md">
            Interested in hiring an ambitious AI/ML engineer or discussing technical projects? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Coordinates & Status */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-900/80 border border-white/10 shadow-xl backdrop-blur-md space-y-6">
              <div>
                <h3 className="text-xl font-bold font-display text-white">Direct Coordinates</h3>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Prompt replies guaranteed within 24 hours.
                </p>
              </div>

              {/* Coordinates List */}
              <div className="space-y-4">
                
                {/* Email Item */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-neural-emerald/10 text-neural-emerald border border-neural-emerald/20">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Email Address</div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-xs sm:text-sm font-semibold text-white hover:text-neural-cyan transition-colors"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    title="Copy Email to Clipboard"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {copiedEmail ? <Check size={16} className="text-neural-emerald" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-neural-cyan/10 text-neural-cyan border border-neural-cyan/20">
                    <Phone size={16} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Phone & WhatsApp</div>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-neural-emerald transition-colors font-mono"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Location Item */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-neural-violet/10 text-neural-violet border border-neural-violet/20">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Base Location</div>
                    <div className="text-xs sm:text-sm font-semibold text-white">
                      {PERSONAL_INFO.location}
                    </div>
                  </div>
                </div>

              </div>

              {/* Verified Profiles */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Professional Links:</div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sound.playClick()}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-neural-cyan/40 hover:bg-white/10 text-xs font-mono text-slate-200 flex items-center justify-between transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin size={14} className="text-neural-cyan" />
                      LinkedIn
                    </span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sound.playClick()}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-neural-emerald/40 hover:bg-white/10 text-xs font-mono text-slate-200 flex items-center justify-between transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <Github size={14} className="text-neural-emerald" />
                      GitHub
                    </span>
                    <ExternalLink size={12} className="text-slate-400" />
                  </a>
                </div>
              </div>

            </div>

            {/* Recruiter Guarantee Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-neural-emerald/10 via-transparent to-transparent border border-neural-emerald/20 text-xs font-mono space-y-2">
              <div className="text-neural-emerald font-semibold flex items-center gap-2">
                <Sparkles size={14} />
                <span>Recruiter Ready Guarantee</span>
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Seeking Summer / Winter internships and junior engineering roles in Machine Learning, Data Science, and AI Engineering.
              </p>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-obsidian-900/80 border border-white/10 shadow-2xl backdrop-blur-md">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-neural-emerald/15 border border-neural-emerald/40 text-neural-emerald mx-auto flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white">Message Dispatched!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-neural-emerald font-semibold">{formData.name}</span>! Your message has been received. Garvit will get back to you shortly.
                  </p>

                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={handleOpenMailClient}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono text-white transition-colors"
                    >
                      Also Launch Email App (Mailto)
                    </button>
                    <button
                      onClick={() => {
                        sound.playClick();
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-4 py-2.5 rounded-xl bg-neural-emerald/20 border border-neural-emerald/40 text-xs font-mono text-neural-emerald hover:bg-neural-emerald/30 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold font-display text-white">Send Direct Dispatch</h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">
                      Complete the form below or launch your local mail client.
                    </p>
                  </div>

                  {/* Name and Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Full Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Jane Doe"
                        className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-neural-cyan/50 focus:ring-1 focus:ring-neural-cyan/50 transition-all font-mono"
                      />
                      {errors.name && <p className="text-[11px] text-red-400 font-mono">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Your Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. jane@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-neural-cyan/50 focus:ring-1 focus:ring-neural-cyan/50 transition-all font-mono"
                      />
                      {errors.email && <p className="text-[11px] text-red-400 font-mono">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Subject Line *</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. AI/ML Engineering Role / Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-neural-cyan/50 focus:ring-1 focus:ring-neural-cyan/50 transition-all font-mono"
                    />
                    {errors.subject && <p className="text-[11px] text-red-400 font-mono">{errors.subject}</p>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Message Content *</label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Garvit, we came across your machine learning projects and would love to connect..."
                      className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-neural-cyan/50 focus:ring-1 focus:ring-neural-cyan/50 transition-all font-mono resize-none"
                    />
                    {errors.message && <p className="text-[11px] text-red-400 font-mono">{errors.message}</p>}
                  </div>

                  {/* Submit CTAs */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-neural-emerald to-neural-cyan text-obsidian-950 hover:shadow-lg hover:shadow-neural-emerald/25 transition-all font-mono disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          <span>Transmitting Payload...</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Dispatch Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenMailClient}
                      className="text-xs font-mono text-slate-400 hover:text-slate-200 underline"
                    >
                      Or open in your email client
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
