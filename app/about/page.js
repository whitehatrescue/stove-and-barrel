import { assets } from "@/lib/data";

export const metadata = { title: "About Us", description: "Stove & Barrel makes premium beard oil for men. Four signature scents, made to soften coarse beards and leave a clean, conditioned finish." };

export default function AboutPage() {
  return (
    <>
      <section className="page-banner" style={{ backgroundImage: `url(${assets.aboutBanner})` }}>
        <div className="banner-inner">
          <h1>About Us</h1>
          <p className="lede">Built on standards. Made for men.</p>
        </div>
      </section>
      <article className="wrap prose">
        <p className="kicker">Our story</p>
        <h2>It started with a simple frustration</h2>
        <div className="two">
          <div>
            <p>Stove & Barrel began with a frustration many men know too well: grooming products that looked flashy but felt cheap, smelled artificial, or seemed built around trends instead of quality.</p>
            <p>Founder Jake wanted something better.</p>
            <p>He wanted beard care that felt premium, smelled masculine, used quality ingredients, and reflected the kind of standards he personally believed in — discipline, craftsmanship, authenticity, and doing things the right way.</p>
            <p>What started as a personal hobby in 2019 quickly became something bigger. As people began complimenting the look of his beard and the distinctive scent of the products he was using, more and more people asked where they could buy them.</p>
            <p>That interest sparked the idea for Stove & Barrel — not just as a beard oil company, but as a brand built around quality, identity, and purpose.</p>
          </div>
          <img src={assets.aboutHands} alt="Bearded man with tattoos holding beard oil bottles on a wooden table" />
        </div>

        <div className="two" style={{ marginTop: 56 }}>
          <img src={assets.founder} alt="Bearded man in a cowboy hat and dark shirt" />
          <div>
            <p className="kicker">Meet the founder</p>
            <h2>Builder. Leader. Man of conviction.</h2>
            <p>Stove & Barrel was built from the same standards that shape Jake’s life: discipline, personal accountability, integrity, and faith.</p>
            <p>His background in executive sales, strategy, and operations shaped his understanding of leadership and performance. But Stove & Barrel became something more personal.</p>
            <p>Faith, family, and responsibility have always been foundational to Jake&apos;s approach to life and business. Not as a slogan — but as a standard. The belief that how a man carries himself matters. That discipline is a choice. That integrity is not optional.</p>
            <p>It is not about hype. It is not about chasing trends. It is about building something well. Doing it right. And standing behind it.</p>
          </div>
        </div>

        <div className="two" style={{ marginTop: 56 }}>
          <div>
            <p className="kicker">How we see grooming</p>
            <h2>How a man carries himself matters</h2>
            <p>At Stove & Barrel, grooming is not about vanity. It is about self-respect.</p>
            <p>The way a man presents himself says something about his discipline, confidence, and attention to detail. A good grooming routine should be simple, intentional, and built around products that perform well without feeling greasy, artificial, or overcomplicated.</p>
            <p>That belief shapes every product Stove & Barrel creates: quality ingredients, refined masculine scents, strong presentation, and no unnecessary gimmicks.</p>
          </div>
          <img src={assets.drop} alt="Beard oil dropping from a dropper" />
        </div>

        <p className="kicker" style={{ marginTop: 56 }}>How we do things</p>
        <h2>Quality without compromise</h2>
        <p>Every Stove & Barrel product is developed with a clear standard: make it well, make it useful, make it masculine, and never cut corners just to follow a trend.</p>
        <div className="pillars">
          <article className="pillar"><h3>Premium Ingredients</h3><p>Made with quality ingredients chosen for feel, consistency, and everyday use.</p></article>
          <article className="pillar"><h3>Refined Masculine Scents</h3><p>Warm, clean, bold, and memorable — never overly sweet, artificial, or overpowering.</p></article>
          <article className="pillar"><h3>American Craftsmanship</h3><p>Made with attention to detail, quality control, and pride in the finished product.</p></article>
          <article className="pillar"><h3>No Gimmicks</h3><p>No cheap shortcuts. No empty hype. Just men’s grooming products built with purpose.</p></article>
        </div>

        <h2 style={{ marginTop: 56 }}>Made for men who still have standards</h2>
        <p>Stove & Barrel is for men who value strength, discipline, craftsmanship, family, integrity, and personal responsibility.</p>
        <p>It is for fathers, entrepreneurs, builders, working men, leaders, and men who take pride in how they show up every day.</p>
        <p>Not because grooming makes the man — but because details matter.</p>

        <h2>Built for more than the shelf</h2>
        <p>Stove & Barrel was created to be more than a grooming product on a bathroom counter.</p>
        <p>The long-term vision is to build a premium men’s grooming brand with a loyal customer base, expanded product offerings, and a reputation built on quality and authenticity.</p>
        <p>More than anything, Stove & Barrel exists to encourage men to take pride in themselves, lead with strength and integrity, and live with intention.</p>
        <p><strong style={{ color: "var(--cream)" }}>That is the standard behind the brand.</strong></p>
        <p>Quality without compromise. It&apos;s not just a product standard. It&apos;s a way of life.</p>
      </article>
    </>
  );
}
