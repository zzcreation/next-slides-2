import { Slideshow } from '../components/Slideshow';

// Dummy data since fetch failed
const dummySlides = [
  {
    slug: 'intro',
    title: 'Claude Code Analysis',
    md: '<p>A deep dive into the architecture and patterns.</p><ul><li>Architecture</li><li>Performance</li><li>Security</li></ul>'
  },
  {
    slug: 'architecture',
    title: 'System Architecture',
    md: '<p>The system is built to scale gracefully with modular components.</p>'
  },
  {
    slug: 'conclusion',
    title: 'Conclusion',
    md: '<p>Built with Next.js App Router, Tailwind CSS, and Framer Motion.</p>'
  }
];

export default function Page() {
  return <Slideshow slides={dummySlides} locale="en" />;
}
