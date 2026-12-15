import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import artistsImage from "@/assets/the_artists.webp";

const AboutArtist = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <section className="container mx-auto px-6 pt-8 pb-10">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <h1 className="heading-display text-foreground">About the Artists</h1>
              <p className="font-serif text-2xl italic text-muted-foreground">
                Shattered But Not Broken
              </p>
            </div>

            <img
              src={artistsImage}
              alt="Terri-Kim and Bob, the artists behind Outlier Blessings"
              className="w-full h-auto rounded-sm shadow-lg"
            />
          </div>
        </section>

        <section className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="pt-10 border-t border-border space-y-6">
                  <div className="text-center space-y-1 pb-2">
                    <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-foreground">
                      Terri-Kim
                    </h2>
                    <p className="font-serif text-lg italic text-muted-foreground">
                      The Artist
                    </p>
                  </div>

                  <p className="text-body text-lg leading-relaxed">
                    When life shattered me, I discovered something unexpected in the broken pieces. Over
                    the course of a few years I survived a 7 cm DVT, seven cryptogenic strokes,
                    dysautonomia, cervical dystonia, and an autoimmune disease no one has been able to
                    name. I lost my words, my mobility, and my sense of purpose. I grieved the person I
                    was.
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    Through all of it, Bob was by my side. We met in 2000 and married on January 12,
                    2008, and like every couple, we&apos;ve had our ups and downs. But God has remained
                    faithful through every one of them. When I couldn&apos;t stand on my own, Bob kept
                    our family running. It was touch and go for years, and he never left.
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    As I healed, I started seeing those broken pieces differently. I&apos;ve accepted
                    this is my journey, but now it&apos;s lined with gold. There&apos;s a Japanese art
                    called kintsugi where broken pottery is repaired with gold, turning the cracks into
                    the most beautiful part. The philosophy behind it, wabi-sabi, finds beauty in
                    imperfection and impermanence. It honors what broke and celebrates what remains.
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    That&apos;s when I understood: I wasn&apos;t meant to go back to who I was. I was
                    meant to become who I was always meant to be.
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    Through my coaching and speaking work at Outlier Healing, I walk alongside other
                    shattered people and help them find their new purpose. But I needed a creative
                    outlet too, something with my hands that let me heal while giving back. That&apos;s
                    where Outlier Blessings was born.
                  </p>

                  <h3 className="heading-section text-foreground pt-4">
                    Two Sets of Hands, One Cross
                  </h3>

                  <p className="text-body text-lg leading-relaxed">
                    It didn&apos;t take long to realize I wasn&apos;t doing this alone. Bob is a big
                    part of every cross we make, and I didn&apos;t feel right taking all the credit. So
                    I told him, &ldquo;We&apos;re a team, and you belong on this website too.&rdquo;
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    Every cross begins with me. I design it, lay out the artwork and the message, and
                    hand it off to Bob. He asks me which side is the front, back, top, and bottom, then
                    sets up the laser to engrave the message and cut out most of the cross. He finishes
                    the final cut on his saws, then cleans and sands each one until it&apos;s ready to
                    come back to me.
                  </p>

                    <p className="text-body text-lg leading-relaxed">
                      Then I do my magic. I bring each cross to life with resin and shattered glass, and
                      the very last thing I do is what I call &ldquo;buttering the wood.&rdquo; We
                      don&apos;t stain anymore. We hand pick every slab that speaks to us, and the wood is
                      simply too beautiful to cover up. Buttering protects it from water and moisture and
                      keeps it looking natural and rich for years to come. What&apos;s in it stays our
                      little secret.
                    </p>

                    <div className="space-y-2">
                      <p className="text-body text-lg leading-relaxed">
                        Hidden in every cross is a single mustard seed. Lying in the ICU fighting
                        for her life, TK had nothing left to hold on to but faith the size of a
                        mustard seed, and it was enough. She places one in every cross so it can
                        carry you too.
                      </p>
                      <blockquote className="border-l-2 border-gold pl-4 italic text-muted-foreground font-serif text-sm leading-relaxed">
                        &ldquo;Truly I tell you, if you have faith as small as a mustard seed, you
                        can say to this mountain, &lsquo;Move from here to there,&rsquo; and it will
                        move. Nothing will be impossible for you.&rdquo;
                        <footer className="not-italic text-xs mt-1 font-sans text-muted-foreground">
                          Matthew 17:20 NIV
                        </footer>
                      </blockquote>
                    </div>

                    <p className="text-body text-lg leading-relaxed">
                      No two pieces of wood are alike, and I never know what a knot will do. Each cross
                      turns out the way God intended, knots and all. As I work, I pray over every single
                      one. I pray for the person who will hold it, for healing, for hope, for resilience
                      and strength.
                    </p>
                </div>

                <div className="pt-10 border-t border-border space-y-6">
                  <div className="text-center space-y-1 pb-2">
                    <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-foreground">
                      Bob
                    </h2>
                    <p className="font-serif text-lg italic text-muted-foreground">
                      The Woodworker
                    </p>
                  </div>

                  <p className="text-body text-lg leading-relaxed">
                    I met TK in 2000, neighbors in the same apartment complex. In true
                    &ldquo;Melrose Place&rdquo; fashion, we fell in love and were married in 2008.
                    I didn&apos;t know the challenges, victories, growth, and changes that were in
                    store for us, but we have grown together as both a family and a team. It&apos;s
                    been an amazing journey so far!
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    Woodworking has been in my family for quite some time, and it&apos;s been a joy
                    being able to use the skills The Lord blessed me with to create these amazing
                    crosses with the love of my life. She creates the designs, and I take raw wood
                    and transform it with saws, sanders, and laser engraving into beautiful pieces
                    of art that bless others. Taking rough-cut planks and patiently working them
                    into something breathtaking is a wonderful metaphor and reminder of what The
                    Lord does for us throughout our lives.
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    Each cross begins its life as a slab at one of our wood suppliers. Together we
                    pick out individual pieces, looking for unique grains, knots, and colors that
                    make our crosses special. From placement to sanding, laser engraving, and
                    routing, each cross is produced by hand in the woodshop before TK does her
                    magic with resin and glass.
                  </p>

                  <p className="text-body text-lg leading-relaxed">
                    I&apos;m proud of what we make, and I&apos;m proud of her. If you&apos;re
                    holding one of our crosses, you can know that it was carefully worked by our
                    hands, and that it was prayed over before it ever reached you.
                  </p>
                </div>
              </div>
            </section>
          </main>

          <Footer />
        </div>
        );
};

        export default AboutArtist;
