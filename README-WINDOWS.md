# نغم للكمبيوتر (Windows)

هذه نسخة سطح مكتب مبنية باستخدام Electron وتحافظ على مشغل الويب الحالي.

## بناء ملف التثبيت
1. ثبّت Node.js 20 أو أحدث على Windows.
2. نزّل هذا المستودع وافتح مجلده في Terminal.
3. نفّذ: `npm install`
4. نفّذ: `npm run dist`
5. ستجد ملف تثبيت Nagham بصيغة EXE داخل مجلد `dist`.

## تنزيل ملف EXE من GitHub Actions
بعد تشغيل Workflow باسم **Build Nagham for Windows** بنجاح، افتح صفحة Actions، ثم افتح آخر تشغيل ونزّل Artifact باسم **Nagham-Windows-Installer**.

ملاحظة: ملفات الصوت التي تختارها تُقرأ محليًا من جهازك ولا تُرفع إلى المستودع.
