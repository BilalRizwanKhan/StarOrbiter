from pathlib import Path

from app.db.database import get_connection
from app.services.normalizer import normalize_word

# Starter crowd-frequency rows: (prompt_id, target_language, word, count)
SEED_CROWD_DATA: tuple[tuple[str, str, str, int], ...] = (
    # Kitchen Appliance — Spanish
    ("kitchen-appliance", "es", "cuchara", 42),
    ("kitchen-appliance", "es", "tenedor", 36),
    ("kitchen-appliance", "es", "cuchillo", 31),
    ("kitchen-appliance", "es", "plato", 28),
    ("kitchen-appliance", "es", "nevera", 18),
    ("kitchen-appliance", "es", "sartén", 12),
    ("kitchen-appliance", "es", "licuadora", 5),
    ("kitchen-appliance", "es", "batidora", 3),
    ("kitchen-appliance", "es", "colador", 2),
    # Kitchen Appliance — French
    ("kitchen-appliance", "fr", "cuillère", 40),
    ("kitchen-appliance", "fr", "fourchette", 34),
    ("kitchen-appliance", "fr", "couteau", 29),
    ("kitchen-appliance", "fr", "assiette", 24),
    ("kitchen-appliance", "fr", "réfrigérateur", 14),
    ("kitchen-appliance", "fr", "poêle", 9),
    ("kitchen-appliance", "fr", "mixeur", 4),
    ("kitchen-appliance", "fr", "passoire", 2),
    # Kitchen Appliance — Japanese
    ("kitchen-appliance", "ja", "スプーン", 38),
    ("kitchen-appliance", "ja", "フォーク", 30),
    ("kitchen-appliance", "ja", "包丁", 25),
    ("kitchen-appliance", "ja", "フライパン", 20),
    ("kitchen-appliance", "ja", "冷蔵庫", 14),
    ("kitchen-appliance", "ja", "炊飯器", 10),
    ("kitchen-appliance", "ja", "おたま", 3),
    ("kitchen-appliance", "ja", "ざる", 2),
    # Kitchen Appliance — German
    ("kitchen-appliance", "de", "löffel", 39),
    ("kitchen-appliance", "de", "gabel", 33),
    ("kitchen-appliance", "de", "messer", 28),
    ("kitchen-appliance", "de", "teller", 22),
    ("kitchen-appliance", "de", "kühlschrank", 15),
    ("kitchen-appliance", "de", "pfanne", 10),
    ("kitchen-appliance", "de", "mixer", 4),
    ("kitchen-appliance", "de", "sieb", 2),
    # Rainy Day — Spanish
    ("rainy-day", "es", "paraguas", 46),
    ("rainy-day", "es", "impermeable", 19),
    ("rainy-day", "es", "botas", 14),
    ("rainy-day", "es", "chaqueta", 11),
    ("rainy-day", "es", "chubasquero", 4),
    ("rainy-day", "es", "poncho", 2),
    # Rainy Day — French
    ("rainy-day", "fr", "parapluie", 45),
    ("rainy-day", "fr", "imperméable", 17),
    ("rainy-day", "fr", "bottes", 13),
    ("rainy-day", "fr", "capuche", 6),
    ("rainy-day", "fr", "ciré", 3),
    # Rainy Day — Japanese
    ("rainy-day", "ja", "傘", 48),
    ("rainy-day", "ja", "レインコート", 18),
    ("rainy-day", "ja", "長靴", 12),
    ("rainy-day", "ja", "折りたたみ傘", 4),
    ("rainy-day", "ja", "和傘", 1),
    # Rainy Day — German
    ("rainy-day", "de", "regenschirm", 44),
    ("rainy-day", "de", "regenmantel", 16),
    ("rainy-day", "de", "gummistiefel", 11),
    ("rainy-day", "de", "kapuze", 5),
    ("rainy-day", "de", "poncho", 2),
    # Morning Routine — Spanish
    ("morning-routine", "es", "cepillo de dientes", 41),
    ("morning-routine", "es", "café", 37),
    ("morning-routine", "es", "jabón", 22),
    ("morning-routine", "es", "toalla", 16),
    ("morning-routine", "es", "despertador", 7),
    ("morning-routine", "es", "pasta dental", 3),
    # Morning Routine — French
    ("morning-routine", "fr", "brosse à dents", 39),
    ("morning-routine", "fr", "café", 35),
    ("morning-routine", "fr", "savon", 21),
    ("morning-routine", "fr", "serviette", 14),
    ("morning-routine", "fr", "réveil", 6),
    ("morning-routine", "fr", "dentifrice", 3),
    # Morning Routine — Japanese
    ("morning-routine", "ja", "歯ブラシ", 42),
    ("morning-routine", "ja", "コーヒー", 33),
    ("morning-routine", "ja", "石鹸", 18),
    ("morning-routine", "ja", "タオル", 15),
    ("morning-routine", "ja", "目覚まし時計", 5),
    ("morning-routine", "ja", "歯磨き粉", 3),
    # Morning Routine — German
    ("morning-routine", "de", "zahnbürste", 40),
    ("morning-routine", "de", "kaffee", 34),
    ("morning-routine", "de", "seife", 19),
    ("morning-routine", "de", "handtuch", 14),
    ("morning-routine", "de", "wecker", 6),
    ("morning-routine", "de", "zahnpasta", 3),
    # Street Market — Spanish
    ("street-market", "es", "manzana", 44),
    ("street-market", "es", "plátano", 35),
    ("street-market", "es", "naranja", 29),
    ("street-market", "es", "tomate", 21),
    ("street-market", "es", "aguacate", 13),
    ("street-market", "es", "granada", 4),
    ("street-market", "es", "alcachofa", 2),
    # Street Market — French
    ("street-market", "fr", "pomme", 43),
    ("street-market", "fr", "banane", 33),
    ("street-market", "fr", "orange", 27),
    ("street-market", "fr", "tomate", 19),
    ("street-market", "fr", "avocat", 11),
    ("street-market", "fr", "grenade", 3),
    ("street-market", "fr", "artichaut", 2),
    # Street Market — Japanese
    ("street-market", "ja", "りんご", 45),
    ("street-market", "ja", "バナナ", 34),
    ("street-market", "ja", "みかん", 28),
    ("street-market", "ja", "トマト", 20),
    ("street-market", "ja", "アボカド", 9),
    ("street-market", "ja", "ざくろ", 2),
    # Street Market — German
    ("street-market", "de", "apfel", 43),
    ("street-market", "de", "banane", 32),
    ("street-market", "de", "orange", 25),
    ("street-market", "de", "tomate", 18),
    ("street-market", "de", "avocado", 10),
    ("street-market", "de", "granatapfel", 3),
    ("street-market", "de", "artischocke", 2),
)


# @purpose: Populates `crowd_answers` with realistic baseline frequencies if the table is currently empty.
# @inputs_outputs: Takes `db_path` (`Path`); returns integer count of inserted rows (`0` if already seeded).
# @why_built_this_way: Checking `COUNT(*) > 0` before inserting ensures live user answers collected during play are preserved across server restarts instead of being reset to seed counts, while normalizing seed keys through `normalize_word()` keeps lookup keys consistent.
# @failure_modes: Runs inside a single SQLite transaction so a partial seed cannot leave half-populated tables if interrupted.
def seed_database_if_empty(db_path: Path) -> int:
    with get_connection(db_path) as conn:
        existing_count = conn.execute("SELECT COUNT(*) FROM crowd_answers;").fetchone()[0]
        if existing_count > 0:
            return 0

        rows = [
            (prompt_id, lang, normalize_word(word, lang), count)
            for prompt_id, lang, word, count in SEED_CROWD_DATA
        ]
        conn.executemany(
            """
            INSERT OR IGNORE INTO crowd_answers (prompt_id, target_language, normalized_word, count)
            VALUES (?, ?, ?, ?);
            """,
            rows,
        )
        conn.commit()
        return len(rows)
