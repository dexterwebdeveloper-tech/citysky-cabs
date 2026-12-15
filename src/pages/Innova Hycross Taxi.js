import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Innovahycrosstaxi() {


const cardData = {

keyword: "Innova Hycross Taxi",

headingDescription: "Citysky Cab provides Innova Hycross taxi services in Pune for passengers looking for premium transportation, spacious seating and comfortable road journeys. The Toyota Innova Hycross is suitable for family vacations, corporate travel, airport pickup and drop, pilgrimage tours, wedding transportation and outstation trips. Customers can book chauffeur-driven Innova Hycross taxis from Pune to Mumbai, Goa, Nashik, Mahabaleshwar, Shirdi, Kolhapur, Hyderabad and other popular destinations. Whether you require a local taxi, one-way transfer, round-trip booking or extended holiday transportation, the Innova Hycross offers a comfortable private travel experience. Citysky Cab helps customers arrange suitable taxi bookings according to their travel dates, destination, passenger count, luggage requirements and preferred journey schedule.",

topPlaces: [

{

title: "Pune to Mumbai",

description: "Mumbai is a major destination for business meetings, airport transfers, shopping and family visits. Innova Hycross taxi service from Pune to Mumbai offers spacious private transportation for corporate executives, tourists and families traveling via the expressway."

},

{

title: "Pune to Mahabaleshwar",

description: "Mahabaleshwar attracts visitors with scenic viewpoints, strawberry farms, pleasant weather and beautiful hill station surroundings. Booking an Innova Hycross taxi allows families to enjoy comfortable transportation between tourist attractions and nearby Panchgani."

},

{

title: "Pune to Goa",

description: "Goa is a popular holiday destination known for beaches, coastal landscapes, resorts and entertainment. An Innova Hycross taxi from Pune to Goa provides comfortable long-distance transportation for families and friends planning extended vacations."

},

{

title: "Pune to Shirdi",

description: "Shirdi is a prominent pilgrimage destination visited by devotees throughout the year. Chauffeur-driven Innova Hycross taxis are suitable for family pilgrimage journeys, temple visits and combined sightseeing trips to nearby religious destinations."

},

{

title: "Pune to Nashik",

description: "Nashik offers a combination of religious attractions, vineyards, commercial destinations and scenic surroundings. Innova Hycross taxi bookings are convenient for Trimbakeshwar temple visits, corporate assignments, family tours and weekend journeys."

},

{

title: "Pune to Hyderabad",

description: "Hyderabad is an important technology, business and tourism destination. The Toyota Innova Hycross provides a spacious transportation option for passengers planning interstate corporate travel, family visits and extended sightseeing journeys from Pune."

},

{

title: "Pune to Lonavala",

description: "Lonavala is a preferred weekend destination featuring waterfalls, green valleys, historic forts and scenic viewpoints. Private Innova Hycross taxis allow travelers to explore nearby attractions comfortably according to their preferred sightseeing schedule."

},

{

title: "Pune to Kolhapur",

description: "Kolhapur is famous for its Mahalaxmi Temple, historical landmarks, traditional cuisine and cultural heritage. Innova Hycross taxi transportation is suitable for religious journeys, family functions, business visits and comfortable round-trip travel."

},

{

title: "Pune to Ganpatipule",

description: "Ganpatipule is a scenic Konkan destination featuring beautiful beaches, coastal roads and religious attractions. Families can arrange Innova Hycross taxis for relaxing beach holidays, temple visits and multi-day coastal sightseeing tours."

},

{

title: "Pune to Chhatrapati Sambhajinagar",

description: "Chhatrapati Sambhajinagar offers access to historical attractions including Ajanta Caves, Ellora Caves, Daulatabad Fort and Grishneshwar Temple. Innova Hycross taxi bookings are suitable for heritage tours, pilgrimage journeys and family sightseeing."

}

],

services: [

{

name: "Innova Hycross Taxi",

description: "Innova Hycross Taxi provides premium private transportation for passengers planning comfortable local and outstation journeys. Citysky Cab offers chauffeur-driven travel arrangements for family vacations, business meetings, airport transfers and special occasions."

},

{

name: "Innova Hycross Taxi Booking Pune",

description: "Innova Hycross Taxi Booking Pune allows customers to arrange spacious transportation before their scheduled journey. Passengers can share their pickup address, destination, travel date and passenger requirements to coordinate suitable taxi bookings."

},

{

name: "Innova Hycross Taxi Service Pune",

description: "Innova Hycross Taxi Service Pune supports personal and professional transportation requirements across the city and beyond. The vehicle is suitable for corporate visits, airport connections, family outings, sightseeing and extended highway journeys."

},

{

name: "Innova Hycross AC Taxi Pune",

description: "Innova Hycross AC Taxi Pune offers air-conditioned passenger transportation for comfortable journeys throughout different seasons. Its spacious cabin makes it suitable for summer vacations, business travel, airport transfers and long-distance road trips."

},

{

name: "Innova Hycross Luxury Taxi Pune",

description: "Innova Hycross Luxury Taxi Pune combines premium cabin styling, comfortable seating and private transportation. Customers can arrange the vehicle for executive travel, wedding celebrations, premium holidays, corporate events and important family occasions."

},

{

name: "Innova Hycross Private Taxi Pune",

description: "Innova Hycross Private Taxi Pune provides dedicated transportation for travelers who prefer personalized journeys. Passengers can plan their departure timing, sightseeing stops, destination and return schedule without depending on shared transportation arrangements."

},

{

name: "Innova Hycross Airport Taxi Pune",

description: "Innova Hycross Airport Taxi Pune provides convenient transportation for airport pickup and drop requirements. Customers can arrange private transfers between Pune Airport, Mumbai Airport, hotels, corporate offices and residential destinations according to their flight schedules."

},

{

name: "Innova Hycross Outstation Taxi Pune",

description: "Innova Hycross Outstation Taxi Pune offers comfortable road transportation to destinations such as Mumbai, Goa, Nashik, Shirdi, Hyderabad and Mahabaleshwar. Passengers can request one-way transfers, return journeys and multi-day holiday bookings."

},

{

name: "Innova Hycross Corporate Taxi Pune",

description: "Innova Hycross Corporate Taxi Pune caters to business executives, company representatives and corporate delegates. Premium transportation can be arranged for client meetings, industrial visits, business conferences, airport transfers and official outstation assignments."

},

{

name: "Innova Hycross Local Taxi Pune",

description: "Innova Hycross Local Taxi Pune provides private transportation for city sightseeing, shopping, office visits, family commitments and scheduled appointments. Customers can coordinate multiple destinations within Pune according to their preferred travel itinerary."

},

{

name: "Innova Hycross Round Trip Taxi Pune",

description: "Innova Hycross Round Trip Taxi Pune is suitable for travelers requiring onward and return transportation within a planned journey. The vehicle can accommodate family holidays, pilgrimage tours, business visits and extended sightseeing trips."

},

{

name: "Innova Hycross One Way Taxi Pune",

description: "Innova Hycross One Way Taxi Pune offers private transportation for passengers traveling to a destination without requiring a return journey. This arrangement is useful for airport drops, intercity transfers, business visits and personal travel requirements."

},

{

name: "Innova Hycross Family Taxi Pune",

description: "Innova Hycross Family Taxi Pune provides spacious transportation for families planning holidays, religious tours, weekend picnics and special celebrations. Comfortable passenger seating makes the vehicle a practical choice for extended family road journeys."

},

{

name: "Innova Hycross 7 Seater Taxi Pune",

description: "Innova Hycross 7 Seater Taxi Pune offers a comfortable vehicle configuration for families and smaller travel groups. Customers can confirm the available seating variant, passenger capacity excluding the driver and luggage space before finalizing their booking."

},

{

name: "Innova Hycross Taxi Hire Pune",

description: "Innova Hycross Taxi Hire Pune allows customers to arrange premium transportation for different travel occasions. The vehicle is suitable for full-day sightseeing, corporate appointments, airport connections, wedding functions and long-distance journeys."

},

{

name: "Innova Hycross Taxi Rental Pune",

description: "Innova Hycross Taxi Rental Pune provides flexible transportation arrangements based on travel duration, destination and passenger requirements. Customers can request local rentals, outstation bookings and extended vehicle arrangements according to their planned itinerary."

},

{

name: "Innova Hycross Taxi with Driver Pune",

description: "Innova Hycross Taxi with Driver Pune offers chauffeur-driven transportation for passengers who prefer comfortable journeys without managing driving responsibilities. It is suitable for unfamiliar routes, busy city travel, pilgrimage tours and extended interstate journeys."

},

{

name: "Innova Hycross Daily Taxi Pune",

description: "Innova Hycross Daily Taxi Pune is suitable for customers requiring private transportation throughout the day. Daily taxi bookings can accommodate business appointments, local sightseeing, family functions, shopping trips and multiple scheduled destinations."

},

{

name: "Innova Hycross Monthly Taxi Pune",

description: "Innova Hycross Monthly Taxi Pune is an option for businesses and individuals exploring regular premium transportation arrangements. Customers can discuss monthly booking availability, travel schedules, usage requirements and applicable rental terms with Citysky Cab."

},

{

name: "Innova Hycross Affordable Taxi Pune",

description: "Innova Hycross Affordable Taxi Pune helps passengers explore premium transportation within their planned travel budget. Customers can request customized quotations based on journey distance, rental duration, destination and applicable travel expenses."

},

{

name: "Innova Hycross Taxi Near Me Pune",

description: "Innova Hycross Taxi Near Me Pune helps customers arrange premium private transportation from their preferred pickup location. Citysky Cab accepts booking enquiries for airport transfers, family journeys, corporate travel and outstation trips across Pune and Pimpri Chinchwad."

}

],

tableData: [

["Innova Hycross Taxi"],

["Innova Hycross Taxi Booking Pune"],

["Innova Hycross Taxi Service Pune"],

["Innova Hycross AC Taxi Pune"],

["Innova Hycross Luxury Taxi Pune"],

["Innova Hycross Private Taxi Pune"],

["Innova Hycross Airport Taxi Pune"],

["Innova Hycross Outstation Taxi Pune"],

["Innova Hycross Corporate Taxi Pune"],

["Innova Hycross Local Taxi Pune"],

["Innova Hycross Round Trip Taxi Pune"],

["Innova Hycross One Way Taxi Pune"],

["Innova Hycross Family Taxi Pune"],

["Innova Hycross 7 Seater Taxi Pune"],

["Innova Hycross Taxi Hire Pune"],

["Innova Hycross Taxi Rental Pune"],

["Innova Hycross Taxi with Driver Pune"],

["Innova Hycross Daily Taxi Pune"],

["Innova Hycross Monthly Taxi Pune"],

["Innova Hycross Affordable Taxi Pune"],

["Innova Hycross Taxi Near Me Pune"]

],

whychoose: [

{

WhyChooseheading: "Premium Toyota Hycross Taxi Experience",

WhyChoosedescription: "Discover comfortable road transportation with the Toyota Innova Hycross, featuring spacious passenger seating and refined interiors. Its premium cabin makes it a suitable choice for travelers planning business journeys, family vacations and important personal trips."

},

{

WhyChooseheading: "Extensive Outstation Destination Options",

WhyChoosedescription: "Travel from Pune to popular destinations across Maharashtra and neighboring states, including Mumbai, Goa, Nashik, Hyderabad, Shirdi and Kolhapur. Citysky Cab helps customers coordinate private taxi bookings for different outstation travel requirements."

},

{

WhyChooseheading: "Convenient Doorstep Pickup Arrangements",

WhyChoosedescription: "Begin your journey from a preferred residential address, hotel, corporate office or airport terminal. Personalized pickup arrangements help passengers organize their travel without depending on fixed boarding locations or shared transportation schedules."

},

{

WhyChooseheading: "Flexible One Way and Return Journeys",

WhyChoosedescription: "Select a taxi booking arrangement that matches your travel requirements. Whether you need a direct destination drop or a complete return journey with sightseeing stops, Innova Hycross transportation offers flexibility for different itineraries."

},

{

WhyChooseheading: "Comfortable Transportation for Pilgrimage Tours",

WhyChoosedescription: "Plan religious journeys to Shirdi, Trimbakeshwar, Grishneshwar, Pandharpur and other pilgrimage destinations with spacious private transportation. The Innova Hycross is suitable for families traveling together on single-day or multi-day spiritual tours."

},

{

WhyChooseheading: "Executive Taxi Solutions for Business Travel",

WhyChoosedescription: "Maintain a professional travel experience during corporate meetings, client appointments and business conferences. Innova Hycross taxis provide premium transportation for executives, visiting delegates and company representatives traveling within Pune or to outstation destinations."

},

{

WhyChooseheading: "Customized Taxi Fare Quotations",

WhyChoosedescription: "Receive journey-specific taxi quotations based on your destination, estimated kilometers, travel duration and booking requirements. Discussing applicable tolls, parking charges and other expenses in advance helps customers organize their transportation budget."

},

{

WhyChooseheading: "Personalized Sightseeing and Holiday Travel",

WhyChoosedescription: "Explore hill stations, coastal destinations, historical attractions and religious landmarks according to your preferred schedule. Private Innova Hycross taxi bookings allow families and tourists to coordinate sightseeing stops, overnight stays and return transportation."

}

]

};









const faqData = [
{
question: "Why is an Innova Hycross Taxi ideal for comfortable road travel?",
answer: "The Toyota Innova Hycross combines spacious passenger seating, contemporary interiors, and a refined ride experience. Citysky Cabs can arrange an Innova Hycross Taxi for leisure holidays, professional transportation, airport journeys, family functions, and extended outstation trips."
},
{
question: "Which routes are suitable for Innova Hycross Taxi booking from Pune?",
answer: "Travellers can explore destinations such as Mumbai, Dapoli, Goa, Mahabaleshwar, Kolhapur, Aurangabad, Alibaug, and Bangalore. Transportation arrangements can be discussed according to the selected destination, preferred route, intermediate stops, and overall journey duration."
},
{
question: "What is the process of hiring a chauffeur-driven Innova Hycross Taxi?",
answer: "Contact Citysky Cabs with your preferred travel date, pickup location, destination, and passenger requirements. Sharing the complete journey schedule, including return timings and additional stops, helps determine an appropriate taxi rental arrangement."
},
{
question: "Does an Innova Hycross Taxi provide sufficient space for family travel?",
answer: "The Innova Hycross features a spacious passenger cabin suitable for family vacations and group outings. Customers should confirm the seating configuration and available luggage space before booking, particularly when travelling with several passengers and large suitcases."
},
{
question: "Are round-trip bookings possible with an Innova Hycross Taxi?",
answer: "Passengers planning to return to their original pickup location can enquire about round-trip taxi packages. These arrangements can include overnight stays, sightseeing stops, scheduled breaks, and transportation between multiple destinations during the journey."
},
{
question: "How convenient is an Innova Hycross Taxi for business travel?",
answer: "Executives can consider an Innova Hycross for travelling between corporate offices, industrial locations, conference venues, hotels, and airports. A dedicated chauffeur-driven vehicle can help business travellers manage scheduled appointments without arranging separate transportation for every destination."
},
{
question: "Will an Innova Hycross Taxi be suitable for senior citizens?",
answer: "Senior citizens may appreciate the spacious cabin, supportive seating, and comfortable travel experience offered by the Innova Hycross. Families can discuss convenient pickup arrangements, boarding assistance requirements, and regular journey breaks before confirming their transportation."
},
{
question: "Is advance booking recommended for an Innova Hycross Taxi during weekends?",
answer: "Reserving transportation ahead of time is advisable during weekends, public holidays, wedding seasons, and popular vacation periods. Early enquiries allow customers to discuss vehicle availability, departure schedules, rental packages, and specific journey requirements."
},
{
question: "Can sightseeing stops be included in an Innova Hycross Taxi package?",
answer: "Sightseeing arrangements can include hill stations, coastal attractions, historical monuments, religious destinations, and scenic viewpoints. Customers should provide their preferred places to visit so the travel itinerary and expected journey duration can be discussed with Citysky Cabs."
},
{
question: "Which expenses should I check before confirming an Innova Hycross Taxi booking?",
answer: "Customers should clarify the rental amount, kilometre allowance, driver charges, toll taxes, parking expenses, and applicable additional fees. Confirming the complete package details and booking conditions beforehand helps passengers plan their travel budget more effectively."
}
];

// Sample testimonials — replace with verified customer reviews before publishing.
const testimonials = [
{
id: 1,
name: "Mr. Abhijit Shinde",
feedback:
"Finding suitable transportation for our extended family vacation to Dapoli was important because we had several sightseeing locations on our itinerary. The Innova Hycross Taxi arranged through Citysky Cabs provided comfortable seating and a spacious cabin, making our coastal road trip convenient.",
rating: 5
},
{
id: 2,
name: "Mrs. Manasi Joshi",
feedback:
"A series of professional meetings in Aurangabad required me to travel from Pune with two colleagues. Choosing an Innova Hycross Taxi from Citysky Cabs helped us manage the journey and scheduled appointments conveniently. We appreciated having comfortable private transportation throughout the trip.",
rating: 5
}
];

































































    const Images = [

    { place: "/images/keyword/1.jpg", text: "Innova Crysta Cab in Pune", link: "innova-crysta-cab-in-pune" },

    { place: "/images/keyword/2.jpg", text: "Innova Crysta On Rent in Pune", link: "innova-crysta-on-rent-in-pune" },

    { place: "/images/keyword/3.jpg", text: "Innova Crysta Cabs / Taxi Booking in Pune", link: "innova-crysta-cabs-taxi-booking-in-pune" },

    { place: "/images/keyword/4.jpg", text: "Pune to Mahabaleshwar Innova Crysta Cab", link: "pune-to-mahabaleshwar-innova-crysta-cab" },

    { place: "/images/keyword/5.jpg", text: "Book Innova Crysta for Outstation From Pune", link: "book-innova-crysta-for-outstation-from-pune" },

    { place: "/images/keyword/6.jpg", text: "Innova Crysta Cabs for Pune Airport", link: "innova-crysta-cabs-for-pune-airport" },

    { place: "/images/keyword/7.jpg", text: "Pune to Mumbai Airport Innova Crysta", link: "pune-to-mumbai-airport-innova-crysta" },

    { place: "/images/keyword/8.jpg", text: "Innova Crysta Cab for Corporate Office", link: "innova-crysta-cab-for-corporate-office" },

    { place: "/images/keyword/9.jpg", text: "Mumbai Airport to Pune Innova Crysta Cabs", link: "mumbai-airport-to-pune-innova-crysta-cabs" },

    { place: "/images/keyword/10.jpg", text: "Pune to Shirdi Innova Crysta", link: "pune-to-shirdi-innova-crysta" },

    { place: "/images/keyword/11.jpg", text: "Pune Aurangabad Innova Crysta Cab Service", link: "pune-aurangabad-innova-crysta-cab-service" },

    { place: "/images/keyword/12.jpg", text: "Pune to Goa Innova Crysta Cab", link: "pune-to-goa-innova-crysta-cab" },

    { place: "/images/keyword/13.jpg", text: "Pune to Bangalore Innova Crysta Cab", link: "pune-to-bangalore-innova-crysta-cab" },

    { place: "/images/keyword/14.jpg", text: "Pune to Hyderabad Innova Crysta Rental Cab", link: "pune-to-hyderabad-innova-crysta-rental-cab" },

    { place: "/images/keyword/15.jpg", text: "Innova Crysta on Rent in Pune", link: "innova-crysta-on-rent-in-pune-2" },

    { place: "/images/keyword/16.jpg", text: "Pune to Lavasa Innova Crysta Cab Booking", link: "pune-to-lavasa-innova-crysta-cab-booking" },

    { place: "/images/keyword/17.jpg", text: "Pune Darshan Innova Crysta Cabs", link: "pune-darshan-innova-crysta-cabs" },

    { place: "/images/keyword/18.jpg", text: "Innova Crysta Cabs in Pune", link: "innova-crysta-cabs-in-pune" },

    { place: "/images/keyword/19.jpg", text: "Innova Car Rental In Pune", link: "innova-car-rental-in-pune" },

    { place: "/images/keyword/20.jpg", text: "Innova Taxi Service in Pune", link: "innova-taxi-service-in-pune" },

    { place: "/images/keyword/21.jpg", text: "Book Innova for Outstation Pune", link: "book-innova-for-outstation-pune" },

    { place: "/images/keyword/22.jpg", text: "Innova Crysta On Rent In Pune", link: "innova-crysta-on-rent-in-pune-3" },

    { place: "/images/keyword/23.jpg", text: "Pune to Mahabaleshwar Panchgani Innova Crysta Cabs", link: "pune-to-mahabaleshwar-panchgani-innova-crysta-cabs" },

    { place: "/images/keyword/24.jpg", text: "Pune to Outstation Innova Crysta Booking", link: "pune-to-outstation-innova-crysta-booking" },

    { place: "/images/keyword/25.jpg", text: "Innova Crysta on Rent in Pune", link: "innova-crysta-on-rent-in-pune-4" },


];













const productSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  "name": "Innova Hycross Taxi",
  "image": "https://www.cityskycab.in/assets/images/innova-hycross-taxi.webp",
  "description": "Enjoy a relaxed travelling experience with the Innova Hycross Taxi service offered by CitySky Cab in Pune. Combining spacious passenger seating, modern cabin features and air-conditioned comfort, Toyota Innova Hycross is an excellent choice for business executives, families, tourists and small travel groups. CitySky Cab offers private chauffeur-driven taxi services for local transportation, airport transfers, corporate visits, pilgrimage tours and intercity travel. Customers from Shivajinagar, Kothrud, Aundh, Kharadi, Viman Nagar, Magarpatta, Wakad and Hinjawadi can enquire about advance taxi reservations, one-way fares and round-trip packages. Plan comfortable road journeys from Pune to Mumbai, Surat, Aurangabad, Shirdi, Kolhapur, Ganpatipule, Hyderabad and other outstation destinations with Innova Hycross taxi booking services.",
  "serviceType": "Innova Hycross Private Taxi Service",
  "provider": {
    "@type": "LocalBusiness",
    "name": "CitySky Cab",
    "url": "https://www.cityskycab.in/",
    "telephone": "+91 8551829191"
  },
  "areaServed": {
    "@type": "City",
    "name": "Pune"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.cityskycab.in/innova-hycross-taxi"
  }
};




    return (
        <div>


<Helmet>
  <title>Innova Hycross Taxi | Private AC Toyota Hycross Taxi Service in Pune for Business Tours and Comfortable Long Distance Road Travel | +91 8551829191</title>

  <meta
    name="description"
    content="Book Innova Hycross Taxi in Pune with CitySky Cab for private AC taxi rides, airport pickup, business tours and outstation travel. Call +91 8551829191."
  />

  <meta
    name="keywords"
    content="Innova Hycross Taxi, Innova Hycross Taxi Booking Pune, Innova Hycross Taxi Service Pune, Innova Hycross AC Taxi Pune, Innova Hycross Luxury Taxi Pune, Innova Hycross Private Taxi Pune, Innova Hycross Airport Taxi Pune, Innova Hycross Outstation Taxi Pune, Innova Hycross Corporate Taxi Pune, Toyota Innova Hycross Taxi Pune, Innova Hycross Taxi Hire Pune, Innova Hycross Taxi Rental Pune, Innova Hycross Taxi with Driver Pune, Innova Hycross Family Taxi Pune, Innova Hycross Online Taxi Booking Pune, Innova Hycross One Way Taxi Pune, Innova Hycross Round Trip Taxi Pune, Innova Hycross Taxi Fare Pune, Best Innova Hycross Taxi Service Pune, Innova Hycross Taxi Near Me"
  />

  <link
    rel="canonical"
    href="https://www.cityskycab.in/innova-hycross-taxi"
  />

  <script type="application/ld+json">
    {JSON.stringify(productSchema)}
  </script>
</Helmet>



            <div className="sisf-banner sis-br-radius mt-3 position-relative">
                <div className="banner-img">
                    <figure>
                      {/* <img
                            src="/images/page-banner.jpg"
                            alt="Mauliwala Travels Urbania and Mini Bus Rental Pune"
                        /> */}
                    </figure>
                </div>

                <div className="sisf-page-title sisf-m sisf-title--standard sisf-alignment--center">
                    <div className="sisf-m-inner container">
                        <div className="sisf-m-content sisf-content-grid">
                            <h1 className="sisf-m-title text-white sis-text-anime-style-3 entry-title">
                                {cardData.keyword}
                            </h1>
                        </div>
                    </div>
                </div>
            </div>














            <section>
                <div className="container-fluid p-0" >
                    <div className="row container-fluid px-md-2">
                        <div className="col-12 col-md-7 bg-foootr">
                            <img src='/images/keywor/3.jpg' alt='img' className='img-fluid' />
                            <h3 className="py-1"
                                style={{
                                    color: '#183765', // Red color for the title 
                                    textShadow: '5px 5px 10px rgba(255, 255, 255, 0.7)', // Light shadow effect
                                    fontWeight: 'bold'
                                }}


                            >Citysky Cabs: {cardData.keyword} </h3><p className='fw-bold '>{cardData.headingDescription}</p>

                            <div className="topPlaces">

                                <p className="sectionLead">Top Places to visit from {cardData.keyword} </p>
                                {cardData.topPlaces.map((place, index) => (
                                    <article key={index} className="placeCard borderr" tabIndex="0">
                                        <span className="placeBadge">{String(index + 1).padStart(2, "0")}</span>

                                        <div className="placeBody">
                                            <h4 className="placeTitle">{place.title}</h4>
                                            <p className="placeDesc">{place.description}</p>

                                        </div>

                                        <span className="placeArrow" aria-hidden>›</span>
                                    </article>
                                ))}
                            </div>





                            <div className="services-section">
                                {cardData.services.map((service, index) => (
                                    <div className="service-card" key={index}>
                                        <div className="service-content">
                                            <h4>{service.name}</h4>
                                            <span className="line"></span>
                                            <p>{service.description}</p>
                                        </div>

                                        <div className="service-icon">
                                            <i className="fas fa-arrow-right"></i>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="keyword-grid">
                                {cardData.tableData.flat().map((keyword, index) => (
                                    <div key={index} className="keyword-item">
                                        <span className="keyword-bullet">-</span>
                                        {keyword}
                                    </div>
                                ))}
                            </div>



                            <div id="why-choose-section" className="why-choose-section">

                                <h2 className="section-title text-dark">
                                    Why Choose <span>Citysky Cabs</span>
                                </h2>

                                <div className="bento-grid">
                                    {cardData.whychoose.map((item, index) => (
                                        <div className="bento-card" key={index}>

                                            <div className="bento-number">
                                                {String(index + 1).padStart(2, "0")}
                                            </div>

                                            <h4>{item.WhyChooseheading}</h4>

                                            <p>{item.WhyChoosedescription}</p>

                                        </div>
                                    ))}
                                </div>

                            </div>



                            <div className="row twm-faq-section-1 m-b30">


                                <div className=" col-md-12 wow fadeInDown" data-wow-delay="0.2">
                                    <div className="twm-faq-info-wrap">

                                        <div className="section-head left">
                                            <h2 className="twm-large-title site-text-dark">FAQS {cardData.keyword} For Citysky Cabs</h2>
                                        </div>


                                        <div className="twm-faq-info">
                                            <div className="accordion twm-acdn" id="sf-faq-accordion">

                                                <FaqSection
                                                    title=""
                                                    subtitle=""
                                                    items={faqData}
                                                />

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <TestimonialSectionKeyword
                                testimonials={testimonials}
                            />


                            <ContactShowcase keyword={cardData.keyword} />
                        </div>

                        <div className='col-12 col-md-4' >
                            <div className="routeList">
                                {Images.map((e, i) => {
                                    const isExternal = typeof e.link === "string" && /^https?:\/\//i.test(e.link);
                                    const href = isExternal ? e.link : `/${String(e.link || "").replace(/^\/+/, "")}`;

                                    return (
                                        <a
                                            key={e.link || i}
                                            href={href}
                                            className="routeItem"
                                            aria-label={e.text}
                                            {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        >
                                            <div className="routeThumb">
                                                <img src={e.place} alt="" loading="lazy" />
                                            </div>

                                            <div className="routeMeta">
                                                <h6 className="routeTitle">{e.text}</h6>
                                                <span className="routeUnderline" />
                                            </div>

                                            <span className="routeArrow" aria-hidden>›</span>
                                        </a>
                                    );
                                })}
                            </div>




                            <div>
                                <FleetHighway />
                            </div>
                            <div className="pc-contact">
                                <h4 className="pc-title">Contact Information</h4>

                                <div className="pc-grid">
                                    {/* Phones */}
                                    <section className="pc-tile">
                                        <header className="pc-tile-head">
                                            <i className="fas fa-phone-alt"></i>
                                            <span>Phone Numbers</span>
                                        </header>

                                        

                                        <div className="pc-list">
                                            <a href="tel:+918551829191 " className="pc-call">+91 8551829191 </a>
                                        </div>
                                        
                                        <div className="pc-cta">
                                            <a
                                                href="https://wa.me/918551829191
"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="pc-whats"
                                            >
                                                <i className="bi bi-whatsapp"></i> WhatsApp
                                            </a>
                                            <a href="tel:+918551829191" className="pc-primary">
                                                Call Now
                                            </a>
                                        </div>
                                    </section>

                                    {/* Email */}
                                    <section className="pc-tile">
                                        <header className="pc-tile-head">
                                            <i className="fa-solid fa-envelope"></i>
                                            <span>Email</span>
                                        </header>

                                        <a href="mailto:booking@cityskycab.in" className="pc-email">
                                            booking@cityskycab.in
                                        </a>
                                    </section>

                                    {/* Address */}
                                    <section className="pc-tile">
                                        <header className="pc-tile-head">
                                            <i className="fa-solid fa-location-dot"></i>
                                            <span>Address</span>
                                        </header>

                                        <address className="pc-address">
                                            <strong>Citysky Cabs</strong><br />

                                            Office No,307,3rd Floor,
                                            52, Sinhgad Rd, Wadgaon Budruk,
                                            Narhe, Pune, Maharashtra,India- 411041.






                                        </address>
                                    </section>
                                </div>
                            </div>


                        </div>
                    </div>
                </div>
            </section>


        </div>
    );
}

export default Innovahycrosstaxi;