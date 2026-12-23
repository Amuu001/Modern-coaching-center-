# Modern Coaching Centre

A responsive front-end starter website for a coaching institute (Classes 6–12), built with HTML, CSS and JavaScript.

## Files
- `index.html` — website structure
- `styles.css` — warm, colourful responsive design
- `app.js` — page navigation, demo login, dashboards and demo resource management

## Preview locally
Open `index.html` in a browser. No build tools are required.

## Demo login
- Student: `student@modern.com` / `Student123`
- Teacher: `teacher@modern.com` / `Teacher123`

The sample accounts are hard-coded only to demonstrate the different student and teacher screens.

## Publish on GitHub Pages
1. Create a new repository on GitHub, for example `modern-coaching-centre`.
2. Upload `index.html`, `styles.css`, `app.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. GitHub will show the public website URL in the Pages section.

## Important security limitation
This project is a **front-end demo**, not a production student-management system:
- Login accounts and role checks are in browser JavaScript and can be inspected or changed.
- `localStorage` data exists only in the same browser/device.
- The enquiry form does not send submissions anywhere.
- Resource links are URLs; this demo does not upload PDFs to a server.
- It does not include real payments, live classes, password reset, or a central student database.

Do not put real student personal information or real passwords into this demo.

For a real public coaching platform, add a trusted backend such as Firebase or Supabase:
- Use managed authentication.
- Store each account's role in a protected database field.
- Allow only an administrator to create/promote teacher accounts.
- Enforce permissions with server-side checks / database security rules.
- Store uploaded PDFs and videos in protected cloud storage.
- Never rely on hiding a page or checking a role only in front-end JavaScript.

## Customise
Edit the class subject lists in `app.js` (`subjectsByClass`) to match your institute's curriculum. Replace the sample institute details and contact information before publishing.
