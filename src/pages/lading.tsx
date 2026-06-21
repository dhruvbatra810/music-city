import { useNavigate } from 'react-router';
import landingBackground from '../assets/landingBackground.mp4';
import LandingPageCard from '../components/card/landingPageCard';
import LastFm from '@/components/landingPage/inputlastfm';
import SpotifyFileDrop from '@/components/landingPage/spotify';

function MusicNoteIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
        </svg>
    );
}

function DownloadIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
    );
}

function CrosshairIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
            <line x1="12" y1="2" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="2" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="22" y2="12" />
        </svg>
    );
}

export default function Landing() {
    const navigate = useNavigate();

    const cards = [
        {
            label: 'Connect',
            icon: <MusicNoteIcon />,
            iconBg: 'bg-parchment',
            title: 'Last.fm',
            description: "Enter your username — we'll fetch your top artists, tracks, and tags.",
            onClick: () => { },
            disabled: false,
            dialogTitle:
                <div>
                    <p className='text-parchment-dark text-sm '>Last.fm</p>
                    <div className='text-4xl text-ink font-handwritten'>Enter your username</div>
                    <div className='text-sm text-popover-foreground tracking-wide mt-4'>We'll pull your top artists, tracks, albums, and tags via the Last.fm API. Nothing is stored.</div>
                </div>,
            dialogContent: <LastFm />
        },
        {
            label: 'Upload',
            icon: <DownloadIcon />,
            iconBg: 'bg-district-indie/30',
            title: 'Spotify Export',
            description: 'Drop your Spotify data ZIP — parsed locally, nothing leaves your browser.',
            disabled: true,
            dialogTitle:
                <div>
                    <p className='text-parchment-dark text-sm '>S P O T I F Y</p>
                    <div className='text-4xl text-ink font-handwritten'>Upload your data</div>
                    <div className='text-sm text-popover-foreground tracking-wide mt-4'>Request your data from Spotify's privacy settings, then drop the ZIP here. Everything is parsed locally.</div>
                </div>,
            dialogContent: <SpotifyFileDrop />
        },
        {
            label: 'Explore',
            icon: <CrosshairIcon />,
            iconBg: 'bg-parchment-dark/60',
            title: 'Demo City',
            description: 'See a sample city built from four years of invented listening.',
            disabled: true,
            dialogTitle:
                <div></div>,
            dialogContent:
                <div></div>
        },
    ];

    return (
        <div className="w-full h-screen flex flex-col items-center justify-center bg-transparent">
            <video className="w-screen h-screen object-cover -z-10 absolute inset-0 opacity-50" autoPlay muted loop playsInline>
                <source src={landingBackground} type="video/mp4" />
            </video>

            <div className="z-10 flex flex-col items-center w-full max-w-xl px-6">
                <h1 className="text-8xl font-bold text-black mb-2 font-display">Music City</h1>
                <p className="text-2xl text-black mb-2">your listening, as a place</p>
                <p className="text-black text-center mb-10">Every artist is a building. Every genre is a district. Connect your listening history and watch your personal city rise from the paper.</p>

                <div className="flex flex-col gap-4 w-full">
                    {cards.map((card) => (
                        <LandingPageCard key={card.title} {...card} />
                    ))}
                </div>
            </div>
        </div>
    );
}
