import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactInfo } from '@/config/content';

const PrivacyPolicy = () => {
    const { language } = useLanguage();

    const content = {
        title: { en: "Privacy Policy", am: "የግላዊነት ፖሊሲ" },
        subtitle: {
            en: "How we collect, use, and protect your information at BROOK AI.",
            am: "በብሩክ AI መረጃዎን እንዴት እንደምንሰበስብ፣ እንደምንጠቀም እና እንደምንጠብቅ።"
        },
        lastUpdated: { en: "Last updated: December 22, 2024", am: "ለመጨረሻ ጊዜ የተሻሻለው፡ ታህሳስ 13 ቀን 2017 ዓ.ም" }
    };

    const sections = [
        {
            title: { en: "1. Information We Collect", am: "1. የምንሰበስበው መረጃ" },
            content: {
                en: "We collect information you provide directly to us, such as when you create an account, request a consultation, or contact us for support. This may include your name, email address, phone number, and business details.",
                am: "እንደ አካውንት ሲፈጥሩ፣ የምክክር ጥያቄ ሲያቀርቡ ወይም ለድጋፍ ሲያገኙን በቀጥታ የሚሰጡንን መረጃዎች እንሰበስባለን። ይህም ስምዎን፣ የኢሜይል አድራሻዎን፣ ስልክ ቁጥርዎን እና የንግድ ዝርዝሮችን ሊያካትት ይችላል።"
            }
        },
        {
            title: { en: "2. How We Use Your Information", am: "2. መረጃዎን እንዴት እንደምንጠቀምበት" },
            content: {
                en: "We use the information we collect to provide, maintain, and improve our services, communicate with you, and personalize your experience. This includes using AI to analyze data patterns for better service delivery.",
                am: "የምንሰበስበውን መረጃ አገልግሎቶቻችንን ለማቅረብ፣ ለመጠገን እና ለማሻሻል፣ ከእርስዎ ጋር ለመገናኘት እና ተሞክሮዎን ለግል ለማበጀት እንጠቀምበታለን። ይህም ለተሻለ አገልግሎት አሰጣጥ የውሂብ ቅጦችን ለመተንተን AI መጠቀምን ያካትታል።"
            }
        },
        {
            title: { en: "3. Information Sharing", am: "3. መረጃ ማጋራት" },
            content: {
                en: "We do not share your personal information with third parties except as described in this policy, such as with your consent or for legal requirements. We may share anonymous, aggregated data for research and analytics.",
                am: "ከእርስዎ ፈቃድ ጋር ወይም ለህጋዊ መስፈርቶች ካልሆነ በስተቀር በዚህ ፖሊሲ ውስጥ ከተገለጸው ውጭ የግል መረጃዎን ለሶስተኛ ወገኖች አናጋራም። ለማንነታቸው ያልተገለጡ፣ የተደመሩ መረጃዎችን ለምርምር እና ለትንታኔ እናጋራ ይሆናል።"
            }
        },
        {
            title: { en: "4. Data Security", am: "4. የውሂብ ደህንነት" },
            content: {
                en: "We implement industry-standard security measures to protect your data from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.",
                am: "መረጃዎን ካልተፈቀደለት መዳረሻ፣ ለውጥ፣ መገለጽ ወይም ጥፋት ለመጠበቅ የኢንዱስትሪ ደረጃውን የጠበቀ የደህንነት እርምጃዎችን እንተገብራለን። ሆኖም በኢንተርኔት ላይ ምንም ዓይነት የማስተላለፊያ ዘዴ 100% ደህንነቱ የተጠበቀ አይደለም።"
            }
        },
        {
            title: { en: "5. Your Rights", am: "5. የእርስዎ መብቶች" },
            content: {
                en: "You have the right to access, update, or delete your personal information. You can manage your communication preferences and opt-out of certain data collection practices through your account settings.",
                am: "የግል መረጃዎን የማግኘት፣ የማዘመን ወይም የመሰረዝ መብት አልዎት። የግንኙነት ምርጫዎችዎን ማስተዳደር እና በአካውንት ቅንብሮችዎ በኩል ከንግድ ውጭ የሆኑ የተወሰኑ የውሂብ አሰባሰብ ልምዶችን ማቆም ይችላሉ።"
            }
        },
        {
            title: { en: "6. Contact Us", am: "6. ያግኙን" },
            content: {
                en: `If you have any questions about this Privacy Policy, please contact us at ${contactInfo.email} or visit our office at ${contactInfo.address.en}.`,
                am: `ስለዚህ የግላዊነት ፖሊሲ ማንኛውም ጥያቄ ካለዎት እባክዎን በ ${contactInfo.email} ያግኙን ወይም በ ${contactInfo.address.am} ቢሮአችንን ይጎብኙ።`
            }
        }
    ];

    const t = (obj: { en: string; am: string }) => obj[language] || obj.en;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main>
                <SubPageHero title={t(content.title)} description={t(content.subtitle)} />

                <section className="section-padding border-t border-border">
                    <div className="container-custom grid gap-10 md:grid-cols-12 md:gap-8">
                        <p className="text-sm text-muted-foreground md:col-span-3">{t(content.lastUpdated)}</p>
                        <div className="max-w-[68ch] space-y-12 md:col-span-8 md:col-start-5">
                            {sections.map((section) => (
                                <section key={section.title.en} className="space-y-3">
                                    <h2 className="display-md !text-[1.5rem]">{t(section.title)}</h2>
                                    <p className="text-muted-foreground">{t(section.content)}</p>
                                </section>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default PrivacyPolicy;
