"use client";

import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';

const PdfDownloadButton = dynamic(
    () => import('../components/PdfDownloadButton'),
    { ssr: false, loading: () => <button className="nav-cta" style={{ opacity: 0.55 }}>PDF</button> }
);

import WorkCover from '../components/WorkCover';

import {
    profile,
    translations,
    buildCvJson,
    buildCvMarkdown,
    buildPersonJsonLd,
    skillItems,
    type Lang,
} from '../data/cv';

type View = 'human' | 'machine';
type MachineTab = 'json' | 'markdown' | 'jsonld';

type ContactType = (typeof profile.contacts)[number]['type'];

const navContactTypes: ContactType[] = ['github', 'linkedin', 'hackerone', 'medium'];

const ACRONYMS = new Set(['IT', 'BT', 'R&D', 'HVAC']);

// cv.ts keeps headings in capitals for the PDF; the page shows them in title case.
function titleCase(text: string, lang: Lang) {
    return text.split(/([\s-]+)/).map((word) => {
        if (ACRONYMS.has(word)) return word;
        const locale = lang === 'tr' || /[İŞĞÜÖÇ]/.test(word) ? 'tr' : 'en';
        return word.charAt(0) + word.slice(1).toLocaleLowerCase(locale);
    }).join('');
}

// Turns known names in the summary into links. Only URLs already in cv.ts are used.
function linkify(text: string, links: { term: string; url: string }[]) {
    const parts: React.ReactNode[] = [];
    let rest = text;
    while (rest) {
        const next = links
            .map((link) => ({ ...link, at: rest.indexOf(link.term) }))
            .filter((link) => link.at >= 0)
            .sort((x, y) => x.at - y.at)[0];
        if (!next) break;
        parts.push(rest.slice(0, next.at));
        parts.push(<a key={parts.length} href={next.url} target="_blank" rel="noopener noreferrer">{next.term}</a>);
        rest = rest.slice(next.at + next.term.length);
        links = links.filter((link) => link.term !== next.term);
    }
    parts.push(rest);
    return parts;
}

function splitCompany(company: string) {
    const [organization, locationOrPeriod, maybePeriod] = company.split('|').map((part) => part.trim());
    return {
        organization,
        location: maybePeriod ? locationOrPeriod : '',
        period: maybePeriod ?? locationOrPeriod ?? '',
    };
}

export default function CVPage() {
    const [lang, setLang] = useState<Lang>('en');
    const [view, setView] = useState<View>('human');
    const [machineTab, setMachineTab] = useState<MachineTab>('json');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const t = translations[lang];
    const contactUrl = (type: ContactType) => profile.contacts.find((contact) => contact.type === type)!.url;

    const tiles = t.notablePoints.filter((point) => point.tile);
    const otherPoints = t.notablePoints.filter((point) => !point.tile);
    const refsOf = (point: (typeof t.notablePoints)[number]) => point.links?.length
        ? point.links
        : point.link ? [{ label: t.viewMedia.replace(/\s*→$/, ''), url: point.link }] : [];

    const summaryLinks = [
        { term: 'HackerOne', url: contactUrl('hackerone') },
        ...tiles.filter((point) => point.tile!.startsWith('CVE-')).map((point) => ({ term: point.tile!, url: refsOf(point)[0].url })),
        ...t.patents.filter((patent) => patent.link).map((patent) => ({
            term: lang === 'tr' ? 'patent başvurusu' : 'published patent application',
            url: patent.link!,
        })),
    ];

    const works = [
        ...otherPoints.flatMap((point) => refsOf(point).map((ref) => ({ name: ref.label, url: ref.url, caption: 'GitHub' }))),
        ...t.patents.map((patent) => ({ name: patent.name, url: patent.link ?? '#patents', caption: patent.title })),
    ];

    const ui = lang === 'tr'
        ? { human: 'CV', machine: 'Makine', built: 'Geliştirdiklerim', reported: 'Zafiyet bildirdiğim kurumlar', email: 'E-posta', links: 'Bağlantılar', language: 'Dil', openSource: 'Açık Kaynak' }
        : { human: 'CV', machine: 'Machine', built: 'Built', reported: 'Reported vulnerabilities to', email: 'Email', links: 'Links', language: 'Language', openSource: 'Open Source' };

    const personJsonLd = useMemo(() => JSON.stringify(buildPersonJsonLd(lang)), [lang]);

    const machineText = useMemo(() => {
        if (machineTab === 'markdown') return buildCvMarkdown(lang);
        if (machineTab === 'jsonld') return JSON.stringify(buildPersonJsonLd(lang), null, 2);
        return JSON.stringify(buildCvJson(lang), null, 2);
    }, [machineTab, lang]);

    useEffect(() => {
        setCopied(false);
    }, [machineText]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(machineText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard unavailable */
        }
    };

    const machineCopy = lang === 'tr'
        ? {
            heading: 'Makine-Okunur Görünüm',
            intro: 'Bu CV, yapay zeka ajanlarının ve crawler\'ların okuyabilmesi için yapısal formata dönüştürülmüştür.',
            copy: 'Kopyala',
            copied: 'Kopyalandı',
            tabs: { json: 'JSON', markdown: 'Markdown', jsonld: 'JSON-LD' },
            endpoints: 'Doğrudan erişim:',
        }
        : {
            heading: 'Machine-Readable View',
            intro: 'This CV is also available in structured formats for AI agents, crawlers, and verification workflows.',
            copy: 'Copy',
            copied: 'Copied',
            tabs: { json: 'JSON', markdown: 'Markdown', jsonld: 'JSON-LD' },
            endpoints: 'Direct access:',
        };

    return (
        <div className="site">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: personJsonLd }}
            />

            <nav className="main-nav" aria-label={ui.links}>
                {navContactTypes.map((type) => {
                    const contact = profile.contacts.find((item) => item.type === type)!;
                    return <a key={type} className="wide-only" href={contact.url} target="_blank" rel="noopener noreferrer">{contact.label}</a>;
                })}
                <a className="wide-only" href={contactUrl('email')}>{ui.email}</a>
                <button onClick={() => setView(view === 'human' ? 'machine' : 'human')}>
                    {view === 'human' ? ui.machine : ui.human}
                </button>
                <span className="lang" role="group" aria-label={ui.language}>
                    {(['tr', 'en'] as Lang[]).map((code) => (
                        <button key={code} aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>
                    ))}
                </span>
                <PdfDownloadButton t={t} lang={lang} label="PDF" />
            </nav>

            {view === 'human' ? (
                <main>
                    <div className="hero">
                        <div className="hero-text">
                            <h1>{profile.name}</h1>
                            <p className="role">{t.title}</p>
                            <p className="bio">{linkify(t.summary.replace(/^["']|["']$/g, ''), summaryLinks)}</p>
                            <p className="bio contact">
                                {profile.location.city}, {profile.location.country}
                                {profile.contacts.filter((contact) => contact.type !== 'website').map((contact) => (
                                    <a
                                        key={contact.type}
                                        href={contact.url}
                                        target={contact.type === 'email' ? undefined : '_blank'}
                                        rel={contact.type === 'email' ? undefined : 'noopener noreferrer'}
                                    >
                                        {contact.label}
                                    </a>
                                ))}
                            </p>
                        </div>

                        <div className="hero-photo">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/profile.jpg" alt="Ahmet Mersin" width={1024} height={1536} />
                        </div>

                        <div className="hero-shelf">
                            <h2>{ui.built}</h2>
                            <ul className="shelf">
                                {works.map((work) => (
                                    <li key={work.name}>
                                        <a href={work.url} {...(work.url.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                                            <WorkCover name={work.name} />
                                            <span className="cover-caption">{work.caption}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <h2>{ui.reported}</h2>
                            <ul className="names">
                                {profile.reportedTo[lang].map((name) => <li key={name}>{name}</li>)}
                            </ul>
                        </div>
                    </div>

                    <section>
                        <h2 className="divider">{titleCase(t.achievements, lang)}</h2>
                        <div className="tiles">
                            {tiles.map((point) => (
                                <article key={point.title}>
                                    <div className="tile" aria-hidden="true">
                                        {point.tile!.startsWith('CVE-')
                                            ? <><small>{point.tile!.slice(0, 8)}</small>{point.tile!.slice(9)}</>
                                            : point.tile}
                                    </div>
                                    <h3>{point.title}</h3>
                                    <p>{point.desc}</p>
                                    <p className="refs">
                                        {refsOf(point).map((ref) => (
                                            <a key={ref.url} href={ref.url} target="_blank" rel="noopener noreferrer">{ref.label}</a>
                                        ))}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="divider">{titleCase(t.workExperience, lang)}</h2>
                        <div className="rows">
                            {t.experiences.map((exp) => {
                                const company = splitCompany(exp.company);
                                return (
                                    <article key={`${exp.role}-${exp.company}`} className="row">
                                        <p className="when">{company.period}</p>
                                        <div>
                                            <h3>{titleCase(exp.role, lang)}</h3>
                                            <p className="org">{company.organization}{company.location ? `, ${company.location}` : ''}</p>
                                            <ul>{exp.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>

                    <section id="patents">
                        <h2 className="divider">{titleCase(t.patentsTitle, lang)} & {ui.openSource}</h2>
                        <div className="rows">
                            {t.patents.map((patent) => (
                                <article key={patent.name} className="row">
                                    <p className="when">{patent.kind}</p>
                                    <div>
                                        <h3>{patent.name}: {patent.title}</h3>
                                        <p>{patent.identifier}{patent.dates ? ` · ${patent.dates}` : ''}</p>
                                        {patent.scope && <p>{patent.scope}</p>}
                                        {patent.link && (
                                            <p className="refs">
                                                <a href={patent.link} target="_blank" rel="noopener noreferrer">{t.viewPatent.replace(/\s*→$/, '')}</a>
                                            </p>
                                        )}
                                    </div>
                                </article>
                            ))}
                            {otherPoints.map((point) => (
                                <article key={point.title} className="row">
                                    <p className="when">GitHub</p>
                                    <div>
                                        <h3>{point.title}</h3>
                                        <p>{point.desc}</p>
                                        <p className="refs">
                                            {refsOf(point).map((ref) => (
                                                <a key={ref.url} href={ref.url} target="_blank" rel="noopener noreferrer">{ref.label}</a>
                                            ))}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="divider">{titleCase(t.knowHow, lang)}</h2>
                        <dl className="rows">
                            {profile.skillGroups.map((group) => (
                                <div key={group.en} className="row">
                                    <dt className="when">{group[lang]}</dt>
                                    <dd>{skillItems(group, lang).join(', ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section>
                        <h2 className="divider">{titleCase(t.education, lang)}</h2>
                        <div className="rows">
                            {t.educationList.map((edu) => (
                                <div key={`${edu.school}-${edu.dates}`} className="row">
                                    <p className="when">{edu.dates}</p>
                                    <div>
                                        <h3>{edu.degree}</h3>
                                        <p className="org">{titleCase(edu.school, lang)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="divider">{titleCase(t.certificates, lang)}</h2>
                        <ul className="certs">
                            {t.certList.map((cert) => <li key={cert}>{cert}</li>)}
                        </ul>
                    </section>
                </main>
            ) : (
                <main className="machine-view">
                    <div className="machine-head">
                        <span className="machine-badge">AI · AGENT READABLE</span>
                        <h2>{machineCopy.heading}</h2>
                        <p>{machineCopy.intro}</p>
                    </div>

                    <div className="machine-tabs">
                        {(['json', 'markdown', 'jsonld'] as MachineTab[]).map((tab) => (
                            <button
                                key={tab}
                                className={`machine-tab ${machineTab === tab ? 'active' : ''}`}
                                onClick={() => setMachineTab(tab)}
                            >
                                {machineCopy.tabs[tab]}
                            </button>
                        ))}
                        <button className="machine-copy" onClick={handleCopy}>
                            {copied ? machineCopy.copied : machineCopy.copy}
                        </button>
                    </div>

                    <pre className="machine-code"><code>{machineText}</code></pre>

                    <div className="machine-endpoints">
                        <span>{machineCopy.endpoints}</span>
                        <a href="/cv.json" target="_blank" rel="noopener noreferrer">/cv.json</a>
                        <a href="/llms.txt" target="_blank" rel="noopener noreferrer">/llms.txt</a>
                    </div>
                </main>
            )}
        </div>
    );
}
