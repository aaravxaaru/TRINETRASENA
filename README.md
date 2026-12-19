# Trinetra Sena Mahasangh Foundation | GitHub Pages

Is package mein purani website aur naye features saath hain. GitHub par poori website replace karne ke liye sirf isi ZIP ki zaroorat hai. Pehle step 1 karo. Membership aur admin ke liye steps 2–5 bhi zaroori hain.

## 1. Website upload

1. GitHub repository mein Code > Download ZIP se purani website ka backup rakho. Agar config.js mein apna Supabase URL aur publishable key hai to uski copy rakho. Nayi config.js mein credentials khali hain. Pehle se configured project ke liye purani config.js ki public settings nayi file mein rakho. Agar apna domain ya registration PDF use karte ho to CNAME aur certificate.pdf bhi bachao.
   - Fresh upload ke baad purani extra.css aur devotion.css ki zaroorat nahi hai. Inki styling ab site.css mein hai.
   - Sirf GitHub ki website files replace karo. Supabase ka database aur tables delete mat karo.
2. Nayi ZIP ko Extract All karo. Andar index.html, admin.html aur baaki files ek saath dikhengi. In sabko repository mein Add file > Upload files par drag karo. ZIP ya uska baahar wala folder upload mat karo. Existing config.js mein settings hain to usse blank file se replace mat karo.
3. Commit changes > main. Settings > Pages > Deploy from a branch > main > / (root) > Save. Deployment successful hone par Visit site dabao. Jo URL khulta hai use copy karo. Is guide mein SITE ka matlab wahi URL hai, aakhri / ke saath.
4. Phone par English/Hindi, WhatsApp, Om, Ram jap, Quiz aur Bhakti Sagar check karo. Supabase setup se pehle membership section WhatsApp aur phone par sampark ka option dikhayega. Setup ke baad login, application, verification aur tracking dikhne lagenge. Posts aur member data ke liye internet aur backend chahiye.
5. ZIP ke .sql aur .ts templates mein secrets nahi hain. Inhe GitHub par upload karne se backend setup apne aap nahi hota. Inhe apne computer par alag bhi rakh sakte ho.

## 2. Private database

- https://supabase.com/dashboard par foundation ke control mein project kholo. Naya project ho to Free select karo. Password secure password manager mein rakho.
- Naye project mein SQL Editor > New query. admin-setup.sql ki poori file ka code paste karo, Run dabao. Agar pehle se isi website ke tsm_posts aur tsm_admins tables hain to ye step skip karo.
- Agar pehle wala complete membership setup chal raha hai to SQL dobara chalane ki zaroorat nahi hai. Warna doosri new query mein membership.sql paste karke ek baar Run karo. Error aaye to pehle wahi solve karo. Existing database ki backup copy pehle lena. tsm_private ko exposed schemas mein kabhi add mat karo.
- Project ka URL aur sb_publishable_ se shuru hone wali publishable key Connect / API Keys se copy karo. GitHub par config.js mein sirf url aur key ke khali quotes mein paste karke commit karo. service_role, sb_secret, passwords, Google secret, private keys aur member data GitHub par kabhi mat rakho.

## 3. Google login

1. Supabase > Authentication > URL Configuration. Site URL mein SITE aur Redirect URLs mein SITE ke aage admin.html lagakar poora link add karo. Example https://USERNAME.github.io/REPO/admin.html. Capital letters same rakho.
2. Authentication > Providers > Google mein dikhne wala callback URL copy karo. Ye https://PROJECT.supabase.co/auth/v1/callback jaisa hoga.
3. https://console.cloud.google.com/ par project > Google Auth Platform. Branding, support email aur Audience set karo. Testing mein staff ke emails Test users mein jodo. Clients > Create client > Web application. Authorized redirect URIs mein Supabase wala callback add karo. Authorized JavaScript origins mein https://USERNAME.github.io daal sakte ho.
4. Google ka Client ID aur Client Secret sirf Supabase ke Google provider mein daal kar Enable aur Save karo. Public applications kholne se pehle Google Audience publishing aur consent requirements check karo. Existing admin migration check karne ke baad unused login providers off rakho.
5. SITE/admin.html par Google se usi tab mein sign in karo. Pehla account bhi normal member hi hoga. Password login is version mein use nahi hota.

## 4. Pehla super admin

Foundation ke authorised Google account ka UID Supabase > Authentication > Users se email verify karke copy karo. Sirf private SQL Editor mein neeche dono YOUR-UUID ko us UID se badal kar Run karo.

~~~sql
begin;
insert into public.tsm_admins(user_id) values ('YOUR-UUID') on conflict do nothing;
insert into tsm_private.staff(uid,level) values ('YOUR-UUID','super')
on conflict(uid) do update set level='super',area='';
commit;
~~~

Refresh karo. Staff dashboard > Staff & audit se doosre signed-in staff ko unke UID se admin ya district role do. Purane admin accounts ka access bhi review karo. District ka naam aur state form se exact match hona chahiye, jaise Balrampur, Uttar Pradesh. District staff apne area ke applications dekh aur cases update kar sakte hain. Approval aur certificates doosra authorised admin karega. Staff ke liye 2FA · Authenticator activate karo. Lost phone recovery Supabase project owner se karani hogi. Shared device par sign out karo.

## 5. Publish se pehle test

- Alag Google account se dummy application bhejo. 18+ self declaration, naam, phone, district/state aur photo chahiye. Aadhaar ya sarkari ID upload mat karo. Membership free hai. Payment aur donation nahi hain.
- Admin se application approve karo. Member page refresh karke ID aur certificate > Print > Save as PDF. Doosre phone se QR scan karke check karo. Suspend ke baad verify page par status badalna chahiye. Ek saal baad renewal ke liye request aur admin approval lagega.
- QR ke link wale kisi bhi vyakti ko status, number, naam ka pehla akshar, pad aur dates dikh sakte hain. Card par phone nahi hota. Ye sirf organisation ki ID hai. Ye sarkari pehchan, police authority ya digitally signed government document nahi hai. Appointment aur experience letters ke details manually verify karo. Issued letters ko zarurat par alag se Revoke karo.
- Staff dashboard > Posts & events > New post. Notice, dated event ya Work select karo. Public photos ke liye permission lo. Latest 80 posts dikhte hain. Office records internal hain. Emergency help ke liye local emergency services se seedha sampark karo. WhatsApp par photo user khud attach karega. Portal mein location add karna optional hai.
- Real applications se pehle consent, privacy, retention aur deletion policy publish karo. Deletion request verify karke Supabase Auth user delete karne se linked membership, cases aur docs bhi delete honge. Logs, exports, public posts aur backups alag se review karo. CSV aur private JSON securely rakho. Export mein photos aur complete database backup nahi hai.
- Member data aur photos private database mein hain. Sirf trusted scripts aur trusted GitHub maintainers use karo. Sensitive deployment ke liye dedicated domain/origin rakho. Ek github.io account ki alag repositories browser origin share kar sakti hain. Public launch se pehle access rules ko alag staff, member aur signed-out accounts se test karo. Report limit 5 per account per 24 hours. CAPTCHA aur automatic identity verification included nahi hain.

## Optional features

- Original registration PDF public karne ki permission ho to sensitive fields hatao, certificate.pdf upload karo aur config.js mein certificate: true karo. Tab tak request button hai.
- Optional push setup advanced hai. Local terminal mein npx web-push generate-vapid-keys se pair banao. Supabase Edge Functions mein push-notify naam ka function banao, push-notify.ts ka content uske index.ts mein paste karo. Secrets VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY aur random 32+ character HOOK_SECRET backend mein set karo. SUPABASE_URL aur SUPABASE_SERVICE_ROLE_KEY server par required hain. Custom secret header verify karne wala supplied code hi use karo. Is function ke liye gateway JWT check disable karna hoga agar custom secret alone use kar rahe ho. Database Webhook public.tsm_posts par INSERT ke liye function ko POST kare, x-tsm-secret header mein HOOK_SECRET rakho. GitHub config.js ke vapid mein sirf VAPID_PUBLIC_KEY. Members ko permission dekar subscribe karna hoga. Chrome, Firefox ya Apple push endpoints supported. Ek account ka latest device hi save hota hai. Small groups ke liye hai. Delivery guaranteed nahi hai.
- Sanatan Sarathi ke prepared answers aur optional WebLLM browser AI hain. WebGPU aur bada initial download chahiye. AI answers check karo. Voice input browser service use kar sakta hai. Sensitive details share mat karo. ChatGPT ya Meta API ki key nahi chahiye.
- Home screen install aur basic offline cache supported browsers mein hain. Online YouTube embeds channel aur region ke rules par depend karte hain. Jap, favourites aur recent plays browser par hain. Quiz scores practice ke liye hain aur nickname public hota hai. Selected calendar dates only. Om supplied recording ka trimmed excerpt hai. Public use ke rights confirm karo.
- Free tier limited hai. Compressed images bhi 500 MB database quota leti hain. Inactivity se project pause ho sakta hai. Usage monitor karo. https://supabase.com/pricing
- Official guides https://supabase.com/docs/guides/auth/social-login/auth-google aur https://docs.github.com/en/pages
