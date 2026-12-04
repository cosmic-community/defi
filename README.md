# أنت مهندس DeFi
![App Preview](https://imgix.cosmicjs.com/b7c1a790-ef75-11f1-b0db-0f692a05f0ba-autopilot-photo-1639762681485-074b7f938ba0-1796342429822.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An Arabic-first (RTL) dashboard that publishes the research log of a **read-only** DEX arbitrage scanner. The content lives in [Cosmic](https://www.cosmicjs.com).

The dashboard shows what is covered and what is not, which adapters have been verified, and each scan result with its full cost accounting. Simulated net profit is **never** presented as realized profit.

> ⚠️ This repository is the **display layer**. It does not sign, broadcast, or execute transactions, and it holds no private keys. Records with the `demo_data` flag are labeled **DEMO**.

## Features
- 🌐 **Networks**: index and detail pages showing chain ID, coverage status (Covered / Planned / Not Covered), L2 data fee flag, last verification date, and notes.
- 🔌 **DEX adapters**: protocol type, factory and quoter addresses that you can copy, source link, and verification badge. Filter by network and by status.
- 📊 **Scan results**: filter by classification and network.
  - Each result shows observation time (UTC), block number, data age, start asset, and input size.
  - The route is drawn as a step-by-step diagram.
  - A cost table shows gross, costs, net, safety margin, and the next-block recheck.
- 🏷️ Color-coded badges separate an observed spread, a candidate, a successful simulation, and a rejected result.
- 🧪 Demo data carries a prominent **DEMO** badge.
- ⚠️ Risk disclaimers appear in the hero, on detail pages, and in the footer.
- 🌙 Dark, monospace-heavy technical design, fully responsive and RTL.

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b120232b1a2a84a58f24e62&clone_repository=6b1203fab1a2a84a58f24f45)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: أنت مهندس DeFi وباحث. ابنِ ماسح مراجحة DEX فقط، يعمل باستمرار محلياً أو على سيرفر سحابي. الهدف اكتشاف دورات قابلة للمحاكاة بصافي موجب، لا جمع فروق أسعار. ابدأ بالقراءة فقط، بلا مفاتيح أو توقيع أو إرسال معاملات. نفّذ واختبر الكود وسلّمه؛ لا تكتفِ بخطة. إن تعذر الوصول للبيانات، وضّح السبب ولا تخترع نتائج.
>
> 1) ابحث أولاً من وثائق الشبكات والبروتوكولات والعقود المنشورة عن مصادر اكتشاف المجمعات، quoters، المحاكاة، رسوم القروض، الغاز، ومخاطر MEV. سجّل المصادر وتاريخ التحقق وما لم تتأكد منه. لو أرفقت الماسح القديم، راجعه: يعتمد على priceUsd ورسوم وانزلاق تقديريين، فلا تعتبر نتائجه فرصاً قابلة للتنفيذ.
>
> 2) لا تحصر الماسح في توكنات أو شبكات ثابتة. اكتشف المجمعات والتوكنات ديناميكياً من سجلات المصانع ومصادر الفهرسة، وأضف الشبكات وDEXes بمحوّلات قابلة للتوسعة. ابدأ بتغطية موثقة وتوسّع حسب موثوقية RPC والسيولة. اعرض ما هو مغطى وما ليس مغطى؛ لا تدّع دعم كل الشبكات. عرّف التوكن بالشبكة وعنوان العقد لا بالرمز، وافحص decimals والسيولة وقيود النقل والضرائب، واستبعد غير القابل للتحقق. كل دورة في شبكة واحدة وتبدأ وتنتهي بنفس الأصل؛ لا جسور ولا CEX.
>
> 3) استخدم أسعار الفهرسة للترشيح فقط. اطلب عروضاً على السلسلة لكل ساق بالحجم الفعلي ومن نفس البلوك حيث يمكن، ومرّر ناتج كل ساق للتالية. حاكِ الدورة كاملة كمعاملة واحدة قبل تصنيفها، وببيانات أحدث عند اقتراب التنفيذ. اختبر أحجاماً مختلفة ضمن حدود السيولة. احسب صافي الربح بالأصل نفسه: رصيد النهاية ناقص أصل البداية، ثم اطرح كل تكلفة لم تُحتسب بالفعل في المحاكاة: غاز، رسوم بيانات L2، أولوية/إرسال، وقرض إن وُجد. لا تخصم رسوم المقايضة أو أثر السعر مرتين إذا تضمّنهما العرض. طبّق حدود minOut وهامش أمان وحداً أدنى للصافي، وارفض البيانات القديمة أو الناقصة. اختبر تغير السعر والغاز والبلوك التالي؛ لا تسمِّ أي نتيجة ربحاً محققاً قبل التسوية الفعلية.
>
> 4) اعرض لوحة قابلة للتشغيل محلياً أو على سيرفر، مع تنبيهات اختيارية وCSV/JSON وسجل تاريخي. لكل نتيجة: وقت UTC، رقم البلوك، عمر البيانات، الشبكة، عناوين المجمعات والتوكنات، المسار والحجم، الإجمالي والتكاليف والصافي وهامش الأمان وحالة المحاكاة. فرّق بين فرق مرصود، مرشح، ومحاكاة ناجحة. لو مفيش نتيجة مؤهلة اكتب ذلك. أضف إعادة اتصال، حدود طلبات RPC، منع التنبيهات المكررة، وتنبيه توقف البيانات. سلّم README، إعداداً مثالياً بلا أسرار، تشغيل Docker أو محلي، واختبارات تشمل اختلاف decimals، تسعيراً قديماً، ضريبة نقل، وتحوّل صافي موجب إلى سالب. شغّل تجربة قراءة فقط وسلّم نتائجها الفعلية وحدودها.
>
> 5) نفّذ تداولاً ورقياً أولاً، وأعد فحص المرشحين عند البلوك التالي وسجّل كم فرصة استمرت بعد التكاليف. لا تضف تنفيذ تداول قبل موافقتي على المرحلة. لو أثبت الاختبار جدوى، ابحث في قرض فوري برسوم قرض صفر فعلياً للأصل والعقد على الشبكة المختارة؛ تحقق من الرسوم والأهلية والسيولة على السلسلة وقت المحاكاة. أصل القرض يرجع كاملاً في نفس المعاملة؛ رسوم المقايضة والغاز لا تختفي. لو مفيش قرض مؤهل، لا تستبدله بقرض مدفوع من غير موافقة.
>
> 6) المرحلة الاختيارية بعد موافقتي: حضّر معاملة واحدة فقط وأعرضها قبل التوقيع: الشبكة، العقود، المبالغ، الصافي المحافظ، أقصى غاز والصلاحيات. التوقيع مني داخل المحفظة فقط؛ لا مفاتيح خاصة ولا seed ولا صلاحيات غير محدودة ولا تشغيل تلقائي بعدها. راجع العقود والعناوين من المصادر الرسمية، وتحقق من حدود الخسارة والتعامل الآمن مع الاستدعاءات والصلاحيات. ارفض البث عند فشل المحاكاة أو تقادمها أو هبوط الصافي، واجعل العقد يرجع المعاملة لو شرط الحد الأدنى فشل؛ التراجع بعد إدراج المعاملة ممكن يكلّف غاز، ولا توجد طريقة مضمونة للدفع فقط عند الربح. قيّم مسار إرسال خاص أو حزم حيث تدعمها الشبكة، واذكر حدود الخصوصية وشروط الإدراج وتكلفته، ولا ترجع للميمبول العام تلقائياً. لو ما تقدرش تتحقق من أمان المسار أو التكلفة، اترك التنفيذ مقفولاً."

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "أنت مهندس DeFi". The content is managed in Cosmic CMS with the following object types: networks, dex-adapters, scan-results. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An Arabic-first (RTL) DeFi arbitrage research dashboard titled "أنت مهندس DeFi". It publicly displays content from three existing Cosmic object types:
> - Networks (networks): list of blockchain networks with chain ID, coverage status (Covered/Planned/Not Covered), L2 data fee flag, last verified date, and notes. Network index and detail pages.
> - DEX Adapters (dex-adapters): DEX integrations linked to a network, with protocol type (Uniswap V2/V3 style/Other), factory and quoter addresses (monospace, copyable, truncated), source URL, verification status badge (Verified/Pending/Unverified), verified date, and unverified notes. Filter by network and verification status.
> - Scan Results (scan-results): arbitrage opportunity observations with observed_at UTC timestamp, block number, data age, network, classification (Observed Spread/Candidate/Simulated Success/Rejected), simulation status, start asset, input amount, path (JSON array of legs: dex, pool, tokenIn, tokenOut, amountOut, render as a step-by-step route visualization), gross profit, total costs, cost breakdown (JSON, render as table), net profit, safety margin bps, next-block recheck status, demo_data flag (show prominent "DEMO" badge), and notes. Scan results list with filters by classification and network, and a detail page.
> Home page: hero explaining the project is an honest, transparent DeFi arbitrage research log (net profit is not realized until settlement; observations are not financial advice), summary stats (number of networks covered, verified adapters, scan results by classification), and latest scan results.
> Design: dark, technical, modern dashboard aesthetic with monospace for addresses/numbers, color-coded status badges, fully responsive, dir="rtl" with Arabic UI labels (use an Arabic-friendly font like IBM Plex Sans Arabic or Cairo). Include a clear risk disclaimer in the footer.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- [React 19](https://react.dev)
- TypeScript (strict mode)
- [Tailwind CSS 3](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) via `@cosmicjs/sdk` ([docs](https://www.cosmicjs.com/docs))
- IBM Plex Sans Arabic and JetBrains Mono (Google Fonts)

## Getting Started

### Prerequisites
- [Bun](https://bun.sh) (or Node.js 20+)
- A Cosmic bucket with the `networks`, `dex-adapters` and `scan-results` object types

### Installation
```bash
bun install
# Set COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY in your environment
bun run dev
```
Then open http://localhost:3000.

## Cosmic SDK Examples
```typescript
const { cosmic, previewToken } = await getCosmic()
const query = cosmic.objects
  .find({ type: 'scan-results' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1) // resolves metadata.network
const { objects } = previewToken ? await query.status('any') : await query
```

## Cosmic CMS Integration
- **networks**: `chain_id`, `coverage_status`, `l2_data_fee`, `last_verified`, `notes`
- **dex-adapters**: `network` (object), `protocol_type`, `factory_address`, `quoter_address`, `source_url`, `verification_status`, `verified_on`, `unverified_notes`
- **scan-results**:
  - When and where: `observed_at`, `block_number`, `data_age_ms`, `network`
  - Status: `classification`, `simulation_status`, `next_block_recheck`
  - Trade: `start_asset_address`, `input_amount`, `path` (JSON)
  - Accounting: `gross_profit`, `total_costs`, `cost_breakdown` (JSON), `net_profit`, `safety_margin_bps`
  - Other: `demo_data`, `notes`

Malformed or missing JSON is shown as "unavailable". The app never fills gaps with invented values.

## Deployment Options
- **Vercel**: import the repository and set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in the project's environment variables.
- **Netlify**: use the Next.js runtime and set the same environment variables.
- **Self-hosted**: run `bun run build && bun run start` behind any reverse proxy.
<!-- README_END -->