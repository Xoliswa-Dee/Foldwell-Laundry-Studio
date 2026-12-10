# Foldwell Laundry Studio – Content Update Guide

## Purpose
This guide explains how to make basic content updates to the Foldwell Laundry Studio website.

## 1. Updating Text Content
1. Open the project folder in Visual Studio Code.
2. Open the relevant HTML file:
   - `index.html` – Home page
   - `services.html` – Services and pricing
   - `about.html` – About the studio
   - `contact.html` – Contact details and operating hours
3. Locate the text you want to change.
4. Edit the content without removing important HTML elements or attributes.
5. Save the file and preview the changes using Live Server.

## 2. Updating Images
1. Add the new image to `assets/images/`.
2. Open the relevant HTML page.
3. Find the image's `<img>` element.
4. Update its `src` attribute to the new image path.
5. Update the `alt` text to describe the image accurately.
6. Check that the image displays correctly on desktop and mobile.

## 3. Updating Services and Prices
1. Open `services.html`.
2. Locate the relevant service or pricing information.
3. Update the displayed service name, description or price.
4. If a price changes, also update the corresponding value in `js/calculator.js` so the price estimator remains accurate.
5. Test the estimator using different quantities.

## 4. Updating Contact Information and Operating Hours
1. Open `contact.html`.
2. Update the relevant address, contact details or operating hours.
3. Check that the information is consistent wherever it appears on the website.
4. Review the public holiday operating policy before changing holiday-related information.

## 5. Updating Public Holiday Information
The public holiday feature retrieves South African holiday information from the Nager.Date API through `js/holiday.js`.

- The API provides the holiday dates and names.
- The JavaScript file applies Foldwell's illustrative operating policy.
- Do not change the API endpoint or data-processing logic unless necessary.
- Test the feature on both the Home and Services pages after making changes.

## 6. Final Checks
Before publishing content updates:

- Check spelling, grammar and consistency.
- Confirm that links and images work.
- Check the website on desktop and mobile screen sizes.
- Confirm that image alternative text is meaningful.
- Test affected JavaScript features.
- Validate any modified HTML using the W3C HTML Validator.

## Important Note
Foldwell Laundry Studio is a fictional business concept. Its address, contact details, service prices, operating hours and holiday policy are illustrative and should not be presented as verified real-world business information.

**Project:** Foldwell Laundry Studio  
**Technology:** HTML, CSS and JavaScript  
**Owner:** Xoliswa Dywili