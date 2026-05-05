const { useState, useEffect } = React;
const { 
  Plane, 
  Coffee, 
  Car, 
  Tent, 
  MapPin, 
  Umbrella, 
  Cake, 
  PhoneCall, 
  CheckCircle,
  Calendar,
  CreditCard
} = lucide;

// ---- Components ---- //

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <h1 style={{ color: 'var(--color-green)' }}>Study in Hawaii.</h1>
        <p className="under-headline">
          Feel at home. On Oʻahu. Peace of mind for both themselves and the people waiting back home.
        </p>
        <p className="under-headline" style={{ fontWeight: 400, marginTop: '2rem' }}>
          Honolulu skyline, palm trees, warm evenings, and a place that feels calmer from day one.
        </p>
        <div style={{ marginTop: '3rem' }}>
          <a href="#apply" className="btn">View Available Rooms</a>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Plane size={32} />,
      title: "Flight Arrangements",
      desc: "Booking your flight here and back to your home country seamlessly."
    },
    {
      icon: <Coffee size={32} />,
      title: "Airport Pickup & Refreshments",
      desc: "Arrangement of picking you up from the airport. Free refreshments right in your seat and to bring to your room so you don’t have to go dehydrated shopping for groceries after landing. Appropriate to find the destination more effectively."
    },
    {
      icon: <Car size={32} />,
      title: "Heavy Luggage Drop-off",
      desc: "Arrangement of picking you up from the airport and driving you back to the airport. Appropriate if the weight is more than when arriving."
    },
    {
      icon: <Car size={32} />,
      title: "Vehicle Rentals",
      desc: "Our vehicles listed for renting while on Oahu. (May be charged if big maintenance is needed after use)"
    },
    {
      icon: <Tent size={32} />,
      title: "Camping & Beach Safety",
      desc: "Arrangement needed for a camping trip solo or with fellow students. For driving out our vehicles have dash cams. But for having a safe evening on the beach it may be different. That’s why we offer an option of driving you to and getting you from the beach. Good thing here is if you would by any chance have lost your house keys while swimming or being active on the beach."
    },
    {
      icon: <MapPin size={32} />,
      title: "Safe Rides Home",
      desc: "Drive home from party or further away on the island. Safe move for anybody in a new unfamiliar place."
    },
    {
      icon: <Umbrella size={32} />,
      title: "Beach Gear",
      desc: "Tent, beach chairs, umbrellas and or windshield protection for the beach."
    }
  ];

  return (
    <section id="services" className="container">
      <h2 style={{ textAlign: 'center', fontSize: '3rem' }}>Student Exclusives</h2>
      <p style={{ textAlign: 'center', marginBottom: '4rem' }} className="under-headline">Services that make us original and unique.</p>
      
      <div className="services-grid">
        {services.map((s, idx) => (
          <div key={idx} className="glass-panel service-card">
            <div className="service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel highlight-box" style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{ background: 'var(--color-green)', borderRadius: '50%', padding: '1rem', color: 'var(--color-blue-dark)' }}>
          <Cake size={40} />
        </div>
        <div>
          <h3 style={{ color: 'var(--color-green)' }}>Birthday party shoutout.</h3>
          <p style={{ fontSize: '1.2rem' }}>
            Don’t have the time or energy to mention your birthday is around the corner. Then we free of charge buy a cake so don’t miss our shoutout.
          </p>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const providedPhotos = [
    "assets/media__1777919823225.jpg",
    "assets/media__1777919823251.jpg",
    "assets/media__1777919823260.jpg",
    "assets/media__1777919823266.jpg",
    "assets/media__1777919823285.jpg"
  ];
  
  // Total 37 photos
  const placeholders = Array.from({ length: 32 }).map((_, i) => `https://source.unsplash.com/random/400x400?hawaii,apartment&sig=${i}`);
  const allPhotos = [...providedPhotos, ...placeholders];

  return (
    <section id="gallery" className="container">
      <h2 style={{ textAlign: 'center', fontSize: '3rem' }}>The Honolulu Lifestyle</h2>
      <p style={{ textAlign: 'center' }} className="under-headline">37 views of your future home and surroundings.</p>
      <div className="gallery-grid">
        {allPhotos.map((src, idx) => (
          <div key={idx} className="gallery-item">
            <img src={src} alt={`Honolulu lifestyle ${idx + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
};

const BookingSystem = () => {
  const [selectedMonth, setSelectedMonth] = useState("August");
  const months = ["June", "July", "August", "September", "October"];
  const rooms = [
    { id: "A1", type: "Single Student Room", status: "Available" },
    { id: "A2", type: "Shared Student Room", status: "Available" },
    { id: "B1", type: "Single Student Room", status: "Booked" },
    { id: "B2", type: "Studio Apartment", status: "Available" }
  ];

  return (
    <div className="glass-panel" style={{ height: '100%' }}>
      <h3><Calendar style={{ verticalAlign: 'middle', marginRight: '10px' }}/> Availability & Booking</h3>
      <p style={{ marginBottom: '2rem' }}>Check when rooms are free for students.</p>
      
      <div className="form-group">
        <label>Select Month</label>
        <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
          {months.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {rooms.map(room => (
          <div key={room.id} style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px',
            borderLeft: room.status === 'Available' ? '4px solid var(--color-green)' : '4px solid #e74c3c'
          }}>
            <div>
              <strong>Room {room.id}</strong>
              <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{room.type}</div>
            </div>
            <span style={{ 
              background: room.status === 'Available' ? 'rgba(46,204,113,0.2)' : 'rgba(231,76,60,0.2)',
              color: room.status === 'Available' ? 'var(--color-green)' : '#e74c3c',
              padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.9rem'
            }}>
              {room.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PaymentSystem = () => {
  return (
    <div className="glass-panel" style={{ height: '100%' }}>
      <h3><CreditCard style={{ verticalAlign: 'middle', marginRight: '10px' }}/> Pricing & Payment</h3>
      <p style={{ marginBottom: '2rem' }}>Secure your room easily and safely.</p>

      <div style={{ 
        background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
          <span>Single Room (Monthly)</span>
          <strong>$1,200</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
          <span>Shared Room (Monthly)</span>
          <strong>$850</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Studio (Monthly)</span>
          <strong>$1,600</strong>
        </div>
      </div>

      <div className="form-group">
        <label>Payment Method</label>
        <select>
          <option>Credit/Debit Card</option>
          <option>Bank Transfer (International)</option>
          <option>PayPal</option>
        </select>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button className="btn btn-full" style={{ background: 'var(--color-white)', color: 'var(--color-blue-dark)' }}>Proceed to Secure Payment</button>
      </div>
    </div>
  );
};

const ApplicationForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="apply" className="container" style={{ paddingBottom: '2rem' }}>
      <h2 style={{ textAlign: 'center', fontSize: '3rem' }}>Reserve Your Spot</h2>
      <p style={{ textAlign: 'center', marginBottom: '4rem' }} className="under-headline">Start your Oahu student life today.</p>

      {submitted ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <CheckCircle size={64} color="var(--color-green)" style={{ margin: '0 auto 2rem' }} />
          <h3>Application Received!</h3>
          <p>We've received your interest. We are not the analog host that you can’t get a hold of so no worries. We will be in touch shortly!</p>
        </div>
      ) : (
        <div className="split-layout">
          <div className="glass-panel">
            <h3>Student Application Form</h3>
            <p style={{ marginBottom: '2rem' }}>Confirm your interest and tell us about your stay.</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Country of Origin</label>
                <input type="text" required placeholder="Sweden" />
              </div>
              <div className="split-layout" style={{ gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label>Date of Stay (Arrival)</label>
                  <input type="date" required />
                </div>
                <div className="form-group">
                  <label>Date of Stay (Departure)</label>
                  <input type="date" required />
                </div>
              </div>
              <div className="split-layout" style={{ gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label>How many students?</label>
                  <input type="number" min="1" required placeholder="1" />
                </div>
                <div className="form-group">
                  <label>Rooms needed</label>
                  <input type="number" min="1" required placeholder="1" />
                </div>
              </div>
              <button type="submit" className="btn btn-full">Apply Now</button>
            </form>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <BookingSystem />
          </div>
        </div>
      )}
    </section>
  );
};

const App = () => {
  return (
    <div>
      <Hero />
      
      <div className="container" style={{ textAlign: 'center', padding: '2rem 0' }}>
        <div className="glass-panel" style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', padding: '1rem 2rem' }}>
          <PhoneCall color="var(--color-green)" />
          <p style={{ margin: 0, fontWeight: 600 }}>We are not the analog host that you can’t get a hold of so no worries.</p>
        </div>
      </div>

      <Services />
      <Gallery />
      <ApplicationForm />
      
      <section className="container split-layout" style={{ paddingTop: 0 }}>
        <div></div> {/* Spacer */}
        <PaymentSystem />
      </section>

      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Oahu Student Housing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
