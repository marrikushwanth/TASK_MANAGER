from flask import Flask
from flask_cors import CORS
from api.tasks import tasks_bp

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})

app.register_blueprint(tasks_bp)

@app.route("/")
def home():
    return "Task Manager API is running"

if __name__ == "__main__":
    app.run(debug=True)
