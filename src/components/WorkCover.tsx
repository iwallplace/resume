import React from 'react';

// Cover art for the "Built" shelf. Each drawing shows what the project does.
const art: Record<string, { bg: string; ink: string; draw: React.ReactNode }> = {
    'SIGINT Radar': {
        bg: '#0d3b2e', ink: '#d9ffe9',
        draw: (
            <g fill="none" stroke="#54e39a" strokeWidth="1.2">
                <circle cx="60" cy="124" r="48" /><circle cx="60" cy="124" r="32" /><circle cx="60" cy="124" r="16" />
                <path d="M12 124H108M60 76V172" opacity=".45" />
                <path d="M60 124L60 76A48 48 0 0 1 101.6 100Z" fill="#54e39a" fillOpacity=".35" stroke="none" />
                <g fill="#fff" stroke="none"><circle cx="82" cy="99" r="3" /><circle cx="38" cy="140" r="2.4" /><circle cx="73" cy="150" r="2" /></g>
            </g>
        ),
    },
    'VLC Time Study': {
        bg: '#ff8a1f', ink: '#1d0f00',
        draw: (
            <g>
                <circle cx="60" cy="112" r="34" fill="#fff" /><path d="M51 95L79 112L51 129Z" fill="#1d0f00" />
                <path d="M12 164H108" stroke="#1d0f00" strokeWidth="2" />
                {[12, 28, 40, 63, 74, 95, 108].map((x) => <path key={x} d={`M${x} 157V171`} stroke="#1d0f00" strokeWidth="2" />)}
            </g>
        ),
    },
    'DeepL Excel Translator': {
        bg: '#f4f1e8', ink: '#10231a',
        draw: (
            <g>
                {[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3].map((c) => (
                    <rect key={`${r}-${c}`} x={12 + c * 24} y={88 + r * 14} width="23" height="13"
                        fill={r === 0 ? '#1d7a4c' : (r + c) % 3 === 0 ? '#9fd8b8' : '#fff'} />
                )))}
                <path d="M30 129H86M76 119L87 129L76 139" fill="none" stroke="#0f2b46" strokeWidth="5" />
            </g>
        ),
    },
    'ML-DC1': {
        bg: '#3a2bd6', ink: '#fff',
        draw: (
            <g>
                {[52, 40, 28].map((r, i) => <circle key={r} cx="60" cy="118" r={r} fill="#ffd84d" opacity={0.16 + i * 0.14} />)}
                <rect x="38" y="104" width="44" height="32" rx="5" fill="#fff" /><rect x="43" y="109" width="34" height="18" rx="2" fill="#14103f" />
                <path d="M54 136L50 146H70L66 136Z" fill="#fff" /><path d="M14 147H106" stroke="#fff" strokeWidth="2" />
            </g>
        ),
    },
    'ML-RF1': {
        bg: '#c5203a', ink: '#fff',
        draw: (
            <g fill="none" strokeWidth="2.4">
                {[0, 1, 2, 3, 4].map((i) => (
                    <path key={i} d={`M${8 + i * 18} 162C${18 + i * 18} 162 ${17 + i * 18} 96 ${24 + i * 18} 96S${30 + i * 18} 162 ${40 + i * 18} 162`}
                        stroke="#fff" fill={i === 2 ? '#ffd84d' : 'none'} />
                ))}
                <path d="M8 162H112" stroke="#fff" />
            </g>
        ),
    },
};

export default function WorkCover({ name }: { name: string }) {
    const cover = art[name] ?? { bg: '#23262b', ink: '#fff', draw: null };
    return (
        <span className="cover" style={{ background: cover.bg, color: cover.ink }}>
            <svg viewBox="0 0 120 186" aria-hidden="true">{cover.draw}</svg>
            <span className="cover-name">{name}</span>
        </span>
    );
}
