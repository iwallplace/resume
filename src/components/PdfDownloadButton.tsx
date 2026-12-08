"use client";

import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import CVDocument from './CVDocument';
import type { CvContent, Lang } from '../data/cv';

// Loaded only in the browser (see page.tsx, ssr: false). @react-pdf/renderer's
// server build reads files with fs at import time, which Cloudflare Workers
// does not support, so it must never be imported during SSR.
export default function PdfDownloadButton({ t, lang, label }: { t: CvContent; lang: Lang; label: string }) {
    return (
        <PDFDownloadLink
            document={<CVDocument t={t} lang={lang} />}
            fileName={`Ahmet_Mersin_CV_${lang.toUpperCase()}.pdf`}
            className="mode-btn"
            style={{ textDecoration: 'none' }}
        >
            {({ loading }) => (loading ? '...' : label)}
        </PDFDownloadLink>
    );
}
