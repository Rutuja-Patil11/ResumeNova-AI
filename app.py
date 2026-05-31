from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)

# HOME PAGE

@app.route('/')
def home():

    return render_template('index.html')


# SIGNUP PAGE

@app.route('/signup', methods=['GET', 'POST'])

def signup():

    if request.method == 'POST':

        name = request.form.get('name')

        email = request.form.get('email')

        password = request.form.get('password')

        conn = sqlite3.connect('database.db')

        cur = conn.cursor()

        # CREATE USERS TABLE

        cur.execute(
        '''
        CREATE TABLE IF NOT EXISTS users(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            name TEXT,

            email TEXT,

            password TEXT

        )
        '''
        )

        # INSERT USER

        cur.execute(
        '''
        INSERT INTO users(name,email,password)
        VALUES(?,?,?)
        ''',
        (name, email, password)
        )

        conn.commit()

        conn.close()

        return render_template('success.html')

    return render_template('signup.html')


# LOGIN PAGE

@app.route('/login', methods=['GET', 'POST'])

def login():

    if request.method == 'POST':

        email = request.form.get('email')

        password = request.form.get('password')

        conn = sqlite3.connect('database.db')

        cur = conn.cursor()

        cur.execute(
        '''
        SELECT * FROM users
        WHERE email=? AND password=?
        ''',
        (email, password)
        )

        user = cur.fetchone()

        conn.close()

        if user:

            return render_template('dashboard.html')

        else:

            return "Invalid Email or Password"

    return render_template('login.html')


# DASHBOARD

@app.route('/dashboard')

def dashboard():

    return render_template('dashboard.html')


# CREATE RESUME PAGE

@app.route('/create_resume')

def create_resume():

    return render_template('create_resume.html')


# SAVE RESUME

@app.route('/save_resume', methods=['POST'])

def save_resume():

    conn = sqlite3.connect('database.db')

    cur = conn.cursor()

    # CREATE RESUME TABLE

    cur.execute(
    '''
    CREATE TABLE IF NOT EXISTS resumes(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        name TEXT,

        email TEXT,

        phone TEXT,

        skills TEXT,

        education TEXT,

        experience TEXT,

        summary TEXT

    )
    '''
    )

    # GET DATA

    name = request.form.get('name')

    email = request.form.get('email')

    phone = request.form.get('phone')

    skills = request.form.get('skills')

    education = request.form.get('education')

    experience = request.form.get('experience')

    summary = request.form.get('summary')

    # INSERT DATA

    cur.execute(
    '''
    INSERT INTO resumes
    (name,email,phone,skills,education,experience,summary)

    VALUES (?,?,?,?,?,?,?)
    ''',
    (
        name,
        email,
        phone,
        skills,
        education,
        experience,
        summary
    )
    )

    conn.commit()

    conn.close()

    return jsonify({

        "message": "Resume Saved Successfully"

    })


# VIEW SAVED RESUMES

@app.route('/my_resumes')

def my_resumes():

    conn = sqlite3.connect('database.db')

    cur = conn.cursor()

    cur.execute("SELECT * FROM resumes")

    data = cur.fetchall()

    conn.close()

    return render_template(

        'my_resumes.html',

        resumes=data

    )


# DELETE RESUME

@app.route('/delete_resume/<int:id>')

def delete_resume(id):

    conn = sqlite3.connect('database.db')

    cur = conn.cursor()

    cur.execute(

        "DELETE FROM resumes WHERE id=?",

        (id,)

    )

    conn.commit()

    conn.close()

    return render_template('dashboard.html')


# RUN APP

if __name__ == '__main__':

    app.run(debug=True)