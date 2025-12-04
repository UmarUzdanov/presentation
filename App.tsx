import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { 
  Users, Cpu, FileText, MessageSquare, AlertTriangle, 
  Wand2, TrendingUp, CloudUpload, ClipboardCheck, Link as LinkIcon,
  ArrowRight, ArrowDown, Terminal, Play, Settings, CheckCircle2,
  PieChart, Layout, Activity, Zap
} from 'lucide-react';
import { Section, Card, Badge, List, Highlight } from './components/UI';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#05080d] text-slate-200 selection:bg-sky-500/30 selection:text-sky-100 overflow-x-hidden">
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-sky-500 z-50 origin-left shadow-[0_0_10px_rgba(56,189,248,0.5)]"
        style={{ scaleX }}
      />

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-sky-900/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[120px]" />
      </div>

      <div className="relative z-10">

        {/* HERO SLIDE */}
        <Section className="min-h-[90vh] flex flex-col justify-center">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">
                  Genesis Care Platform Migration
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
                  AI‑Powered<br />Documentation Tool
                </h1>
                <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
                  An intelligent documentation assistant powered by <Highlight>Cursor AI</Highlight> that helps 
                  cross-functional teams create, manage, and publish feature specifications — <strong className="text-white">without writing code</strong>.
                </p>
                
                <div className="flex flex-wrap gap-3 mb-10">
                  <Badge icon={<Users size={14} />} label="BA / PM / QA / Dev" />
                  <Badge icon={<Cpu size={14} />} label="AI-Driven Automation" />
                  <Badge icon={<FileText size={14} />} label="Confluence & Jira Sync" />
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <Card className="border-sky-500/30 bg-sky-950/10 backdrop-blur-sm" delay={0.3}>
                <div className="flex items-center gap-2 mb-4 text-sky-400 text-xs font-bold uppercase tracking-wider">
                  <Zap size={16} className="fill-current" />
                  Executive Snapshot
                </div>
                <p className="text-lg mb-6">
                  Transform <Highlight>4–6 hours</Highlight> of manual work into <Highlight>15–20 minutes</Highlight> of AI-guided conversation.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="text-4xl font-bold text-white mb-1">90%</div>
                    <div className="text-xs uppercase text-slate-500 font-bold tracking-wider">Time Saved</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-white mb-1">0</div>
                    <div className="text-xs uppercase text-slate-500 font-bold tracking-wider">Lines of Code</div>
                  </div>
                </div>
                <div className="text-sm text-slate-400 border-t border-slate-800 pt-4">
                  Outcome: Faster delivery, consistent quality, end-to-end traceability across <span className="text-slate-200 font-semibold">BA → Spec → Confluence → Jira → QA</span>.
                </div>
              </Card>
            </div>
          </div>
        </Section>

        {/* EXECUTIVE SUMMARY */}
        <Section title="From Manual to Automated" subtitle="Executive Summary">
          <div className="grid md:grid-cols-3 gap-6">
            <Card title="The Problem" icon={<AlertTriangle className="text-red-400" />} delay={0.1}>
              <List items={[
                "Specs take hours to write & maintain",
                "Inconsistent formats & missing edge cases",
                "Artifacts fall out of sync",
                "Reliance on specialists for updates"
              ]} />
            </Card>
            <Card title="The Solution" icon={<Wand2 className="text-sky-400" />} delay={0.2}>
               <List items={[
                "Cursor AI-driven assistant in IDE",
                "Template-based generation",
                "Automated publishing to Jira/Confluence",
                "Natural language: You say → AI does"
              ]} />
            </Card>
            <Card title="The Value" icon={<TrendingUp className="text-emerald-400" />} delay={0.3}>
               <List items={[
                "Reduce 4-6 hours to 15 mins",
                "Standardized WCAG-aware specs",
                "Full traceability",
                "Democratized contribution"
              ]} />
            </Card>
          </div>
        </Section>

        {/* CAPABILITIES */}
        <Section title="Core Capabilities" subtitle="Overview">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card title="AI Specifications" icon={<FileText size={20} />} delay={0.1}>
              Create full feature specs from simple BA requests, extracting details from Figma and legacy URLs.
            </Card>
            <Card title="Auto Publishing" icon={<CloudUpload size={20} />} delay={0.2}>
              Push specs to Confluence with correct formatting and create fully linked Jira User Stories.
            </Card>
            <Card title="QA Gen" icon={<ClipboardCheck size={20} />} delay={0.3}>
              Generate comprehensive QA checklists respecting Jira's item limits, linked back to stories.
            </Card>
            <Card title="Traceability" icon={<LinkIcon size={20} />} delay={0.4}>
              Track versions, publication history, and maintain bi-directional sync IDs in metadata.
            </Card>
          </div>
        </Section>

        {/* DEEP DIVE GRID */}
        <Section title="From Conversation to Delivery" subtitle="Key Features">
          <div className="grid md:grid-cols-2 gap-8">
            <Card title="1. Conversational Interface" icon={<MessageSquare />}>
              <p className="mb-4">Work in natural language — no commands, scripts, or APIs.</p>
              <List items={[
                'Use Cursor Chat: "Create spec for Hero Banner"',
                'AI reads templates & URLs',
                'AI executes technical steps automatically'
              ]} />
            </Card>
            <Card title="2. Template-Based Docs" icon={<Layout />}>
              <p className="mb-4">Enforce consistent, high-quality output.</p>
              <List items={[
                'BA Request Template: Simple input',
                'Spec Template: Stories, ACs, Accessibility',
                'Jira Template: Professional ADF formatting'
              ]} />
            </Card>
            <Card title="3. Multi-Platform Integration" icon={<Activity />}>
              <List items={[
                'Confluence: Auto page creation & versioning',
                'Jira: Epic linking & state sync',
                'Figma: Auto-extracted design details'
              ]} />
            </Card>
            <Card title="4. Smart Automation" icon={<Cpu />}>
              <List items={[
                'Analyze story complexity for splitting',
                'Map 1:1 or grouped stories',
                'Generate optimal QA checklists'
              ]} />
            </Card>
          </div>
        </Section>

        {/* WORKFLOW DIAGRAM */}
        <Section title="End-to-End Workflow" subtitle="Process">
          <div className="relative p-8 rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden">
             {/* Background Grid */}
             <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
             
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
               {/* Nodes */}
               {[
                 { title: "Input", desc: "BA Request Template", icon: <Terminal size={20} /> },
                 { title: "Generation", desc: "AI Spec Creation", icon: <Cpu size={20} /> },
                 { title: "Publishing", desc: "Confluence + Jira", icon: <CloudUpload size={20} /> },
                 { title: "QA", desc: "Checklist Gen", icon: <CheckCircle2 size={20} /> }
               ].map((step, i, arr) => (
                 <React.Fragment key={i}>
                   <div className="flex flex-col items-center text-center max-w-[200px]">
                     <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400 mb-3 shadow-lg">
                       {step.icon}
                     </div>
                     <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{step.title}</div>
                     <div className="text-sm text-slate-300 font-medium">{step.desc}</div>
                   </div>
                   {i !== arr.length - 1 && (
                     <div className="text-slate-600">
                       <ArrowRight className="hidden md:block" />
                       <ArrowDown className="md:hidden" />
                     </div>
                   )}
                 </React.Fragment>
               ))}
             </div>
             <div className="mt-8 pt-6 border-t border-slate-800 text-center text-sm text-slate-400">
               Single flow: <strong className="text-white">Open Cursor IDE → Fill Template → "Create spec" → "Publish"</strong>
             </div>
          </div>
        </Section>

        {/* CHAT SIMULATION */}
        <Section title="You Say → AI Does" subtitle="Experience">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Terminal size={20} className="text-sky-400" /> Creation
              </h3>
              <div className="bg-slate-900 rounded-lg border border-slate-800 p-4 font-mono text-sm space-y-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-700 flex-shrink-0" />
                  <div className="text-slate-300">
                    <span className="text-sky-400 font-bold block mb-1">User</span>
                    Create specification for <span className="text-white bg-slate-800 px-1 rounded">Hero Banner</span> based on this BA request...
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-sky-900 flex-shrink-0 flex items-center justify-center text-[10px] text-sky-300">AI</div>
                  <div className="text-slate-400">
                    <span className="text-sky-400 font-bold block mb-1">Cursor</span>
                    Reading BA request... <br/>
                    Analyzing Figma structure... <br/>
                    <span className="text-emerald-400">✓ Specification generated.</span> Includes 3 User Stories and Accessibility criteria.
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <CloudUpload size={20} className="text-sky-400" /> Publishing
              </h3>
               <div className="bg-slate-900 rounded-lg border border-slate-800 p-4 font-mono text-sm space-y-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-700 flex-shrink-0" />
                  <div className="text-slate-300">
                    <span className="text-sky-400 font-bold block mb-1">User</span>
                    Publish to Confluence and create Jira Story.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-sky-900 flex-shrink-0 flex items-center justify-center text-[10px] text-sky-300">AI</div>
                  <div className="text-slate-400">
                    <span className="text-sky-400 font-bold block mb-1">Cursor</span>
                    Creating Page "Hero Banner"... <span className="text-emerald-400">Done (ID: 9942)</span><br/>
                    Creating Story in IQI project... <span className="text-emerald-400">Done (IQI-240)</span><br/>
                    Links synced in local metadata.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* STAKEHOLDERS */}
        <Section title="Who Benefits" subtitle="Impact">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card title="Business Analysts" icon={<Users className="text-purple-400"/>}>
              <div className="mb-2 text-sm text-slate-400">From manual specs to AI-detail.</div>
              <div className="text-xs font-mono text-emerald-400 border border-emerald-400/20 bg-emerald-400/10 p-2 rounded">
                Save 2-3 hours/component
              </div>
            </Card>
            <Card title="Product Managers" icon={<PieChart className="text-amber-400"/>}>
               <div className="mb-2 text-sm text-slate-400">From scattered tickets to aligned backlog.</div>
              <div className="text-xs font-mono text-emerald-400 border border-emerald-400/20 bg-emerald-400/10 p-2 rounded">
                Save 1 hour/story
              </div>
            </Card>
            <Card title="QA Engineers" icon={<CheckCircle2 className="text-rose-400"/>}>
               <div className="mb-2 text-sm text-slate-400">From ad-hoc tests to full coverage.</div>
              <div className="text-xs font-mono text-emerald-400 border border-emerald-400/20 bg-emerald-400/10 p-2 rounded">
                Gen checklist in 10s
              </div>
            </Card>
            <Card title="Leadership" icon={<TrendingUp className="text-blue-400"/>}>
               <div className="mb-2 text-sm text-slate-400">From fragmentation to single source of truth.</div>
              <div className="text-xs font-mono text-emerald-400 border border-emerald-400/20 bg-emerald-400/10 p-2 rounded">
                Total Auditability
              </div>
            </Card>
          </div>
        </Section>

        {/* QUICK START */}
        <Section title="Getting Started" subtitle="Implementation">
          <div className="grid md:grid-cols-2 gap-8">
            <Card title="5-Minute Quick Start" icon={<Play />}>
               <ol className="list-decimal list-inside space-y-3 text-slate-400 text-sm">
                 <li>Open project in <strong>Cursor IDE</strong>.</li>
                 <li>Open Chat (Cmd+L).</li>
                 <li>Fill <code className="bg-slate-800 px-1 rounded text-sky-300">ba-request-template.md</code>.</li>
                 <li>Ask: "Create specification for [Component]".</li>
                 <li>Ask: "Publish to Confluence and Jira".</li>
               </ol>
            </Card>
            <Card title="One-Time Setup" icon={<Settings />}>
               <ol className="list-decimal list-inside space-y-3 text-slate-400 text-sm">
                 <li>Install Python 3.8+ (AI can help).</li>
                 <li>Install dependencies via <code className="bg-slate-800 px-1 rounded text-sky-300">requirements.txt</code>.</li>
                 <li>Set Atlassian API Token in <code className="bg-slate-800 px-1 rounded text-sky-300">.env</code>.</li>
                 <li>Configure defaults in <code className="bg-slate-800 px-1 rounded text-sky-300">conf/*.yml</code>.</li>
               </ol>
            </Card>
          </div>
        </Section>

        {/* CONCLUSION */}
        <Section className="pb-32">
          <div className="bg-gradient-to-r from-sky-900/20 to-blue-900/20 border border-sky-500/20 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
             <div className="relative z-10">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">From Burden to Strategic Advantage</h2>
               <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-8">
                 The AI-Powered Documentation Tool converts a traditionally slow, error-prone process into a fast, consistent, and fully traceable workflow.
               </p>
               <div className="inline-block bg-slate-900/50 backdrop-blur border border-slate-700 rounded-full px-6 py-3 text-sky-300 font-medium">
                 Talk to AI in plain English. Let it handle the complexity.
               </div>
             </div>
          </div>
          <div className="text-center mt-12 text-slate-600 text-sm">
            Maintained by Genesis Care QA Team | Last Updated: 2025-11-28
          </div>
        </Section>

      </div>
    </div>
  );
};

export default App;
