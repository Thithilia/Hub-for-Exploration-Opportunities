"""Refresh public page metadata and sitemap for the deployed GitHub Pages site."""
from html import escape, unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, urljoin
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://thithilia.github.io/Hub-for-Exploration-Opportunities/"
BRAND = "Hub for Exploration Opportunities"
OLD_BASE = "https://thithilia.github.io/Space-Verse/"
DRAFT_PREFIXES = ("vi/fields/astrophysics/", "vi/fields/earth-sciences/")
LANGS = ("vi", "en", "fr")

HOME = {
    "vi": ("Khoa học và Công nghệ Vũ trụ: Lộ trình học | HEO", "Khám phá lộ trình học tập, tài liệu tự học, chương trình đào tạo và sáu hướng nghiên cứu trong Khoa học và Công nghệ Vũ trụ cùng HEO."),
    "en": ("Space Science Learning and Research | HEO", "Explore learning resources, study pathways and research opportunities in astronomy, space science, remote sensing and Earth science."),
    "fr": ("Sciences spatiales : études et recherche | HEO", "Explorez les ressources pédagogiques, les parcours d’études et les domaines de recherche en astronomie et sciences spatiales avec HEO."),
}
VI_SECTIONS = {
    "about": "Tìm hiểu sứ mệnh của HEO, cộng đồng xây dựng dự án và định hướng chia sẻ kiến thức, tài liệu về khoa học và công nghệ vũ trụ.",
    "news": "Theo dõi tin tức và cập nhật từ HEO về khoa học, công nghệ vũ trụ và các hoạt động của cộng đồng người học.",
    "licensing": "Xem phạm vi giấy phép cho nội dung và mã nguồn HEO, cùng thông tin quyền sử dụng tài liệu và hình ảnh của bên thứ ba.",
    "contact": "Liên hệ với nhóm HEO để góp ý nội dung, báo lỗi hoặc trao đổi về tài liệu và các cơ hội học tập trong khoa học vũ trụ.",
    "resources": "Khám phá tài liệu tự học toán, vật lý, lập trình và các môn nền tảng cho sinh viên theo đuổi khoa học và công nghệ vũ trụ.",
    "fields/astrophysics-and-cosmology": "Tìm hiểu các hướng nghiên cứu thiên văn học, vật lý thiên văn và vũ trụ học, từ quan sát đa bước sóng đến mô hình và dữ liệu vũ trụ.",
    "fields/earth-sciences": "Khám phá khoa học Trái Đất và các hướng nghiên cứu khí hậu, băng tuyết, chu trình nước, carbon và biến đổi bề mặt từ vệ tinh.",
    "fields/remote-sensing": "Tìm hiểu viễn thám, dữ liệu quan sát Trái Đất, phương pháp phân tích ảnh và ứng dụng vệ tinh trong theo dõi môi trường.",
    "fields/satellite-technology": "Khám phá công nghệ vệ tinh, các hệ thống và ứng dụng trong không gian, cùng tài liệu và hướng nghiên cứu dành cho người học.",
    "fields/space-physics": "Tìm hiểu vật lý không gian qua plasma, gió Mặt Trời, từ quyển và thời tiết vũ trụ, cùng các hướng học tập và nghiên cứu.",
    "fields/particle-physics": "Khám phá vật lý hạt, các tương tác cơ bản, máy gia tốc và detector, cùng lộ trình học và tài liệu tham khảo cho sinh viên.",
    "opportunities/bachelor-programs": "Tìm hiểu chương trình Cử nhân khoa học và công nghệ vũ trụ, các ngành nền tảng và lộ trình từ đại học đến nghiên cứu.",
    "opportunities/graduate-programs": "Khám phá lộ trình Thạc sĩ và Tiến sĩ trong thiên văn, khoa học và công nghệ vũ trụ, cùng các chương trình đào tạo sau đại học.",
    "opportunities/internships": "Tìm cơ hội thực tập trong thiên văn, khoa học vũ trụ, viễn thám và công nghệ vệ tinh, cùng thông tin chuẩn bị hồ sơ.",
    "opportunities/scholarships": "Tìm hiểu các chương trình học bổng dành cho người học khoa học và công nghệ vũ trụ, cùng thông tin để chuẩn bị hồ sơ.",
    "opportunities/competitions": "Khám phá các cuộc thi liên quan đến khoa học, kỹ thuật và vũ trụ dành cho học sinh, sinh viên quan tâm đến lĩnh vực này.",
    "opportunities/summer-schools-workshops-conferences": "Tìm trường hè, hội thảo và hội nghị về thiên văn, khoa học và công nghệ vũ trụ để học tập và kết nối với cộng đồng nghiên cứu.",
}
RESOURCE_TOPICS = {
    "quantum-mechanics": "hàm sóng, phương trình Schrödinger và mô men động lượng",
    "classical-mechanics-special-relativity": "cơ học Lagrange, Hamilton và thuyết tương đối hẹp",
    "astro-cosmo": "thiên văn học, vật lý thiên văn và vũ trụ học",
    "maths": "các công cụ toán học nền tảng cho vật lý và nghiên cứu",
    "electromagnetism": "điện trường, từ trường và các phương trình Maxwell",
    "thermostat": "nhiệt động lực học và cơ học thống kê",
    "optics": "quang học hình học, sóng và sự truyền ánh sáng",
    "atomic-physics": "cấu trúc nguyên tử và tương tác với trường điện từ",
    "particle-physics": "hạt cơ bản và các tương tác trong Mô hình Chuẩn",
    "general-relativity": "không thời gian, hấp dẫn và thuyết tương đối rộng",
    "plasma-physics": "plasma và các quá trình vật lý trong môi trường không gian",
    "scientific-programming": "lập trình Python và xử lý dữ liệu khoa học",
    "scientific-writing-communication": "viết và trình bày kết quả nghiên cứu khoa học",
    "profile-building": "chuẩn bị hồ sơ học thuật và định hướng nghiên cứu",
    "skills": "liêm chính học thuật và thực hành nghiên cứu khoa học",
    "earth-science": "các hệ Trái Đất và quá trình biến đổi môi trường",
    "remote-sensing": "dữ liệu viễn thám và phân tích ảnh quan sát Trái Đất",
    "satellite-technology": "các hệ thống và ứng dụng công nghệ vệ tinh",
    "electronics": "các nguyên lý điện tử và mạch điện",
    "fluid-mechanics": "các phương trình và ứng dụng cơ học chất lưu",
}
OTHER = {
    "en": {"about": "Learn about HEO, its community and its mission to share learning resources and research pathways in space science.", "contact": "Contact the HEO team to share feedback, report corrections or discuss learning resources and research opportunities.", "research": "Explore research areas in astronomy, satellite technology, remote sensing, Earth science, space physics and particle physics.", "opportunities": "Explore study programmes, internships, scholarships and other opportunities in space science and technology.", "resources": "Browse HEO learning resources for mathematics, physics, scientific computing and space science.", "projects": "Explore HEO projects and the community’s work on learning resources and space science.", "licensing": "Read the licensing terms for HEO editorial content and software and the scope of third-party rights."},
    "fr": {"about": "Découvrez la mission de HEO et sa communauté de partage de ressources et de parcours en sciences spatiales.", "contact": "Contactez l’équipe HEO pour proposer une correction ou échanger sur les ressources et les possibilités de recherche.", "research": "Explorez les domaines de recherche en astronomie, technologie spatiale, télédétection et sciences de la Terre.", "opportunities": "Découvrez les formations, stages, bourses et autres possibilités en sciences et technologies spatiales.", "resources": "Consultez les ressources pédagogiques de HEO en mathématiques, physique et sciences spatiales.", "projects": "Découvrez les projets de HEO et les ressources pédagogiques de sa communauté.", "licensing": "Consultez les licences des contenus et logiciels de HEO ainsi que les droits des tiers."},
}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.headings = []
        self.paragraphs = []
        self.redirect = False
        self.capture = ""
        self.in_main = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta" and attrs.get("http-equiv", "").lower() == "refresh":
            self.redirect = True
        if tag == "main":
            self.in_main = True
        if tag == "title" or (self.in_main and tag in ("h1", "p")):
            self.capture = tag
            if tag == "h1": self.headings.append("")
            if tag == "p": self.paragraphs.append("")
        if tag == "br" and self.capture == "h1": self.headings[-1] += " "

    def handle_endtag(self, tag):
        if tag == self.capture: self.capture = ""
        if tag == "main": self.in_main = False

    def handle_data(self, data):
        if self.capture == "title": self.title += data
        elif self.capture == "h1": self.headings[-1] += data
        elif self.capture == "p": self.paragraphs[-1] += data


def clean(s):
    return " ".join(unescape(s).split())


def shorten(s, limit=160):
    s = clean(s)
    if len(s) <= limit: return s
    return s[:limit + 1].rsplit(" ", 1)[0].rstrip(" ,;:–—") + "…"


def url(path):
    rel = path.relative_to(ROOT).as_posix()
    if rel.endswith("/index.html"): rel = rel[:-10]
    elif rel == "index.html": rel = ""
    return BASE + quote(rel, safe="/-._~")


def read(path):
    return path.read_bytes().decode("utf-8-sig")


def write(path, content):
    path.write_bytes(content.encode("utf-8"))


def remove_seo(head):
    head = re.sub(r"<title\b[^>]*>.*?</title\s*>\s*", "", head, flags=re.I | re.S)
    def strip_tag(match):
        tag = match.group()
        low = tag.lower()
        if re.search(r'''(?:name|property)\s*=\s*["'](?:description|robots|og:[^"']+|twitter:[^"']+)["']''', low): return ""
        if re.search(r'''rel\s*=\s*["'](?:canonical|alternate)["']''', low) and ("canonical" in low or "hreflang" in low): return ""
        return tag
    return re.sub(r"<(?:meta|link)\b[^>]*>\s*", strip_tag, head, flags=re.I)


def main():
    paths = [ROOT / "index.html", ROOT / "atlas/index.html"]
    for lang in LANGS:
        paths.extend(p for p in (ROOT / lang).rglob("*.html")
                     if "Not_included" not in p.parts and not p.name.startswith("google"))
    pages = {}
    for path in paths:
        content = read(path)
        page = Page()
        page.feed(content)
        pages[path] = (content, page)
    public = {p for p, (_, q) in pages.items() if not q.redirect and p != ROOT / "index.html"}
    # Unpublished draft subpages stay reachable but must not be indexed or listed in the sitemap.
    drafts = {p for p in public if p.relative_to(ROOT).as_posix().startswith(DRAFT_PREFIXES)}
    for path, (content, page) in pages.items():
        if path not in public and path != ROOT / "index.html":
            # Keep old redirect URLs available and update their absolute canonical host.
            content = content.replace(OLD_BASE, BASE)
            refresh = re.search(r'''content=["']\s*\d+\s*;\s*url\s*=\s*([^"']+)["']''', content, re.I)
            if refresh:
                destination = urljoin(url(path), unescape(refresh.group(1)))
                content = re.sub(r'''(<link\b[^>]*rel=["']canonical["'][^>]*href=["'])[^"']*(["'][^>]*>)''',
                                 lambda m: m.group(1) + escape(destination, quote=True) + m.group(2), content, flags=re.I)
            write(path, content)
            continue
        rel = path.relative_to(ROOT).as_posix()
        lang = rel.split("/")[0] if "/" in rel else "vi"
        stem = rel.removeprefix(lang + "/").removesuffix(".html")
        heading = clean(page.headings[0]) if page.headings else clean(page.title).split(" | ")[0]
        if stem == "index" and lang in HOME and rel != "index.html":
            title, description = HOME[lang]
        elif rel == "index.html":
            title, description = HOME["vi"]
        elif rel == "atlas/index.html":
            title = "Bản đồ nghiên cứu châu Âu | Space-Verse Atlas"
            description = "Khám phá bản đồ cơ quan, nhóm và nhà nghiên cứu thiên văn, công nghệ vệ tinh và viễn thám ở châu Âu trên Space-Verse Atlas."
        else:
            category = "Tài liệu tự học" if lang == "vi" and stem.startswith("resources/") else ""
            title = " | ".join(filter(None, [heading, category or BRAND]))
            key = stem if lang == "vi" else stem
            description = VI_SECTIONS.get(key, "") if lang == "vi" else OTHER.get(lang, {}).get(key, "")
            if not description and lang == "vi" and stem.startswith("resources/"):
                topic = RESOURCE_TOPICS.get(path.stem, heading.lower())
                description = f"Tài liệu tự học về {topic}. Xem các chủ đề nền tảng, nội dung nâng cao và nguồn tham khảo cho sinh viên khoa học vũ trụ."
            if not description:
                paragraphs = [clean(p) for p in page.paragraphs]
                description = next((p for p in paragraphs if len(p) >= 75 and not p.startswith(("(", "Xem ", "Nguồn", "Lưu ý"))), "")
            if not description:
                description = f"Khám phá {heading.lower()} và các tài liệu tham khảo, hướng học tập và nghiên cứu liên quan tại HEO." if lang == "vi" else f"Explore {heading} and learning resources from HEO."
        description = shorten(description)
        canonical = url(path)
        head_match = re.search(r"<head\b[^>]*>(.*?)</head\s*>", content, flags=re.I | re.S)
        if not head_match: continue
        head = remove_seo(head_match.group(1)).rstrip()
        head = head.replace(OLD_BASE, BASE).replace("https://thithilia.github.io/Hub-for-Exploration-Opportunities/", BASE)
        e = lambda s: escape(s, quote=True)
        tags = [f"  <title>{e(title)}</title>", f'  <meta name="description" content="{e(description)}">',
                f'  <meta name="robots" content="{"noindex, follow" if path in drafts else "index, follow"}">',
                f'  <link rel="canonical" href="{e(canonical)}">']
        # Only pair pages that actually have translated counterparts.
        if lang in LANGS and stem in {"index", "about", "contact", "projects", "resources", "licensing", "research", "opportunities"} and rel != "index.html":
            peers = []
            for code in LANGS:
                peer = ROOT / code / (stem + ".html")
                if peer in public: peers.append((code, url(peer)))
            if len(peers) > 1:
                tags.extend(f'  <link rel="alternate" hreflang="{code}" href="{e(href)}">' for code, href in peers)
                fallback = next((href for code, href in peers if code == "en"), peers[0][1])
                tags.append(f'  <link rel="alternate" hreflang="x-default" href="{e(fallback)}">')
        tags.extend(['  <meta property="og:type" content="website">', f'  <meta property="og:site_name" content="{BRAND}">',
                     f'  <meta property="og:title" content="{e(title)}">', f'  <meta property="og:description" content="{e(description)}">',
                     f'  <meta property="og:url" content="{e(canonical)}">', f'  <meta property="og:image" content="{BASE}assets/og-cover.jpg">',
                     '  <meta property="og:image:alt" content="HEO — Hub for Exploration Opportunities">',
                     '  <meta name="twitter:card" content="summary_large_image">'])
        replacement = "<head>" + head + "\n" + "\n".join(tags) + "\n</head>"
        updated = content[:head_match.start()] + replacement + content[head_match.end():]
        updated = updated.replace(OLD_BASE, BASE).replace("https://thithilia.github.io/Hub-for-Exploration-Opportunities/", BASE)
        write(path, updated)
    ns = "http://www.sitemaps.org/schemas/sitemap/0.9"
    ET.register_namespace("", ns)
    root = ET.Element(f"{{{ns}}}urlset")
    for path in sorted(public - drafts, key=url):
        entry = ET.SubElement(root, f"{{{ns}}}url")
        ET.SubElement(entry, f"{{{ns}}}loc").text = url(path)
    ET.indent(root, space="  ")
    (ROOT / "sitemap.xml").write_bytes(ET.tostring(root, encoding="utf-8", xml_declaration=True) + b"\n")
    print(f"Updated {len(public)} pages ({len(drafts)} drafts set to noindex) and sitemap.xml")


if __name__ == "__main__":
    main()
