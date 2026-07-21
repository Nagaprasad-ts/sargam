<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Event;
use App\Models\Category;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::whereIn('name', ['Common', 'Jr.', 'Sr.', 'Jr./Sr.'])
            ->pluck('id', 'name');

        // Prize & fee by difficulty (from brochure):
        // 1★ → fee:300,  I:6000,   II:5000,  III:4000
        // 2★ → fee:400,  I:9000,   II:7000,  III:5000
        // 3★ → fee:600,  I:10000,  II:8000,  III:6000
        // 4★ → fee:850,  I:25000,  II:20000, III:15000
        // 5★ → fee:3000, I:100000, II:50000, III:null

        $D1 = '2026-10-30'; // Day 1 — Friday
        $D2 = '2026-10-31'; // Day 2 — Saturday

        $events = [
            // ── Day 1 · 1 Star ────────────────────────────────────────
            [
                'day'         => $D1,
                'name'        => 'Freestyle Dance',
                'description' => '<p>Unleash your energy and creativity at the Freestyle Dance Competition — a stage with no rules and no limits, where dancers express themselves through raw moves, bold style, and unstoppable rhythm. From hip-hop to desi grooves, bring your best and own the spotlight!</p>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Basketball Quadrangle, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Sur-Sangam: Solo Singing',
                'description' => '<p>A celebration of Indian classical vocal artistry where performers showcase soul-stirring melodies and rhythmic beats. Only Indian classical solo songs are permitted. One musical instrument allowed. Performance time: 2 + 1 minutes.</p>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Falconry Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            [
                'day'         => $D1,
                'name'        => 'Turn Coat',
                'description' => '<p>A debate competition requiring participants to argue both sides of a proposition. Contestants must demonstrate versatility by presenting arguments for and against the same topic. First round: 1.5 minutes each side; finals allow up to 3 argument switches. Held separately for Junior and Senior categories.</p>',
                'category'    => 'Jr./Sr.',
                'type'        => 'individual',
                'venue'       => 'Chanakya Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            [
                'day'         => $D1,
                'name'        => 'Art Wave – Painting',
                'description' => '<p>Let your imagination flow with colours in this on-the-spot painting competition. The theme is announced at the event and participants have 3 hours to complete their artwork. Participants must supply their own painting materials; drawing sheets are provided.</p>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Library Reading Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Pixel Fiesta – Photography',
                'description' => '<p>Showcase your photographic skills by capturing vibrant stories, emotions, and moments where creativity meets the lens. Participants have a 3-hour window to shoot within the campus. Submit your best 3 images in JPG format (8" x 12"). Theme revealed on-site. Participants must bring their own equipment.</p>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Tejas Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Reel Making',
                'description' => '<p>Create a vertical short reel (30-60 seconds) on a given patriotic theme incorporating Sargam campus decorations. Content may be documentary, dramatic, artistic, or motivational. Videos must be original and filmed entirely on campus. Theme announced at the start of the festival. Held separately for Junior and Senior categories.</p>',
                'category'    => 'Jr./Sr.',
                'type'        => 'individual',
                'venue'       => 'Library Video Conference Room, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Gaming',
                'description' => '<p>Get ready to race, score, and battle it out across three sub-events: Need for Speed – Most Wanted (solo), FIFA (duo), and Call of Duty (solo). The event features fast-paced competition testing speed, football strategy, and tactical shooting skills.</p>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Computer Lab, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 100,
            ],
            [
                'day'         => $D1,
                'name'        => 'Instrumental Solo',
                'description' => '<p>A celebration of musical expression through instruments — participants showcase their talent in rhythm, melody, and harmony without the use of words, using any instrument of their choice. Pre-recorded audio/background music is prohibited. Performance time: 3 minutes maximum.</p>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Manthan Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            [
                'day'         => $D1,
                'name'        => 'Emotion Switch',
                'description' => '<p>A solo performance competition testing acting prowess through rapid emotional transitions. Participants receive 2-3 assigned emotions and must instantly switch between them when judges call "switch." Pre-scripted pieces are permitted but must adapt smoothly to emotion changes. Performance time: 2 minutes.</p>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Falconry Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 6000.00, 'second_price' => 5000.00, 'third_price' => 4000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            // ── Day 1 · 2 Star ────────────────────────────────────────
            [
                'day'         => $D1,
                'name'        => 'Ad-Mad',
                'description' => '<p>A fun-filled advertising competition where creativity meets marketing! Teams of two conceptualise and perform a short advertisement on a given product, service, or theme. Theme revealed on-site with 1 minute preparation time. Performance time: 3 minutes maximum.</p>',
                'category'    => 'Common',
                'type'        => 'duo',
                'venue'       => 'Manthan Seminar Hall, NHCE',
                'difficulty'  => 2,
                'price'       => 400.00,
                'first_price' => 9000.00, 'second_price' => 7000.00, 'third_price' => 5000.00,
                'min' => 2, 'max' => 2, 'max_participants' => 60,
            ],

            // ── Day 2 · 2 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Sur Milan – Group Singing',
                'description' => '<p>A vocal ensemble platform where voices in perfect harmony create a magical composition — enabling groups to display their musical abilities and create captivating melodies. Up to two musical instruments, karaoke, or music tracks permitted. Performance time: 3 + 1 minutes.</p>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Auditorium, NHCE',
                'difficulty'  => 2,
                'price'       => 400.00,
                'first_price' => 9000.00, 'second_price' => 7000.00, 'third_price' => 5000.00,
                'min' => 4, 'max' => 12, 'max_participants' => 100,
            ],

            // ── Day 2 · 3 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Nukkad Natak – Street Play',
                'description' => '<p>A street play competition focused on themes of patriotism, sacrifice, and the spirit of unity. Teams create socially relevant performances through impactful storytelling. Live music/sound only; collar mics provided. Languages: Hindi, English, or Kannada. Performance time: 8 + 2 minutes including setup.</p>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Open Stage, NHCE',
                'difficulty'  => 3,
                'price'       => 600.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => 6, 'max' => 15, 'max_participants' => 150,
            ],
            [
                'day'         => $D2,
                'name'        => 'Battle of Bands',
                'description' => '<p>An electrifying musical competition where college bands perform live in Kannada, Hindi, English, or fusion. Music does the talking and brings the stage to life with powerful performances. Teams compete in an evening of raw energy and musical excellence. Performance time: 5 + 3 minutes including a 2-minute sound check.</p>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 3,
                'price'       => 600.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => 4, 'max' => 10, 'max_participants' => 100,
            ],
            [
                'day'         => $D2,
                'name'        => 'Short Movie Making',
                'description' => '<p>Participants create original short films (5-10 minutes) centered on a given patriotic theme. Submissions are judged on storytelling, cinematography, and screenplay. Content must be original, free of obscenity, and unpublished on social media prior to submission.</p>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Tejas Seminar Hall, NHCE',
                'difficulty'  => 3,
                'price'       => 600.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => 2, 'max' => 6, 'max_participants' => 60,
            ],

            // ── Day 2 · 4 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Fashion Show',
                'description' => '<p>A celebration of Indian heritage where teams represent any one Indian state and showcase stunning attires from different regions of that state. Each presentation includes a walk highlighting how the attire reflects the strength, grace, and diversity of India. Accessories and props are encouraged. Performance time: 6 + 2 minutes including setup.</p>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Auditorium, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 25000.00, 'second_price' => 20000.00, 'third_price' => 15000.00,
                'min' => 8, 'max' => 14, 'max_participants' => 140,
            ],
            [
                'day'         => $D2,
                'name'        => 'Desi Beats – Fusion Dhamaka',
                'description' => '<p>A fusion dance competition exclusively for Junior category where teams showcase India\'s cultural diversity by blending three or more Indian songs from different languages, regions, or states. Teams perform choreographed routines transitioning between styles like Punjabi Bhangra, Tamil Bharatanatyam, and Marathi Lavani. Performance time: 5 + 1 minutes.</p>',
                'category'    => 'Jr.',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 25000.00, 'second_price' => 20000.00, 'third_price' => 15000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],
            [
                'day'         => $D2,
                'name'        => 'Beat the Street – Hip Hop & Street Dance',
                'description' => '<p>Bring fresh moves and new ideas to the stage in this high-energy hip hop and street dance competition. The event emphasises self-expression and storytelling through dance. Held separately for Junior and Senior categories. Performance time: 5 + 1 minutes including stage setup.</p>',
                'category'    => 'Jr./Sr.',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 25000.00, 'second_price' => 20000.00, 'third_price' => 15000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],
            [
                'day'         => $D2,
                'name'        => 'Contemporary',
                'description' => '<p>Blend technique with raw emotion, telling stories through fluidity, grace, and innovation. Participants showcase contemporary dance performances that celebrate artistic expression through movement. Performance time: 5 + 1 minutes including stage setup. Only one team per college permitted.</p>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Auditorium, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 25000.00, 'second_price' => 20000.00, 'third_price' => 15000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],
            [
                'day'         => $D2,
                'name'        => 'Dances of India – Group',
                'description' => '<p>A celebration of India\'s classical, folk, and tribal dance forms — showcasing a vibrant medley representing different states. Exclusively for Senior category. Each team performs a dance form from a single Indian state. Performance time: 5 + 2 minutes including stage setup. Only one team per college allowed.</p>',
                'category'    => 'Sr.',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 25000.00, 'second_price' => 20000.00, 'third_price' => 15000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],

            // ── Day 2 · 5 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Mega Event – Hind Ke Veer',
                'description' => '<p>The crown jewel of Sargam — a grand tribute to the bravehearts of India. An inter-college mega performance event celebrating the valor, sacrifice, and spirit of the Indian armed forces through music, dance, drama, and art. The most prestigious stage at Sargam, open to all. Only one team per college permitted.</p>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Main Auditorium, NHCE',
                'difficulty'  => 5,
                'price'       => 3000.00,
                'first_price' => 100000.00, 'second_price' => 50000.00, 'third_price' => null,
                'min' => 15, 'max' => 40, 'max_participants' => 400,
            ],
        ];

        foreach ($events as $data) {
            $categoryKey = $data['category'];
            $day         = $data['day'];
            unset($data['category'], $data['day']);

            Event::updateOrCreate(
                ['slug' => Str::slug($data['name'])],
                array_merge($data, [
                    'slug'                     => Str::slug($data['name']),
                    'category_id'              => $categories[$categoryKey],
                    'event_start_date'         => $day,
                    'event_end_date'           => null,
                    'start_time'               => '09:00:00',
                    'end_time'                 => '18:00:00',
                    'banner_image_events_page' => null,
                    'banner_image_desktop'     => null,
                    'banner_image_mobile'      => null,
                    'is_active'                => true,
                ])
            );
        }

        $this->command->info('Seeded 20 events: 10 on Day 1 (30 Oct), 10 on Day 2 (31 Oct).');
    }
}
