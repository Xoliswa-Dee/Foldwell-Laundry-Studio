
// ========================================
// FOLDWELL LAUNDRY STUDIO
// SOUTH AFRICAN PUBLIC HOLIDAYS
// API: Nager.Date
// ========================================

// Get the HTML elements
const holidayStatus = document.getElementById("holiday-status");
const holidayDetails = document.getElementById("holiday-details");
const holidayName = document.getElementById("holiday-name");
const holidayDate = document.getElementById("holiday-date");
const holidayHours = document.getElementById("holiday-hours");

// Fetch upcoming South African public holidays
async function getPublicHolidays() {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const currentYear = today.getFullYear();
        const nextYear = currentYear + 1;

        // Fetch holidays for the current and following year
        const [currentResponse, nextResponse] = await Promise.all([
            fetch(`https://nagerholidays.com/api/v4/Holidays/ZA/${currentYear}`),
            fetch(`https://nagerholidays.com/api/v4/Holidays/ZA/${nextYear}`)
        ]);

        // Check whether both requests were successful
        if (!currentResponse.ok || !nextResponse.ok) {
            throw new Error("Unable to retrieve holiday information.");
        }

        const currentHolidays = await currentResponse.json();
        const nextHolidays = await nextResponse.json();

        // Combine the holiday information
        const allHolidays = [...currentHolidays, ...nextHolidays];

        // Keep public holidays that have not yet passed
        const upcomingHolidays = allHolidays
            .filter(holiday =>
                holiday.holidayTypes?.includes("Public") &&
                new Date(`${holiday.date}T00:00:00`) >= today
            )
            .sort((a, b) => a.date.localeCompare(b.date));

        // Check whether an upcoming holiday was found
        if (upcomingHolidays.length === 0) {
            holidayStatus.textContent =
                "No upcoming public holidays were found.";

            return;
        }

        // Display the next upcoming holiday
        displayHoliday(upcomingHolidays[0]);

    } catch (error) {
        console.error("Public holiday API error:", error);

        holidayStatus.textContent =
            "Public holiday information is temporarily unavailable. Please check again later.";
    }
}


// Display the holiday and Foldwell's operating hours
function displayHoliday(holiday) {
    const date = new Date(`${holiday.date}T00:00:00`);

    const formattedDate = new Intl.DateTimeFormat("en-ZA", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);

    const dayOfWeek = date.getDay();

    holidayStatus.textContent = "Upcoming South African public holiday:";

    holidayName.textContent = holiday.name;
    holidayDate.textContent = formattedDate;

    // Saturday and Sunday: completely closed
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        holidayHours.textContent =
            "Foldwell will be closed for the public holiday. No drop-offs, collections or laundry processing will take place.";

    } else {
        // Monday to Friday: open until 12:00
        holidayHours.textContent =
            "Open from 08:00 to 12:00 for laundry drop-offs and collections only. No laundry processing will take place.";
    }

    holidayDetails.hidden = false;
}


// Run the API request when the page loads
getPublicHolidays();
