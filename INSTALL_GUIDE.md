# Nginx par dono websites install karne ka tareeka

Aapko 2 folders mile hain:
- `bpo-website/`        → ShoreOps (BPO company website)
- `pizza-website/`      → Tandoor & Tomato (Pizza restaurant website)

Dono pure static sites hain (HTML + CSS + JS) — koi backend/database/Node nahi chahiye.
Har folder me hai: `index.html`, `css/style.css`, `js/main.js`, aur ek `nginx-*.conf` sample config.

---

## Step 1 — Server par files copy karna

```bash
# BPO site
sudo mkdir -p /var/www/shoreops-bpo
sudo cp -r bpo-website/* /var/www/shoreops-bpo/

# Pizza site
sudo mkdir -p /var/www/tandoor-tomato
sudo cp -r pizza-website/* /var/www/tandoor-tomato/

# Permissions set karein
sudo chown -R www-data:www-data /var/www/shoreops-bpo /var/www/tandoor-tomato
sudo chmod -R 755 /var/www/shoreops-bpo /var/www/tandoor-tomato
```

> Note: `.conf` files ko `/var/www/...` me copy karne ki zaroorat nahi — woh sirf nginx config ke liye hain (Step 2 dekhein).

## Step 2 — Nginx config laga na

Har folder ke andar ek `nginx-*.conf` file hai. Usko `/etc/nginx/sites-available/` me daalein:

```bash
sudo cp bpo-website/nginx-shoreops.conf /etc/nginx/sites-available/shoreops
sudo cp pizza-website/nginx-tandoorandtomato.conf /etc/nginx/sites-available/tandoorandtomato

sudo ln -s /etc/nginx/sites-available/shoreops /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/tandoorandtomato /etc/nginx/sites-enabled/
```

Config file khol kar `server_name` line me apna real domain daal dein (jaise `shoreops.com` ya jo bhi aapka domain ho). Agar abhi domain nahi hai, to `server_name` ko `_;` kar dein ya server ka IP daal dein.

## Step 3 — Test aur reload

```bash
sudo nginx -t        # config me error check karega
sudo systemctl reload nginx
```

Agar `nginx -t` me "syntax is ok" aaye, to site live ho jayegi:
- `http://your-server-ip/` (jis domain ka server_name match karega, woh site dikhegi)

## Step 4 — (Optional) Dono sites ek hi server par alag-alag domain se chalani hain

Agar dono websites ek hi server/VPS par hain to bas dono `server_name` alag-alag domain rakhein (jaise upar diya hai) — Nginx automatically domain ke hisaab se correct site serve karega. Agar abhi tak domain nahi liya, to aap port se bhi test kar sakte hain (config me `listen 8081;` jaisa kuch ek site ke liye karke).

## Step 5 — (Optional) HTTPS lagana

Free SSL ke liye Certbot use karein:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d shoreops.com -d www.shoreops.com
sudo certbot --nginx -d tandoorandtomato.com -d www.tandoorandtomato.com
```

Certbot automatically nginx config update kar dega aur auto-renewal set kar dega.

---

## Files ke andar kya hai

**BPO site (ShoreOps):**
- Live "operations dashboard" hero (animated stats — calls handled, uptime, agents)
- Services (Customer Support / Telecalling / Back-Office)
- Process timeline, Industries, Testimonial, Contact form

**Pizza site (Tandoor & Tomato):**
- Wood-fired hero with oven temperature card
- 8-item menu with prices
- Interactive "Char-o-meter" slider (soft → classic → blistered crust)
- Story section, Visit/hours, Order form

Dono forms abhi sirf static (frontend-only) hain — submit karne par success message dikhta hai par actual email/order kahin jaata nahi. Agar aapko real form submissions (email pe ya WhatsApp pe) chahiye, mujhe bataiye — main backend (jaise simple PHP mailer, ya Formspree jaisi service) bhi jod sakta hoon.
