export default function Services({ services = [] }) {
  const list =
    services.length > 0
      ? services
      : [
          {
            _id: "a",
            title: "Airport Transfer",
            description: "Meet-and-greet with flight tracking.",
            price: "From ₹799",
            features: ["Flight tracking", "Meet & greet"],
          },
          {
            _id: "b",
            title: "City Ride",
            description: "Fast AC rides across the metro.",
            price: "From ₹149",
            features: ["Live tracking", "Cashless"],
          },
          {
            _id: "c",
            title: "Outstation",
            description: "Intercity comfort with clear km rates.",
            price: "From ₹12/km",
            features: ["One-way & round", "Night halt"],
          },
        ];

  return (
    <section id="services" className="services-section">
      <div className="section-head">
        <h2>Our services</h2>
        <p>Pick a ride type—rates and features stay up to date from our desk.</p>
      </div>

      <div className="services-list">
        {list.map((service, i) => (
          <article key={service._id || i} className="service-row">
            <div className="service-index">{String(i + 1).padStart(2, "0")}</div>
            <div className="service-body">
              <div className="service-top">
                <h3>{service.title}</h3>
                <span>{service.price || "Custom"}</span>
              </div>
              <p>{service.description}</p>
              {service.features?.length > 0 && (
                <ul>
                  {service.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
