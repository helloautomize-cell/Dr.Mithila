# Razorpay setup for Book and pay

The site links to three Razorpay **Payment Pages**, each with a **fixed amount**, so a patient can never change what they pay. There is no server code, no API key and no webhook. Payment data never touches the website.

| Page | Amount | Used for | Site variable |
|---|---|---|---|
| Reserve in-clinic slot | ₹500 (fixed) | In-clinic individual and couple sessions | `NEXT_PUBLIC_RZP_RESERVE_URL` |
| Online session, individual (45 min) | ₹3,250 (fixed) | Online individual | `NEXT_PUBLIC_RZP_ONLINE_INDIVIDUAL_URL` |
| Online session, couple or joint (75 min) | ₹4,250 (fixed) | Online couple or joint | `NEXT_PUBLIC_RZP_ONLINE_COUPLE_URL` |

Until a variable is set, that card's button opens WhatsApp with a prefilled message, so the site never shows a dead link. In local development a yellow CONFIRM chip marks the missing link.

## Step 1. Before you start

- Get the doctor's rescheduling, cancellation and refund rules. Fill them into `resources/content/appointments-cancellation-refund.md` (the `[CONFIRM]` placeholders).
- Confirm the online slot timing. The doctor's message said "10.30pm to 1.30pm"; the site shows 10:30 AM to 1:30 PM. Change `SLOTS` in `lib/payments.ts` if needed.
- Confirm the business name on receipts (Young Achievers) and that it matches the Terms page.

## Step 2. Create the three pages in Test Mode

In the Razorpay Dashboard, switch the top toggle to **Test Mode**. Then for each page:

1. Go to **Payment Pages**, click **+ Create Payment Page**, choose the plain Payment Page template.
2. **Title** (max 40 characters), for example `Online session, individual (45 min)`.
3. **Description**: one or two lines, for example "Pay the full fee to book your online session with Dr. Mithila Desai. The team confirms your time on WhatsApp within a few working hours."
4. **Contact information**: phone 91677 66941 and email thementalhealth.in@gmail.com.
5. **Price field**: click **Add Price Field**, choose **Fixed Amount**, enter the amount. Never use "Customer Decides Amount".
6. **Input fields** (Email and Phone are already there and mandatory):
   - `Full name`
   - `Preferred day and time`: use a dropdown if the dashboard offers it, otherwise Single Line Text with the hint shown below
     - Online: "Mon to Sat, between 10:30 AM and 1:30 PM. Write 2 options, for example Tue 11 AM or Wed 12 PM"
     - In clinic: "Tue, Thu, Fri or Sat, between 3:30 PM and 7:30 PM. Write 2 options"
   - `Session is for`: Myself, My partner and me, My child or teenager, My family (in-clinic page only, since the ₹500 covers both session types)
   - `First visit with us?`: Yes or No
   - Make every field required where the dashboard allows it.
7. **Pay button label** (max 16 characters): `Pay and book` or `Reserve slot`.
8. **Terms & Conditions** box: "By paying you agree to our terms and cancellation policy: https://www.thementalhealth.in/appointments-cancellation-refund/"
9. **Page Settings**:
   - Theme: Light.
   - Expiry: No expiry.
   - **Action after successful payment**: choose **Redirect to your website** and enter `https://www.thementalhealth.in/booking-confirmed/` (use the Vercel preview URL while testing).
10. **Save and Publish**, then copy the page link.

Branding: under **Account & Settings > Branding**, upload the TMH logo and set the brand colour to walnut `#723e22`, so patients see The Mental Health and not only "Young Achievers".

## Step 3. Alerts and receipts

- **Account & Settings > Email & SMS notifications**: add the team's email (and phone where offered) for every successful payment.
- Turn on **payment receipts** for customers on each page.
- Install the Razorpay app on the doctor's or front desk's phone, so every payment shows as a push notification.

## Step 4. Add the links to the site

On Vercel, open the project, then **Settings > Environment Variables**:

- **Preview** environment: the three **Test Mode** page links.
- **Production** environment: the three **Live Mode** page links (Step 6).

Redeploy after changing variables (they are baked in at build time). Without Vercel, paste the links into `lib/payments.ts` instead.

## Step 5. Test everything on the preview

Open the Vercel preview of the `payments` branch on a phone and on a laptop.

1. Book and pay section: Online and In clinic switch, fees, slot timings, every button opens the right Razorpay page.
2. On each page: the amount cannot be edited, required fields block an empty submit.
3. Pay with test UPI `success@razorpay` (or a Razorpay test card). Check:
   - You land on `/booking-confirmed/`.
   - The receipt email arrives.
   - The team alert email arrives.
   - The payment shows in **Transactions > Payments** with the name, phone and preferred slot.
4. Pay with `failure@razorpay` and check the failure message is clear and the patient can retry.
5. Refund one test payment from the dashboard to practise.
6. Check the WhatsApp "Have a question first?" link opens with the prefilled message.

## Step 6. Go live

1. Razorpay KYC must be complete and the account activated. Razorpay checks that the website shows Contact, Terms, Privacy and Refund pages, which this branch adds.
2. Switch to **Live Mode** and create the same three pages again (test pages do not carry over). Set a **Custom URL** for each, for example `rzp.io/l/tmh-online`, `rzp.io/l/tmh-couple`, `rzp.io/l/tmh-reserve`.
3. Put the live links in the Vercel **Production** variables and redeploy.
4. Make one real ₹500 payment, check the whole flow, then refund it.

## Daily routine for the team

1. A payment alert arrives with the patient's name, phone and preferred slot.
2. Check the diary and confirm the slot on WhatsApp. For online sessions, send the video link.
3. If the slot is taken, offer the nearest free time. If nothing suits, refund from the dashboard (5 to 7 working days to reach the patient).

## Good to know

- Razorpay charges about 2% per payment plus GST (UPI is often lower). Money settles to the Young Achievers current account in about T+2 working days.
- Never put bank account, IFSC or GPay numbers on the website. Razorpay covers every payment method.
- GST and invoice questions go to the doctor's CA. The Razorpay receipt works as the patient's payment proof.
- Add a booking calendar or webhooks later only if double bookings become a real problem.
