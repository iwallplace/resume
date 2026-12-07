"use client";

import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';

const PDFDownloadLink = dynamic(
    () => import('@react-pdf/renderer').then((mod) => mod.PDFDownloadLink),
    { ssr: false, loading: () => <button className="mode-btn" style={{ opacity: 0.55 }}>PDF</button> }
);

import CVDocument from '../components/CVDocument';
import {
    profile,
    translations,
    buildCvJson,
    buildCvMarkdown,
    buildPersonJsonLd,
    type Lang,
} from '../data/cv';

type View = 'human' | 'machine';
type MachineTab = 'json' | 'markdown' | 'jsonld';

type ContactType = (typeof profile.contacts)[number]['type'];

const visibleContactTypes = new Set<ContactType>([
    'email',
    'website',
    'linkedin',
    'github',
    'hackerone',
    'letsdefend',
    'medium',
    'exploit-db',
]);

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
    const [, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const t = translations[lang];
    const contacts = profile.contacts.filter((contact) => visibleContactTypes.has(contact.type));

    const ui = lang === 'tr'
        ? {
            human: 'CV',
            machine: 'MAKİNE',
            pdf: 'PDF',
        }
        : {
            human: 'CV',
            machine: 'MACHINE',
            pdf: 'PDF',
        };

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
        <div className={`cv-container ${view === 'machine' ? 'is-machine' : ''}`}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: personJsonLd }}
            />

            <div className="language-switcher" aria-label="Language">
                <button
                    className={`lang-btn ${lang === 'tr' ? 'active' : ''}`}
                    onClick={() => setLang('tr')}
                >
                    TR
                </button>
                <button
                    className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                    onClick={() => setLang('en')}
                >
                    EN
                </button>
            </div>

            <div className="mode-switcher" aria-label="CV controls">
                <button
                    className={`mode-btn ${view === 'human' ? 'active' : ''}`}
                    onClick={() => setView('human')}
                >
                    {ui.human}
                </button>
                <button
                    className={`mode-btn ${view === 'machine' ? 'active' : ''}`}
                    onClick={() => setView('machine')}
                >
                    {ui.machine}
                </button>
                <PDFDownloadLink
                    document={<CVDocument t={t} lang={lang} />}
                    fileName={`Ahmet_Mersin_CV_${lang.toUpperCase()}.pdf`}
                    className="mode-btn"
                    style={{ textDecoration: 'none' }}
                >
                    {({ loading }) => loading ? '...' : ui.pdf}
                </PDFDownloadLink>
            </div>

            {view === 'human' ? (
                <main className="resume">
                    <header className="resume-header">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/profile.jpg" alt="Ahmet Mersin" className="resume-photo" />
                        <div className="resume-id">
                            <h1 className="name">{lang === 'tr' ? 'AHMET MERSİN' : 'AHMET MERSIN'}</h1>
                            <p className="role-title">{t.title}</p>
                            <p className="contact-line">
                                <span>{profile.location.city}, {profile.location.country}</span>
                                {contacts.map((contact) => (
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
                    </header>

                    <section className="resume-section">
                        <h2 className="section-title">{t.summaryTitle}</h2>
                        <p className="summary">{t.summary.replace(/^["']|["']$/g, '')}</p>
                    </section>

                    <section className="resume-section">
                        <h2 className="section-title">{t.knowHow}</h2>
                        <dl className="skills">
                            {profile.skillGroups.map((group) => (
                                <div key={group.en} className="skill-row">
                                    <dt>{group[lang]}</dt>
                                    <dd>{group.items.join(', ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="resume-section">
                        <h2 className="section-title">{t.workExperience}</h2>
                        {t.experiences.map((exp) => {
                            const company = splitCompany(exp.company);
                            return (
                                <article key={`${exp.role}-${exp.company}`} className="entry">
                                    <div className="entry-head">
                                        <h3>{exp.role}</h3>
                                        <span className="entry-date">{company.period}</span>
                                    </div>
                                    <p className="entry-sub">
                                        {company.organization}{company.location ? `, ${company.location}` : ''}
                                    </p>
                                    <ul className="entry-list">
                                        {exp.tasks.map((task) => <li key={task}>{task}</li>)}
                                    </ul>
                                </article>
                            );
                        })}
                    </section>

                    <section className="resume-section">
                        <h2 className="section-title">{t.achievements}</h2>
                        {t.notablePoints.map((point) => {
                            const refs = point.links?.length
                                ? point.links
                                : point.link ? [{ label: t.viewMedia.replace(/\s*→$/, ''), url: point.link }] : [];
                            return (
                                <article key={point.title} className="entry">
                                    <h3>{point.title}</h3>
                                    <p className="entry-text">{point.desc}</p>
                                    {refs.length > 0 && (
                                        <p className="entry-links">
                                            {refs.map((ref) => (
                                                <a key={ref.url} href={ref.url} target="_blank" rel="noopener noreferrer">{ref.label}</a>
                                            ))}
                                        </p>
                                    )}
                                </article>
                            );
                        })}
                    </section>

                    <section className="resume-section">
                        <h2 className="section-title">{t.patentsTitle}</h2>
                        {t.patents.map((patent) => (
                            <article key={patent.name} className="entry">
                                <h3>{patent.name}: {patent.title} <span className="muted">({patent.kind})</span></h3>
                                <p className="entry-text">{patent.identifier}{patent.dates ? ` · ${patent.dates}` : ''}</p>
                                {patent.scope && <p className="entry-text">{patent.scope}</p>}
                                {patent.link && (
                                    <p className="entry-links">
                                        <a href={patent.link} target="_blank" rel="noopener noreferrer">{t.viewPatent.replace(/\s*→$/, '')}</a>
                                    </p>
                                )}
                            </article>
                        ))}
                    </section>

                    <section className="resume-section">
                        <h2 className="section-title">{t.education}</h2>
                        {t.educationList.map((edu) => (
                            <div key={`${edu.school}-${edu.dates}`} className="entry-head edu">
                                <h3>{edu.degree}, <span className="muted">{edu.school}</span></h3>
                                <span className="entry-date">{edu.dates}</span>
                            </div>
                        ))}
                    </section>

                    <section className="resume-section">
                        <h2 className="section-title">{t.certificates}</h2>
                        <ul className="entry-list">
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
