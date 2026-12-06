/* অ্যাপ সংস্করণ — একটিই উৎস। নতুন আপডেট দিলে শুধু নিচের APP_VERSION বদলান:
   "এপটি সম্পর্কে" পেজ, "আমার লগইন তথ্য" কার্ড ও সার্ভিস-ওয়ার্কারের ক্যাশ-নাম সবই এখান থেকে নেয়।
   APP_BUILD: APK বানানোর সময় GitHub Actions নিজে বসিয়ে দেয় (প্রতি বিল্ডে নিজে বাড়ে); ওয়েবসাইটে ফাঁকা থাকে। */
const APP_VERSION="2.6.1",APP_BUILD="",APP_VERSION_DATE="2026-12-06";
function appVerLabel(){return "v"+APP_VERSION+(APP_BUILD?" (বিল্ড "+String(APP_BUILD).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d])+")":"")}
