import React from 'react';
import { Download, Film } from 'lucide-react';

const receptionFilms = [
    { id: 'mcdOEbmoIig', title: 'Larry & Mom' },
    { id: 'XUAGqXGYvIo', title: 'Rachael & Mom' },
    { id: 'g77L264oxes', title: 'Rachael & Dad' },
    { id: 'aJb8pX5pzX4', title: 'Rachael & Larry — First Dance' },
    { id: 'tHe5B3qz_oY', title: 'Longest Married Couple Dance' },
    { id: 'g5mItHIohf4', title: 'Wedding Speeches' },
];

// Supply the actual YouTube ID after upload; never use a sample video as a fallback.
const RachelLarryFilm = ({ youtubeVideoId = null }) => {
    const hasVideo = typeof youtubeVideoId === 'string' && /^[A-Za-z0-9_-]{11}$/.test(youtubeVideoId);

    return (
        <main className="relative min-h-screen overflow-hidden bg-cream px-6 pb-24 pt-36 text-charcoal md:pb-32 md:pt-48">
            <div className="drafting-grid" aria-hidden="true"></div>
            <div className="noise-overlay" aria-hidden="true"></div>

            <div className="relative z-10 mx-auto max-w-6xl">
                <header className="mb-12 text-center md:mb-16">
                    <p className="mb-6 font-data text-xs uppercase tracking-[0.25em] text-moss">
                        Your wedding films
                    </p>
                    <h1 className="font-drama text-6xl italic leading-tight tracking-tight sm:text-7xl md:text-9xl">
                        Rachel <span className="text-moss">&amp;</span> Larry
                    </h1>
                </header>

                <section aria-label="Rachel and Larry's wedding film" className="relative overflow-hidden rounded-[2rem] border border-charcoal/10 bg-charcoal text-cream shadow-2xl">
                    {hasVideo ? (
                        <div className="aspect-video">
                            <iframe
                                className="h-full w-full border-0"
                                src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0`}
                                title="Rachel & Larry — Wedding Film"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>
                    ) : (
                        <div className="flex min-h-80 flex-col items-center justify-center px-6 py-16 text-center md:aspect-video">
                            <Film className="mb-8 h-10 w-10 text-cream/60" strokeWidth={1} aria-hidden="true" />
                            <h2 className="font-drama text-4xl italic sm:text-5xl">Your film is coming soon.</h2>
                            <p className="mt-5 max-w-sm font-body text-base leading-relaxed text-cream/70">
                                Once it is ready, you can watch it right here.
                            </p>
                        </div>
                    )}
                </section>

                <section aria-labelledby="ceremony-title" className="mt-12 md:mt-16">
                    <h2 id="ceremony-title" className="mb-6 text-center font-drama text-3xl italic text-charcoal md:text-4xl">
                        Full Wedding Ceremony
                    </h2>
                    <div className="relative aspect-video overflow-hidden rounded-[2rem] border border-charcoal/10 bg-charcoal shadow-2xl">
                        <iframe
                            className="h-full w-full border-0"
                            src="https://www.youtube.com/embed/reIZ-OGzVxQ?rel=0"
                            title="Rachel & Larry — Full Wedding Ceremony"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>
                    <p className="mt-5 text-center font-body text-sm text-moss">
                        <a href="https://youtu.be/reIZ-OGzVxQ" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-charcoal">
                            Watch the ceremony on YouTube
                        </a>
                    </p>
                </section>

                <section aria-labelledby="reception-title" className="mt-16 md:mt-20">
                    <h2 id="reception-title" className="mb-10 text-center font-drama text-4xl italic text-charcoal md:text-5xl">
                        Dances &amp; speeches
                    </h2>
                    <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
                        {receptionFilms.map(({ id, title }) => (
                            <article key={id} aria-labelledby={`film-${id}-title`}>
                                <h3 id={`film-${id}-title`} className="mb-5 flex min-h-16 items-center justify-center text-center font-drama text-2xl italic leading-snug text-charcoal md:text-3xl">
                                    {title}
                                </h3>
                                <div className="relative aspect-video overflow-hidden rounded-[2rem] border border-charcoal/10 bg-charcoal shadow-xl">
                                    <iframe
                                        className="h-full w-full border-0"
                                        src={`https://www.youtube.com/embed/${id}?rel=0`}
                                        title={title}
                                        loading="lazy"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    />
                                </div>
                                <p className="mt-5 text-center font-body text-sm text-moss">
                                    <a href={`https://youtu.be/${id}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${title} on YouTube`} className="underline underline-offset-4 hover:text-charcoal">
                                        Watch on YouTube
                                    </a>
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="reel-title" className="mt-16 text-center md:mt-20">
                    <h2 id="reel-title" className="mb-6 font-drama text-3xl italic text-charcoal md:text-4xl">
                        Engagement Reel
                    </h2>
                    <div className="mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-[2rem] border border-charcoal/10 bg-charcoal shadow-2xl">
                        <video
                            className="h-full w-full object-contain"
                            controls
                            playsInline
                            preload="none"
                            poster="/assets/rachel-larry/reel-cover.png"
                            aria-label="Rachel and Larry's engagement reel"
                        >
                            <source src="/assets/rachel-larry/engagement-reel-1080p.mp4" type="video/mp4" />
                            <a href="/assets/rachel-larry/engagement-reel-1080p.mp4">Download the engagement reel</a>
                        </video>
                    </div>
                    <a
                        href="/assets/rachel-larry/engagement-reel-1080p.mp4"
                        download="Rachel-and-Larry-Engagement-Reel-1080p.mp4"
                        className="mt-7 inline-flex items-center gap-3 rounded-full bg-moss px-7 py-3.5 font-body text-sm text-cream transition-colors hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss"
                    >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download reel
                    </a>
                    <p className="mt-3 font-body text-xs text-moss">MP4 · 1080p · 16.8 MB</p>
                </section>

                <section aria-labelledby="marriage-prayer-title" className="mx-auto mt-20 max-w-2xl border-t border-moss/20 pt-16 text-center md:mt-28 md:pt-20">
                    <p className="mb-5 font-data text-xs uppercase tracking-[0.2em] text-moss">
                        A prayer for your marriage
                    </p>
                    <h2 id="marriage-prayer-title" className="font-drama text-4xl italic text-charcoal md:text-5xl">
                        At Start of Day
                    </h2>

                    <figure className="mt-10">
                        <p className="mb-6 font-data text-xs uppercase tracking-[0.2em] text-clay">As one</p>
                        <blockquote className="space-y-7 font-body text-lg leading-relaxed text-charcoal/85 md:text-xl md:leading-relaxed">
                            <p>
                                Make of our marriage<br />
                                a holy habitation, O God.<br />
                                Ever dwell in us and between us,<br />
                                teaching us how to be to one another<br />
                                a truer husband and a truer wife,
                            </p>
                            <p>
                                your mercy mediating,<br />
                                your love surrounding,<br />
                                your Spirit quickening our hearts<br />
                                unto conviction, repentance, and forgiveness,<br />
                                unto compassion, kindness, and <span className="whitespace-nowrap">generosity—</span>
                            </p>
                            <p>
                                That we would<br />
                                in tenderness<br />
                                seek always to know one another more,<br />
                                and in tenderness<br />
                                allow ourselves to be<br />
                                more known.
                            </p>
                            <p className="font-drama text-3xl italic text-moss">Amen.</p>
                        </blockquote>
                        <figcaption className="mx-auto mt-10 max-w-md font-body text-sm leading-relaxed text-moss">
                            From <cite>Every Moment Holy</cite><br />
                            “A Liturgy for a Husband &amp; Wife at Start of Day”
                        </figcaption>
                    </figure>
                </section>

                <p className="mt-10 text-center font-drama text-3xl italic text-moss">
                    With love, Michael
                </p>
            </div>
        </main>
    );
};

export default RachelLarryFilm;
