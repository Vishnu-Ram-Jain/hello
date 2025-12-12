
from flask import Flask, render_template

app = Flask(__name__)

# Home page
@app.route('/')
def index():
    return "Hello World!!"


@app.route('/dashboard')
def dashboard():
    return render_template("welcome.html",
        username="Vishnu",
        badges="😎🏅🔥",
        upcoming_meeting={
            "id": 10,
            "date": "3-Dec-2025",
            "time": "10:30 AM GMT"
        },
        past_meetings=[
            {"date": "1st Dec 2025", "time": "10:30 AM", "with": "John", "interaction": "😃😃😃😃😃"},
            {"date": "29 Nov 2025", "time": "9:30 AM", "with": "Roy", "interaction": "😃😉"},
            {"date": "27 Nov 2025", "time": "9:30 AM", "with": "Roy", "interaction": "😃😉😃"},
        ],
        active_page='home')



@app.route("/badgewall")
def badgewall():
    return render_template("badge.html",
        badges=[
            {"icon": "💋", "text": "1st successful catchup"},
            {"icon": "⚔️", "text": "5 catchups in 1 week"},
            {"icon": "🦄🦄", "text": "Active member since 2 months"}
        ],
        leaderboard=[
            {"name": "John", "count": 22},
            {"name": "Karen", "count": 21},
            {"name": "Pooja", "count": 19},
        ],
        user_rank=138,
        total_users=18976,
        active_page='badges'
    )


@app.route("/preference")
def meetings():
    return render_template("preference.html",
        active_page='preference')


if __name__ == '__main__':
    app.run(debug=True)





