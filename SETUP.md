# تشغيل الحسابات والمزامنة (Discord + Supabase)

تسوي هذي الخطوات مرة وحدة بس. تاخذ حوالي 15 دقيقة، وكلها مجانية.

## 1) أنشئ مشروع Supabase
1. ادخل [supabase.com](https://supabase.com) وسجّل بحساب GitHub.
2. اضغط **New project**، وسمّه `flexly`، واختر أقرب منطقة لك، واحفظ كلمة سر قاعدة البيانات عندك.
3. انتظر لين يجهز المشروع (دقيقة أو دقيقتين).

## 2) شغّل قاعدة البيانات
1. افتح [ملف schema.sql](https://raw.githubusercontent.com/Shenopi/habits-and-projects/main/supabase/schema.sql) وانسخ كل اللي فيه.
2. في Supabase افتح **SQL Editor**، بعدها **New query**، والصق النص، واضغط **Run**.
3. لازم تطلع لك رسالة **Success**.

## 3) أنشئ تطبيق ديسكورد
1. افتح [Discord Developer Portal](https://discord.com/developers/applications) واضغط **New Application**، وسمّه `Flexly`.
2. من القائمة اختر **OAuth2**:
   - انسخ **Client ID**.
   - اضغط **Reset Secret** وانسخ **Client Secret**. لا ترسله لأحد.
   - تحت **Redirects** اضغط **Add Redirect** وحط:
     `https://<رمز-مشروعك>.supabase.co/auth/v1/callback`
     (تلقى الرابط جاهز في الخطوة الجاية داخل إعدادات Discord في Supabase)
   - اضغط **Save Changes**.

## 4) اربط ديسكورد بـ Supabase
1. في Supabase افتح **Authentication**، بعدها **Sign In / Providers**، واختر **Discord**.
2. فعّل **Enable Sign in with Discord**، والصق **Client ID** و**Client Secret**، واضغط **Save**.
3. افتح **Authentication**، بعدها **URL Configuration**:
   - **Site URL:** `https://shenopi.github.io/habits-and-projects/`
   - **Redirect URLs:** أضف نفس الرابط.

## 5) حط المفاتيح في التطبيق
1. في Supabase افتح **Project Settings**، بعدها **Data API** أو **API Keys**.
2. انسخ **Project URL** و**المفتاح العام** (publishable أو anon).
3. حطهم في ملف `config.js`، أو أرسلهم لـ Claude وهو يحطهم لك.

> ⚠️ لا تحط المفتاح السري (secret أو service_role) في أي مكان في التطبيق.

## ملاحظات
- المشاريع المجانية في Supabase توقف إذا ما استخدمها أحد أسبوع كامل، وترجعها من لوحة التحكم بضغطة زر.
- العادات اللي كانت محفوظة في المتصفح قبل تسجيل الدخول تنتقل لحسابك أول مرة تدخل.
