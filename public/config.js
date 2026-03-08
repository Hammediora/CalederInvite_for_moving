// Configuration Panel for your Invites!
// You can edit this file to instantly change the invite's details without touching the HTML.

const EventConfig = {
    // ---- EVENT DETAILS ----
    title: "⚔️ Operation: Help Hammed Move Before His Back Gives Up ⚔️",
    date: "March 21st",
    description: "Hear ye, hear ye! A noble quest has begun. The kingdom's most cumbersome furniture must be transported across dangerous lands (down the hall and into a truck).",
    warningText: "Failure to attend may result in Hammed attempting to move a couch alone, which scientists have confirmed is a terrible idea.",

    // ---- SCHEDULE ----
    schedule: [
        { time: "10:00 AM", event: "Arrival & Strategy (Staring at boxes)" },
        { time: "10:30 AM", event: "Lifting of the Heavy Stuff" },
        { time: "1:00 PM", event: "Pizza Diplomacy 🍕" },
        { time: "3:00 PM", event: "Victory Celebration (Collapsing on the floor)" }
    ],

    // ---- EMAILJS CONFIGURATION ----
    // Make sure you get these from your EmailJS Dashboard!
    emailjs: {
        serviceId: "service_br9atwc", // Your Gmail Service ID
        templateId: "YOUR_TEMPLATE_ID_HERE", // Example: template_xxxxxx
        publicKey: "YOUR_PUBLIC_KEY_HERE"  // Found under Account -> API Keys
    },

    // ---- THEME SETTINGS ----
    theme: {
        primaryColor: "#ff4757", // Red
        secondaryColor: "#ffa502", // Orange
        backgroundColor: "#2f3542", // Dark Gray
    }
};
