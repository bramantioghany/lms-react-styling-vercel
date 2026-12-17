# Front-End Performance Audit

## 1. Project Information

  ------------------------------------------------------------------------------------------------
  Item                                Details
  ----------------------------------- ------------------------------------------------------------
  Project                             LMS React -- `lms-react-styling-vercel`

  Repository                          https://github.com/bramantioghany/lms-react-styling-vercel

  Production URL                      https://lms-react-styling-vercel.vercel.app/

  Audited route                       `/` (Home)

  Initial branch                      `main`

  Initial commit                      `069baab` --- `fix: resolve hero image loading`

  Initial working tree                Clean

  Optimization commit                 **TODO: add the commit hash and message after committing the
                                      optimization**
  ------------------------------------------------------------------------------------------------

## 2. Audit Method

This report compares one Lighthouse Navigation audit before optimization
with one audit after optimization. The assignment's recommended
three-run baseline and three-run post-optimization process was shortened
to one run per phase to save time. Therefore, the results below are a
single-run comparison, not medians, and do not establish run-to-run
consistency.

### Environment and settings

  Setting          Recorded value
  ---------------- ----------------------------------------
  Audit tool       Lighthouse 13.6.0
  Browser          Chromium 159.0.0.0 with DevTools
  Device profile   Emulated Desktop
  Mode             Navigation
  Throttling       Custom throttling
  Session          Single page session; initial page load
  Before capture   December 17, 2026, 9:39 PM GMT+7
  After capture    December 17, 2026, 10:21 PM GMT+7

The same production URL, route, Lighthouse version, device profile,
mode, and throttling label were used. The exact custom throttling
parameters and browser cache state were not recorded; this is a
limitation when comparing the two runs.

### Reproduction steps

1.  Open `https://lms-react-styling-vercel.vercel.app/`.
2.  Open Chrome DevTools and select **Lighthouse**.
3.  Select **Navigation**, **Desktop**, and the Performance,
    Accessibility, and SEO categories. Best Practices was also included
    in the recorded reports.
4.  Keep the same custom throttling configuration.
5.  Run **Analyze page load** and record the displayed metrics.
6.  For the optimized run, repeat the audit against the deployed
    optimized version using the same settings.

## 3. Baseline: Before Optimization

### Lighthouse results --- Before-1

  Metric                             Result
  -------------------------------- --------
  Performance                            90
  Accessibility                          92
  Best Practices                        100
  SEO                                    83
  First Contentful Paint (FCP)        0.4 s
  Largest Contentful Paint (LCP)      0.5 s
  Total Blocking Time (TBT)           70 ms
  Cumulative Layout Shift (CLS)           0
  Speed Index                         5.2 s

### Evidence and problem identification

The Chrome DevTools Network panel showed the hero image being served
successfully, but the PNG resource was approximately 205 kB.
Lighthouse's **Improve image delivery** insight identified the hero
asset:

-   Asset: `hero-learning-DZQfMVIB.png`
-   Lighthouse resource size: approximately 200.3 KiB
-   Estimated potential savings: approximately 170.8 KiB
-   Source dimensions: 500 × 469 pixels
-   Displayed dimensions: approximately 426 × 426 pixels
-   Lighthouse suggested using a modern image format such as WebP or
    AVIF, and serving an appropriately sized image.

The production build also contained the PNG hero asset at 205.12 kB.

Lighthouse's **Layout shift culprits** insight reported a total layout
shift score of 0.144 in the additional baseline investigation and
identified:

``` css
img.mx-auto.max-h-80.w-3/4.object-cover
```

as an unsized image element. The associated section was:

``` css
section#courses.mx-auto.max-w-6xl.px-6.py-16
```

The LCP breakdown investigation identified the same hero image selector
as the LCP element. The supplied breakdown was:

  LCP subpart                Duration
  ------------------------ ----------
  Time to first byte            40 ms
  Resource load delay          260 ms
  Resource load duration       670 ms
  Element render delay          20 ms

**Data consistency note:** these LCP subpart durations total 990 ms,
which does not match the separately recorded Before-3 LCP value of 0.6
s. The breakdown was therefore retained as diagnostic evidence only and
was not used to calculate the Before-1 versus After-1 comparison.

Other baseline findings included unused JavaScript, minification
opportunities, long main-thread tasks, insufficient color contrast, a
missing main landmark, a missing meta description, and an invalid
`robots.txt`.

## 4. Optimization Implemented

### Hero image format conversion

The hero image was converted from PNG to WebP using Squoosh.

  Item                                            Before                 After
  ----------------------- ------------------------------ ---------------------
  Image format                                       PNG                  WebP
  File size                 205.12 kB (production build)   Approximately 16 kB
  Approximate reduction                              ---                 92.2%

Calculation based on the reported file sizes:

`(205.12 - 16) / 205.12 × 100 ≈ 92.2%`

The intended asset change is from `hero-learning.png` to
`hero-learning.webp`, referenced by the hero component.

**Implementation detail to verify before submission:** confirm that
`src/components/.../Hero.jsx` (the actual project path may differ)
imports `hero-learning.webp` and that the deployed version uses this
asset. Also confirm whether explicit `width="500"` and `height="469"`
attributes were added to the `<img>` element. The reported After-1 CLS
was 0.005, so this report does not attribute that value to a specific
code change without confirming the final component code.

### Targeted metrics

-   Reduce image transfer size and improve image delivery.
-   Reduce the time required to load the hero image, which Lighthouse
    identified as the LCP element.
-   Preserve the existing hero image appearance and layout.

## 5. Results: After Optimization

### Lighthouse results --- After-1

Captured December 17, 2026, at 10:21 PM GMT+7.

  Metric                             Result
  -------------------------------- --------
  Performance                           100
  Accessibility                          92
  Best Practices                        100
  SEO                                    83
  First Contentful Paint (FCP)        0.3 s
  Largest Contentful Paint (LCP)      0.4 s
  Total Blocking Time (TBT)           10 ms
  Cumulative Layout Shift (CLS)       0.005
  Speed Index                         0.5 s

The **Improve image delivery** insight no longer appeared in the After-1
Lighthouse report. The diagnostics still identified unused JavaScript,
JavaScript minification opportunities, and two long main-thread tasks.

Accessibility findings remained: insufficient color contrast and no main
landmark. SEO findings remained: missing meta description and invalid
`robots.txt`.

## 6. Before and After Comparison

This table compares the single recorded run from each phase.

  Metric             Before-1   After-1             Difference
  ---------------- ---------- --------- ----------------------
  Performance              90       100             +10 points
  Accessibility            92        92              No change
  Best Practices          100       100              No change
  SEO                      83        83              No change
  FCP                   0.4 s     0.3 s     0.1 s faster (25%)
  LCP                   0.5 s     0.4 s     0.1 s faster (20%)
  TBT                   70 ms     10 ms    60 ms lower (85.7%)
  CLS                       0     0.005     Increased by 0.005
  Speed Index           5.2 s     0.5 s   4.7 s faster (90.4%)

### Interpretation

-   The Performance score increased from 90 to 100.
-   LCP decreased from 0.5 s to 0.4 s in the recorded runs.
-   TBT decreased from 70 ms to 10 ms.
-   Speed Index decreased from 5.2 s to 0.5 s.
-   CLS increased slightly from 0 to 0.005. This remains a small value,
    but it must be reported as an increase rather than an improvement.
-   Accessibility, Best Practices, and SEO scores did not change.
-   The hero image file size decreased by approximately 92.2%, and
    Lighthouse no longer displayed the **Improve image delivery**
    insight.

Because this is a single-run comparison, the differences may also be
affected by normal Lighthouse measurement variation. The comparison
shows correlation with the optimization, not proof that the image
conversion alone caused every metric change.

## 7. Validation and Regression Checks

Record the actual outcomes before submitting:

  -----------------------------------------------------------------------
  Check                               Result
  ----------------------------------- -----------------------------------
  Home page loads on the production   TODO: verify
  URL                                 

  Hero image is visible and has no    TODO: verify
  broken-image indicator              

  Hero image crop/layout remains      TODO: verify
  acceptable                          

  Primary navigation and hero buttons TODO: test one user flow
  work                                

  Accessibility check (for example,   TODO: record actual result
  keyboard navigation or landmark     
  inspection)                         

  SEO check (meta description and     Existing issues remain in
  `robots.txt`)                       Lighthouse; record any separate
                                      validation

  Production build after optimization TODO: run `npm run build` and
                                      record result

  Network request serves the WebP     TODO: verify in DevTools Network
  asset                               
  -----------------------------------------------------------------------

Do not mark a check as passed until it has been performed.

## 8. Files and Evidence

Suggested evidence folder:

``` text
evidence/
├── before-1.png
├── after-1.png
├── before-network-hero.png
├── before-image-delivery.png
├── layout-shift-culprits.png
└── lcp-breakdown.png
```

Include the screenshots or exported Lighthouse reports that are actually
available. The names above are suggested; do not list evidence files
that have not been saved.

## 9. Conclusion

The selected optimization reduced the hero image from approximately
205.12 kB to 16 kB, a reduction of approximately 92.2%. In the recorded
Lighthouse runs, Performance increased from 90 to 100, LCP decreased
from 0.5 s to 0.4 s, and TBT decreased from 70 ms to 10 ms. CLS
increased slightly from 0 to 0.005 and is disclosed as a trade-off in
this comparison.

The result is promising, but the evaluation is limited to one Lighthouse
run before and one after optimization. Repeating three audits per phase,
as originally specified in the assignment, would provide stronger
evidence of consistency.

## 10. Final Commit Information

-   Initial commit: `069baab` --- `fix: resolve hero image loading`
-   Optimization commit: **TODO: add final commit hash and message**
-   Deployment: https://lms-react-styling-vercel.vercel.app/
