import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { LegalContent, type LegalSection } from "@/components/layout/legal-content";
import { isLocale, withLocale, buildAlternates, type Locale } from "@/lib/i18n-config";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === "ar";
  return {
    title: isAr ? "شروط الخدمة" : "Terms of Service",
    description: isAr
      ? "الشروط التي تحكم استخدام موقع متينكس وخدماتنا الهندسية البرمجية."
      : "The terms that govern use of the Mateenex website and our software engineering services.",
    alternates: buildAlternates(lang, "/terms"),
  };
}

function getSections(lang: Locale): LegalSection[] {
  const isAr = lang === "ar";
  const contactHref = withLocale(lang, "/contact");

  if (isAr) {
    return [
      {
        title: "1. قبول الشروط",
        body: (
          <p>
            تحكم شروط الخدمة هذه (&quot;الشروط&quot;) استخدامك لموقع متينكس وأي خدمات موضحة عليه.
            باستخدامك لهذا الموقع أو تعاقدك مع متينكس لمشروع، فإنك توافق على هذه الشروط.
          </p>
        ),
      },
      {
        title: "2. حول خدماتنا",
        body: (
          <p>
            متينكس شركة هندسة برمجيات تقدم تصميم المنتجات وتطوير البرمجيات وتطوير الجوال وأتمتة
            الذكاء الاصطناعي والبنية التحتية السحابية وخدمات هندسية ذات صلة. يتم الاتفاق على نطاق
            المشروع المحدد والمخرجات والجدول الزمني والتسعير لأي تعاقد بشكل منفصل في عرض مشروع أو
            عقد بين متينكس والعميل، والذي يحكم ذلك التعاقد إلى جانب هذه الشروط.
          </p>
        ),
      },
      {
        title: "3. استخدام الموقع",
        body: (
          <p>
            توافق على استخدام هذا الموقع فقط لأغراض قانونية وبطريقة لا تنتهك حقوق أي طرف ثالث أو
            تقيّد أو تعيق استخدامه للموقع والاستفادة منه.
          </p>
        ),
      },
      {
        title: "4. الملكية الفكرية",
        body: (
          <p>
            كل المحتوى على هذا الموقع — بما في ذلك النصوص والرسومات والشعارات وعلامة متينكس
            التجارية — ملك لمتينكس ما لم يُذكر خلاف ذلك، ولا يجوز نسخه دون إذن. تُحدَّد ملكية
            الملكية الفكرية لمخرجات مشاريع العملاء في اتفاقية المشروع ذات الصلة.
          </p>
        ),
      },
      {
        title: "5. تعاقدات العملاء",
        body: (
          <p>
            تُحدَّد الشروط الخاصة بكل مشروع — بما في ذلك النطاق وجدول الدفع والتعديلات والجداول
            الزمنية والدعم — في اتفاقية مكتوبة منفصلة مع كل عميل. في حال تعارض هذه الشروط العامة
            مع اتفاقية مشروع موقّعة، تكون الأولوية لاتفاقية المشروع في ذلك التعاقد.
          </p>
        ),
      },
      {
        title: "6. حدود المسؤولية",
        body: (
          <p>
            تقدم متينكس هذا الموقع &quot;كما هو&quot; ولا تقدم أي ضمانات بشأن تشغيله دون انقطاع
            أو دون أخطاء. وإلى الحد الذي يسمح به القانون، لا تتحمل متينكس مسؤولية أي خسارة غير
            مباشرة أو تبعية ناتجة عن استخدام هذا الموقع.
          </p>
        ),
      },
      {
        title: "7. القانون الحاكم",
        body: (
          <p>
            تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة. أي نزاع ينشأ عن هذه الشروط أو
            عن استخدام هذا الموقع يخضع للاختصاص القضائي الحصري لمحاكم دبي، الإمارات العربية
            المتحدة.
          </p>
        ),
      },
      {
        title: "8. التغييرات على هذه الشروط",
        body: (
          <p>
            قد نحدّث هذه الشروط من وقت لآخر. يشكّل استمرار استخدام الموقع بعد نشر التغييرات قبولًا
            للشروط المحدّثة.
          </p>
        ),
      },
      {
        title: "9. التواصل",
        body: (
          <p>
            يمكن إرسال الأسئلة حول هذه الشروط إلى{" "}
            <a href="mailto:info@mateenex.com" className="font-medium text-secondary hover:underline">
              info@mateenex.com
            </a>{" "}
            أو عبر{" "}
            <a href={contactHref} className="font-medium text-secondary hover:underline">
              صفحة التواصل
            </a>
            .
          </p>
        ),
      },
    ];
  }

  return [
    {
      title: "1. Acceptance of Terms",
      body: (
        <p>
          These Terms of Service (&quot;Terms&quot;) govern your use of the Mateenex website
          and any services described on it. By using this website or engaging Mateenex for a
          project, you agree to these Terms.
        </p>
      ),
    },
    {
      title: "2. About Our Services",
      body: (
        <p>
          Mateenex is a software engineering company offering product design, software
          development, mobile development, AI automation, cloud infrastructure, and related
          engineering services. Specific project scope, deliverables, timeline, and pricing
          for any engagement are agreed separately in a project proposal or contract between
          Mateenex and the client, which governs that engagement alongside these Terms.
        </p>
      ),
    },
    {
      title: "3. Website Use",
      body: (
        <p>
          You agree to use this website only for lawful purposes and in a way that does not
          infringe the rights of, or restrict or inhibit the use and enjoyment of, this site by
          any third party.
        </p>
      ),
    },
    {
      title: "4. Intellectual Property",
      body: (
        <p>
          All content on this website — including text, graphics, logos, and the Mateenex
          brand — is the property of Mateenex unless otherwise stated, and may not be
          reproduced without permission. Intellectual property ownership for client project
          deliverables is defined in the relevant project agreement.
        </p>
      ),
    },
    {
      title: "5. Client Engagements",
      body: (
        <p>
          Project-specific terms — including scope, payment schedule, revisions, timelines,
          and support — are defined in a separate written agreement with each client. Where
          these general Terms and a signed project agreement conflict, the project agreement
          takes precedence for that engagement.
        </p>
      ),
    },
    {
      title: "6. Limitation of Liability",
      body: (
        <p>
          Mateenex provides this website &quot;as is&quot; and makes no warranties regarding
          its uninterrupted or error-free operation. To the extent permitted by law, Mateenex
          is not liable for indirect or consequential loss arising from use of this website.
        </p>
      ),
    },
    {
      title: "7. Governing Law",
      body: (
        <p>
          These Terms are governed by the laws of the United Arab Emirates. Any dispute
          arising from these Terms or use of this website will be subject to the exclusive
          jurisdiction of the courts of Dubai, UAE.
        </p>
      ),
    },
    {
      title: "8. Changes to These Terms",
      body: (
        <p>
          We may update these Terms from time to time. Continued use of the website after
          changes are posted constitutes acceptance of the updated Terms.
        </p>
      ),
    },
    {
      title: "9. Contact",
      body: (
        <p>
          Questions about these Terms can be sent to{" "}
          <a href="mailto:info@mateenex.com" className="font-medium text-secondary hover:underline">
            info@mateenex.com
          </a>{" "}
          or via our{" "}
          <a href={contactHref} className="font-medium text-secondary hover:underline">
            contact page
          </a>
          .
        </p>
      ),
    },
  ];
}

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const isAr = lang === "ar";

  return (
    <>
      <PageHeader eyebrow={isAr ? "قانوني" : "Legal"} title={isAr ? "شروط الخدمة" : "Terms of Service"} />
      <LegalContent updated={isAr ? "أغسطس 2026" : "August 2026"} sections={getSections(lang)} lang={lang} />
    </>
  );
}
