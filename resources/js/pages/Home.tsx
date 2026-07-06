import { Head } from '@inertiajs/react';
import AboutTheme from '@/components/home/AboutTheme';
import EventsShowcase from '@/components/home/EventsShowcase';
import GallerySection from '@/components/home/GallerySection';
import Hero from '@/components/home/Hero';
import RegisterCTA from '@/components/home/RegisterCTA';
import StatsBar from '@/components/home/StatsBar';
import Layout from '@/components/Layout';
import type { Event, Category } from '@/types/event';

interface HomeProps { events: Event[]; categories: Category[]; }

export default function Home({ events }: HomeProps) {
    return (
        <Layout>
            <Head title="Home" />

            <Hero events={events} />
            <AboutTheme />
            <StatsBar />
            <EventsShowcase events={events} />
            <GallerySection />
            <RegisterCTA />
        </Layout>
    );
}
