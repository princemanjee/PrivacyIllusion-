/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, Lock, Cpu, AlertTriangle, Database, Globe } from 'lucide-react';

// --- PRIVILEGE HIERARCHY DIAGRAM ---
export const PrivilegeHierarchyDiagram: React.FC = () => {
  const rings = [
    { level: 'Ring 3', entity: 'User Space', access: 'Restricted', vulnerability: 'Full visibility from below', color: 'bg-blue-500/20', border: 'border-blue-500' },
    { level: 'Ring 0', entity: 'OS Kernel', access: 'Direct Hardware', vulnerability: 'Subject to OS backdoors', color: 'bg-indigo-500/20', border: 'border-indigo-500' },
    { level: 'Ring -1', entity: 'Hypervisor', access: 'Virtual Machines', vulnerability: 'Firmware-level attacks', color: 'bg-purple-500/20', border: 'border-purple-500' },
    { level: 'Ring -2', entity: 'SMM', access: 'System Mgmt', vulnerability: 'Hidden from OS entirely', color: 'bg-pink-500/20', border: 'border-pink-500' },
    { level: 'Ring -3', entity: 'Intel ME', access: 'Total Autonomous', vulnerability: 'State-mandated backdoor', color: 'bg-red-500/40', border: 'border-red-500' },
  ];

  return (
    <div className="flex flex-col items-center p-8 bg-panopticon-slate rounded-xl border border-panopticon-line my-8 font-mono">
      <h3 className="text-xl mb-6 text-panopticon-accent uppercase tracking-tighter">System Privilege Hierarchy</h3>
      <div className="w-full space-y-4">
        {rings.map((ring, i) => (
          <motion.div 
            key={ring.level}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-4 rounded border-l-4 ${ring.color} ${ring.border} flex flex-col md:flex-row justify-between gap-4`}
          >
            <div className="flex items-center gap-4">
              <span className="text-panopticon-accent font-bold w-20">{ring.level}</span>
              <span className="text-white font-bold">{ring.entity}</span>
            </div>
            <div className="text-xs text-stone-400 flex flex-col justify-center">
              <span className="uppercase text-[10px] tracking-widest text-panopticon-accent opacity-50">Vulnerability</span>
              {ring.vulnerability}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-red-900/20 border border-red-500/30 rounded text-center">
        <p className="text-sm text-red-400 italic">"Privacy claims that do not confront hardware sovereignty are, at best, partial."</p>
      </div>
    </div>
  );
};

// --- SUBVERSION TIMELINE ---
export const SubversionTimeline: React.FC = () => {
  const events = [
    { year: '1993', event: 'Clipper Chip', mechanism: 'Hardware Key Escrow', outcome: 'Pivot to clandestine subversion' },
    { year: '1996', event: 'Export Controls', mechanism: 'Encryption Strength', outcome: 'Limited global strong crypto' },
    { year: '2004', event: 'Dual_EC_DRBG', mechanism: 'Algorithmic Backdoor', outcome: 'Infiltrated NIST standards' },
    { year: '2006', event: 'BULLRUN', mechanism: 'Vulnerability Insertion', outcome: 'Stealth compromise of VPN/TLS' },
    { year: '2013', event: 'Snowden Leaks', mechanism: 'PRISM Disclosure', outcome: 'Revealed state-corporate integration' },
  ];

  return (
    <div className="p-8 bg-panopticon-slate rounded-xl border border-panopticon-line my-8 font-mono overflow-x-auto">
      <h3 className="text-xl mb-8 text-panopticon-accent uppercase tracking-tighter text-center">Cryptographic Subversion Chronology</h3>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-panopticon-line text-panopticon-accent uppercase text-xs">
            <th className="pb-4 px-2">Year</th>
            <th className="pb-4 px-2">Event</th>
            <th className="pb-4 px-2">Mechanism</th>
            <th className="pb-4 px-2">Strategic Outcome</th>
          </tr>
        </thead>
        <tbody>
          {events.map((ev, i) => (
            <tr key={ev.year} className="border-b border-panopticon-line/50 hover:bg-white/5 transition-colors">
              <td className="py-4 px-2 font-bold">{ev.year}</td>
              <td className="py-4 px-2 text-white">{ev.event}</td>
              <td className="py-4 px-2 text-stone-400">{ev.mechanism}</td>
              <td className="py-4 px-2 text-xs italic text-stone-500">{ev.outcome}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// --- VPN FAILURE RECORD ---
export const VPNFailureRecord: React.FC = () => {
  const failures = [
    { provider: 'PureVPN', policy: 'Zero Logs', action: 'Provided IP logs to FBI (2017)' },
    { provider: 'IPVanish', policy: 'Zero Logs', action: 'Handed logs to DHS (2016)' },
    { provider: 'HideMyAss', policy: 'Anonymity', action: 'Logs provided to UK authorities' },
    { provider: 'ProtonMail', policy: 'No IP Logging', action: 'Logged IP for Swiss/French authorities' },
  ];

  return (
    <div className="p-8 bg-panopticon-slate rounded-xl border border-panopticon-line my-8 font-mono">
      <div className="flex items-center gap-3 mb-6">
        <AlertTriangle className="text-panopticon-warning" />
        <h3 className="text-xl text-panopticon-warning uppercase tracking-tighter">The "No-Logs" Failure Record</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {failures.map((f) => (
          <div key={f.provider} className="p-4 bg-black/40 border border-panopticon-line rounded">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white font-bold">{f.provider}</span>
              <span className="text-[10px] px-2 py-0.5 bg-panopticon-warning/20 text-panopticon-warning border border-panopticon-warning/30 rounded uppercase">Marketing: {f.policy}</span>
            </div>
            <p className="text-xs text-stone-500 italic">Reality: {f.action}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[10px] text-stone-600 uppercase tracking-widest text-center">VPNs centralize traffic into identifiable aggregation points.</p>
    </div>
  );
};
