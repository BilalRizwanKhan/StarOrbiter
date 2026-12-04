from datetime import date, datetime, timezone
import hashlib
from pathlib import Path
import random
import re

from app.db.database import get_connection
from app.models.schemas import (
    DailyChallengeResponse,
    DailyLeaderboardResponse,
    DailyQuestionItem,
    LeaderboardEntry,
)
from app.services.agent_tools import get_weak_categories_tool

QUESTIONS_PER_DAY = 10
DAILY_TIME_LIMIT_SECONDS = 25

# Track 1: Global Classic (30 open-ended everyday prompts)
DAILY_PROMPT_BANK: tuple[tuple[str, str, str, str], ...] = (
    ("daily-night-sky", "Nature & Cosmos", "Name something you might see when looking up at the sky.", "Skip 'sun' or 'moon'—constellations, meteors, or auroras earn top Google Search rarity."),
    ("daily-train-station", "Travel & Transit", "Name something you find inside a train station or airport.", "Skip 'ticket'—luggage lockers, departure boards, or runways score high."),
    ("daily-backpack", "Everyday Carry", "Name an object someone might carry inside a backpack.", "Go beyond 'book'—compass, thermos, or sketchbook earn bonus XP."),
    ("daily-bakery", "Food & Drink", "Name a baked good, pastry, or ingredient found in a bakery.", "Skip plain 'bread'—croissants, sourdough, or cardamom score higher."),
    ("daily-ocean", "Oceans & Sea Life", "Name a creature or object you might encounter in the ocean.", "Go rarer than 'fish'—seahorse, coral, jellyfish, or anchor win big."),
    ("daily-music-stage", "Arts & Music", "Name a musical instrument or piece of stage equipment.", "Guitar and piano are common; cello, flute, or metronome score rare tiers."),
    ("daily-winter-cozy", "Seasons & Weather", "Name something that keeps you warm on a cold winter night.", "Try hearth items, scarves, mittens, or hot drinks instead of just 'coat'."),
    ("daily-garden", "Plants & Outdoors", "Name a flower, tree, or tool you might find in a garden.", "Skip 'rose'—watering can, bonsai, lavender, or spade rank higher."),
    ("daily-desk-setup", "Office & Studio", "Name an item sitting on a professional's desk.", "Avoid 'computer'—fountain pen, stapler, globe, or lamp earn higher rarity."),
    ("daily-festival", "Culture & Celebration", "Name something you see or hear at a street festival.", "Paper lanterns, fireworks, drums, or confetti beat generic answers."),
    ("daily-science-lab", "Health & Science", "Name a tool or object found in a clinic or science lab.", "Microscope, beaker, stethoscope, or prism outscore 'medicine'."),
    ("daily-camping", "Adventure", "Name something essential you pack for a camping trip.", "Skip 'tent'—hammock, lantern, canteen, or compass score Ultra Rare."),
    ("daily-kitchen-tool", "Home & Cooking", "Name a utensil or tool used while cooking dinner.", "Skip 'spoon'—whisk, colander, mortar, or spatula earn rare XP."),
    ("daily-library", "Books & Learning", "Name something you find inside a quiet library.", "Go beyond 'book'—bookmark, atlas, encyclopedia, or reading lamp."),
    ("daily-beach-day", "Summer & Outdoors", "Name something people bring or see at the beach.", "Skip 'sand'—parasol, seashell, surfboard, or lighthouse score high."),
    ("daily-art-studio", "Creativity", "Name a tool or material an artist uses in a studio.", "Easel, palette, charcoal, or chisel beat 'pen' and 'paper'."),
    ("daily-sports-gear", "Sports & Fitness", "Name a piece of equipment used in any sport.", "Skip 'ball'—racket, stopwatch, whistle, or javelin score rare."),
    ("daily-coffee-shop", "Cafés & Social", "Name something you see, hear, or order in a café.", "Espresso tamper, saucer, cinnamon, or croissant outscore 'coffee'."),
    ("daily-toolbox", "DIY & Craft", "Name a tool or hardware item kept in a toolbox.", "Skip 'hammer'—wrench, level, pliers, or measuring tape score higher."),
    ("daily-forest-walk", "Wilderness", "Name a plant, animal, or natural feature in a forest.", "Acorn, moss, woodpecker, or waterfall beat 'tree'."),
    ("daily-bedroom", "Home & Rest", "Name an object commonly found in a bedroom.", "Skip 'bed'—wardrobe, alarm clock, quilt, or lampshade score higher."),
    ("daily-street-market", "Markets & Produce", "Name a spice, fruit, or herb sold at an open-air market.", "Saffron, pomegranate, fig, or basil beat 'apple' and 'banana'."),
    ("daily-rainstorm", "Weather", "Name something associated with a thunderstorm or rainy day.", "Skip 'rain'—lightning, puddle, raincoat, or thunderclap score well."),
    ("daily-museum", "History & Culture", "Name something displayed inside a history or art museum.", "Sculpture, tapestry, fossil, or amphora beat 'painting'."),
    ("daily-cinema", "Film & Theater", "Name something you find in a movie theater or stage play.", "Projector, curtain, spotlight, or balcony beat 'screen'."),
    ("daily-farm", "Countryside", "Name an animal, crop, or structure on a farm.", "Windmill, tractor, beehive, or barley beat 'cow' and 'horse'."),
    ("daily-bathroom", "Daily Routine", "Name an item kept in a bathroom or washbasin area.", "Skip 'soap'—tweezers, bathrobe, mirror, or pumice score higher."),
    ("daily-mountain", "Geography", "Name something you see or use when hiking a mountain.", "Glacier, summit, crampons, or binoculars beat 'rock'."),
    ("daily-space", "Astronomy", "Name something found in outer space or space exploration.", "Nebula, satellite, comet, or telescope beat 'star' and 'planet'."),
    ("daily-celebration-food", "Feasts & Sweets", "Name a dessert or celebratory dish served on special occasions.", "Skip 'cake'—tart, soufflé, baklava, or pudding earn high rarity."),
)

# Track 2: Pakistan Career, Interview & Freelance Client-Speaking Track (written for working adults)
PK_CAREER_PROMPT_BANK: tuple[tuple[str, str, str, str], ...] = (
    ("pk-career-strength", "Job Interviews", "Say one strong adjective describing a reliable professional.", "Skip 'good' or 'nice'—high-impact words like 'meticulous', 'diligent', or 'steadfast' score 90+."),
    ("pk-career-problem", "Problem Solving", "Say a formal noun for an obstacle or delay in a project.", "Skip 'problem'—words like 'bottleneck', 'impediment', or 'hurdle' earn rare XP."),
    ("pk-career-growth", "Business & Freelancing", "Say a dictionary verb meaning to improve or grow rapidly.", "Skip 'grow'—try 'flourish', 'skyrocket', 'accelerate', or 'bolster'."),
    ("pk-career-teamwork", "Workplace Culture", "Name a quality needed for remote freelance collaboration.", "Skip 'honesty'—'empathy', 'accountability', 'candor', or 'synergy' rank higher."),
    ("pk-career-city", "Market Descriptions", "Say an adjective describing a bustling city like Karachi or Lahore.", "Skip 'big' or 'busy'—'vibrant', 'cosmopolitan', 'sprawling', or 'kinetic' win."),
    ("pk-career-tech", "Digital Economy", "Name a concept or tool essential to software engineering.", "Skip 'code'—'algorithm', 'repository', 'latency', or 'compiler' score rare."),
    ("pk-career-climate", "Sustainability", "Name an environmental phenomenon affecting South Asia.", "Skip 'heat'—'monsoon', 'glacier', 'drought', or 'afforestation' score high."),
    ("pk-career-finance", "Freelance & Exports", "Say a noun related to earning, trade, or managing money.", "Skip 'money'—'remittance', 'revenue', 'invoice', or 'dividend' score high."),
    ("pk-career-upskilling", "Professional Growth", "Name something associated with workplace training or research.", "Skip 'course'—'mentorship', 'certification', 'upskilling', or 'symposium' win."),
    ("pk-career-persuasion", "Client Pitching", "Say an adjective meaning convincing, profitable, or impactful.", "Skip 'great'—'lucrative', 'compelling', 'pivotal', or 'persuasive' score Ultra Rare."),
    ("pk-career-health", "Public Wellbeing", "Name a factor that improves physical or mental resilience.", "Skip 'sleep'—'mindfulness', 'nutrition', 'stamina', or 'ergonomics'."),
    ("pk-career-leadership", "Leadership", "Say a noun or adjective associated with ethical leadership.", "Skip 'boss'—'integrity', 'foresight', 'stewardship', or 'visionary'."),
)

# Track 3: Pakistan Local Desi & Regional Heritage Track
PK_HERITAGE_PROMPT_BANK: tuple[tuple[str, str, str, str], ...] = (
    ("pk-desi-bazaar", "Pakistani Bazaar", "Name a craft, fabric, or item sold in a traditional bazaar.", "Bangles, shawl, pottery, ajrak, khussa, or brassware score high in any language!"),
    ("pk-desi-monsoon", "Monsoon & Chai", "Name something people enjoy or see during monsoon rain.", "Pakora, samovar,charpai, petrichor, or thunderclouds beat plain 'tea'."),
    ("pk-desi-cuisine", "South Asian Kitchen", "Name a spice or traditional cooking vessel used in Desi cuisine.", "Cardamom, saffron, mortar, tandoor, karahi, or turmeric score rare XP."),
    ("pk-desi-mountains", "Northern Peaks", "Name something found in Pakistan's northern valleys and mountains.", "Apricot, glacier, ibex, pine, suspension bridge, ormeadow score high."),
    ("pk-desi-cricket", "Street & Stadium Cricket", "Name a term, gear, or sight from a cricket match.", "Skip 'bat'—wicket, yorker, bails, pavilion, or commentary score rare."),
    ("pk-desi-wedding", "Festivals & Mehndi", "Name something seen at a traditional wedding or Eid gathering.", "Marigold, henna, lantern, vermicelli, or sherwani beat 'clothes'."),
    ("pk-desi-transport", "Roads & Truck Art", "Name something seen on highways, rickshaws, or decorated trucks.", "Chimes, calligraphy, peacock, lantern, or milestone beat 'bus'."),
    ("pk-desi-agriculture", "Rivers & Harvest", "Name a crop, fruit, or canal feature of the Indus plains.", "Mango, sugarcane, wheat, orchard, or aqueduct beat 'water'."),
    ("pk-desi-music", "Classical & Folk Instruments", "Name a folk or classical musical instrument.", "Rubab, tabla, harmonium, flute, or sitar earn top rarity."),
    ("pk-desi-architecture", "Heritage Architecture", "Name an architectural feature of historic forts or mosques.", "Minaret, courtyard, mosaic, dome, or archway score high."),
    ("pk-desi-hospitality", "Mehmaan Nawazi", "Name something offered to welcome a guest at home.", "Dates,sherbet, cushion, platter, or garland beat 'water'."),
    ("pk-desi-winter", "Winter Delicacies", "Name a nut, dry fruit, or treat eaten in winter.", "Pine nut, pistachio, walnut, sesame, or halva score rare."),
)

TRACK_BANKS: dict[str, tuple[tuple[str, str, str, str], ...]] = {
    "classic": DAILY_PROMPT_BANK,
    "pk_career": PK_CAREER_PROMPT_BANK,
    "pk_heritage": PK_HERITAGE_PROMPT_BANK,
}

STARTER_BOT_CONTENDERS: tuple[tuple[str, str, str, str, int, str, int, int], ...] = (
    ("bot-zainab", "Zainab", "ur", "کہکشاں", 94, "Ultra Rare", 420, 10),
    ("bot-hana", "Hana", "ja", "流星", 92, "Ultra Rare", 390, 10),
    ("bot-bilal", "Bilal", "en", "bottleneck", 88, "Ultra Rare", 325, 9),
    ("bot-mateo", "Mateo", "es", "brújula", 85, "Ultra Rare", 250, 8),
    ("bot-hamza", "Hamza", "pa", "پھلکاری", 81, "Rare", 155, 5),
)


# @purpose: Returns today's canonical UTC calendar date formatted as `YYYY-MM-DD`.
# @inputs_outputs: Takes no arguments; returns ISO date string (e.g., `"2026-12-03"`).
# @why_built_this_way: Using UTC ISO dates avoids timezone ambiguity on cloud servers and gives SQLite a sortable date key that rolls over cleanly every 24 hours.
# @failure_modes: Uses Python's standard `datetime.now(timezone.utc)` which cannot fail.
def get_today_date_str() -> str:
    return datetime.now(timezone.utc).date().isoformat()


# @purpose: Cleans a player's chosen leaderboard nickname for safe display.
# @inputs_outputs: Takes `raw_name` (`str | None`); returns trimmed display name (2–24 chars) or `"Explorer"`.
# @why_built_this_way: Preventing blank or oversized nicknames keeps the pixel-art Daily Leaderboard clean on both desktop and mobile viewports.
# @failure_modes: Falls back to `"Explorer"` if input is `None`, empty, or whitespace only.
def sanitize_display_name(raw_name: str | None) -> str:
    if not raw_name:
        return "Explorer"
    cleaned = re.sub(r"\s+", " ", raw_name).strip()
    if len(cleaned) < 2:
        return "Explorer"
    return cleaned[:24]


# @purpose: Selects 10 distinct questions personalized by `(challenge_date, player_id, run_seed, track)` and adaptive weak categories.
# @inputs_outputs: Takes `challenge_date`, `player_id`, `run_seed`, `track`, and `weak_categories`; returns 10 `DailyQuestionItem` objects (`0..9`).
# @why_built_this_way: Blending adaptive weak-category targeting (`weak_categories` from the Coach Agent's SQLite memory) with SHA-256 per-user/run sampling ensures every player gets fresh, personalized questions while Google-Search rarity keeps leaderboard scoring fair.
# @failure_modes: Unknown `track` keys fall back safely to `'classic'`; invalid dates fall back to today's UTC date.
def select_questions_for_date(
    challenge_date: str,
    player_id: str = "default-player",
    run_seed: str = "default",
    track: str = "classic",
    weak_categories: list[str] | tuple[str, ...] = (),
) -> list[DailyQuestionItem]:
    try:
        parsed_day = date.fromisoformat(challenge_date)
    except ValueError:
        parsed_day = datetime.now(timezone.utc).date()

    iso_day = parsed_day.isoformat()
    safe_player = (player_id or "").strip() or "default-player"
    safe_seed = (run_seed or "").strip() or "default"
    safe_track = track if track in TRACK_BANKS else "classic"
    bank = list(TRACK_BANKS[safe_track])

    digest = hashlib.sha256(
        f"{iso_day}:{safe_player}:{safe_seed}:{safe_track}".encode("utf-8")
    ).digest()
    rng = random.Random(int.from_bytes(digest[:8], "big"))
    rng.shuffle(bank)

    weak_set = {cat.strip().lower() for cat in weak_categories if cat}
    adaptive_picks = [row for row in bank if row[1].lower() in weak_set][:3]
    picked_ids = {row[0] for row in adaptive_picks}
    remaining_pool = [row for row in bank if row[0] not in picked_ids]

    combined = (adaptive_picks + remaining_pool)[:QUESTIONS_PER_DAY]

    questions: list[DailyQuestionItem] = []
    for q_idx, (base_id, category, prompt_text, rarity_hint) in enumerate(combined):
        questions.append(
            DailyQuestionItem(
                question_index=q_idx,
                prompt_id=f"{base_id}-{iso_day}-q{q_idx + 1}",
                category=category,
                prompt_text=prompt_text,
                rarity_hint=rarity_hint,
            )
        )
    return questions


# @purpose: Generates a player's adaptive + randomized 10-question set for the chosen track and seeds starter contenders.
# @inputs_outputs: Takes `db_path`, optional `challenge_date`, `player_id`, `run_seed`, and `track`; returns `DailyChallengeResponse`.
# @why_built_this_way: Consulting `get_weak_categories_tool()` when building the 10-question run puts the Coach Agent directly in charge of adaptive curriculum planning.
# @failure_modes: Uses `INSERT OR IGNORE` inside a single SQLite transaction so concurrent requests never collide.
def get_or_create_daily_challenge(
    db_path: Path,
    challenge_date: str | None = None,
    player_id: str = "default-player",
    run_seed: str = "default",
    track: str = "classic",
) -> DailyChallengeResponse:
    target_date = (challenge_date or "").strip() or get_today_date_str()
    safe_seed = (run_seed or "").strip() or "default"
    safe_track = track if track in TRACK_BANKS else "classic"
    weak_cats = get_weak_categories_tool(db_path, player_id, limit=3)

    items = select_questions_for_date(
        challenge_date=target_date,
        player_id=player_id,
        run_seed=safe_seed,
        track=safe_track,
        weak_categories=weak_cats,
    )
    canonical_date = items[0].prompt_id.rsplit("-q1", 1)[0][-10:]

    with get_connection(db_path) as conn:
        existing_board = conn.execute(
            "SELECT COUNT(*) FROM daily_leaderboard WHERE challenge_date = ?;",
            (canonical_date,),
        ).fetchone()[0]

        if existing_board == 0:
            seed_ts = f"{canonical_date}T00:05:00+00:00"
            conn.executemany(
                """
                INSERT OR IGNORE INTO daily_leaderboard (
                    challenge_date, player_id, display_name, target_language,
                    normalized_word, rarity_score, rarity_tier, xp_earned,
                    questions_answered, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
                """,
                [
                    (
                        canonical_date,
                        bot_id,
                        bot_name,
                        bot_lang,
                        bot_word,
                        bot_rarity,
                        bot_tier,
                        bot_xp,
                        bot_q_count,
                        seed_ts,
                    )
                    for (
                        bot_id,
                        bot_name,
                        bot_lang,
                        bot_word,
                        bot_rarity,
                        bot_tier,
                        bot_xp,
                        bot_q_count,
                    ) in STARTER_BOT_CONTENDERS
                ],
            )
            conn.commit()

    first = items[0]
    return DailyChallengeResponse(
        challenge_date=canonical_date,
        run_seed=safe_seed,
        track=safe_track,
        adaptive_focus_categories=weak_cats,
        time_limit_seconds=DAILY_TIME_LIMIT_SECONDS,
        total_questions=len(items),
        prompt_id=first.prompt_id,
        category=first.category,
        prompt_text=first.prompt_text,
        rarity_hint=first.rarity_hint,
        questions=items,
    )


# @purpose: Records a player's per-question score (`0..9`), aggregates their Total Daily XP across all 10 slots today, and updates their rank.
# @inputs_outputs: Takes `db_path`, `challenge_date`, `question_index`, `player_id`, `display_name`, `target_language`, `normalized_word`, `rarity_score`, `rarity_tier`, and `xp_earned`; returns `(rank, total_daily_xp)`.
# @why_built_this_way: Summing `xp_earned` across the 10 question slots (`0..9`) makes Daily Ranking reflect total Google-Search rarity XP gained across a 10-question run while preventing single-slot farming.
# @failure_modes: Clamps `question_index` to `[0, 9]`, never overwrites a previously higher score on the same slot, and handles 0-XP timeouts safely.
def record_daily_question_attempt(
    *,
    db_path: Path,
    challenge_date: str,
    question_index: int,
    player_id: str,
    display_name: str,
    target_language: str,
    normalized_word: str,
    rarity_score: int,
    rarity_tier: str,
    xp_earned: int,
) -> tuple[int | None, int]:
    safe_player = (player_id or "").strip() or "default-player"
    safe_name = sanitize_display_name(display_name)
    safe_q_idx = max(0, min(QUESTIONS_PER_DAY - 1, int(question_index)))
    now_iso = datetime.now(timezone.utc).isoformat()

    daily = get_or_create_daily_challenge(db_path, challenge_date, player_id=safe_player)
    canonical_date = daily.challenge_date

    with get_connection(db_path) as conn:
        existing_attempt = conn.execute(
            """
            SELECT xp_earned, rarity_score
            FROM daily_question_attempts
            WHERE challenge_date = ? AND player_id = ? AND question_index = ?;
            """,
            (canonical_date, safe_player, safe_q_idx),
        ).fetchone()

        should_write_attempt = (
            existing_attempt is None
            or xp_earned > int(existing_attempt["xp_earned"])
            or (
                xp_earned == int(existing_attempt["xp_earned"])
                and rarity_score > int(existing_attempt["rarity_score"])
            )
        )

        if should_write_attempt:
            conn.execute(
                """
                INSERT INTO daily_question_attempts (
                    challenge_date, player_id, question_index, target_language,
                    normalized_word, rarity_score, rarity_tier, xp_earned, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(challenge_date, player_id, question_index) DO UPDATE SET
                    target_language = excluded.target_language,
                    normalized_word = excluded.normalized_word,
                    rarity_score = excluded.rarity_score,
                    rarity_tier = excluded.rarity_tier,
                    xp_earned = excluded.xp_earned,
                    updated_at = excluded.updated_at;
                """,
                (
                    canonical_date,
                    safe_player,
                    safe_q_idx,
                    target_language or "es",
                    normalized_word or "—",
                    max(0, int(rarity_score)),
                    rarity_tier or "None",
                    max(0, int(xp_earned)),
                    now_iso,
                ),
            )

        totals_row = conn.execute(
            """
            SELECT COALESCE(SUM(xp_earned), 0) AS total_xp,
                   COUNT(*) AS answered_count
            FROM daily_question_attempts
            WHERE challenge_date = ? AND player_id = ?;
            """,
            (canonical_date, safe_player),
        ).fetchone()

        total_daily_xp = int(totals_row["total_xp"])
        answered_count = int(totals_row["answered_count"])

        showcase_row = conn.execute(
            """
            SELECT target_language, normalized_word, rarity_score, rarity_tier
            FROM daily_question_attempts
            WHERE challenge_date = ? AND player_id = ?
            ORDER BY xp_earned DESC, rarity_score DESC, question_index ASC
            LIMIT 1;
            """,
            (canonical_date, safe_player),
        ).fetchone()

        if total_daily_xp > 0 and showcase_row is not None:
            conn.execute(
                """
                INSERT INTO daily_leaderboard (
                    challenge_date, player_id, display_name, target_language,
                    normalized_word, rarity_score, rarity_tier, xp_earned,
                    questions_answered, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(challenge_date, player_id) DO UPDATE SET
                    display_name = excluded.display_name,
                    target_language = excluded.target_language,
                    normalized_word = excluded.normalized_word,
                    rarity_score = excluded.rarity_score,
                    rarity_tier = excluded.rarity_tier,
                    xp_earned = excluded.xp_earned,
                    questions_answered = excluded.questions_answered,
                    updated_at = excluded.updated_at;
                """,
                (
                    canonical_date,
                    safe_player,
                    safe_name,
                    showcase_row["target_language"],
                    showcase_row["normalized_word"],
                    int(showcase_row["rarity_score"]),
                    showcase_row["rarity_tier"],
                    total_daily_xp,
                    answered_count,
                    now_iso,
                ),
            )

        ordered_rows = conn.execute(
            """
            SELECT player_id
            FROM daily_leaderboard
            WHERE challenge_date = ?
            ORDER BY xp_earned DESC, rarity_score DESC, updated_at ASC;
            """,
            (canonical_date,),
        ).fetchall()
        conn.commit()

    for idx, row in enumerate(ordered_rows, start=1):
        if row["player_id"] == safe_player:
            return idx, total_daily_xp
    return None, total_daily_xp


# @purpose: Returns the ordered Daily Leaderboard ranked by cumulative Total Daily XP across the 10 daily questions.
# @inputs_outputs: Takes `db_path`, optional `challenge_date`, optional `player_id`, and `limit` (default `10`); returns `DailyLeaderboardResponse`.
# @why_built_this_way: Ordering by `xp_earned DESC, rarity_score DESC, updated_at ASC` directly ranks players by Total XP earned across their 10 daily answers, breaking ties by rarest showcase word and speed.
# @failure_modes: Initializes the day's starter leaderboard if absent and returns `player_rank=None, player_daily_xp=0` before a player scores positive XP today.
def get_daily_leaderboard(
    db_path: Path,
    challenge_date: str | None = None,
    player_id: str | None = None,
    limit: int = 10,
) -> DailyLeaderboardResponse:
    daily = get_or_create_daily_challenge(db_path, challenge_date)
    target_date = daily.challenge_date
    safe_limit = max(1, min(50, limit))
    safe_player = (player_id or "").strip()

    with get_connection(db_path) as conn:
        all_rows = conn.execute(
            """
            SELECT player_id, display_name, target_language, normalized_word,
                   rarity_score, rarity_tier, xp_earned, questions_answered
            FROM daily_leaderboard
            WHERE challenge_date = ?
            ORDER BY xp_earned DESC, rarity_score DESC, updated_at ASC;
            """,
            (target_date,),
        ).fetchall()

    entries: list[LeaderboardEntry] = []
    player_rank: int | None = None
    player_daily_xp = 0

    for idx, row in enumerate(all_rows, start=1):
        if safe_player and row["player_id"] == safe_player:
            player_rank = idx
            player_daily_xp = int(row["xp_earned"])
        if idx <= safe_limit:
            entries.append(
                LeaderboardEntry(
                    rank=idx,
                    player_id=row["player_id"],
                    display_name=row["display_name"],
                    target_language=row["target_language"],
                    normalized_word=row["normalized_word"],
                    rarity_score=int(row["rarity_score"]),
                    rarity_tier=row["rarity_tier"],
                    xp_earned=int(row["xp_earned"]),
                    questions_answered=int(row["questions_answered"]),
                )
            )

    return DailyLeaderboardResponse(
        challenge_date=target_date,
        entries=entries,
        player_rank=player_rank,
        player_daily_xp=player_daily_xp,
        total_participants=len(all_rows),
    )
