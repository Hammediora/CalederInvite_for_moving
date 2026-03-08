document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize EmailJS with Public Key
    if (EventConfig.emailjs.publicKey !== "YOUR_PUBLIC_KEY_HERE") {
        emailjs.init(EventConfig.emailjs.publicKey);
    } else {
        console.warn("EmailJS is not fully configured. Please add your Public Key to config.js.");
    }

    // 2. Inject Dynamic Configuration Data into the page
    document.getElementById('event-title').innerHTML = EventConfig.title.replace(/\n/g, "<br>");
    document.getElementById('event-date').textContent = EventConfig.date;
    document.getElementById('event-description').textContent = EventConfig.description;
    document.getElementById('event-warning').textContent = EventConfig.warningText;

    // Inject schedule
    const scheduleContainer = document.getElementById('event-schedule');
    scheduleContainer.innerHTML = '';
    EventConfig.schedule.forEach(item => {
        const p = document.createElement('p');
        p.innerHTML = `<strong>${item.time}:</strong> ${item.event}`;
        scheduleContainer.appendChild(p);
    });

    // Apply Theme Colors
    document.documentElement.style.setProperty('--primary', EventConfig.theme.primaryColor);
    document.documentElement.style.setProperty('--secondary', EventConfig.theme.secondaryColor);
    document.documentElement.style.setProperty('--bg-color', EventConfig.theme.backgroundColor);
});

// 3. Handle Email RSVP
function handleEmail() {
    const emailInput = document.getElementById('emailInput').value;
    const nameInput = document.getElementById('nameInput').value || 'Anonymous Hero';

    if (!emailInput) {
        alert('Please enter an email! The prophecy cannot be fulfilled without it.');
        return;
    }

    if (EventConfig.emailjs.templateId === "YOUR_TEMPLATE_ID_HERE" || EventConfig.emailjs.publicKey === "YOUR_PUBLIC_KEY_HERE") {
        alert("Warning: EmailJS is not configured in config.js yet! Can't send the real email.");
        return;
    }

    // Send using EmailJS
    const templateParams = {
        to_email: 'hammedbello97@gmail.com', // Sends the email to you
        from_name: nameInput,
        reply_to: emailInput,
        event_name: EventConfig.title
    };

    emailjs.send(EventConfig.emailjs.serviceId, EventConfig.emailjs.templateId, templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            alert('Success! ' + nameInput + ' has been added. The official ICS is ready for download.');
            document.getElementById('emailInput').value = '';
            document.getElementById('nameInput').value = '';
        }, function(error) {
            console.error('FAILED...', error);
            alert('Email failed to send. Developer mode error check console.');
        });
}
