// import React from "react";
//    import { Car, UserRound, Route } from "lucide-react";

// import "./OutNetwork.css";

// const networkRoutes = [
//   {
//     id: 1,
//     title: "Mumbai Outstation Cabs",
//     image: "/images/network/Mumbai-Outstations.png",
//     description:
//       "Comfortable outstation cab services from Mumbai to major cities, business destinations and popular travel locations with well-maintained vehicles and professional drivers.",
//   },
//   {
//     id: 2,
//     title: "Mumbai - Pune - Mumbai",
//     image: "/images/network/Mumbai--Pune---Mumbai.png",
//     description:
//       "Convenient Mumbai to Pune and Pune to Mumbai cab services for business travel, airport transfers, family journeys, meetings and same-day return trips.",
//   },
//   {
//     id: 3,
//     title: "Pune Cab Services",
//     image: "/images/network/pune.png",
//     description:
//       "CitySky Cabs connects Pune with Mumbai, Nashik, Kolhapur, Goa, Sambhaji Nagar and other destinations through comfortable one-way and round-trip cab services.",
//   },
//   {
//     id: 4,
//     title: "Nashik Cab Services",
//     image: "/images/network/nashik.png",
//     description:
//       "Travel comfortably between Mumbai, Pune and Nashik with spacious cars, experienced chauffeurs and flexible options for business, family and leisure journeys.",
//   },
//   {
//     id: 5,
//     title: "Kolhapur Cab Services",
//     image: "/images/network/kolhapur.png",
//     description:
//       "Reliable cab connectivity to Kolhapur from Mumbai, Pune and other destinations for family trips, business travel, events and long-distance journeys.",
//   },
//   {
//     id: 6,
//     title: "Goa Cab Services",
//     image: "/images/network/goa.png",
//     description:
//       "Enjoy a comfortable road journey to Goa with private cab services from Mumbai, Pune and other cities, suitable for families, couples and groups.",
//   },
//   {
//     id: 7,
//     title: "Sambhaji Nagar",
//     image: "/images/network/sambhaji-nagar.png",
//     description:
//       "Comfortable cab services to Sambhaji Nagar (Aurangabad) from Mumbai, Pune and nearby cities with convenient pickup and drop facilities.",
//   },
//   {
//     id: 8,
//     title: "Mumbai to Pan India Cabs",
//     image: "/images/network/pan-india.png",
//     description:
//       "CitySky Cabs extends its outstation network beyond Maharashtra with long-distance cab services connecting Mumbai to destinations across India.",
//   },
// ];

// const OutNetwork = () => {
//   return (
//     <>

    //  <div className="sisf-banner sis-br-radius mt-3 position-relative">
    //   <div className="sisf-page-title sisf-m sisf-title--standard sisf-alignment--center">
    //     <div className="sisf-m-inner container">
    //       <div className="sisf-m-content sisf-content-grid">
    //         <h1 className="sisf-m-title text-white sis-text-anime-style-3 entry-title">
    //           CITYSKY CABS OUTSTATION NETWORK
    //         </h1>
    //       </div>
    //     </div>
    //   </div>
    // </div>


//       {/* =========================================
//           BANNER
//       ========================================= */}
 
//       {/* =========================================
//           INTRODUCTION
//       ========================================= */}
//       <section className="outnetwork-section">
//         <div className="container">
//           <div className="outnetwork-heading">
//             <span className="section-label">
//               OUR TRAVEL NETWORK
//             </span>

//             <h2>
//               Mumbai Outstations, Mumbai-Pune-Mumbai &amp;
//               <span> Pan India Cabs</span>
//             </h2>

//             <p>
//               CitySky Cabs provides dependable outstation transportation from
//               Mumbai with convenient connectivity to Pune, Nashik, Kolhapur,
//               Goa, Sambhaji Nagar (Aurangabad) and destinations across India.
//               Our cab network is suitable for business travel, family
//               journeys, holidays, airport transfers, events and long-distance
//               road trips.
//             </p>
//           </div>

//           {/* =========================================
//               DESTINATION CARDS
//           ========================================= */}
//           <div className="row g-4">
//             {networkRoutes.map((route) => (
//               <div className="col-lg-4 col-md-4" key={route.id}>
//                 <div className="network-card">
//                   <div className="network-image">
//                     <img
//                       src={route.image}
//                       alt={`${route.title} - CitySky Cabs`}
//                     />

//                     <span className="network-number">
//                       {String(route.id).padStart(2, "0")}
//                     </span>
//                   </div>

//                   <div className="network-card-content">
//                     <h3>{route.title}</h3>

//                     <p>{route.description}</p>

//                     <div className="network-bottom-line"></div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* =========================================
//               DESTINATION NETWORK
//           ========================================= */}
//           {/* <div className="network-destination-box">
//             <div className="destination-text">
//               <span>CONNECTED DESTINATIONS</span>

//               <h3>
//                 One Cab Network, Multiple Destinations
//               </h3>

//               <p>
//                 Mumbai • Pune • Nashik • Kolhapur • Goa • Sambhaji Nagar
//                 (Aurangabad) • Pan India
//               </p>
//             </div>

//             <div className="destination-image">
//               <img
//                 src="/images/network/network-map.jpg"
//                 alt="CitySky Cabs Outstation Network"
//               />
//             </div>
//           </div> */}

//           {/* =========================================
//               SERVICE FEATURES
//           ========================================= */}

// <div className="network-features">
//   <div className="network-feature">
//     <div className="network-feature-icon">
//       <Car size={40} strokeWidth={1.8} />
//     </div>

//     <div>
//       <h4>Comfortable Vehicles</h4>
//       <p>
//         Sedans, SUVs, premium cars and group travel vehicles are
//         available for different journey requirements.
//       </p>
//     </div>
//   </div>

//   <div className="network-feature">
//     <div className="network-feature-icon">
//       <UserRound size={40} strokeWidth={1.8} />
//     </div>

//     <div>
//       <h4>Professional Drivers</h4>
//       <p>
//         Experienced chauffeurs help make intercity and long-distance
//         journeys comfortable and convenient.
//       </p>
//     </div>
//   </div>

//   <div className="network-feature">
//     <div className="network-feature-icon">
//       <Route size={40} strokeWidth={1.8} />
//     </div>

//     <div>
//       <h4>Flexible Outstation Travel</h4>
//       <p>
//         One-way and round-trip options are available for business,
//         family, leisure and long-distance travel.
//       </p>
//     </div>
//   </div>
// </div>


//           {/* =========================================
//               FINAL CTA
//           ========================================= */}
//           <div className="outnetwork-cta">
//             <div className="cta-content">
//               <h2>Travel Beyond Mumbai With CitySky Cabs</h2>

//               <p>
//                 From Mumbai-Pune-Mumbai journeys to Nashik, Kolhapur, Goa,
//                 Sambhaji Nagar and Pan India destinations, CitySky Cabs helps
//                 you plan comfortable and convenient outstation travel.
//               </p>
//             </div>

//             <div className="cta-buttons">
//               <a
//                 href="https://wa.me/918551829191?text=Hello%20CitySky%20Cabs%2C%20I%20want%20to%20book%20an%20outstation%20cab."
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="cta-whatsapp"
//               >
//                 WhatsApp
//               </a>

//               <a
//                 href="tel:+918551829191"
//                 className="cta-call"
//               >
//                 Call Now
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default OutNetwork;






















import React, { useState, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./OurNetwork.css";

const cities = [
  // Western Maharashtra
  { name: "Pune", lat: 18.5204, lng: 73.8567, region: "Western Maharashtra" },
  { name: "Pimpri Chinchwad", lat: 18.6298, lng: 73.7997, region: "Western Maharashtra" },
  { name: "Lonavala", lat: 18.7546, lng: 73.4062, region: "Western Maharashtra" },
  { name: "Satara", lat: 17.6805, lng: 74.0183, region: "Western Maharashtra" },
  { name: "Mahabaleshwar", lat: 17.9307, lng: 73.6477, region: "Western Maharashtra" },
  { name: "Panchgani", lat: 17.9244, lng: 73.8007, region: "Western Maharashtra" },
  { name: "Karad", lat: 17.2850, lng: 74.1844, region: "Western Maharashtra" },
  { name: "Sangli", lat: 16.8524, lng: 74.5815, region: "Western Maharashtra" },
  { name: "Kolhapur", lat: 16.7050, lng: 74.2433, region: "Western Maharashtra" },
  { name: "Solapur", lat: 17.6599, lng: 75.9064, region: "Western Maharashtra" },
  { name: "Pandharpur", lat: 17.6792, lng: 75.3300, region: "Western Maharashtra" },
  { name: "Baramati", lat: 18.1517, lng: 74.5777, region: "Western Maharashtra" },

  // Mumbai & Konkan
  { name: "Mumbai", lat: 19.0760, lng: 72.8777, region: "Mumbai & Konkan" },
  { name: "Navi Mumbai", lat: 19.0330, lng: 73.0297, region: "Mumbai & Konkan" },
  { name: "Thane", lat: 19.2183, lng: 72.9781, region: "Mumbai & Konkan" },
  { name: "Panvel", lat: 18.9894, lng: 73.1175, region: "Mumbai & Konkan" },
  { name: "Kalyan", lat: 19.2403, lng: 73.1305, region: "Mumbai & Konkan" },
  { name: "Palghar", lat: 19.6967, lng: 72.7699, region: "Mumbai & Konkan" },
  { name: "Alibag", lat: 18.6414, lng: 72.8722, region: "Mumbai & Konkan" },
  { name: "Ratnagiri", lat: 16.9902, lng: 73.3120, region: "Mumbai & Konkan" },
  { name: "Chiplun", lat: 17.5323, lng: 73.5178, region: "Mumbai & Konkan" },
  { name: "Malvan", lat: 16.0598, lng: 73.4629, region: "Mumbai & Konkan" },

  // North Maharashtra
  { name: "Nashik", lat: 19.9975, lng: 73.7898, region: "North Maharashtra" },
  { name: "Shirdi", lat: 19.7645, lng: 74.4762, region: "North Maharashtra" },
  { name: "Ahilyanagar", lat: 19.0948, lng: 74.7480, region: "North Maharashtra" },
  { name: "Dhule", lat: 20.9042, lng: 74.7749, region: "North Maharashtra" },
  { name: "Jalgaon", lat: 21.0077, lng: 75.5626, region: "North Maharashtra" },
  { name: "Nandurbar", lat: 21.3755, lng: 74.2428, region: "North Maharashtra" },
  { name: "Malegaon", lat: 20.5579, lng: 74.5089, region: "North Maharashtra" },

  // Marathwada
  { name: "Chhatrapati Sambhajinagar", lat: 19.8762, lng: 75.3433, region: "Marathwada" },
  { name: "Jalna", lat: 19.8347, lng: 75.8816, region: "Marathwada" },
  { name: "Beed", lat: 18.9891, lng: 75.7601, region: "Marathwada" },
  { name: "Latur", lat: 18.4088, lng: 76.5604, region: "Marathwada" },
  { name: "Nanded", lat: 19.1383, lng: 77.3210, region: "Marathwada" },
  { name: "Dharashiv", lat: 18.1860, lng: 76.0419, region: "Marathwada" },
  { name: "Parbhani", lat: 19.2608, lng: 76.7748, region: "Marathwada" },

  // Vidarbha
  { name: "Nagpur", lat: 21.1458, lng: 79.0882, region: "Vidarbha" },
  { name: "Amravati", lat: 20.9374, lng: 77.7796, region: "Vidarbha" },
  { name: "Akola", lat: 20.7002, lng: 77.0082, region: "Vidarbha" },
  { name: "Chandrapur", lat: 19.9615, lng: 79.2961, region: "Vidarbha" },
];

const regions = [
  "All Cities",
  "Western Maharashtra",
  "Mumbai & Konkan",
  "North Maharashtra",
  "Marathwada",
  "Vidarbha",
];

const cityIcon = L.divIcon({
  className: "citysky-custom-marker",
  html: `<div class="citysky-map-pin"><span></span></div>`,
  iconSize: [30, 38],
  iconAnchor: [15, 38],
  popupAnchor: [0, -38],
});

const puneIcon = L.divIcon({
  className: "citysky-custom-marker",
  html: `<div class="citysky-map-pin citysky-main-pin"><span></span></div>`,
  iconSize: [34, 42],
  iconAnchor: [17, 42],
  popupAnchor: [0, -42],
});

const MapController = ({ locations, selectedCity }) => {
  const map = useMap();

  React.useEffect(() => {
    if (selectedCity) {
      map.flyTo(
        [selectedCity.lat, selectedCity.lng],
        11,
        { duration: 1 }
      );
    } else if (locations.length > 1) {
      const bounds = L.latLngBounds(
        locations.map((city) => [city.lat, city.lng])
      );

      map.fitBounds(bounds, {
        padding: [35, 35],
        maxZoom: 8,
      });
    } else if (locations.length === 1) {
      map.flyTo(
        [locations[0].lat, locations[0].lng],
        10
      );
    }
  }, [locations, selectedCity, map]);

  return null;
};

const OurNetwork = () => {
  const [activeRegion, setActiveRegion] = useState("All Cities");
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);

  const filteredCities = useMemo(() => {
    return cities.filter((city) => {
      const matchesRegion =
        activeRegion === "All Cities" ||
        city.region === activeRegion;

      const matchesSearch = city.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesRegion && matchesSearch;
    });
  }, [activeRegion, search]);

  const resetMap = () => {
    setActiveRegion("All Cities");
    setSearch("");
    setSelectedCity(null);
  };

  return (
 <>
      <div className="sisf-banner sis-br-radius mt-3 position-relative">
      <div className="sisf-page-title sisf-m sisf-title--standard sisf-alignment--center">
        <div className="sisf-m-inner container">
          <div className="sisf-m-content sisf-content-grid">
            <h1 className="sisf-m-title text-white sis-text-anime-style-3 entry-title">
              CITYSKY CABS OUTSTATION NETWORK
            </h1>
          </div>
        </div>
      </div>
    </div>
 
    <section className="citysky-network-section">
      <div className="container">

        {/* Section Heading */}
        <div className="citysky-network-heading">
          <span className="citysky-network-subtitle">
            OUR SERVICE NETWORK
          </span>

          <h2>
            Connecting Cities Across <span>Maharashtra</span>
          </h2>

          <p>
            Explore the CitySky Cabs travel network across
            Maharashtra for local travel, airport transfers,
            corporate transportation and outstation journeys.
          </p>
        </div>

        {/* Network Statistics */}
        <div className="citysky-network-stats">
          <div className="citysky-stat-item">
            <h3>{cities.length}+</h3>
            <p>City Destinations</p>
          </div>

          <div className="citysky-stat-item">
            <h3>05</h3>
            <p>Regional Networks</p>
          </div>

          <div className="citysky-stat-item">
            <h3>01</h3>
            <p>Connected Maharashtra</p>
          </div>

          <div className="citysky-stat-item">
            <h3>CitySky</h3>
            <p>Your Travel Partner</p>
          </div>
        </div>

        {/* Region Filters */}
        <div className="citysky-network-filters">
          {regions.map((region) => (
            <button
              type="button"
              key={region}
              className={
                activeRegion === region ? "active" : ""
              }
              onClick={() => {
                setActiveRegion(region);
                setSelectedCity(null);
              }}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Map and City Sidebar */}
        <div className="citysky-network-layout">

          <div className="citysky-network-sidebar">

            <div className="citysky-sidebar-header">
              <h4>Explore Our Network</h4>
              <p>
                {filteredCities.length} city destinations
              </p>
            </div>

            <div className="citysky-search-wrapper">
              <input
                type="search"
                placeholder="Search your city..."
                aria-label="Search city"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedCity(null);
                }}
              />
            </div>

            <div className="citysky-city-list">
              {filteredCities.map((city) => (
                <button
                  type="button"
                  key={city.name}
                  className={`citysky-city-item ${
                    selectedCity?.name === city.name
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => setSelectedCity(city)}
                >
                  <span className="citysky-location-icon">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>

                  <span className="citysky-city-text">
                    <strong>{city.name}</strong>
                    <small>{city.region}</small>
                  </span>

                  <span className="citysky-city-arrow">
                    ›
                  </span>
                </button>
              ))}

              {filteredCities.length === 0 && (
                <div className="citysky-no-result">
                  No matching city found.
                </div>
              )}
            </div>

            <button
              type="button"
              className="citysky-reset-btn"
              onClick={resetMap}
            >
              Reset Network Map
            </button>
          </div>

          {/* Interactive Map */}
          <div className="citysky-map-wrapper">

            <MapContainer
              center={[19.4, 76.2]}
              zoom={7}
              minZoom={5}
              maxZoom={18}
              scrollWheelZoom={false}
              className="citysky-leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController
                locations={filteredCities}
                selectedCity={selectedCity}
              />

              {filteredCities.map((city) => (
                <Marker
                  key={city.name}
                  position={[city.lat, city.lng]}
                  icon={
                    city.name === "Pune"
                      ? puneIcon
                      : cityIcon
                  }
                  eventHandlers={{
                    click: () => setSelectedCity(city),
                  }}
                >
                  <Popup>
                    <div className="citysky-map-popup">
                      <img
                        src="/images/logo.jpg"
                        alt="CitySky Cabs"
                      />

                      <h5>{city.name}</h5>

                      <span>{city.region}</span>

                      <p>
                        Explore CitySky Cabs travel options
                        for {city.name}, Maharashtra.
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>

            <div className="citysky-map-brand">
              <img
                src="/images/logo.jpg"
                alt="CitySky Cabs"
              />
              <div>
                <strong>Maharashtra Network</strong>
                <small>Explore Our Destinations</small>
              </div>
            </div>

            <div className="citysky-map-legend">
              <span>
                <i className="legend-red"></i>
                City Destinations
              </span>

              <span>
                <i className="legend-blue"></i>
                Pune
              </span>
            </div>

          </div>
        </div>

        {/* Bottom Description */}
        <div className="citysky-network-bottom">
          <h4>
            One Travel Partner. Multiple Destinations.
          </h4>

          <p>
            From Pune and Pimpri Chinchwad to Mumbai,
            Nashik, Kolhapur, Nagpur, Shirdi and other
            major destinations, explore Maharashtra with
            CitySky Cabs for business trips, family tours,
            airport transfers and outstation travel.
          </p>
        </div>

      </div>
    </section>
 </>
  );
};

export default OurNetwork;
