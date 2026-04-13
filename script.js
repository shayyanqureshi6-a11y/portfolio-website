/* ==========================================================================
   PORTFOLIO & BLOG — script.js
   Vanilla JavaScript: Navigation, Form Validation, Scroll Animations,
   Blog Post Toggle
   ========================================================================== */

(function () {
    'use strict';

    /* ----- DOM REFERENCES ----- */
    const hamburger  = document.querySelector('.hamburger');
    const nav        = document.querySelector('.primary-nav');
    const navLinks   = document.querySelectorAll('.nav-link');
    const header     = document.querySelector('.site-header');
    const fadeEls    = document.querySelectorAll('.fade-in');
    const form       = document.getElementById('contact-form');
    const blogPost   = document.getElementById('blog-post');
    const blogList   = document.getElementById('blog');
    const backBtn    = document.querySelector('.btn-back');
    const readLinks  = document.querySelectorAll('.read-more, .blog-title-link');

    /* ===== MOBILE NAVIGATION ===== */
    hamburger.addEventListener('click', function () {
        const isOpen = this.classList.toggle('open');
        nav.classList.toggle('open');
        this.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('open');
            nav.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    /* ===== ACTIVE NAV HIGHLIGHT ON SCROLL ===== */
    var sections = document.querySelectorAll('.section');
    function updateActiveNav() {
        var scrollPos = window.scrollY + 120;
        sections.forEach(function (section) {
            if (section.hidden) return;
            var top = section.offsetTop;
            var bottom = top + section.offsetHeight;
            var id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < bottom) {
                navLinks.forEach(function (l) {
                    l.classList.toggle('active', l.getAttribute('href') === '#' + id);
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    /* ===== SCROLL FADE-IN (Intersection Observer) ===== */
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        fadeEls.forEach(function (el) { observer.observe(el); });
    } else {
        // Fallback: show everything
        fadeEls.forEach(function (el) { el.classList.add('visible'); });
    }

    /* ===== BLOG POST SHOW / HIDE ===== */
    // Blog post content for each preview
    var posts = {
        'post-1': {
            title: 'The Future of Semantic HTML',
            date: 'June 1, 2025',
            datetime: '2025-06-01',
            body: document.getElementById('post-body').innerHTML // Default content already in HTML
        },
        'post-2': {
            title: 'CSS Grid vs. Flexbox: A Practical Guide',
            date: 'May 15, 2025',
            datetime: '2025-05-15',
            body: '<p>When approaching a new layout, developers often wonder whether to reach for CSS Grid or Flexbox. The truth is that these are complementary tools, not competing ones. Flexbox excels at distributing space along a single axis — perfect for navigation bars, button groups, and card rows. CSS Grid, on the other hand, shines when you need precise two-dimensional control over rows and columns simultaneously.</p><h3>When to Use Flexbox</h3><p>Flexbox is ideal for components where items flow in one direction and need flexible sizing. A common example is a navigation bar where links should spread evenly across available space. The <code>justify-content</code> and <code>align-items</code> properties make centering trivial.</p><h3>When to Use Grid</h3><p>CSS Grid is the right choice for page-level layouts and complex card grids. With <code>grid-template-columns</code> and <code>grid-template-rows</code>, you can define explicit tracks and place items precisely. The <code>fr</code> unit makes responsive proportional layouts effortless without media queries.</p><h3>Combining Both</h3><p>The most effective layouts often combine both. Use Grid for the overall page structure and Flexbox for the internal alignment of individual components. This layered approach keeps your CSS readable and maintainable. Understanding when to apply each tool is a hallmark of a skilled CSS developer.</p>'
        },
        'post-3': {
            title: 'Building Accessible Forms from Scratch',
            date: 'April 28, 2025',
            datetime: '2025-04-28',
            body: '<p>Forms are the primary way users interact with web applications, yet they are often the least accessible part of a site. Building accessible forms requires attention to labeling, error handling, keyboard navigation, and screen reader compatibility.</p><h3>Labels and Inputs</h3><p>Every input must have an associated <code>&lt;label&gt;</code> element connected via the <code>for</code> attribute. This ensures screen readers announce the field purpose when a user focuses on it. Placeholder text alone is never sufficient — it disappears on input and is often rendered in low-contrast colors.</p><h3>Error Handling</h3><p>Validation errors should be announced to assistive technologies using <code>role="alert"</code> or <code>aria-live="polite"</code>. Each error message should be programmatically associated with its field using <code>aria-describedby</code>. Visual indicators like color changes must be supplemented with text or icons for users who cannot perceive color.</p><h3>Keyboard Navigation</h3><p>All form controls must be reachable and operable via keyboard alone. Native HTML elements like <code>&lt;input&gt;</code>, <code>&lt;select&gt;</code>, and <code>&lt;button&gt;</code> are keyboard-accessible by default. Custom controls built with <code>&lt;div&gt;</code> require explicit <code>tabindex</code> and keyboard event handlers. Focus indicators should be clearly visible and never removed with <code>outline: none</code> without a suitable replacement.</p>'
        },
        'post-4': {
            title: 'Performance Optimization Without Frameworks',
            date: 'April 10, 2025',
            datetime: '2025-04-10',
            body: '<p>Frameworks add convenience but also weight. A vanilla JavaScript application, when well-architected, can achieve sub-second load times and silky-smooth interactions without any external dependencies. Here are practical strategies for maximizing performance.</p><h3>Minimize HTTP Requests</h3><p>Combine CSS into a single stylesheet and JavaScript into one script file. Use CSS sprites or inline SVGs for icons. Each HTTP request adds latency, especially on mobile networks. Reducing request count has a larger impact than reducing file size for most sites.</p><h3>Lazy Loading</h3><p>Use the native <code>loading="lazy"</code> attribute on images below the fold. For JavaScript-driven content, use Intersection Observer to defer rendering until elements enter the viewport. This approach ensures the critical rendering path includes only what users see immediately.</p><h3>Efficient DOM Manipulation</h3><p>Batch DOM reads and writes to avoid layout thrashing. Use <code>documentFragment</code> for inserting multiple elements. Cache DOM references instead of querying the same selector repeatedly. These micro-optimizations compound into noticeable performance gains, particularly in applications with frequent UI updates.</p><h3>Asset Optimization</h3><p>Compress images to under 300KB. Use modern formats like WebP with JPEG fallbacks. Minify CSS and JavaScript in production. Enable gzip or Brotli compression on your server. These steps can reduce total page weight by 60-80%, dramatically improving Time to Interactive.</p>'
        }
    };

    function showPost(postId) {
        var post = posts[postId];
        if (!post) return;
        document.getElementById('post-title').textContent = post.title;
        document.querySelector('.post-header time').textContent = post.date;
        document.querySelector('.post-header time').setAttribute('datetime', post.datetime);
        document.getElementById('post-body').innerHTML = post.body;
        blogList.hidden = true;
        blogPost.hidden = false;
        blogPost.querySelector('.blog-post-content').classList.add('visible');
        window.scrollTo({ top: blogPost.offsetTop - 80, behavior: 'smooth' });
    }

    readLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            showPost(this.getAttribute('data-post'));
        });
    });

    backBtn.addEventListener('click', function () {
        blogPost.hidden = true;
        blogList.hidden = false;
        window.scrollTo({ top: blogList.offsetTop - 80, behavior: 'smooth' });
    });

    /* ===== CONTACT FORM VALIDATION ===== */
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showError(field, msg) {
        var input = form.querySelector('#' + field);
        var error = form.querySelector('#' + field + '-error');
        input.classList.add('invalid');
        error.textContent = msg;
    }
    function clearError(field) {
        var input = form.querySelector('#' + field);
        var error = form.querySelector('#' + field + '-error');
        input.classList.remove('invalid');
        error.textContent = '';
    }

    // Live clearing of errors on input
    ['name', 'email', 'message'].forEach(function (field) {
        form.querySelector('#' + field).addEventListener('input', function () {
            clearError(field);
        });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;

        var nameVal  = form.querySelector('#name').value.trim();
        var emailVal = form.querySelector('#email').value.trim();
        var msgVal   = form.querySelector('#message').value.trim();

        if (!nameVal) { showError('name', 'Please enter your name.'); valid = false; }
        else { clearError('name'); }

        if (!emailVal) { showError('email', 'Please enter your email address.'); valid = false; }
        else if (!emailRegex.test(emailVal)) { showError('email', 'Please enter a valid email address.'); valid = false; }
        else { clearError('email'); }

        if (!msgVal) { showError('message', 'Please enter a message.'); valid = false; }
        else { clearError('message'); }

        if (valid) {
            form.reset();
            document.getElementById('form-success').hidden = false;
            setTimeout(function () {
                document.getElementById('form-success').hidden = true;
            }, 5000);
        }
    });

})();
