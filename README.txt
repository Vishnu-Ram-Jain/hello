CrystalBall - Frontend (HTML + CSS) templates for Flask
Files included (Jinja2 templates) - no JavaScript, no React.

How to use with Flask:
- Place `templates/` and `static/` folders into your Flask project root.
- Ensure you have routes matching the template names used:
  - index -> renders "index.html"
  - login -> renders "login.html"
  - signup -> renders "signup.html"
  - dashboard -> renders "dashboard.html" with context: user, meetings, badges, past_meetings
  - badge_wall -> renders "badge_wall.html" with context: all_badges, leaders
  - admin_dashboard -> renders "admin_dashboard.html" with context: stats, users
  - welcome -> renders "welcome.html"
- Static CSS is at `static/css/style.css` and referenced using url_for('static', filename='css/style.css')
- No client-side JS used. For dynamic/live updates, implement server-rendering endpoints or use server push (Flask-SocketIO) if you add JS later.

Credits: This frontend uses only HTML/CSS (Jinja2) and a CSS-only animated crystal ball.

