import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font, Link } from '@react-pdf/renderer';
import { profile, skillItems, type CvContent, type Lang } from '../data/cv';

// ATS-friendly PDF:
// - single column, top-to-bottom reading order (no sidebar, no tables, no text boxes)
// - no photo, no icons, no skill bars; contact details as plain, selectable text in the body
// - standard section headings, consistent dates, real text bullets ("•")
// Roboto is used for full Turkish character support (Ş, İ, ğ, ı ...).
Font.register({
    family: 'Roboto',
    fonts: [
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf', fontWeight: 400 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf', fontWeight: 500 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf', fontWeight: 700 },
    ],
});
// Do not split words with hyphens: keeps keywords intact for parsers.
Font.registerHyphenationCallback((word) => [word]);

const INK = '#111827';
const MUTED = '#374151';
const ACCENT = '#1f3a8a';

const styles = StyleSheet.create({
    page: {
        fontFamily: 'Roboto',
        fontSize: 9.3,
        lineHeight: 1.3,
        color: INK,
        paddingTop: 26,
        paddingBottom: 26,
        paddingHorizontal: 42,
    },
    name: { fontSize: 20, fontWeight: 700, lineHeight: 1.2 },
    title: { fontSize: 11, fontWeight: 500, color: ACCENT, marginTop: 2 },
    contact: { fontSize: 9, color: MUTED, marginTop: 3 },
    link: { color: MUTED, textDecoration: 'none' },
    section: { marginTop: 8 },
    sectionTitle: {
        fontSize: 10.5,
        fontWeight: 700,
        color: ACCENT,
        letterSpacing: 0.6,
        borderBottomWidth: 0.75,
        borderBottomColor: '#9ca3af',
        paddingBottom: 2,
        marginBottom: 5,
    },
    paragraph: { color: MUTED },
    item: { marginBottom: 4 },
    itemHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    itemTitle: { fontWeight: 700, flexShrink: 1, paddingRight: 8 },
    itemDate: { color: MUTED },
    itemSub: { color: MUTED, marginBottom: 1 },
    bulletRow: { flexDirection: 'row', marginTop: 1 },
    bulletChar: { width: 9 },
    bulletText: { flex: 1, color: MUTED },
    refs: { fontSize: 8.5, color: MUTED },
    skillLine: { marginBottom: 2 },
    skillLabel: { fontWeight: 700 },
});

function splitCompany(company: string) {
    const parts = company.split('|').map((p) => p.trim()).filter(Boolean);
    if (parts.length >= 3) return { org: parts[0], location: parts[1], period: parts.slice(2).join(' ') };
    if (parts.length === 2) return { org: parts[0], location: '', period: parts[1] };
    return { org: company, location: '', period: '' };
}

const stripQuotes = (s: string) => s.replace(/^["']|["']$/g, '').trim();
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const Bullet = ({ children }: { children: React.ReactNode }) => (
    <View style={styles.bulletRow}>
        <Text style={styles.bulletChar}>•</Text>
        <Text style={styles.bulletText}>{children}</Text>
    </View>
);

const Section = ({ title, children, newPage = false }: { title: string; children: React.ReactNode; newPage?: boolean }) => (
    <View style={styles.section} break={newPage}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {children}
    </View>
);

// Contacts shown on the PDF, as full plain-text URLs so parsers and humans can read them.
const pdfContactTypes = ['email', 'website', 'linkedin', 'github', 'hackerone'];

interface CVDocumentProps {
    t: CvContent;
    lang: Lang;
}

const CVDocument: React.FC<CVDocumentProps> = ({ t, lang }) => {
    const contacts = profile.contacts.filter((c) => pdfContactTypes.includes(c.type));
    const primary = contacts.filter((c) => c.type === 'email' || c.type === 'website');
    const profiles = contacts.filter((c) => c.type !== 'email' && c.type !== 'website');
    const location = `${profile.location.city}, ${profile.location.country}`;

    return (
        <Document title={`${profile.name} - CV`} author={profile.name} subject={t.title} language={lang}>
            <Page size="A4" style={styles.page}>
                {/* Header: name, target title, contact line (in body, not in a page header) */}
                <Text style={styles.name}>{lang === 'tr' ? 'AHMET MERSİN' : 'AHMET MERSIN'}</Text>
                <Text style={styles.title}>{t.title}</Text>
                <Text style={styles.contact}>
                    {[location, ...primary.map((c) => (c.type === 'email' ? c.label : bare(c.url)))].join('  |  ')}
                </Text>
                <Text style={styles.contact}>
                    {profiles.map((c, i) => (
                        <Text key={c.type}>
                            {i > 0 ? '  |  ' : ''}
                            <Link src={c.url} style={styles.link}>{bare(c.url)}</Link>
                        </Text>
                    ))}
                </Text>

                <Section title={t.summaryTitle}>
                    <Text style={styles.paragraph}>{stripQuotes(t.summary)}</Text>
                </Section>

                <Section title={t.knowHow}>
                    {profile.skillGroups.map((g) => (
                        <Text key={g.en} style={styles.skillLine}>
                            <Text style={styles.skillLabel}>{g[lang]}: </Text>
                            <Text style={styles.paragraph}>{skillItems(g, lang).join(', ')}</Text>
                        </Text>
                    ))}
                </Section>

                <Section title={t.workExperience}>
                    {t.experiences.map((exp) => {
                        const c = splitCompany(exp.company);
                        return (
                            <View key={`${exp.role}-${exp.company}`} style={styles.item} wrap={false}>
                                <View style={styles.itemHeader}>
                                    <Text style={styles.itemTitle}>{exp.role}</Text>
                                    <Text style={styles.itemDate}>{c.period}</Text>
                                </View>
                                <Text style={styles.itemSub}>{c.org}{c.location ? `, ${c.location}` : ''}</Text>
                                {exp.tasks.map((task) => <Bullet key={task}>{task}</Bullet>)}
                            </View>
                        );
                    })}
                </Section>

                <Section title={t.achievements} newPage>
                    {t.notablePoints.map((p) => {
                        const refs = p.links ? p.links.map((l) => l.url) : p.link ? [p.link] : [];
                        return (
                            <View key={p.title} style={styles.item} wrap={false}>
                                <Text style={styles.itemTitle}>{p.title}</Text>
                                <Text style={styles.paragraph}>{p.desc}</Text>
                                {refs.filter((u) => u.startsWith('http')).map((u) => (
                                    <Link key={u} src={u} style={[styles.link, styles.refs]}>{u}</Link>
                                ))}
                            </View>
                        );
                    })}
                </Section>

                {t.patents.length > 0 && (
                    <Section title={t.patentsTitle}>
                        {t.patents.map((p) => (
                            <View key={p.name} style={styles.item} wrap={false}>
                                <Text style={styles.itemTitle}>{p.name}: {p.title} ({p.kind})</Text>
                                <Text style={styles.paragraph}>{p.identifier}{p.dates ? `  |  ${p.dates}` : ''}</Text>
                                {p.scope && <Text style={styles.paragraph}>{p.scope}</Text>}
                            </View>
                        ))}
                    </Section>
                )}

                <Section title={t.education}>
                    {t.educationList.map((e) => (
                        <View key={`${e.school}-${e.dates}`} style={styles.itemHeader}>
                            <Text style={styles.itemTitle}>{e.degree}, {e.school}</Text>
                            <Text style={styles.itemDate}>{e.dates}</Text>
                        </View>
                    ))}
                </Section>

                <Section title={t.certificates}>
                    {t.certList.map((cert) => <Bullet key={cert}>{cert}</Bullet>)}
                </Section>
            </Page>
        </Document>
    );
};

export default CVDocument;
