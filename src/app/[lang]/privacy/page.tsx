import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { LegalContent, type LegalSection } from "@/components/layout/legal-content";
import { isLocale, withLocale, buildAlternates, type Locale } from "@/lib/i18n-config";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === "ar";
  return {
    title: isAr ? "سياسة الخصوصية" : "Privacy Policy",
    description: isAr
      ? "كيف تجمع متينكس وتستخدم وتحمي المعلومات عبر موقعنا ومشاركاتنا مع العملاء."
      : "How Mateenex collects, uses, and protects information across our website and client engagements.",
    alternates: buildAlternates(lang, "/privacy"),
  };
}

function getSections(lang: Locale): LegalSection[] {
  const isAr = lang === "ar";
  const contactHref = withLocale(lang, "/contact");

  if (isAr) {
    return [
      {
        title: "1. نظرة عامة",
        body: (
          <p>
            توضح سياسة الخصوصية هذه كيفية قيام متينكس (&quot;متينكس&quot;، &quot;نحن&quot;) بجمع
            واستخدام وحماية المعلومات عند زيارتك لموقعنا الإلكتروني أو تعاقدك معنا لخدمات تصميم
            وهندسة البرمجيات. باستخدامك لموقعنا أو خدماتنا، فإنك توافق على الممارسات الموضحة هنا.
          </p>
        ),
      },
      {
        title: "2. المعلومات التي نجمعها",
        body: (
          <>
            <p>نجمع المعلومات بالطرق التالية:</p>
            <ul className="list-disc space-y-1.5 ps-5">
              <li>
                <span className="font-medium text-primary">المعلومات التي تقدمها مباشرة</span> —
                مثل اسمك وبريدك الإلكتروني ورقم هاتفك واسم شركتك وتفاصيل مشروعك عند إرسال نموذج
                تواصل أو استفسار عن مشروع.
              </li>
              <li>
                <span className="font-medium text-primary">المعلومات المجمّعة تلقائيًا</span> —
                مثل نوع المتصفح ومعلومات الجهاز وبيانات الاستخدام العامة (مثل الصفحات التي تمت
                زيارتها) عبر أدوات تحليل الويب القياسية.
              </li>
              <li>
                <span className="font-medium text-primary">معلومات المشروع</span> — بالنسبة للعملاء
                النشطين، المعلومات التي تُشارك لتحديد نطاق البرمجيات المتفق عليها وتصميمها وبنائها،
                والتي تُعامل وفق شروط اتفاقية المشروع ذات الصلة.
              </li>
            </ul>
          </>
        ),
      },
      {
        title: "3. كيف نستخدم المعلومات",
        body: (
          <ul className="list-disc space-y-1.5 ps-5">
            <li>للرد على الاستفسارات ومناقشة المشاريع المحتملة</li>
            <li>لتقديم ودعم وتحسين الخدمات للعملاء النشطين</li>
            <li>لصيانة موقعنا الإلكتروني وتأمينه</li>
            <li>لإرسال تواصل متعلق بالمشروع (وليس تسويقيًا، إلا إذا اخترت ذلك)</li>
          </ul>
        ),
      },
      {
        title: "4. ملفات تعريف الارتباط (Cookies)",
        body: (
          <p>
            قد يستخدم موقعنا ملفات تعريف ارتباط أساسية لازمة للوظائف الأساسية، وقد يستخدم ملفات
            تحليلية محدودة لفهم استخدام الموقع بشكل عام. لا نستخدم ملفات تعريف الارتباط للإعلانات
            من أطراف ثالثة.
          </p>
        ),
      },
      {
        title: "5. مشاركة البيانات",
        body: (
          <p>
            لا نبيع المعلومات الشخصية. قد نشارك المعلومات مع مزودي خدمات موثوقين (مثل مزودي
            الاستضافة أو تسليم البريد الإلكتروني) بشكل صارم لتشغيل موقعنا وخدماتنا، وفقط بالقدر
            اللازم. قد نفصح عن المعلومات إذا اقتضى القانون ذلك.
          </p>
        ),
      },
      {
        title: "6. الاحتفاظ بالبيانات",
        body: (
          <p>
            نحتفظ بمعلومات الاستفسارات والمشاريع طالما لزم الأمر للرد على طلبك، وتقديم الخدمات
            المتفق عليها، والوفاء بمتطلبات حفظ السجلات التجارية والقانونية المعقولة.
          </p>
        ),
      },
      {
        title: "7. حقوقك",
        body: (
          <p>
            يمكنك طلب الوصول إلى معلوماتك الشخصية أو تصحيحها أو حذفها من خلال التواصل معنا على{" "}
            <a href="mailto:info@mateenex.com" className="font-medium text-secondary hover:underline">
              info@mateenex.com
            </a>
            . سنرد خلال إطار زمني معقول.
          </p>
        ),
      },
      {
        title: "8. التغييرات على هذه السياسة",
        body: (
          <p>
            قد نحدّث سياسة الخصوصية هذه من وقت لآخر. ستنعكس التغييرات الجوهرية بتحديث تاريخ
            &quot;آخر تحديث&quot; أعلاه.
          </p>
        ),
      },
      {
        title: "9. التواصل",
        body: (
          <p>
            للأسئلة حول سياسة الخصوصية هذه، تواصل معنا على{" "}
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
      title: "1. Overview",
      body: (
        <p>
          This Privacy Policy explains how Mateenex (&quot;Mateenex&quot;, &quot;we&quot;,
          &quot;us&quot;) collects, uses, and protects information when you visit our website
          or engage us for software design and engineering services. By using our website or
          services, you agree to the practices described here.
        </p>
      ),
    },
    {
      title: "2. Information We Collect",
      body: (
        <>
          <p>We collect information in the following ways:</p>
          <ul className="list-disc space-y-1.5 ps-5">
            <li>
              <span className="font-medium text-primary">Information you provide directly</span> —
              such as your name, email address, phone number, company, and project details when
              you submit a contact or project inquiry form.
            </li>
            <li>
              <span className="font-medium text-primary">Information collected automatically</span> —
              such as browser type, device information, and general usage data (e.g. pages
              visited) via standard web analytics.
            </li>
            <li>
              <span className="font-medium text-primary">Project information</span> — for active
              client engagements, information shared to scope, design, and build the agreed
              software, handled under the terms of the relevant project agreement.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "3. How We Use Information",
      body: (
        <ul className="list-disc space-y-1.5 ps-5">
          <li>To respond to inquiries and discuss potential projects</li>
          <li>To deliver, support, and improve services for active clients</li>
          <li>To maintain and secure our website</li>
          <li>To send project-related communication (not marketing, unless you opt in)</li>
        </ul>
      ),
    },
    {
      title: "4. Cookies",
      body: (
        <p>
          Our website may use essential cookies required for basic functionality, and may use
          limited analytics cookies to understand general site usage. We do not use cookies for
          third-party advertising.
        </p>
      ),
    },
    {
      title: "5. Data Sharing",
      body: (
        <p>
          We do not sell personal information. We may share information with trusted service
          providers (such as hosting or email delivery providers) strictly to operate our
          website and services, and only to the extent necessary. We may disclose information
          if required by law.
        </p>
      ),
    },
    {
      title: "6. Data Retention",
      body: (
        <p>
          We retain inquiry and project information for as long as necessary to respond to
          your request, deliver the agreed services, and meet reasonable business and legal
          record-keeping needs.
        </p>
      ),
    },
    {
      title: "7. Your Rights",
      body: (
        <p>
          You may request access to, correction of, or deletion of your personal information
          by contacting us at{" "}
          <a href="mailto:info@mateenex.com" className="font-medium text-secondary hover:underline">
            info@mateenex.com
          </a>
          . We will respond within a reasonable timeframe.
        </p>
      ),
    },
    {
      title: "8. Changes to This Policy",
      body: (
        <p>
          We may update this Privacy Policy from time to time. Material changes will be
          reflected by updating the &quot;Last updated&quot; date above.
        </p>
      ),
    },
    {
      title: "9. Contact",
      body: (
        <p>
          For questions about this Privacy Policy, contact us at{" "}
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

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const isAr = lang === "ar";

  return (
    <>
      <PageHeader eyebrow={isAr ? "قانوني" : "Legal"} title={isAr ? "سياسة الخصوصية" : "Privacy Policy"} />
      <LegalContent updated={isAr ? "أغسطس 2026" : "August 2026"} sections={getSections(lang)} lang={lang} />
    </>
  );
}
