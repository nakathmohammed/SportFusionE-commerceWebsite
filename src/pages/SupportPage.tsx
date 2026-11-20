type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

type SupportType = "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

interface Props {
  type: SupportType
  navigate: (page: Page) => void
}

const content: Record<SupportType, {
  title: string
  sub: string
  sections: { heading: string body: string }[]
}> = {
  about: {
    title: "ABOUT US",
    sub: "The story behind SportFusion",
    sections: [
      {
        heading: "Our Mission",
        body: "SportFusion was born from a simple idea: every athlete deserves access to the world's best sportswear in one place. We curate the finest products from Nike, Adidas, Puma, Under Armour, Reebok and New Balance so you spend less time searching and more time performing.",
      },
      {
        heading: "Who We Are",
        body: "We are a team of athletes, designers and tech enthusiasts united by a passion for sport. From marathon runners to basketball players, golfers to tennis champions — we understand what performance gear means to real people.",
      },
      {
        heading: "Our Promise",
        body: "Every product on SportFusion is genuine, ethically sourced and competitively priced. We partner directly with brands to bring you authentic gear with fast, reliable delivery and a hassle-free returns policy.",
      },
    ],
  },
  contact: {
    title: "CONTACT US",
    sub: "We're here to help — reach out anytime",
    sections: [
      {
        heading: "Customer Support",
        body: "Our support team is available Monday – Friday, 9am – 6pm GMT. Average response time is under 2 hours.",
      },
      {
        heading: "Email",
        body: "support@sportfusion.com — for order queries, returns and general enquiries.",
      },
      {
        heading: "Live Chat",
        body: "Click the chat icon in the bottom-right corner of any page to start a live conversation with our team.",
      },
      {
        heading: "Phone",
        body: "+44 (0) 20 1234 5678 — Monday to Friday, 9am – 6pm GMT.",
      },
    ],
  },
  faq: {
    title: "FAQ",
    sub: "Frequently asked questions",
    sections: [
      {
        heading: "How do I track my order?",
        body: "Once your order ships you will receive a tracking email. You can also use our Track Order page to check status at any time.",
      },
      {
        heading: "What is your returns policy?",
        body: "We offer free 30-day returns on all unworn items in original packaging. See our Returns page for full details.",
      },
      {
        heading: "Are all products genuine?",
        body: "Yes — every item on SportFusion is 100% authentic. We source directly from brand distributors and authorised wholesalers.",
      },
      {
        heading: "How long does delivery take?",
        body: "Standard delivery takes 3–5 business days. Express next-day delivery is available for orders placed before 2pm GMT.",
      },
      {
        heading: "Can I change or cancel my order?",
        body: "Orders can be amended or cancelled within 1 hour of placement. After that, please wait for delivery and use our returns service.",
      },
      {
        heading: "Do you ship internationally?",
        body: "We ship to over 40 countries. International delivery times and costs vary by destination — see Shipping Policy for details.",
      },
    ],
  },
  shipping: {
    title: "SHIPPING POLICY",
    sub: "Fast, reliable delivery to your door",
    sections: [
      {
        heading: "UK Standard Delivery",
        body: "Free on orders over $50. $3.99 on orders under $50. Delivered in 3–5 business days with tracked shipping.",
      },
      {
        heading: "UK Express Delivery",
        body: "$5.99. Order by 2pm for next business day delivery.",
      },
      {
        heading: "International Delivery",
        body: "Available to 40+ countries. Rates start at $9.99 for nearby regions and $14.99 for the rest of the world. Delivery in 5–10 business days.",
      },
      {
        heading: "Order Processing",
        body: "Orders placed before 2pm GMT on business days are dispatched the same day. Weekend orders are dispatched on Monday.",
      },
      {
        heading: "Tracking",
        body: "A tracking number is emailed as soon as your order ships. Use our Track Order page to follow your parcel in real time.",
      },
    ],
  },
  returns: {
    title: "RETURNS",
    sub: "Hassle-free 30-day returns",
    sections: [
      {
        heading: "Our Returns Policy",
        body: "We offer free 30-day returns on all unworn, unwashed items in their original packaging with tags attached.",
      },
      {
        heading: "How to Return",
        body: "1. Visit our returns portal and enter your order number. 2. Print a free prepaid label. 3. Drop your parcel at any Royal Mail post office. Refunds are processed within 3–5 business days of receiving your return.",
      },
      {
        heading: "Exchanges",
        body: "To exchange for a different size or colour, return your item and place a new order. We will credit the return to your original payment method.",
      },
      {
        heading: "Faulty Items",
        body: "If you receive a faulty or incorrect item, contact support@sportfusion.com within 7 days and we will arrange a free return and priority replacement.",
      },
    ],
  },
  sizeguide: {
    title: "SIZE GUIDE",
    sub: "Find your perfect fit",
    sections: [
      {
        heading: "Footwear Sizing",
        body: "UK 6 = EU 39 = US 7 | UK 7 = EU 41 = US 8 | UK 8 = EU 42 = US 9 | UK 9 = EU 43 = US 10 | UK 10 = EU 44 = US 11 | UK 11 = EU 46 = US 12. If between sizes, we recommend sizing up for running and court shoes.",
      },
      {
        heading: "Apparel — Men",
        body: 'XS: Chest 34–36" | S: 36–38" | M: 38–40" | L: 40–42" | XL: 42–44" | XXL: 44–46". Measurements are body measurements, not garment measurements.',
      },
      {
        heading: "Apparel — Women",
        body: 'XS: Bust 32" Waist 24" | S: 34" / 26" | M: 36" / 28" | L: 38" / 30" | XL: 40" / 32". For performance fits, size up if between sizes.',
      },
      {
        heading: "Kids Sizing",
        body: "Toddler (0–4 yrs): UK 4C–9C | Little Kids (4–7 yrs): UK 10C–13C | Big Kids (7–14 yrs): UK 1–6. Age is a guide only — always check foot length for footwear.",
      },
      {
        heading: "Fit Advice",
        body: "Running shoes should have a thumb-width of space at the toe. Basketball shoes should feel snug with no heel slip. Golf shoes should provide lateral stability without pinching the midfoot.",
      },
    ],
  },
  trackorder: {
    title: "TRACK YOUR ORDER",
    sub: "Real-time updates on your delivery",
    sections: [
      {
        heading: "How to Track",
        body: "Enter your order number and the email address used at checkout to see real-time delivery status, carrier details and estimated arrival time.",
      },
      {
        heading: "Order Number",
        body: "Your order number was included in your confirmation email (subject: 'Your SportFusion order #XXXXX'). It starts with 'SF-' followed by 6 digits.",
      },
      {
        heading: "Carrier Tracking",
        body: "We work with Royal Mail Tracked and DPD. Once your parcel ships, you will receive a direct link to the carrier tracking page via email.",
      },
      {
        heading: "Issues With Delivery",
        body: "If your tracking shows 'delivered' but you have not received your parcel, please allow 24 hours then contact support@sportfusion.com with your order number.",
      },
    ],
  },
}

const accent = "#7CFC89"
const accentDim = "rgba(124,252,137,0.15)"

export default function SupportPage({ type, navigate }: Props) {
  const page = content[type]
  const isContact = type === "contact"
  const isTrack = type === "trackorder"

  return (
    <div
      className="animate-page-in"
      style={{ background: "#000", minHeight: "80vh" }}
    >
      {/* Hero strip */}
      <div
        style={{
          padding: "64px 24px 48px",
          background: "linear-gradient(180deg, #0a120a 0%, #000 100%)",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
          textAlign: "center",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
            color: accent,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Support
        </span>
        <h1
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(2.2rem, 6vw, 4rem)",
            color: "#fff",
            letterSpacing: "0.04em",
            marginBottom: 10,
          }}
        >
          {page.title}
        </h1>
        <p
          style={{
            fontFamily: "'Crimson Text', serif",
            fontStyle: "italic",
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          {page.sub}
        </p>
      </div>

      {/* Content */}
      <div
        className="sf-support-content"
        style={{ maxWidth: 860, margin: "0 auto", padding: "56px 24px 80px" }}
      >
        {/* Interactive section for track order */}
        {isTrack && (
          <div
            style={{
              background: "rgba(53,148,61,0.06)",
              border: "1px solid rgba(53,148,61,0.2)",
              borderRadius: 12,
              padding: 28,
              marginBottom: 40,
            }}
          >
            <p
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.8rem",
                color: accent,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Track Your Parcel
            </p>
            <div
              className="sf-track-form"
              style={{ display: "flex", gap: 0, marginBottom: 12 }}
            >
              <input
                type="text"
                placeholder="Order number (e.g. SF-123456)"
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(53,148,61,0.3)",
                  borderRight: "none",
                  borderRadius: "6px 0 0 6px",
                  padding: "12px 16px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.85rem",
                  outline: "none",
                }}
              />
              <button
                style={{
                  background: "linear-gradient(135deg, #35943D, #254A2B)",
                  border: "none",
                  borderRadius: "0 6px 6px 0",
                  padding: "12px 24px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Track Order
              </button>
            </div>
          </div>
        )}

        {/* Interactive section for contact */}
        {isContact && (
          <div
            style={{
              background: "rgba(53,148,61,0.06)",
              border: "1px solid rgba(53,148,61,0.2)",
              borderRadius: 12,
              padding: 28,
              marginBottom: 40,
            }}
          >
            <p
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.8rem",
                color: accent,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Send Us a Message
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input
                type="text"
                placeholder="Your name"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(53,148,61,0.25)",
                  borderRadius: 6,
                  padding: "11px 14px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.85rem",
                  outline: "none",
                }}
              />
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(53,148,61,0.25)",
                  borderRadius: 6,
                  padding: "11px 14px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.85rem",
                  outline: "none",
                }}
              />
              <textarea
                placeholder="How can we help you?"
                rows={5}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(53,148,61,0.25)",
                  borderRadius: 6,
                  padding: "11px 14px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.85rem",
                  outline: "none",
                  resize: "vertical",
                }}
              />
              <button
                style={{
                  background: "linear-gradient(135deg, #35943D, #254A2B)",
                  border: "none",
                  borderRadius: 6,
                  padding: "13px 28px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  alignSelf: "flex-start",
                }}
              >
                Send Message
              </button>
            </div>
          </div>
        )}

        {/* Content sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {page.sections.map((section) => (
            <div
              key={section.heading}
              style={{
                borderLeft: `3px solid ${accent}`,
                paddingLeft: 20,
                paddingTop: 4,
                paddingBottom: 4,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "1rem",
                  color: "#fff",
                  letterSpacing: "0.06em",
                  marginBottom: 8,
                }}
              >
                {section.heading}
              </h3>
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.88rem",
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.75,
                }}
              >
                {section.body}
              </p>
            </div>
          ))}
        </div>

        {/* Back nav */}
        <div
          style={{
            marginTop: 56,
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => navigate("home")}
            style={{
              background: accentDim,
              border: `1px solid rgba(124,252,137,0.25)`,
              borderRadius: 6,
              padding: "10px 24px",
              color: accent,
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontWeight: 600,
              fontSize: "0.82rem",
              cursor: "pointer",
              letterSpacing: "0.06em",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.background = "#35943D"
              ;(e.currentTarget as HTMLElement).style.color = "#fff"
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.background = accentDim
              ;(e.currentTarget as HTMLElement).style.color = accent
            }}
          >
            Back to Home
          </button>
          <button
            onClick={() => navigate("listing")}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 6,
              padding: "10px 24px",
              color: "rgba(255,255,255,0.5)",
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.82rem",
              cursor: "pointer",
              letterSpacing: "0.06em",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.color = "#fff"
              ;(e.currentTarget as HTMLElement).style.borderColor =
                "rgba(255,255,255,0.3)"
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.color =
                "rgba(255,255,255,0.5)"
              ;(e.currentTarget as HTMLElement).style.borderColor =
                "rgba(255,255,255,0.12)"
            }}
          >
            Browse Products
          </button>
        </div>
      </div>
    </div>
  )
}
