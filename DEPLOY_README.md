# Οδηγός Σύνδεσης & Δημοσίευσης — `loumitis.gr`

Το repository `kloumitis-ctrl/loumitis-gr` περιέχει:
- **`main` branch:** Ολοκληρωμένο static site για το `https://loumitis.gr/` με SEO (`H1` σε όλες τις σελίδες, `AutoDealer` / `AutoRepair` / `TireShop` / `AutoRental` / `FAQPage` JSON-LD Schema, ορατό FAQ, `sitemap.xml`, `robots.txt` για AI search crawlers & `llms.txt`).
- **`gh-pages` branch:** Live preview στο `https://kloumitis-ctrl.github.io/loumitis-gr/`.

---

## ΚΡΙΣΙΜΟ ΒΗΜΑ ΠΡΙΝ ΑΠΟ ΟΠΟΙΑΔΗΠΟΤΕ ΑΛΛΑΓΗ DNS (Προστασία Email `info@loumitis.gr`)

Αυτή τη στιγμή το DNS του `loumitis.gr` στον ArmadaServers (`ns1.eudeult1.armadaservers.com`) έχει:
- `A` (`loumitis.gr`) → `64.204.250.66`
- `CNAME` (`mail.loumitis.gr`) → `loumitis.gr.`
- `MX` (`0`) → `loumitis.gr.`

**ΠΡΟΣΟΧΗ:** Εάν αλλάξετε το `A` record του `loumitis.gr` (προς Vercel, GitHub Pages ή Cloudflare) χωρίς πρώτα να ξεχωρίσετε το email, το `info@loumitis.gr` θα σταματήσει να δέχεται email!

**Πώς τα προστατεύετε (2 λεπτά στο Zone Editor του ArmadaServers / cPanel):**
1. Διαγράψτε το `CNAME mail.loumitis.gr → loumitis.gr.` και δημιουργήστε **`A` record: `mail.loumitis.gr` → `64.204.250.66`**.
2. Αλλάξτε το **`MX` record (`Priority 0`)** από `loumitis.gr.` σε **`mail.loumitis.gr.`**.
3. Στο **`TXT` (SPF)** αφήστε το `ip4:64.204.250.66` ανέπαφο.

---

## Επιλογή 1: Ανέβασμα κατευθείαν στον ArmadaServers / cPanel (0 € έξτρα, 0 αλλαγές DNS)
1. Ανοίξτε **cPanel → File Manager → `public_html/`** για το `loumitis.gr`.
2. Αφαιρέστε από το `.htaccess` τον κανόνα `301` redirect προς `loumitis-group.gr`.
3. Ανεβάστε και αποσυμπιέστε το `loumitis-site.zip` μέσα στο `public_html/`.

## Επιλογή 2: Vercel (σύνδεση με `kloumitis-ctrl/loumitis-gr`)
*(Υπενθύμιση όρων Vercel: το δωρεάν Hobby είναι μόνο για προσωπικά projects· για εμπορικό site προβλέπεται το Pro — \$20/μήνα).*
1. Αφού κάνετε το **Κρίσιμο Βήμα Email** παραπάνω:
2. Στο Vercel πατήστε **Add New → Project → Import `kloumitis-ctrl/loumitis-gr`** (**Branch:** `main`, **Framework Preset:** `Other`).
3. Στο **Settings → Domains** προσθέστε `loumitis.gr` και `www.loumitis.gr` και βάλτε στο DNS του ArmadaServers τα `A` (`76.76.21.21` ή την IP που σας δίνει το Vercel) & `CNAME` (`www` → `cname.vercel-dns.com`).

## Επιλογή 3: GitHub Pages (`loumitis-gr`)
1. Αφού κάνετε το **Κρίσιμο Βήμα Email** παραπάνω:
2. Αν θέλετε το `loumitis.gr` απευθείας στο GitHub Pages, βάζετε στο DNS του ArmadaServers τα 4 GitHub Pages `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) + `CNAME www → kloumitis-ctrl.github.io`, και στο GitHub repo **Settings → Pages → Custom domain: `loumitis.gr`** (γυρνώντας το source στο `main` branch ώστε όλα τα paths να είναι root `/`).
