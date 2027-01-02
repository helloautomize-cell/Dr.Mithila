export const site = {
  name: "The Mental Health",
  domain: "www.thementalhealth.in",
  formerName: "Power of Mind",
  doctor: "Dr. Mithila Desai, PhD",
  doctorShort: "Dr. Desai",
  role: "Clinical Psychologist",
  area: "Borivali West, Mumbai",
  phoneDisplay: "91677 66941",
  phoneTel: "+919167766941",
  address:
    "17, Shraddha SBI Staff Gulmohar CHS, Gulmohar Road, Shimpoli, Borivali West, Mumbai 400092",
  landmark:
    "Inside Dr. Navalkar's Orthocare & Multi-speciality Clinic building, room C-2. Opposite Banana Leaf Restaurant.",
  instagram: "https://www.instagram.com/dr.mithiladesai/",
  instagramHandle: "@dr.mithiladesai",
  email: "thementalhealth.in@gmail.com",
  whatsapp: "919167766941", // +91 91677 66941, confirmed by client
  hours: "Daily 9:30am–2:30pm",
  hoursEvening: "Tue, Thu, Fri & Sat also 3:30–7:30pm (in person)",
  hoursShort: "9:30–2:30 daily · Tue/Thu/Fri/Sat also 3:30–7:30",
  mapsUrl: "https://maps.app.goo.gl/Eem6wa6ysR3Swfs27",
} as const;

/* Second in-person location. Address and hours as listed on directory
   sites; confirm with the client before going live. */
export const andheri = {
  label: "Andheri West",
  streetAddress:
    "B-107, Twin Towers, 2nd Cross Road, behind Rajput Dairy, Swami Samarth Nagar, Lokhandwala Complex",
  locality: "Andheri West, Mumbai",
  postalCode: "400053",
  address:
    "B-107, Twin Towers, 2nd Cross Road, behind Rajput Dairy, Swami Samarth Nagar, Lokhandwala Complex, Andheri West, Mumbai 400053",
  landmark: "Inside Vitatsu Dental & Multispeciality Clinic, behind Rajput Dairy.",
  days: ["Monday", "Wednesday", "Friday"],
  opens: "10:00",
  closes: "14:00",
  hours: "Mon, Wed & Fri 10am–2pm (in person, by appointment)",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Vitatsu+Dental+%26+Multispeciality+Clinic%2C+Twin+Towers%2C+Lokhandwala+Complex%2C+Andheri+West%2C+Mumbai+400053",
} as const;

export const crisis = {
  emergency: "112",
  telemanas: "14416",
  telemanasAlt: "1-800-891-4416",
  ambulance: "108",
  women: "181",
  childline: "1098",
} as const;
