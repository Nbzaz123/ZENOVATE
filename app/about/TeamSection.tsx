'use client';

import { teamMembers } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/animations/ScrollReveal';

const avatarColors = [
  'from-blue-500 to-indigo-600',
  'from-violet-500 to-purple-600',
  'from-cyan-500 to-blue-600',
  'from-indigo-500 to-blue-700',
];

export default function TeamSection() {
  return (
    <section className="py-24 bg-white">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="OUR TEAM"
            title="The Minds Behind Zenovate"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {teamMembers.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center">
                {/* Avatar placeholder */}
                <div
                  className={`w-28 h-28 rounded-full bg-gradient-to-br ${
                    avatarColors[i % avatarColors.length]
                  } flex items-center justify-center mb-5 shadow-lg`}
                >
                  <span className="text-white text-2xl font-bold">
                    {member.initial}
                  </span>
                </div>
                <h3 className="font-semibold text-navy text-lg">
                  {member.name}
                </h3>
                <p className="text-gray text-sm mt-1">{member.role}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
