import { MotionConfig, motion } from 'framer-motion'
import HeroSection from './components/HeroSection'
import TrustBar from './components/TrustBar'
import PortfolioSection from './components/PortfolioSection'
import ExperienceSection from './components/ExperienceSection'
import ServicesSection from './components/ServicesSection'
import TestimonialsSection from './components/TestimonialsSection'
import ReelSection from './components/ReelSection'
import BookingSection from './components/BookingSection'
import corporate01 from './assets/corporate/corporate-01.jpg'
import corporate02 from './assets/corporate/corporate-02.jpg'
import corporate03 from './assets/corporate/corporate-03.jpg'
import corporate04 from './assets/corporate/corporate-04.jpg'
import corporate05 from './assets/corporate/corporate-05.jpg'
import corporate06 from './assets/corporate/corporate-06.jpg'
import corporate07 from './assets/corporate/corporate-07.jpg'
import celebration01 from './assets/celebrations/celebration-01.jpg'
import celebration02 from './assets/celebrations/celebration-02.jpg'
import celebration03 from './assets/celebrations/celebration-03.jpg'
import celebration04 from './assets/celebrations/celebration-04.jpg'
import celebration05 from './assets/celebrations/celebration-05.jpg'
import family01 from './assets/family/family-01.jpg'
import family02 from './assets/family/family-02.jpg'
import family03 from './assets/family/family-03.jpg'
import family04 from './assets/family/family-04.jpg'
import family05 from './assets/family/family-05.jpg'
import Footer from './components/Footer'
import motherhood01 from './assets/motherhood/motherhood-01.jpg'
import motherhood02 from './assets/motherhood/motherhood-02.jpg'
import motherhood03 from './assets/motherhood/motherhood-03.jpg'
import motherhood04 from './assets/motherhood/motherhood-04.jpg'
import motherhood05 from './assets/motherhood/motherhood-05.jpg'
import portrait01 from './assets/portraits/portrait-01.jpg'
import portrait02 from './assets/portraits/portrait-02.jpg'
import portrait03 from './assets/portraits/portrait-03.jpg'
import portrait04 from './assets/portraits/portrait-04.jpg'
import portrait05 from './assets/portraits/portrait-05.jpg'
import portrait06 from './assets/portraits/portrait-06.jpg'
import wedding01 from './assets/weddings/wedding-01.jpg'
import wedding02 from './assets/weddings/wedding-02.jpg'
import wedding03 from './assets/weddings/wedding-03.jpg'
import wedding04 from './assets/weddings/wedding-04.jpg'
import wedding05 from './assets/weddings/wedding-05.jpg'
import wedding06 from './assets/weddings/wedding-06.jpg'
import wedding07 from './assets/weddings/wedding-07.jpg'
import { easing, useMotionPreferences } from './motion/motionConfig'
import { stagger } from './motion/variants'

const portfolioItems = [
  { id: 'wed-1', category: 'Weddings', title: 'Ceremony Light', caption: 'A groom portrait captured indoors with tailored detail, calm light, and a polished wedding finish.', image: wedding01 },
  { id: 'wed-2', category: 'Weddings', title: 'Grand Entrance', caption: 'A stylish entrance frame with movement, celebration, and formal wedding detail.', image: wedding02 },
  { id: 'wed-3', category: 'Weddings', title: 'Golden Hour Couple', caption: 'A styled detail image featuring the wedding rings, soft florals, and elegant tabletop composition.', image: wedding03 },
  { id: 'wed-4', category: 'Weddings', title: 'Reception Atmosphere', caption: 'A reception scene with guests, decor, and the energy of the celebration.', image: wedding04 },
  { id: 'wed-5', category: 'Weddings', title: 'Champagne Exit', caption: 'A lively wedding moment with movement, smiles, and a strong sense of occasion.', image: wedding05 },
  { id: 'wed-6', category: 'Weddings', title: 'First Dance Glow', caption: 'A close bridal portrait with elegant styling, soft light, and refined wedding detail.', image: wedding06 },
  { id: 'wed-7', category: 'Weddings', title: 'Bridal Details', caption: 'An intimate couple portrait at golden hour with warm light and quiet connection.', image: wedding07 },

  { id: 'por-1', category: 'Portraits', title: 'Luxury Studio Portrait', caption: 'A polished portrait with confident posing, clean styling, and a premium studio feel.', image: portrait01 },
  { id: 'por-2', category: 'Portraits', title: 'Editorial Beauty', caption: 'A beauty-led portrait with close framing, refined makeup, and editorial lighting.', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80' },
  { id: 'por-3', category: 'Portraits', title: 'Graduation Portrait', caption: 'A milestone portrait that feels proud, celebratory, and camera-ready.', image: portrait02 },
  { id: 'por-4', category: 'Portraits', title: 'Family Editorial', caption: 'A portrait with natural direction and a composed, story-driven feel.', image: portrait03 },
  { id: 'por-5', category: 'Portraits', title: 'Black Tie Profile', caption: 'A formal portrait with strong styling, sharp posture, and a dressed-up finish.', image: portrait04 },
  { id: 'por-6', category: 'Portraits', title: 'Window Light Series', caption: 'A softer portrait shaped by natural light and gentle facial detail.', image: portrait05 },
  { id: 'por-7', category: 'Portraits', title: 'Monochrome Study', caption: 'A dramatic portrait image with contrast, mood, and a classic editorial tone.', image: portrait06 },

  { id: 'cel-1', category: 'Celebrations', title: 'Birthday Install', caption: 'A festive scene built around decor, color, and the setup of the celebration.', image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80' },
  { id: 'cel-2', category: 'Celebrations', title: 'Graduation Toast', caption: 'A cheerful celebration portrait framed by balloons and confetti with a bright party feel.', image: celebration01 },
  { id: 'cel-3', category: 'Celebrations', title: 'Dance Floor Motion', caption: 'An active event image filled with movement, excitement, and party atmosphere.', image: celebration02 },
  { id: 'cel-4', category: 'Celebrations', title: 'Garden Family Moment', caption: 'A relaxed outdoor celebration portrait with warmth and togetherness.', image: celebration03 },
  { id: 'cel-5', category: 'Celebrations', title: 'Afterparty Glow', caption: 'A lively evening scene with expressive lighting and post-event energy.', image: celebration04 },
  { id: 'cel-6', category: 'Celebrations', title: 'Toast & Candids', caption: 'Candid celebration coverage focused on reactions, speeches, and shared emotion.', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80' },
  { id: 'cel-7', category: 'Celebrations', title: 'Balloon Install', caption: 'A bold decor image where balloons and color styling lead the frame.', image: celebration05 },

  { id: 'cor-1', category: 'Corporate', title: 'Executive Keynote', caption: 'A professional event image focused on the speaker, stage presence, and audience attention.', image: corporate01 },
  { id: 'cor-2', category: 'Corporate', title: 'Conference Networking', caption: 'A business event frame centered on conversation, connection, and interaction.', image: corporate02 },
  { id: 'cor-3', category: 'Corporate', title: 'Panel Discussion', caption: 'A clean conference image capturing speakers, discussion flow, and event context.', image: corporate03 },
  { id: 'cor-4', category: 'Corporate', title: 'Team Portraits', caption: 'A conference check-in moment showing guest badges, welcome signage, and event arrival energy.', image: corporate04 },
  { id: 'cor-5', category: 'Corporate', title: 'Brand Launch Evening', caption: 'An evening brand event scene with atmosphere, lighting, and campaign energy.', image: corporate05 },
  { id: 'cor-6', category: 'Corporate', title: 'Executive Portrait Bay', caption: 'A formal executive portrait with clean framing and a professional finish.', image: corporate06 },
  { id: 'cor-7', category: 'Corporate', title: 'Summit Atmosphere', caption: 'A wide corporate event view showing scale, venue energy, and audience presence.', image: corporate07 },

  { id: 'mom-1', category: 'Motherhood', title: 'Maternity Golden Hour', caption: 'A warm maternity portrait shaped by soft light and calm emotion.', image: motherhood01 },
  { id: 'mom-2', category: 'Motherhood', title: 'Studio Maternity Editorial', caption: 'A composed maternity image with controlled styling and a studio look.', image: motherhood02 },
  { id: 'mom-3', category: 'Motherhood', title: 'Newborn Quiet Moments', caption: 'A dramatic maternity portrait with flowing fabric, sculpted styling, and a refined studio mood.', image: motherhood03 },
  { id: 'mom-4', category: 'Motherhood', title: 'At-Home Mother & Child', caption: 'A lifestyle motherhood image with natural interaction in a lived-in setting.', image: motherhood04 },
  { id: 'mom-5', category: 'Motherhood', title: 'Bloom Portrait Session', caption: 'A feminine maternity portrait with movement, styling, and a gentle mood.', image: motherhood05 },

  { id: 'fam-1', category: 'Family Legacy', title: 'Three-Generation Portrait', caption: 'A family portrait that highlights generations, closeness, and timeless presentation.', image: family01 },
  { id: 'fam-2', category: 'Family Legacy', title: 'Sunday Home Gathering', caption: 'A classic family portrait with soft neutral styling and a warm, studio-like finish.', image: family02 },
  { id: 'fam-3', category: 'Family Legacy', title: 'Garden Legacy Session', caption: 'An outdoor family portrait with soft greenery, calm posing, and connection.', image: family03 },
  { id: 'fam-4', category: 'Family Legacy', title: 'Holiday Family Evening', caption: 'A warm family image with an intimate evening feel and storytelling detail.', image: family04 },
  { id: 'fam-5', category: 'Family Legacy', title: 'Generational Black Tie', caption: 'A dressed-up family portrait with formal styling and a legacy-focused mood.', image: family05 },
]

const serviceItems = [
  { title: 'Wedding Editorial Coverage', copy: 'Full-day storytelling with assistant coverage, filmic color grading, and curated highlights.', image: wedding03 },
  { title: 'Luxury Portrait Sessions', copy: 'Studio or on-location portraiture with wardrobe direction and premium retouching.', image: portrait04 },
  { title: 'Celebration Documentation', copy: 'Birthdays, anniversaries, and private events captured with cinematic pacing.', image: celebration02 },
  { title: 'Corporate Event Coverage', copy: 'Conference, summit, and gala production-ready imagery for web, PR, and brand.', image: corporate01 },
  { title: 'Family Legacy Sessions', copy: 'Elegant family photography crafted to feel natural, intimate, and archival-worthy.', image: family02 },
]

const testimonials = [
  { name: 'Sarah & Michael', role: 'Wedding Session', quote: 'Every frame felt cinematic and deeply personal. The direction was calm and effortless, and the gallery felt exactly like us.' },
  { name: 'Avery J.', role: 'Graduation Portraits', quote: 'The portraits felt editorial but still natural. Turnaround was quick, and each image looked polished without feeling overdone.' },
  { name: 'Daniel K.', role: 'Brand Event Coverage', quote: 'Key moments and atmosphere were captured with precision. Delivery was organized, and the final selects were ready to use right away.' },
]

function App() {
  const { reduced, duration } = useMotionPreferences()

  return (
    <MotionConfig transition={{ ease: easing, duration: duration.base }} reducedMotion="user">
      <motion.div className="overflow-x-clip bg-[#0B0B0B]" variants={stagger(reduced)} initial={reduced ? 'show' : 'hidden'} animate="show">
        <HeroSection />
        <TrustBar />
        <PortfolioSection items={portfolioItems} />
        <ExperienceSection />
        <ServicesSection services={serviceItems} />
        <TestimonialsSection testimonials={testimonials} />
        <ReelSection />
        <BookingSection />
        <Footer />
      </motion.div>
    </MotionConfig>
  )
}

export default App
