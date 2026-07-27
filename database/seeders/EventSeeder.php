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

        // Prize & fee by difficulty (from official Sargam 2026 brochure):
        // 1★ → fee:300,  I:10000,  II:8000,  III:6000
        // 2★ → fee:400,  I:15000,  II:10000, III:7000
        // 3★ → fee:600,  I:20000,  II:15000, III:10000
        // 4★ → fee:850,  I:50000,  II:40000, III:25000
        // 5★ → fee:3000, I:100000, II:50000, III:null

        $D1 = '2026-10-30'; // Day 1 — Friday
        $D2 = '2026-10-31'; // Day 2 — Saturday

        $events = [
            // ── Day 1 · 1 Star ────────────────────────────────────────
            [
                'day'         => $D1,
                'name'        => 'Freestyle Dance',
                'description' => '<p>Unleash your energy and creativity at the Freestyle Dance Competition! A stage with no rules and no limits, where dancers express themselves through raw moves, bold styles, and unstoppable rhythm. From hip-hop to desi grooves — bring your best and own the spotlight.</p><p><strong>Rules:</strong></p><ul><li>Round 1 – Qualifiers: solo performance, 60 seconds; top 16 advance</li><li>Round 2 – 1 vs 1: 60 seconds; top 8 advance</li><li>Final Round – 1 vs 1: solo performance, 2 minutes</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Basketball Quadrangle, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Sur-Sangam: Solo Singing',
                'description' => '<p>Bring forth the rich heritage and emotions of Indian classical singing at Sur-Sangam. Celebrate the timeless art of vocal expression with soul-stirring melodies and rhythmic beats.</p><p><strong>Rules:</strong></p><ul><li>Solo event; time limit 2+1 minutes</li><li>Only Indian classical solo songs are allowed</li><li>One musical instrument allowed</li><li>Karaoke tracks must be submitted to the coordinator at least one day before the event</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Falconry Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            [
                'day'         => $D1,
                'name'        => 'Turn Coat',
                'description' => '<p>A battle of wits testing how quickly you can argue both sides of the same topic. Present your case for and against the same proposition, then switch sides on command — versatility and quick thinking reign supreme. Held separately for Junior and Senior categories.</p><p><strong>Rules:</strong></p><ul><li>Solo event</li><li>Round 1: 1.5 minutes for, 1.5 minutes against</li><li>Final round: for and against, with up to 3 turn-coat switches at any point</li><li>Judged on content, clarity of expression, confidence, and transition of argument</li></ul>',
                'category'    => 'Jr./Sr.',
                'type'        => 'individual',
                'venue'       => 'Chanakya Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            [
                'day'         => $D1,
                'name'        => 'Art Wave – Painting',
                'description' => '<p>Let your imagination flow with colours in Art Wave, the ultimate on-the-spot painting competition. Be part of a celebration of art where every stroke tells a story.</p><p><strong>Rules:</strong></p><ul><li>Solo event; duration 3 hours</li><li>Theme announced on the spot</li><li>Participants must bring their own painting materials; drawing sheets provided</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Library Reading Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Pixel Fiesta – Photography',
                'description' => '<p>With just a camera, showcase vibrant stories, emotions, and moments where creativity meets the lens. Freeze time and express the beauty around you through captivating shots.</p><p><strong>Rules:</strong></p><ul><li>Solo event; 3-hour shoot window across campus</li><li>Submit best 3 photos, 8" x 12", soft copy in JPG format</li><li>Graphics/editing are not permitted</li><li>Theme given on the spot</li><li>Participants must bring their own photography equipment</li></ul>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Tejas Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Reel Making',
                'description' => '<p>Produce a powerful short reel (max 60 seconds) capturing the essence of strength, courage, resilience, and empowerment, while highlighting the vibrant Sargam 2026 campus décor. Documentary style, dramatic narrative, artistic expression, or motivational montage — as long as it conveys the theme. Held separately for Junior and Senior categories.</p><p><strong>Rules:</strong></p><ul><li>Solo event</li><li>Video must be vertical (reel format), 30–60 seconds</li><li>Must be an original creation; existing trends may only inspire, not be copied</li><li>Any offensive, derogatory, or indecent content leads to disqualification</li><li>Theme announced on the first day of the fest</li><li>Filming allowed anywhere on campus except classrooms, staff rooms, and labs</li></ul>',
                'category'    => 'Jr./Sr.',
                'type'        => 'individual',
                'venue'       => 'Library Video Conference Room, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 80,
            ],
            [
                'day'         => $D1,
                'name'        => 'Gaming',
                'description' => '<p>Get ready to race, score, and battle it out across three sub-events — Need for Speed: Most Wanted, FIFA, and Call of Duty. Whether you\'re a speed demon, a football strategist, or a tactical shooter, this is your chance to claim victory.</p><p><strong>Rules:</strong></p><ul><li>NFS – Most Wanted: Round 1 Sprint, Round 2 Circuit</li><li>FIFA: 2 players per team, knockout format, 4-minute halves, penalties to break draws</li><li>Call of Duty: solo event, 100 players per match, mobile gaming only (no iPad)</li></ul>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Computer Lab, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 100,
            ],
            [
                'day'         => $D1,
                'name'        => 'Instrumental Solo',
                'description' => '<p>A celebration of rhythm, melody, and harmony without the use of words. Showcase your musical talent through any instrument of your choice.</p><p><strong>Rules:</strong></p><ul><li>Solo event; duration 3 minutes</li><li>Any musical instrument allowed (string, percussion, wind, keyboard, etc.) — participants bring their own</li><li>Pre-recorded tracks, beats, or background music are not permitted</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Manthan Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            [
                'day'         => $D1,
                'name'        => 'Emotion Switch',
                'description' => '<p>A solo performance event testing acting range through rapid, on-cue emotional transitions. It\'s a test of spontaneity, creativity, and emotional versatility on stage.</p><p><strong>Rules:</strong></p><ul><li>Solo event; duration 2 minutes</li><li>Participant is assigned 2–3 emotions</li><li>Judges may call "switch" at any time — the participant must instantly shift to the next emotion</li><li>Pre-scripted pieces are allowed but must adapt smoothly to emotion switches</li><li>Offensive or derogatory content is strictly prohibited</li></ul>',
                'category'    => 'Common',
                'type'        => 'individual',
                'venue'       => 'Falconry Seminar Hall, NHCE',
                'difficulty'  => 1,
                'price'       => 300.00,
                'first_price' => 10000.00, 'second_price' => 8000.00, 'third_price' => 6000.00,
                'min' => null, 'max' => null, 'max_participants' => 60,
            ],
            // ── Day 1 · 2 Star ────────────────────────────────────────
            [
                'day'         => $D1,
                'name'        => 'Ad-Mad',
                'description' => '<p>A fun-filled advertising competition where creativity meets marketing! Teams of two conceptualise and perform a short advertisement on a given product, service, or theme — blending humour, originality, and selling skills into one exciting act.</p><p><strong>Rules:</strong></p><ul><li>Team of 2</li><li>Maximum 3 minutes per team</li><li>Product/service/theme given on the spot, with 1 minute to prepare</li><li>Vulgar, offensive, or sensitive content leads to disqualification</li></ul>',
                'category'    => 'Common',
                'type'        => 'duo',
                'venue'       => 'Manthan Seminar Hall, NHCE',
                'difficulty'  => 2,
                'price'       => 400.00,
                'first_price' => 15000.00, 'second_price' => 10000.00, 'third_price' => 7000.00,
                'min' => 2, 'max' => 2, 'max_participants' => 60,
            ],

            // ── Day 2 · 2 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Sur Milan – Group Singing',
                'description' => '<p>Bring together voices in perfect harmony to create a magical composition — a platform for groups to showcase vocal talent, creativity, and passion.</p><p><strong>Rules:</strong></p><ul><li>Team of 4–12 members; time limit 3+1 minutes</li><li>Up to two musical instruments, karaoke, or a music track are allowed</li><li>Only one team per college</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Auditorium, NHCE',
                'difficulty'  => 2,
                'price'       => 400.00,
                'first_price' => 15000.00, 'second_price' => 10000.00, 'third_price' => 7000.00,
                'min' => 4, 'max' => 12, 'max_participants' => 100,
            ],

            // ── Day 2 · 3 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Nukkad Natak – Street Play',
                'description' => '<p>Under the theme "Mahadevi", portray the strength, courage, wisdom, and resilience embodied by the divine feminine through powerful storytelling and impactful street theatre.</p><p><strong>Rules:</strong></p><ul><li>Team of 6–15 members; time limit 8+2 minutes including setup</li><li>Performed live in Hindi, English, or Kannada — no electrical equipment, all sound/music must be live</li><li>Original scripts encouraged; adaptations allowed with credit</li><li>Any vulgarity, obscenity, or derogatory language leads to disqualification</li><li>Teams are responsible for cleaning the area after their performance</li></ul>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Open Stage, NHCE',
                'difficulty'  => 3,
                'price'       => 600.00,
                'first_price' => 20000.00, 'second_price' => 15000.00, 'third_price' => 10000.00,
                'min' => 6, 'max' => 15, 'max_participants' => 150,
            ],
            [
                'day'         => $D2,
                'name'        => 'Battle of Bands',
                'description' => '<p>An electrifying musical showdown for college bands — where music does the talking and brings the stage to life with powerful, original performances.</p><p><strong>Rules:</strong></p><ul><li>Open to college bands only; team of 4–10 members</li><li>Time limit 5+3 minutes, including a 2-minute sound check</li><li>Synthesized beats and pre-recorded music are not allowed</li><li>Kannada, Hindi, English, or fusion permitted</li><li>Only a standard 5-piece drum kit, microphones, and amplifiers are provided</li><li>Selection is based on a demo tape submitted to the coordinator in advance</li></ul>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 3,
                'price'       => 600.00,
                'first_price' => 20000.00, 'second_price' => 15000.00, 'third_price' => 10000.00,
                'min' => 4, 'max' => 10, 'max_participants' => 100,
            ],
            [
                'day'         => $D2,
                'name'        => 'Short Movie Making',
                'description' => '<p>Create a compelling short film exploring the essence of Mahadevi — the embodiment of strength, wisdom, compassion, and transformation — through the power of the divine feminine, resilience, or the triumph of good over evil.</p><p><strong>Rules:</strong></p><ul><li>Team of 2–6 members; runtime 5 minutes; language English</li><li>Content must be original and not previously posted on social media</li><li>Judged on storytelling, cinematography, and screenplay</li><li>Obscenity and vulgarity of any kind lead to disqualification</li></ul>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Tejas Seminar Hall, NHCE',
                'difficulty'  => 3,
                'price'       => 600.00,
                'first_price' => 20000.00, 'second_price' => 15000.00, 'third_price' => 10000.00,
                'min' => 2, 'max' => 6, 'max_participants' => 60,
            ],

            // ── Day 2 · 4 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Fashion Show',
                'description' => '<p>A celebration of India\'s incredible diversity — teams represent one Indian state and showcase stunning attires from its different regions, honouring the artisans, traditions, and history that make the country\'s heritage magnificent.</p><p><strong>Rules:</strong></p><ul><li>Team of 8–14 members; time limit 6+2 minutes including stage setup</li><li>Each team represents one Indian state, with a brief walk/presentation highlighting how the attire reflects strength, grace, and diversity</li><li>Accessories and props that complement the outfits are encouraged</li></ul>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Auditorium, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 50000.00, 'second_price' => 40000.00, 'third_price' => 25000.00,
                'min' => 8, 'max' => 14, 'max_participants' => 140,
            ],
            [
                'day'         => $D2,
                'name'        => 'Desi Beats – Fusion Dhamaka',
                'description' => '<p>Showcase the diversity and vibrancy of India through an electrifying fusion of dance styles, rhythms, and languages — blending three or more Indian songs from different regions into one seamless performance. Exclusively for the Junior category.</p><p><strong>Rules:</strong></p><ul><li>Team of 6–12 members; time limit 5+1 minutes including stage setup</li><li>Performance must fuse a minimum of 3 languages/regional styles</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Jr.',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 50000.00, 'second_price' => 40000.00, 'third_price' => 25000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],
            [
                'day'         => $D2,
                'name'        => 'Beat the Street – Hip Hop & Street Dance',
                'description' => '<p>Tap into your inner rhythm and feel the pulse of the streets! An electrifying dance battle where hip-hop and street style bring together the best dancers to showcase their moves, creativity, and raw energy. Held separately for Junior and Senior categories.</p><p><strong>Rules:</strong></p><ul><li>Team of 6–12 members; time limit 5+1 minutes including stage setup</li><li>Only one team per college</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Jr./Sr.',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 50000.00, 'second_price' => 40000.00, 'third_price' => 25000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],
            [
                'day'         => $D2,
                'name'        => 'Contemporary',
                'description' => '<p>Blend technique with raw emotion, telling stories through fluidity, grace, and innovation — celebrating creativity, passion, and artistry as dancers push the boundaries of contemporary dance.</p><p><strong>Rules:</strong></p><ul><li>Team of 6–12 members; time limit 5+1 minutes including stage setup</li><li>Only one team per college</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Auditorium, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 50000.00, 'second_price' => 40000.00, 'third_price' => 25000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],
            [
                'day'         => $D2,
                'name'        => 'Dances of India – Group',
                'description' => '<p>A spectacular celebration of India\'s rich cultural heritage, showcasing classical, folk, and tribal dance forms from across the country — weaving together stories of devotion, valour, love, and festivity through a single Indian state\'s tradition. Exclusively for the Senior category.</p><p><strong>Rules:</strong></p><ul><li>Team of 6–12 members; performance must feature a dance form from one Indian state</li><li>Time limit 5+2 minutes including stage setup</li><li>Only one team per college</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Sr.',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 4,
                'price'       => 850.00,
                'first_price' => 50000.00, 'second_price' => 40000.00, 'third_price' => 25000.00,
                'min' => 6, 'max' => 12, 'max_participants' => 120,
            ],

            // ── Day 2 · 5 Star ────────────────────────────────────────
            [
                'day'         => $D2,
                'name'        => 'Mega Event – Shakti',
                'description' => '<p>The crown jewel of Sargam — a spectacular dance-cum-drama performance celebrating the eternal power, courage, wisdom, and compassion of the Divine Feminine. Through powerful choreography, storytelling, and visual effects, the performance portrays Shakti as the supreme force that creates, nurtures, protects, and transforms — from the fierce warrior who destroys darkness to the nurturing mother who inspires hope and harmony.</p><p><strong>Rules:</strong></p><ul><li>Team of 10–20 members; time limit 8+2 minutes including stage setup</li><li>Only one team per college</li><li>One representative must be present at the console during the performance</li><li>Dangerous props are not allowed</li><li>Judge\'s decision is final</li></ul>',
                'category'    => 'Common',
                'type'        => 'group',
                'venue'       => 'Main Stage, NHCE',
                'difficulty'  => 5,
                'price'       => 3000.00,
                'first_price' => 100000.00, 'second_price' => 50000.00, 'third_price' => null,
                'min' => 10, 'max' => 20, 'max_participants' => 200,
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
