# Οδηγός Δημοσίευσης — `loumitis.gr` (Αντίγραφο `loumitis-group.gr`)

Το πακέτο `loumitis-site.zip` περιλαμβάνει ολόκληρο το website πανομοιότυπο με το `loumitis-group.gr`, έτοιμο για στατική φιλοξενία κάτω από το **`loumitis.gr`** (χωρίς απαιτήσεις Node.js server), με όλες τις σελίδες (`/`, `/rental`, `/service`, `/parts`, `/parts/genuine`, `/parts/aftermarket`, `/parts/eurorepar`, `/tires`, `/insurance`, `/about`, `/contact`, `/privacy-policy`, `/cookie-policy`), όλες τις γραμματοσειρές, εικόνες, SVGs και τους ισολογισμούς 2015–2025.

---

## Τρόπος Α: Ανέβασμα στον υπάρχοντα server του `loumitis.gr` (ArmadaServers / cPanel)
1. Συνδεθείτε στο **cPanel / File Manager** του server του `loumitis.gr` (`64.204.250.66`).
2. Στον φάκελο `public_html/`:
   - Κρατήστε backup και αφαιρέστε από το `.htaccess` τον κανόνα ανακατεύθυνσης (`301 Redirect`) προς `loumitis-group.gr`.
   - Αποσυμπιέστε το `loumitis-site.zip` μέσα στο `public_html/`.
3. **Emails:** Δεν πειράζετε καθόλου DNS/MX records — το `info@loumitis.gr` συνεχίζει να λειτουργεί κανονικά.

## Τρόπος Β: Δημοσίευση στο Vercel (όπως το `loumitis-group.gr`)
1. Ανεβάστε τον φάκελο `loumitis-site` σε GitHub repository ή με `vercel --prod`.
2. Συνδέστε τα domains `loumitis.gr` και `www.loumitis.gr` στο Vercel project.
3. Στο DNS panel του `loumitis.gr`:
   - Αλλάξτε **μόνο** το `A` record (`@` -> IP Vercel) και το `CNAME` (`www` -> `cname.vercel-dns.com`).
   - **ΜΗΝ διαγράψετε/αλλάξετε** τα `MX` (`0 loumitis.gr`) και `TXT` (SPF) records ώστε να συνεχίσει να λειτουργεί το `info@loumitis.gr`.
