# Foldwell Laundry Studio – Test Log

**Project:** Foldwell Laundry Studio  
**Testing date:** 10 December 2026  
**Testing type:** Manual and functional testing  
**Development environment:** Windows, Visual Studio Code and Google Chrome  
**Website:** https://xoliswa-dee.github.io/Foldwell-Laundry-Studio/

## 1. HTML Validation

All four HTML pages were checked using the W3C HTML Validator.

| Page | Expected result | Actual result | Status |
|---|---|---|---|
| Home (`index.html`) | No HTML errors or warnings | Validation completed successfully | PASS |
| Services (`services.html`) | No HTML errors or warnings | Validation completed successfully | PASS |
| About (`about.html`) | No HTML errors or warnings | Validation completed successfully | PASS |
| Contact (`contact.html`) | No HTML errors or warnings | Validation completed successfully | PASS |

## 2. JavaScript Functionality Testing

### 2.1 Price Estimator

**Page:** Services (`services.html`)

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| Valid service and quantity of 2 | Calculate and display the estimated cost | Correct total displayed: R 130,00 | PASS |
| Quantity of 0 | Reject the invalid quantity | Browser validation prevented submission | PASS |
| Decimal quantity (1.5) | Accept whole numbers only | Browser validation prevented submission | PASS |
| Quantity above 100 (101) | Reject quantities above the maximum | Browser validation prevented submission | PASS |
| No service selected | Require the customer to select a service | Browser validation prevented submission | PASS |

### 2.2 Contact Form Validation

**Page:** Contact (`contact.html`)

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| Submit an empty form | Display validation feedback for required fields | Validation errors displayed | PASS |
| Enter an invalid email address | Display an email validation error | Invalid email message displayed | PASS |
| Submit valid information | Display a successful validation message | Success message displayed | PASS |

**Note:** The contact form is a demonstration form. It validates input but does not send or store enquiries.

## 3. Public Holiday API Integration

**Feature:** South African public holiday information  
**API:** Nager.Date API (v4)  
**Pages tested:** Home (`index.html`) and Services (`services.html`)

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| API request | Retrieve South African public holidays | Holiday data retrieved successfully | PASS |
| Upcoming holiday | Display the next upcoming public holiday | Day of Reconciliation – 16 December 2026 | PASS |
| Weekday operating policy | Display 08:00–12:00 for drop-offs and collections only | Correct hours displayed; no laundry processing | PASS |
| Both pages | Display the holiday information | Feature works on Home and Services | PASS |

**Result:** The Nager.Date API integration successfully retrieves holiday information and displays it according to Foldwell's operating policy.

## 4. Responsive Design Testing

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| Mobile navigation | Navigation displays correctly on smaller screens | Layout issue identified and corrected | PASS |
| About page image | Image fits the mobile layout without excessive height | Image sizing adjusted and checked | PASS |
| Mobile page layout | Content remains readable and properly aligned | Visual adjustments checked in browser | PASS |

## 5. Accessibility Testing

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| Visible focus indicators | Keyboard-focused elements have a visible outline | Focus styling added to links and form controls | IMPLEMENTED – FURTHER TESTING |
| Form feedback | Validation feedback is announced to assistive technology | Live feedback region implemented | IMPLEMENTED – FURTHER TESTING |

## 6. Outstanding Testing

The following checks still need to be completed or documented:

- Cross-browser testing in Firefox.
- Navigation and internal link checks across all four pages.
- External link verification.
- Keyboard-only navigation testing.
- Testing on a physical mobile device.
- Lighthouse accessibility audit (target: 90 or higher).
- Five Jest tests for validation functions, as specified in the project requirements.

## 7. Overall Testing Summary

HTML validation, price estimator functionality, contact form validation, responsive layout adjustments and the public holiday API integration have been tested successfully.

Further browser compatibility, accessibility, Lighthouse and automated Jest testing remain outstanding.

**Project note:** Foldwell Laundry Studio is a fictional business concept developed for an academic project. Business details, pricing and operating policies are illustrative.