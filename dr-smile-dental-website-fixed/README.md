# عيادة بسمة النور — موقع طب وزراعة وتجميل الأسنان

موقع عربي متكامل (`RTL`) مبني باستخدام **React + Vite + Tailwind CSS**.

## التشغيل محلياً

```bash
npm install
npm run dev
```

## خطوات النشر على GitHub Pages

المشروع مجهز مسبقاً بملف نشر تلقائي في `.github/workflows/deploy.yml`.

1. أنشئ مستودعاً جديداً (Repository) في حسابك على [GitHub](https://github.com/new) وليكن باسم `dental-clinic`.
2. في مجلد المشروع على جهازك، نفّذ الأوامر التالية (استبدل `USERNAME` باسم مستخدمك على GitHub):

```bash
git init
git add .
git commit -m "إطلاق موقع عيادة بسمة النور للأسنان"
git branch -M main
git remote add origin https://github.com/USERNAME/dental-clinic.git
git push -u origin main
```

3. افتح المستودع على GitHub ثم اذهب إلى:
   **Settings → Pages → Build and deployment → Source**
   واختر **GitHub Actions**.

4. خلال دقيقة واحدة سيعمل النشر تلقائياً وسيصبح الموقع متاحاً على الرابط:
   `https://USERNAME.github.io/dental-clinic/`
