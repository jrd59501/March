// Entry point for the Express app.
// This file wires middleware, routes, and server startup.
const express = require('express');
const path = require('path');

const pageRoutes = require('./routes/pageRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Tell Express to render .ejs templates from /src/views.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Parses form bodies submitted with Content-Type: application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false }));

// Serves CSS/JS/images from the public folder.
app.use(express.static(path.join(__dirname, '..', 'public')));

// Main application routes.
app.use('/', pageRoutes);

// Fallback route: if no route matched, render a friendly 404 page.
app.use((req, res) => {
  res.status(404).render('pages/home', {
    title: 'Not Found',
    heading: 'Page Not Found',
    subtitle: 'This route does not exist.',
    navLinks: [
      { href: '/', label: 'Home' },
      { href: '/march', label: 'March' },
      { href: '/safety', label: 'Safety' }
    ],
    activePath: '',
    year: new Date().getFullYear(),
    highlights: [
      { title: 'Try Home', detail: 'Go back to the main March dashboard.' },
      { title: 'Try March', detail: 'Open the dedicated March details page.' }
    ],
    favorites: [],
    formError: '',
    formValue: ''
  });
});

app.listen(port, () => {
  // Helpful startup log so we know where to open the app.
  console.log(`SSR MVC server running at http://localhost:${port}`);
});
