/* AXIS GROUP — legal pages: content (LV/EN/RU) + renderer + language switcher.
   DRAFT legal content pending advokats final review. Seller: SIA VERTA STUDIO. */
(function () {
  "use strict";
  var UPDATED = "2026-12-28";
  var SELLER = {
    name: "SIA VERTA STUDIO", reg: "40203794473",
    addr: "[Juridiskā adrese — jāprecizē]",
    email: "info@axisgroup.lv", phone: "+371 28681173", brand: "AXIS GROUP"
  };

  var UI = {
    lv: { back: "← Atpakaļ uz axisgroup.lv", draft: "PROJEKTS — juridiskā satura gala pārbaude procesā (advokats).",
      updated: "Atjaunots", terms: "Lietošanas noteikumi", privacy: "Privātuma politika",
      cookies: "Sīkdatņu politika", withdrawal: "Atteikuma tiesības", contacts: "Kontakti",
      sellerLine: "Pārdevējs / pārzinis" },
    en: { back: "← Back to axisgroup.lv", draft: "DRAFT — final legal review in progress (legal counsel).",
      updated: "Updated", terms: "Terms of Service", privacy: "Privacy Policy",
      cookies: "Cookie Policy", withdrawal: "Right of Withdrawal", contacts: "Contacts",
      sellerLine: "Seller / controller" },
    ru: { back: "← Назад на axisgroup.lv", draft: "ЧЕРНОВИК — финальная юридическая проверка в процессе.",
      updated: "Обновлено", terms: "Условия использования", privacy: "Политика конфиденциальности",
      cookies: "Политика cookie", withdrawal: "Право на отказ", contacts: "Контакты",
      sellerLine: "Продавец / контролёр" }
  };

  var P = {};

  /* ============================ TERMS ============================ */
  P.terms = {
    lv: { kicker: "Juridiskā informācija", title: "Lietošanas noteikumi", sections: [
      { h: "Puses un pakalpojums", b: "<p>Šie noteikumi regulē attiecības starp <strong>SIA VERTA STUDIO</strong> (reģ. nr. 40203794473, zīmols AXIS GROUP, axisgroup.lv; turpmāk — “Pakalpojumu sniedzējs”) un personu, kas iegādājas abonementu (turpmāk — “Klients”).</p><p>Pakalpojums ir ar mākslīgo intelektu (AI) ģenerēta satura un saistītu mārketinga pakalpojumu abonements: raksti, sociālo tīklu ieraksti, video, SEO un zīmola vizuāļi. Saturu ģenerē AI aģenti, un to pārbauda cilvēks.</p>" },
      { h: "Abonementa plāni un cenas", b: "<p>Pieejami trīs mēneša plāni:</p><ul><li><strong>Starter — €49/mēn.</strong>: 4 AI raksti, 8 sociālo ieraksti, SEO pamati, 1 valoda, pārskats.</li><li><strong>Pro — €149/mēn.</strong>: +4 video, 12 ieraksti, LV/EN/RU, zīmola vizuāļi, konkurentu izpēte, uzturēšana un analītika.</li><li><strong>Bizness — €349/mēn.</strong>: +8 video, 20 ieraksti, newsletter, satura kalendārs, pilna SEO, prioritāte.</li></ul><p>Cenas ir norādītas euro un ir galīgās. <strong>SIA VERTA STUDIO pašlaik nav PVN maksātājs</strong>, tāpēc PVN cenām nav piemērojams un nav jāmaksā papildus. Ja Pakalpojumu sniedzējs kļūst par PVN maksātāju, cenas un rēķini tiks attiecīgi koriģēti saskaņā ar likumu.</p>" },
      { h: "Līguma noslēgšana un automātiskā atjaunošana", b: "<p>Līgums tiek noslēgts brīdī, kad Klients noformē pasūtījumu un veic pirmo maksājumu. <strong>Abonements automātiski atjaunojas</strong> katru mēnesi uz tādu pašu periodu, līdz Klients to atceļ.</p><p>Klients jebkurā laikā var atcelt abonementu pirms nākamā norēķinu perioda sākuma; tādā gadījumā pakalpojums turpinās līdz apmaksātā perioda beigām un netiek atjaunots. Atcelšana notiek, rakstot uz info@axisgroup.lv vai klienta portālā.</p>" },
      { h: "Maksājumi", b: "<p>Maksājumus apstrādā licencēti maksājumu pakalpojumu sniedzēji (PSP): <strong>Stripe</strong> (kartes Visa/Mastercard, Apple Pay) un <strong>Paysera</strong> (Latvijas banku saites — Citadele, Swedbank, SEB, Luminor). Kartes dati netiek glabāti Pakalpojumu sniedzēja serverī; tie tiek apstrādāti PSP infrastruktūrā (PCI-DSS).</p>" },
      { h: "Piegāde un AI satura raksturs", b: "<p>Saturs tiek piegādāts saprātīgā termiņā pēc apmaksas. AI ģenerēts saturs tiek sniegts ar cilvēka pārbaudi, taču Pakalpojumu sniedzējs <strong>negarantē konkrētu komerciālu rezultātu</strong> (piem., pārdošanas apjomu vai pozīcijas meklētājā). Saturs tiek sniegts “kā ir”, un Klients ir atbildīgs par tā izmantošanu savā darbībā.</p>" },
      { h: "Atteikuma tiesības", b: "<p>Fizpersonām (patērētājiem) ir 14 dienu atteikuma tiesības saskaņā ar Patērētāju tiesību aizsardzības likumu — skat. sadaļu <a href='withdrawal.html'>“Atteikuma tiesības”</a>. Uzņēmumiem (juridiskām personām) automātiskas 14 dienu atteikuma tiesības nav piemērojamas; attiecības regulē šie noteikumi un atsevišķa vienošanās.</p>" },
      { h: "Atbildības ierobežojums", b: "<p>Pakalpojumu sniedzēja kopējā atbildība jebkurā gadījumā nepārsniedz Klienta samaksāto summu par attiecīgo periodu. Pakalpojumu sniedzējs neatbild par netiešiem zaudējumiem, peļņas zudumu vai datu zudumu, ciktāl to pieļauj likums. Netiek atbildēts par force majeure apstākļiem.</p>" },
      { h: "Intelektuālais īpašums", b: "<p>Pēc pilnas apmaksas Klients saņem licenci piegādātā satura izmantošanai savā komercdarbībā. Pakalpojumu sniedzējs patur tiesības uz saviem rīkiem, metodēm, veidnēm un AI aģentu konfigurācijām. Trešo pušu materiālu (fonti, attēli) licences tiek ievērotas.</p>" },
      { h: "Izmaiņas, piemērojamie tiesību akti un strīdi", b: "<p>Pakalpojumu sniedzējs var atjaunināt šos noteikumus, paziņojot par to Klientam. Attiecībām piemēro <strong>Latvijas Republikas tiesību aktus</strong>. Strīdi risināmi sarunu ceļā; ja vienošanās nav iespējama — Latvijas Republikas tiesā. Patērētāji var vērsties arī PTAC (Patērētāju tiesību aizsardzības centrs).</p>" },
      { h: "Kontakti", b: "<p>SIA VERTA STUDIO, reģ. nr. 40203794473. E-pasts: info@axisgroup.lv, tālr. +371 28681173.</p>" }
    ]},
    en: { kicker: "Legal information", title: "Terms of Service", sections: [
      { h: "Parties and service", b: "<p>These terms govern the relationship between <strong>SIA VERTA STUDIO</strong> (reg. no. 40203794473, brand AXIS GROUP, axisgroup.lv; the “Provider”) and the person purchasing a subscription (the “Customer”).</p><p>The service is a subscription to AI-generated content and related marketing services: articles, social posts, video, SEO and brand visuals. Content is generated by AI agents and reviewed by a human.</p>" },
      { h: "Plans and pricing", b: "<p>Three monthly plans are available:</p><ul><li><strong>Starter — €49/mo</strong>: 4 AI articles, 8 social posts, basic SEO, 1 language, report.</li><li><strong>Pro — €149/mo</strong>: +4 videos, 12 posts, LV/EN/RU, brand visuals, competitor research, maintenance and analytics.</li><li><strong>Bizness — €349/mo</strong>: +8 videos, 20 posts, newsletter, content calendar, full SEO, priority.</li></ul><p>Prices are in euro and are final. <strong>SIA VERTA STUDIO is not currently a VAT payer</strong>, so VAT does not apply and is not charged on top. If the Provider becomes a VAT payer, prices and invoices will be adjusted accordingly by law.</p>" },
      { h: "Conclusion and auto-renewal", b: "<p>The contract is concluded when the Customer places an order and makes the first payment. <strong>The subscription auto-renews</strong> each month for the same period until cancelled.</p><p>The Customer may cancel at any time before the next billing period; the service then continues until the end of the paid period and is not renewed. Cancel by writing to info@axisgroup.lv or via the customer portal.</p>" },
      { h: "Payments", b: "<p>Payments are processed by licensed payment service providers (PSPs): <strong>Stripe</strong> (Visa/Mastercard cards, Apple Pay) and <strong>Paysera</strong> (Latvian bank links — Citadele, Swedbank, SEB, Luminor). Card data is not stored on the Provider's server; it is processed in the PSP infrastructure (PCI-DSS).</p>" },
      { h: "Delivery and nature of AI content", b: "<p>Content is delivered within a reasonable time after payment. AI-generated content is provided with human review, but the Provider <strong>does not guarantee a specific commercial result</strong> (e.g. sales volume or search ranking). Content is provided “as is”, and the Customer is responsible for its use in their business.</p>" },
      { h: "Right of withdrawal", b: "<p>Consumers (natural persons) have a 14-day right of withdrawal under the Consumer Rights Protection Law — see <a href='withdrawal.html'>“Right of Withdrawal”</a>. For businesses (legal persons) the automatic 14-day withdrawal does not apply; the relationship is governed by these terms and a separate agreement.</p>" },
      { h: "Limitation of liability", b: "<p>The Provider's total liability shall not exceed the amount paid by the Customer for the relevant period. The Provider is not liable for indirect losses, loss of profit or loss of data to the extent permitted by law, nor for force majeure events.</p>" },
      { h: "Intellectual property", b: "<p>Upon full payment the Customer receives a licence to use the delivered content in their business. The Provider retains rights to its tools, methods, templates and AI agent configurations. Third-party licences (fonts, images) are respected.</p>" },
      { h: "Changes, governing law and disputes", b: "<p>The Provider may update these terms, notifying the Customer. The relationship is governed by the <strong>laws of the Republic of Latvia</strong>. Disputes are resolved by negotiation; failing agreement, in the courts of the Republic of Latvia. Consumers may also contact PTAC (Consumer Rights Protection Centre).</p>" },
      { h: "Contacts", b: "<p>SIA VERTA STUDIO, reg. no. 40203794473. Email: info@axisgroup.lv, phone +371 28681173.</p>" }
    ]},
    ru: { kicker: "Юридическая информация", title: "Условия использования", sections: [
      { h: "Стороны и услуга", b: "<p>Настоящие условия регулируют отношения между <strong>SIA VERTA STUDIO</strong> (рег. № 40203794473, бренд AXIS GROUP, axisgroup.lv; далее — «Поставщик») и лицом, приобретающим подписку (далее — «Клиент»).</p><p>Услуга — подписка на контент, создаваемый ИИ, и сопутствующие маркетинговые услуги: статьи, посты для соцсетей, видео, SEO и брендовые визуалы. Контент генерируется ИИ-агентами и проверяется человеком.</p>" },
      { h: "Тарифы и цены", b: "<p>Доступны три месячных тарифа:</p><ul><li><strong>Starter — €49/мес</strong>: 4 ИИ-статьи, 8 постов, базовое SEO, 1 язык, отчёт.</li><li><strong>Pro — €149/мес</strong>: +4 видео, 12 постов, LV/EN/RU, брендовые визуалы, анализ конкурентов, поддержка и аналитика.</li><li><strong>Bizness — €349/мес</strong>: +8 видео, 20 постов, newsletter, контент-календарь, полное SEO, приоритет.</li></ul><p>Цены указаны в евро и являются окончательными. <strong>SIA VERTA STUDIO в настоящее время не является плательщиком НДС</strong>, поэтому НДС не применяется и не начисляется сверху. При получении статуса плательщика НДС цены и счета будут скорректированы по закону.</p>" },
      { h: "Заключение договора и автопродление", b: "<p>Договор заключается в момент оформления заказа и первого платежа. <strong>Подписка автоматически продлевается</strong> каждый месяц на тот же период до отмены.</p><p>Клиент может отменить подписку в любое время до начала следующего расчётного периода; услуга продолжается до конца оплаченного периода и не продлевается. Отмена — письмом на info@axisgroup.lv или в клиентском портале.</p>" },
      { h: "Платежи", b: "<p>Платежи обрабатывают лицензированные платёжные провайдеры (PSP): <strong>Stripe</strong> (карты Visa/Mastercard, Apple Pay) и <strong>Paysera</strong> (банковские ссылки Латвии — Citadele, Swedbank, SEB, Luminor). Данные карт не хранятся на сервере Поставщика; они обрабатываются в инфраструктуре PSP (PCI-DSS).</p>" },
      { h: "Поставка и характер ИИ-контента", b: "<p>Контент поставляется в разумный срок после оплаты. ИИ-контент предоставляется с проверкой человеком, но Поставщик <strong>не гарантирует конкретный коммерческий результат</strong> (напр., объём продаж или позиции в поиске). Контент предоставляется «как есть», Клиент отвечает за его использование.</p>" },
      { h: "Право на отказ", b: "<p>Потребители (физлица) имеют 14-дневное право на отказ согласно Закону о защите прав потребителей — см. <a href='withdrawal.html'>«Право на отказ»</a>. Для предприятий (юрлиц) автоматический 14-дневный отказ не применяется; отношения регулируются настоящими условиями и отдельным соглашением.</p>" },
      { h: "Ограничение ответственности", b: "<p>Совокупная ответственность Поставщика не превышает сумму, уплаченную Клиентом за соответствующий период. Поставщик не отвечает за косвенные убытки, упущенную выгоду или потерю данных в пределах, допускаемых законом, а также за форс-мажор.</p>" },
      { h: "Интеллектуальная собственность", b: "<p>После полной оплаты Клиент получает лицензию на использование поставленного контента в своём бизнесе. Поставщик сохраняет права на свои инструменты, методы, шаблоны и конфигурации ИИ-агентов. Лицензии третьих сторон (шрифты, изображения) соблюдаются.</p>" },
      { h: "Изменения, применимое право и споры", b: "<p>Поставщик может обновлять условия, уведомляя Клиента. Применяется <strong>право Латвийской Республики</strong>. Споры решаются путём переговоров; при недостижении согласия — в суде Латвийской Республики. Потребители могут также обратиться в PTAC (Центр защиты прав потребителей).</p>" },
      { h: "Контакты", b: "<p>SIA VERTA STUDIO, рег. № 40203794473. Email: info@axisgroup.lv, тел. +371 28681173.</p>" }
    ]}
  };

  /* ============================ PRIVACY ============================ */
  P.privacy = {
    lv: { kicker: "GDPR / Datu aizsardzība", title: "Privātuma politika", sections: [
      { h: "Pārzinis", b: "<p>Personas datu pārzinis ir <strong>SIA VERTA STUDIO</strong>, reģ. nr. 40203794473. Datu aizsardzības jautājumos: info@axisgroup.lv.</p>" },
      { h: "Kādus datus apstrādājam", b: "<ul><li><strong>Identifikācijas un kontakti</strong>: vārds, uzvārds, e-pasts, tālrunis, uzņēmuma nosaukums un reģ. nr. (ja norādīts).</li><li><strong>Maksājumu dati</strong>: darījuma summa, veids, atsauce. Pilnus kartes datus apstrādā PSP (Stripe/Paysera) — mēs tos neredzam un neglabājam.</li><li><strong>Tehniskie dati</strong>: IP adrese un pieprasījumu žurnāli drošībai un darbības nodrošināšanai.</li><li><strong>Satura dati</strong>: materiāli, ko iesniedzat satura ģenerēšanai.</li></ul>" },
      { h: "Nolūks un juridiskais pamats", b: "<ul><li>Līguma izpilde (abonementa piegāde, maksājumi) — GDPR 6. panta 1. punkta b) apakšpunkts.</li><li>Juridiskie pienākumi (grāmatvedība, nodokļi) — 6. panta 1. punkta c) apakšpunkts.</li><li>Piekrišana (mārketinga paziņojumi, ja piekrītat) — 6. panta 1. punkta a) apakšpunkts; atsaukt var jebkurā laikā.</li><li>Leģitīmas intereses (drošība, krāpšanas novēršana) — 6. panta 1. punkta f) apakšpunkts.</li></ul>" },
      { h: "Apstrādātāji un nodošana", b: "<p>Datus apstrādā uzticami apstrādātāji: <strong>Stripe</strong> un <strong>Paysera</strong> (maksājumi), hostinga un infrastruktūras pakalpojumu sniedzēji. Maksājumu dati tiek apstrādāti PSP infrastruktūrā. Dati tiek glabāti ES/EEK vai, ja nodošana ārpus EEK, ar piemērotiem aizsardzības pasākumiem (piem., standarta līgumklauzulām). <strong>Mēs nepārdodam personas datus.</strong></p>" },
      { h: "Glabāšanas termiņš", b: "<p>Datus glabājam līguma darbības laikā un tik ilgi, cik nepieciešams juridisko pienākumu izpildei (piem., grāmatvedības dokumenti — normatīvajos aktos noteikto termiņu, parasti 5 gadus). Pēc termiņa dati tiek dzēsti vai anonimizēti.</p>" },
      { h: "Jūsu tiesības", b: "<p>Jums ir tiesības: piekļūt saviem datiem, tos labot, dzēst (“tikt aizmirstam”), ierobežot apstrādi, datu pārnesamība, iebilst pret apstrādi un atsaukt piekrišanu. Lai izmantotu tiesības, rakstiet uz info@axisgroup.lv.</p><p>Jums ir tiesības iesniegt sūdzību uzraudzības iestādē — <strong>Datu valsts inspekcijai (DVI)</strong>, Latvija.</p>" },
      { h: "Sīkdatnes", b: "<p>Sīkdatņu un lokālās krātuves izmantošanu skat. <a href='cookies.html'>“Sīkdatņu politikā”</a>.</p>" },
      { h: "Drošība", b: "<p>Piemērojam tehniskus un organizatoriskus pasākumus datu aizsardzībai (šifrēšana pārsūtīšanā, piekļuves kontrole, PSP PCI-DSS atbilstība). Maksājumu kartes dati nekad netiek glabāti mūsu serverī.</p>" },
      { h: "Kontakti", b: "<p>Datu jautājumos: SIA VERTA STUDIO, info@axisgroup.lv, +371 28681173.</p>" }
    ]},
    en: { kicker: "GDPR / Data protection", title: "Privacy Policy", sections: [
      { h: "Controller", b: "<p>The data controller is <strong>SIA VERTA STUDIO</strong>, reg. no. 40203794473. For data protection matters: info@axisgroup.lv.</p>" },
      { h: "What data we process", b: "<ul><li><strong>Identity and contacts</strong>: name, email, phone, company name and reg. no. (if provided).</li><li><strong>Payment data</strong>: transaction amount, method, reference. Full card data is processed by the PSP (Stripe/Paysera) — we do not see or store it.</li><li><strong>Technical data</strong>: IP address and request logs for security and operation.</li><li><strong>Content data</strong>: materials you submit for content generation.</li></ul>" },
      { h: "Purpose and legal basis", b: "<ul><li>Performance of contract (subscription delivery, payments) — GDPR Art. 6(1)(b).</li><li>Legal obligations (accounting, taxes) — Art. 6(1)(c).</li><li>Consent (marketing communications, if you agree) — Art. 6(1)(a); withdrawable at any time.</li><li>Legitimate interests (security, fraud prevention) — Art. 6(1)(f).</li></ul>" },
      { h: "Processors and transfers", b: "<p>Data is processed by trusted processors: <strong>Stripe</strong> and <strong>Paysera</strong> (payments), hosting and infrastructure providers. Payment data is processed in the PSP infrastructure. Data is stored in the EU/EEA or, if transferred outside the EEA, with appropriate safeguards (e.g. standard contractual clauses). <strong>We do not sell personal data.</strong></p>" },
      { h: "Retention", b: "<p>We keep data for the duration of the contract and as long as needed to fulfil legal obligations (e.g. accounting documents for the statutory period, usually 5 years). After that, data is deleted or anonymised.</p>" },
      { h: "Your rights", b: "<p>You have the right to: access your data, rectify it, erase it (“be forgotten”), restrict processing, data portability, object to processing and withdraw consent. To exercise rights, write to info@axisgroup.lv.</p><p>You may lodge a complaint with the supervisory authority — the <strong>Data State Inspectorate (DVI)</strong>, Latvia.</p>" },
      { h: "Cookies", b: "<p>See the <a href='cookies.html'>“Cookie Policy”</a> for cookies and local storage use.</p>" },
      { h: "Security", b: "<p>We apply technical and organisational measures to protect data (encryption in transit, access control, PSP PCI-DSS compliance). Payment card data is never stored on our server.</p>" },
      { h: "Contacts", b: "<p>For data matters: SIA VERTA STUDIO, info@axisgroup.lv, +371 28681173.</p>" }
    ]},
    ru: { kicker: "GDPR / Защита данных", title: "Политика конфиденциальности", sections: [
      { h: "Контролёр", b: "<p>Контролёр персональных данных — <strong>SIA VERTA STUDIO</strong>, рег. № 40203794473. По вопросам защиты данных: info@axisgroup.lv.</p>" },
      { h: "Какие данные мы обрабатываем", b: "<ul><li><strong>Идентификация и контакты</strong>: имя, email, телефон, название компании и рег. № (если указаны).</li><li><strong>Платёжные данные</strong>: сумма, способ, ссылка транзакции. Полные данные карт обрабатывает PSP (Stripe/Paysera) — мы их не видим и не храним.</li><li><strong>Технические данные</strong>: IP-адрес и журналы запросов для безопасности и работы.</li><li><strong>Данные контента</strong>: материалы, которые вы предоставляете для генерации.</li></ul>" },
      { h: "Цель и правовое основание", b: "<ul><li>Исполнение договора (доставка подписки, платежи) — GDPR ст. 6(1)(b).</li><li>Юридические обязательства (бухгалтерия, налоги) — ст. 6(1)(c).</li><li>Согласие (маркетинговые сообщения, если согласны) — ст. 6(1)(a); можно отозвать в любое время.</li><li>Законные интересы (безопасность, предотвращение мошенничества) — ст. 6(1)(f).</li></ul>" },
      { h: "Обработчики и передача", b: "<p>Данные обрабатывают надёжные обработчики: <strong>Stripe</strong> и <strong>Paysera</strong> (платежи), хостинг и инфраструктура. Платёжные данные обрабатываются в инфраструктуре PSP. Данные хранятся в ЕС/ЕЭЗ или, при передаче за пределы ЕЭЗ, с надлежащими гарантиями (напр., стандартные договорные положения). <strong>Мы не продаём персональные данные.</strong></p>" },
      { h: "Срок хранения", b: "<p>Данные хранятся в течение действия договора и столько, сколько нужно для юридических обязательств (напр., бухгалтерские документы — установленный срок, обычно 5 лет). Затем данные удаляются или анонимизируются.</p>" },
      { h: "Ваши права", b: "<p>Вы имеете право: доступ к данным, исправление, удаление («быть забытым»), ограничение обработки, переносимость, возражение против обработки и отзыв согласия. Для реализации прав пишите на info@axisgroup.lv.</p><p>Вы можете подать жалобу в надзорный орган — <strong>Государственную инспекцию данных (DVI)</strong>, Латвия.</p>" },
      { h: "Cookie", b: "<p>Использование cookie и локального хранилища см. в <a href='cookies.html'>«Политике cookie»</a>.</p>" },
      { h: "Безопасность", b: "<p>Мы применяем технические и организационные меры защиты (шифрование при передаче, контроль доступа, соответствие PSP PCI-DSS). Данные карт никогда не хранятся на нашем сервере.</p>" },
      { h: "Контакты", b: "<p>По вопросам данных: SIA VERTA STUDIO, info@axisgroup.lv, +371 28681173.</p>" }
    ]}
  };

  /* ============================ COOKIES ============================ */
  P.cookies = {
    lv: { kicker: "Sīkdatnes", title: "Sīkdatņu politika", sections: [
      { h: "Kas ir sīkdatnes", b: "<p>Sīkdatnes ir nelieli teksta faili, ko vietne saglabā jūsu pārlūkā. Tās palīdz vietnei darboties un atcerēties iestatījumus. Šī vietne izmanto arī lokālo krātuvi (localStorage).</p>" },
      { h: "Kādas sīkdatnes izmantojam", b: "<ul><li><strong>Būtiskās / funkcionālās</strong>: valodas izvēle (localStorage atslēga <code>axis_lang</code>), lai atcerētos jūsu valodu. Bez tām vietne nevar pareizi darboties.</li><li><strong>Sesijas</strong>: īslaicīgi dati checkout procesā.</li></ul><p><strong>Šobrīd neizmantojam izsekošanas vai reklāmas sīkdatnes</strong> un neveicam starpvalstu IP ģeolokācijas pieprasījumus.</p>" },
      { h: "Trešo pušu sīkdatnes", b: "<p>Maksājumu brīdī PSP (Stripe, Paysera) var iestatīt savas sīkdatnes krāpšanas novēršanai un maksājumu drošībai. Tās regulē attiecīgā PSP politika.</p>" },
      { h: "Kā pārvaldīt", b: "<p>Sīkdatnes var dzēst vai bloķēt pārlūka iestatījumos. localStorage var notīrīt pārlūka izstrādātāja rīkos. Būtisko sīkdatņu bloķēšana var ietekmēt vietnes darbību (piem., valodas izvēli).</p>" },
      { h: "Izmaiņas", b: "<p>Šo politiku var atjaunināt. Aktuālā versija vienmēr ir šajā lapā.</p>" }
    ]},
    en: { kicker: "Cookies", title: "Cookie Policy", sections: [
      { h: "What cookies are", b: "<p>Cookies are small text files a site stores in your browser. They help the site work and remember settings. This site also uses local storage (localStorage).</p>" },
      { h: "Which cookies we use", b: "<ul><li><strong>Essential / functional</strong>: language choice (localStorage key <code>axis_lang</code>) to remember your language. Without these the site cannot work properly.</li><li><strong>Session</strong>: temporary data during checkout.</li></ul><p><strong>We currently do not use tracking or advertising cookies</strong> and do not make cross-border IP geolocation requests.</p>" },
      { h: "Third-party cookies", b: "<p>At payment, the PSP (Stripe, Paysera) may set its own cookies for fraud prevention and payment security. These are governed by the respective PSP's policy.</p>" },
      { h: "How to manage", b: "<p>You can delete or block cookies in your browser settings. localStorage can be cleared in browser developer tools. Blocking essential cookies may affect site operation (e.g. language choice).</p>" },
      { h: "Changes", b: "<p>This policy may be updated. The current version is always on this page.</p>" }
    ]},
    ru: { kicker: "Cookie", title: "Политика cookie", sections: [
      { h: "Что такое cookie", b: "<p>Cookie — небольшие текстовые файлы, которые сайт сохраняет в вашем браузере. Они помогают сайту работать и запоминать настройки. Сайт также использует локальное хранилище (localStorage).</p>" },
      { h: "Какие cookie мы используем", b: "<ul><li><strong>Необходимые / функциональные</strong>: выбор языка (ключ localStorage <code>axis_lang</code>), чтобы запомнить ваш язык. Без них сайт не может работать корректно.</li><li><strong>Сессионные</strong>: временные данные в процессе checkout.</li></ul><p><strong>В настоящее время мы не используем отслеживающие или рекламные cookie</strong> и не делаем трансграничных запросов IP-геолокации.</p>" },
      { h: "Cookie третьих сторон", b: "<p>При оплате PSP (Stripe, Paysera) может устанавливать свои cookie для предотвращения мошенничества и безопасности платежей. Они регулируются политикой соответствующего PSP.</p>" },
      { h: "Как управлять", b: "<p>Cookie можно удалить или заблокировать в настройках браузера. localStorage очищается в инструментах разработчика. Блокировка необходимых cookie может повлиять на работу сайта (напр., выбор языка).</p>" },
      { h: "Изменения", b: "<p>Политика может обновляться. Актуальная версия всегда на этой странице.</p>" }
    ]}
  };

  /* ============================ WITHDRAWAL ============================ */
  P.withdrawal = {
    lv: { kicker: "Patērētāju tiesības", title: "14 dienu atteikuma tiesības", sections: [
      { h: "Kam ir tiesības", b: "<p>Ja esat <strong>fizpersona (patērētājs)</strong>, jums ir tiesības 14 dienu laikā atteikties no distances līguma bez minēta iemesla saskaņā ar Patērētāju tiesību aizsardzības likuma 55.–60. pantu un Direktīvu 2011/83/ES. Termiņš sākas no līguma noslēgšanas dienas.</p>" },
      { h: "Izņēmumi digitālam saturam un pakalpojumiem", b: "<p>Ja digitālais saturs vai pakalpojums tiek piegādāts/uzsākts <strong>pirms 14 dienu termiņa beigām ar jūsu skaidru piekrišanu</strong> un apstiprinājumu, ka zaudējat atteikuma tiesības, atteikuma tiesības var tikt zaudētas vai ierobežotas proporcionāli jau sniegtajam (PTAL 60. pants; Direktīvas 2011/83/ES 16. pants). Pirms pakalpojuma uzsākšanas mēs lūdzam šādu piekrišanu.</p>" },
      { h: "Kā atteikties", b: "<p>Lai izmantotu atteikuma tiesības, 14 dienu laikā nosūtiet skaidru paziņojumu uz <strong>info@axisgroup.lv</strong> (vārds, pasūtījuma atsauce, datums). Varat izmantot zemāk esošo modeli, bet tas nav obligāts.</p>" },
      { h: "Atmaksa", b: "<p>Ja atteikums ir spēkā, atmaksājam saņemto maksājumu 14 dienu laikā, izmantojot sākotnējo maksājumu veidu, ja vien nav vienošanās citādi. Ja pakalpojums jau daļēji sniegts ar jūsu piekrišanu, var tikt ieturēta proporcionāla daļa.</p>" },
      { h: "Atteikuma paziņojuma modelis", b: "<div class='lcard'><h3>Atteikuma paziņojums</h3><p class='lmuted'>Kam: SIA VERTA STUDIO, info@axisgroup.lv<br>Es paziņoju, ka atteicos no abonementa līguma.<br>Vārds, uzvārds: __________<br>Pasūtījuma atsauce / datums: __________<br>E-pasts: __________<br>Datums: __________</p></div>" },
      { h: "Uzņēmumiem", b: "<p>Ja iegādājaties kā <strong>uzņēmums (juridiska persona)</strong>, automātiskas 14 dienu atteikuma tiesības nav piemērojamas. Attiecības regulē <a href='terms.html'>Lietošanas noteikumi</a> un atsevišķa vienošanās.</p>" }
    ]},
    en: { kicker: "Consumer rights", title: "14-day Right of Withdrawal", sections: [
      { h: "Who has the right", b: "<p>If you are a <strong>consumer (natural person)</strong>, you have the right to withdraw from a distance contract within 14 days without giving a reason, under the Consumer Rights Protection Law (Sections 55–60) and Directive 2011/83/EU. The period starts on the day the contract is concluded.</p>" },
      { h: "Exceptions for digital content and services", b: "<p>If digital content or a service is supplied/started <strong>before the 14-day period ends with your express consent</strong> and acknowledgement that you lose the right of withdrawal, the right may be lost or limited proportionally to what has already been provided (PTAL Section 60; Directive 2011/83/EU Art. 16). We request such consent before starting the service.</p>" },
      { h: "How to withdraw", b: "<p>To exercise the right, send a clear notice within 14 days to <strong>info@axisgroup.lv</strong> (name, order reference, date). You may use the model below, but it is not mandatory.</p>" },
      { h: "Refund", b: "<p>If the withdrawal is valid, we refund the payment within 14 days using the original payment method, unless otherwise agreed. If the service was partly provided with your consent, a proportional amount may be retained.</p>" },
      { h: "Model withdrawal notice", b: "<div class='lcard'><h3>Withdrawal notice</h3><p class='lmuted'>To: SIA VERTA STUDIO, info@axisgroup.lv<br>I hereby withdraw from the subscription contract.<br>Name: __________<br>Order reference / date: __________<br>Email: __________<br>Date: __________</p></div>" },
      { h: "For businesses", b: "<p>If you purchase as a <strong>business (legal person)</strong>, the automatic 14-day withdrawal does not apply. The relationship is governed by the <a href='terms.html'>Terms of Service</a> and a separate agreement.</p>" }
    ]},
    ru: { kicker: "Права потребителей", title: "14-дневное право на отказ", sections: [
      { h: "У кого есть право", b: "<p>Если вы <strong>потребитель (физлицо)</strong>, вы имеете право отказаться от дистанционного договора в течение 14 дней без указания причины согласно Закону о защите прав потребителей (§§ 55–60) и Директиве 2011/83/ЕС. Срок начинается со дня заключения договора.</p>" },
      { h: "Исключения для цифрового контента и услуг", b: "<p>Если цифровой контент или услуга предоставляется/начинается <strong>до истечения 14 дней с вашего явного согласия</strong> и подтверждения утраты права на отказ, право может быть утрачено или ограничено пропорционально уже предоставленному (§ 60 PTAL; ст. 16 Директивы 2011/83/ЕС). Мы запрашиваем такое согласие до начала услуги.</p>" },
      { h: "Как отказаться", b: "<p>Для реализации права отправьте чёткое уведомление в течение 14 дней на <strong>info@axisgroup.lv</strong> (имя, ссылка заказа, дата). Можно использовать модель ниже, но это необязательно.</p>" },
      { h: "Возврат", b: "<p>Если отказ действителен, мы возвращаем платёж в течение 14 дней исходным способом оплаты, если не согласовано иное. Если услуга частично оказана с вашего согласия, может быть удержана пропорциональная часть.</p>" },
      { h: "Модель уведомления об отказе", b: "<div class='lcard'><h3>Уведомление об отказе</h3><p class='lmuted'>Кому: SIA VERTA STUDIO, info@axisgroup.lv<br>Настоящим я отказываюсь от договора подписки.<br>Имя: __________<br>Ссылка заказа / дата: __________<br>Email: __________<br>Дата: __________</p></div>" },
      { h: "Для предприятий", b: "<p>Если вы покупаете как <strong>предприятие (юрлицо)</strong>, автоматический 14-дневный отказ не применяется. Отношения регулируются <a href='terms.html'>Условиями использования</a> и отдельным соглашением.</p>" }
    ]}
  };

  /* ============================ RENDERER ============================ */
  function detectLang() {
    try { var s = localStorage.getItem("axis_lang"); if (s && P.terms[s]) return s; } catch (e) {}
    var n = (navigator.language || "lv").toLowerCase();
    if (n.indexOf("lv") === 0) return "lv";
    if (n.indexOf("ru") === 0) return "ru";
    return "en";
  }
  function setLang(l) { try { localStorage.setItem("axis_lang", l); } catch (e) {} render(l); }

  function render(lang) {
    var page = document.body.getAttribute("data-page") || "terms";
    var data = P[page][lang] || P[page].lv;
    var ui = UI[lang];
    document.documentElement.lang = lang;
    document.title = data.title + " — AXIS GROUP";

    var head = document.getElementById("lhead");
    head.innerHTML =
      '<div class="lhead-in">' +
        '<a class="lbrand" href="index.html">AXIS<b>·</b>GROUP</a>' +
        '<div class="lnav">' +
          '<a class="lback" href="index.html">' + ui.back + '</a>' +
          '<div class="lswitch" role="group" aria-label="language">' +
            ['lv','en','ru'].map(function(l){
              return '<button data-l="'+l+'" class="'+(l===lang?'on':'')+'">'+l.toUpperCase()+'</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';
    Array.prototype.forEach.call(head.querySelectorAll(".lswitch button"), function(b){
      b.addEventListener("click", function(){ setLang(b.getAttribute("data-l")); });
    });

    var root = document.getElementById("legal-root");
    var html =
      '<div class="lhero"><div class="lwrap">' +
        '<p class="lkicker">' + data.kicker + '</p>' +
        '<h1>' + data.title + '</h1>' +
        '<div class="lupdated">' + ui.updated + ': ' + UPDATED + '</div>' +
        '<div class="ldraft">⚠ ' + ui.draft + '</div>' +
      '</div></div>' +
      '<div class="lbody"><div class="lwrap">' +
        data.sections.map(function(s, i){
          return '<section><h2><span class="n">' + String(i+1).padStart(2,'0') + '</span>' + s.h + '</h2>' + s.b + '</section>';
        }).join('') +
      '</div></div>';
    root.innerHTML = html;

    var foot = document.getElementById("lfoot");
    foot.innerHTML =
      '<div class="lfoot-in">' +
        '<div class="co"><b>' + SELLER.name + '</b><br>' + ui.sellerLine + '<br>' +
          'reģ. nr. ' + SELLER.reg + '<br>' + SELLER.email + ' · ' + SELLER.phone + '</div>' +
        '<div class="links">' +
          '<a href="terms.html">' + ui.terms + '</a>' +
          '<a href="privacy.html">' + ui.privacy + '</a>' +
          '<a href="cookies.html">' + ui.cookies + '</a>' +
          '<a href="withdrawal.html">' + ui.withdrawal + '</a>' +
          '<a href="index.html">axisgroup.lv</a>' +
        '</div>' +
      '</div>';
  }

  document.addEventListener("DOMContentLoaded", function(){ render(detectLang()); });
})();
