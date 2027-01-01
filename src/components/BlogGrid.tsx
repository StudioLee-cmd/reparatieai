"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/administratie-reparatiebedrijf-slim-regelen.jpg": "/images/blog/administratie-reparatiebedrijf-slim-regelen-2.jpg",
    "/images/blog/ai-routing-spoed-standaard-reparatiebedrijf.jpg": "/images/blog/ai-routing-spoed-standaard-reparatiebedrijf-2.jpg",
    "/images/blog/ai-telefonist-buiten-kantooruren-grenzen.jpg": "/images/blog/ai-telefonist-buiten-kantooruren-grenzen-2.jpg",
    "/images/blog/akkoord-reparatieprijs-whatsapp.jpg": "/images/blog/akkoord-reparatieprijs-whatsapp-2.jpg",
    "/images/blog/avg-klant-apparaat-fotos-reparatiebedrijf.jpg": "/images/blog/avg-klant-apparaat-fotos-reparatiebedrijf-2.jpg",
    "/images/blog/bedrijfskleding-reparatiebedrijf-uitstraling-monteur.jpg": "/images/blog/bedrijfskleding-reparatiebedrijf-uitstraling-monteur-2.jpg",
    "/images/blog/bedrijfssoftware-overstappen-reparatiebedrijf.jpg": "/images/blog/bedrijfssoftware-overstappen-reparatiebedrijf-2.jpg",
    "/images/blog/buurtwerk-activeren-als-reparatiebedrijf-lokale-klussen.jpg": "/images/blog/buurtwerk-activeren-als-reparatiebedrijf-lokale-klussen-2.jpg",
    "/images/blog/chatbot-apparaat-type-herkennen-merk-model.jpg": "/images/blog/chatbot-apparaat-type-herkennen-merk-model-2.jpg",
    "/images/blog/chatbot-kosten-indicatie-reparatie.jpg": "/images/blog/chatbot-kosten-indicatie-reparatie-2.jpg",
    "/images/blog/chatbot-onderdelen-levertijd-reparatie.jpg": "/images/blog/chatbot-onderdelen-levertijd-reparatie-2.jpg",
    "/images/blog/chatbot-trainen-reparatiebedrijf-data.jpg": "/images/blog/chatbot-trainen-reparatiebedrijf-data-2.jpg",
    "/images/blog/chatbot-vs-faq-pagina-reparatiebedrijf-modelvragen.jpg": "/images/blog/chatbot-vs-faq-pagina-reparatiebedrijf-modelvragen-2.jpg",
    "/images/blog/concurrentieanalyse-reparatiebedrijven-6-datapunten.jpg": "/images/blog/concurrentieanalyse-reparatiebedrijven-6-datapunten-2.jpg",
    "/images/blog/crm-implementatie-reparatiebedrijf-5-dagen.jpg": "/images/blog/crm-implementatie-reparatiebedrijf-5-dagen-2.jpg",
    "/images/blog/cross-sell-email-reparatiebedrijf-droger-onderhoud.jpg": "/images/blog/cross-sell-email-reparatiebedrijf-droger-onderhoud-2.jpg",
    "/images/blog/diensten-indelen-reparatiebedrijf-apparaat-categorie.jpg": "/images/blog/diensten-indelen-reparatiebedrijf-apparaat-categorie-2.jpg",
    "/images/blog/doorlooptijd-tonen-reparatie-website.jpg": "/images/blog/doorlooptijd-tonen-reparatie-website-2.jpg",
    "/images/blog/facebook-advertenties-reparatiebedrijf.jpg": "/images/blog/facebook-advertenties-reparatiebedrijf-2.jpg",
    "/images/blog/foto-portfolio-reparaties-marketing-zonder-uren-werk.jpg": "/images/blog/foto-portfolio-reparaties-marketing-zonder-uren-werk-2.jpg",
    "/images/blog/garantie-reparatie-vertrouwen-opbouwen.jpg": "/images/blog/garantie-reparatie-vertrouwen-opbouwen-2.jpg",
    "/images/blog/gbp-categorie-keuze-multi-discipline-reparatiebedrijf.jpg": "/images/blog/gbp-categorie-keuze-multi-discipline-reparatiebedrijf-2.jpg",
    "/images/blog/google-bedrijfsprofiel-services-reparatiebedrijf.jpg": "/images/blog/google-bedrijfsprofiel-services-reparatiebedrijf-2.jpg",
    "/images/blog/google-qa-sectie-reparatiebedrijf.jpg": "/images/blog/google-qa-sectie-reparatiebedrijf-2.jpg",
    "/images/blog/hashtag-strategie-reparatiebedrijf-instagram.jpg": "/images/blog/hashtag-strategie-reparatiebedrijf-instagram-2.jpg",
    "/images/blog/heractivatie-inactieve-klanten-reparatiebedrijf.jpg": "/images/blog/heractivatie-inactieve-klanten-reparatiebedrijf-2.jpg",
    "/images/blog/instagram-contentkalender-reparatiebedrijf.jpg": "/images/blog/instagram-contentkalender-reparatiebedrijf-2.jpg",
    "/images/blog/instagram-reels-reparatiebedrijf-5-formats.jpg": "/images/blog/instagram-reels-reparatiebedrijf-5-formats-2.jpg",
    "/images/blog/intake-formulier-reparatiebedrijf-website.jpg": "/images/blog/intake-formulier-reparatiebedrijf-website-2.jpg",
    "/images/blog/klanten-motiveren-review-schrijven-reparatiebedrijf.jpg": "/images/blog/klanten-motiveren-review-schrijven-reparatiebedrijf-2.jpg",
    "/images/blog/klantnotities-delen-tussen-monteurs.jpg": "/images/blog/klantnotities-delen-tussen-monteurs-2.jpg",
    "/images/blog/klantsegmentatie-reparatiebedrijf-3-segmenten.jpg": "/images/blog/klantsegmentatie-reparatiebedrijf-3-segmenten-2.jpg",
    "/images/blog/klanttevredenheid-meten-reparatiebedrijf-kpis.jpg": "/images/blog/klanttevredenheid-meten-reparatiebedrijf-kpis-2.jpg",
    "/images/blog/koelkast-diepvries-reparatie-specialisme-2026.jpg": "/images/blog/koelkast-diepvries-reparatie-specialisme-2026-2.jpg",
    "/images/blog/kosten-ai-automatisering-reparatiebedrijf-roi.jpg": "/images/blog/kosten-ai-automatisering-reparatiebedrijf-roi-2.jpg",
    "/images/blog/laptop-reparatie-motherboard-scherm-batterij-reparateur-specialisme.jpg": "/images/blog/laptop-reparatie-motherboard-scherm-batterij-reparateur-specialisme-2.jpg",
    "/images/blog/lead-opvolging-reparatiebedrijf-meer-klanten.jpg": "/images/blog/lead-opvolging-reparatiebedrijf-meer-klanten-2.jpg",
    "/images/blog/leads-opvolgen-reparatiebedrijf-geen-offerte-missen.jpg": "/images/blog/leads-opvolgen-reparatiebedrijf-geen-offerte-missen-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-reparatiebedrijf.jpg": "/images/blog/live-chat-of-ai-chatbot-reparatiebedrijf-2.jpg",
    "/images/blog/merkspecialist-reparatie-specialisme-uitdragen.jpg": "/images/blog/merkspecialist-reparatie-specialisme-uitdragen-2.jpg",
    "/images/blog/naamgeving-reparatiebedrijf-branding.jpg": "/images/blog/naamgeving-reparatiebedrijf-branding-2.jpg",
    "/images/blog/nazorg-reparatiebedrijf-herhaalklussen-contactmomenten.jpg": "/images/blog/nazorg-reparatiebedrijf-herhaalklussen-contactmomenten-2.jpg",
    "/images/blog/no-shows-reparateur-verlies-beperken.jpg": "/images/blog/no-shows-reparateur-verlies-beperken-2.jpg",
    "/images/blog/no-shows-reparatiebedrijf-voorkomen.jpg": "/images/blog/no-shows-reparatiebedrijf-voorkomen-2.jpg",
    "/images/blog/no-shows-verminderen-reparatiebedrijf.jpg": "/images/blog/no-shows-verminderen-reparatiebedrijf-2.jpg",
    "/images/blog/onderhoudsabonnement-aanbieden-reparatiebedrijf.jpg": "/images/blog/onderhoudsabonnement-aanbieden-reparatiebedrijf-2.jpg",
    "/images/blog/online-gevonden-reparatiebedrijf-seo.jpg": "/images/blog/online-gevonden-reparatiebedrijf-seo-2.jpg",
    "/images/blog/personal-branding-eigenaar-reparatiebedrijf.jpg": "/images/blog/personal-branding-eigenaar-reparatiebedrijf-2.jpg",
    "/images/blog/reactietijd-reparatie-eerste-uur.jpg": "/images/blog/reactietijd-reparatie-eerste-uur-2.jpg",
    "/images/blog/reparatie-klantdossier-herhaalopdrachten.jpg": "/images/blog/reparatie-klantdossier-herhaalopdrachten-2.jpg",
    "/images/blog/reparatie-leads-trieren-prioriteren-opvolging.jpg": "/images/blog/reparatie-leads-trieren-prioriteren-opvolging-2.jpg",
    "/images/blog/reparatiebedrijf-automatiseren.jpg": "/images/blog/reparatiebedrijf-automatiseren-2.jpg",
    "/images/blog/reparatiebedrijf-garantie-communiceren-klanten.jpg": "/images/blog/reparatiebedrijf-garantie-communiceren-klanten-2.jpg",
    "/images/blog/reparatiebedrijf-google-bedrijfsprofiel-optimaliseren.jpg": "/images/blog/reparatiebedrijf-google-bedrijfsprofiel-optimaliseren-2.jpg",
    "/images/blog/reparatiebedrijf-pre-diagnose-efficiency.jpg": "/images/blog/reparatiebedrijf-pre-diagnose-efficiency-2.jpg",
    "/images/blog/reparatiebedrijf-vindbaar-chatgpt-ai-search.jpg": "/images/blog/reparatiebedrijf-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/reparatiebedrijf-vindbaarheid-google.jpg": "/images/blog/reparatiebedrijf-vindbaarheid-google-2.jpg",
    "/images/blog/reparatiebedrijf-website-meer-aanvragen.jpg": "/images/blog/reparatiebedrijf-website-meer-aanvragen-2.jpg",
    "/images/blog/reparatiekosten-communiceren-klant.jpg": "/images/blog/reparatiekosten-communiceren-klant-2.jpg",
    "/images/blog/review-hardware-reparatiebedrijf-nfc-qr-sticker.jpg": "/images/blog/review-hardware-reparatiebedrijf-nfc-qr-sticker-2.jpg",
    "/images/blog/review-respons-automatiseren-reparatiebedrijf.jpg": "/images/blog/review-respons-automatiseren-reparatiebedrijf-2.jpg",
    "/images/blog/review-timing-testen-reparatiebedrijf-4-weken.jpg": "/images/blog/review-timing-testen-reparatiebedrijf-4-weken-2.jpg",
    "/images/blog/review-vragen-na-reparatie-timing.jpg": "/images/blog/review-vragen-na-reparatie-timing-2.jpg",
    "/images/blog/reviews-automatisch-verzamelen-reparatiebedrijf.jpg": "/images/blog/reviews-automatisch-verzamelen-reparatiebedrijf-2.jpg",
    "/images/blog/reviews-na-spoedklus-reparatie.jpg": "/images/blog/reviews-na-spoedklus-reparatie-2.jpg",
    "/images/blog/reviews-website-tonen-reparatiebedrijf.jpg": "/images/blog/reviews-website-tonen-reparatiebedrijf-2.jpg",
    "/images/blog/robot-repareert-wasmachine.jpg": "/images/blog/robot-repareert-wasmachine-2.jpg",
    "/images/blog/samenwerken-als-reparatiebedrijf-partners.png": "/images/blog/samenwerken-als-reparatiebedrijf-partners-2.png",
    "/images/blog/schema-markup-reparatiebedrijf-service-uren.jpg": "/images/blog/schema-markup-reparatiebedrijf-service-uren-2.jpg",
    "/images/blog/seo-reparatiebedrijf-meer-aanvragen.jpg": "/images/blog/seo-reparatiebedrijf-meer-aanvragen-2.jpg",
    "/images/blog/spelconsole-reparatie-ps5-xbox-switch-hdmi-joycon-specialisme.jpg": "/images/blog/spelconsole-reparatie-ps5-xbox-switch-hdmi-joycon-specialisme-2.jpg",
    "/images/blog/spoedtarief-reparatiebedrijf-toeslag-automatisch.jpg": "/images/blog/spoedtarief-reparatiebedrijf-toeslag-automatisch-2.jpg",
    "/images/blog/stadspaginas-reparatiebedrijf-lokale-vindbaarheid.jpg": "/images/blog/stadspaginas-reparatiebedrijf-lokale-vindbaarheid-2.jpg",
    "/images/blog/stadspaginas-reparatiebedrijf-per-discipline.jpg": "/images/blog/stadspaginas-reparatiebedrijf-per-discipline-2.jpg",
    "/images/blog/stofzuiger-dyson-reparatie-specialisme.jpg": "/images/blog/stofzuiger-dyson-reparatie-specialisme-2.jpg",
    "/images/blog/storingspiek-opvangen-zonder-telefoniste-inhuren.jpg": "/images/blog/storingspiek-opvangen-zonder-telefoniste-inhuren-2.jpg",
    "/images/blog/tablet-reparatie-reparatiebedrijf-ipad-samsung-specialisme.jpg": "/images/blog/tablet-reparatie-reparatiebedrijf-ipad-samsung-specialisme-2.jpg",
    "/images/blog/terugbelverzoek-inplannen-ai-telefonist.jpg": "/images/blog/terugbelverzoek-inplannen-ai-telefonist-2.jpg",
    "/images/blog/tiktok-voor-reparatiebedrijven.jpg": "/images/blog/tiktok-voor-reparatiebedrijven-2.jpg",
    "/images/blog/tv-reparatie-oled-led-panel-powerboard-specialisme.jpg": "/images/blog/tv-reparatie-oled-led-panel-powerboard-specialisme-2.jpg",
    "/images/blog/vaatwasser-reparatie-pomp-verwarming-sensor-reparateur-specialisme.jpg": "/images/blog/vaatwasser-reparatie-pomp-verwarming-sensor-reparateur-specialisme-2.jpg",
    "/images/blog/voice-ai-callcenter-hybride-reparatiebedrijf.jpg": "/images/blog/voice-ai-callcenter-hybride-reparatiebedrijf-2.jpg",
    "/images/blog/voice-ai-meertalig-reparatiebedrijf-storingspiek.jpg": "/images/blog/voice-ai-meertalig-reparatiebedrijf-storingspiek-2.jpg",
    "/images/blog/voice-ai-scripts-reparatiebedrijf-intake.jpg": "/images/blog/voice-ai-scripts-reparatiebedrijf-intake-2.jpg",
    "/images/blog/voice-ai-trainen-reparatiebedrijf-data-vakjargon.jpg": "/images/blog/voice-ai-trainen-reparatiebedrijf-data-vakjargon-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-reparatiebedrijf.jpg": "/images/blog/voice-ai-vs-voicemail-reparatiebedrijf-2.jpg",
    "/images/blog/wachtlijst-reparatiebedrijf-volle-planning.jpg": "/images/blog/wachtlijst-reparatiebedrijf-volle-planning-2.jpg",
    "/images/blog/wat-moet-reparatiebedrijf-chatbot-kunnen.jpg": "/images/blog/wat-moet-reparatiebedrijf-chatbot-kunnen-2.jpg",
    "/images/blog/welkom-mailflow-reparatiebedrijf-nieuwe-klanten.jpg": "/images/blog/welkom-mailflow-reparatiebedrijf-nieuwe-klanten-2.jpg",
    "/images/blog/werkplaats-software-reparatiebedrijf-5-systemen-vergeleken.jpg": "/images/blog/werkplaats-software-reparatiebedrijf-5-systemen-vergeleken-2.jpg",
    "/images/blog/werkspot-alternatief-reparatiebedrijf.jpg": "/images/blog/werkspot-alternatief-reparatiebedrijf-2.jpg",
    "/images/blog/whatsapp-chatbot-reparatiebedrijf-avondstoringen.jpg": "/images/blog/whatsapp-chatbot-reparatiebedrijf-avondstoringen-2.jpg",
    "/images/blog/whatsapp-flow-reparatiebedrijf-storing-tot-review.jpg": "/images/blog/whatsapp-flow-reparatiebedrijf-storing-tot-review-2.jpg",
    "/images/blog/whatsapp-herinneringen-reparatie-afspraken.jpg": "/images/blog/whatsapp-herinneringen-reparatie-afspraken-2.jpg",
    "/images/blog/whatsapp-zakelijk-reparatiebedrijf.jpg": "/images/blog/whatsapp-zakelijk-reparatiebedrijf-2.jpg",
    "/images/blog/workflow-automatisering-reparatiebedrijf-meerdere-medewerkers.jpg": "/images/blog/workflow-automatisering-reparatiebedrijf-meerdere-medewerkers-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
