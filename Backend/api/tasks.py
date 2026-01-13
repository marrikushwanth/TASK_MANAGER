from flask import Blueprint, request, jsonify

tasks_bp = Blueprint("tasks", __name__)

tasks = []
task_id = 1


@tasks_bp.route("/tasks", methods=["POST"])
def add_task():
    global task_id
    data = request.get_json()

    task = {
        "id": task_id,
        "title": data["title"],
        "description": data["description"],
        "completed": False
    }

    tasks.append(task)
    task_id += 1

    return jsonify(task), 201


@tasks_bp.route("/tasks", methods=["GET"])
def get_tasks():
    status = request.args.get("status")

    if status == "pending":
        return jsonify([t for t in tasks if not t["completed"]])
    elif status == "completed":
        return jsonify([t for t in tasks if t["completed"]])

    return jsonify(tasks)


@tasks_bp.route("/tasks/<int:id>/complete", methods=["PUT"])
def complete_task(id):
    for task in tasks:
        if task["id"] == id:
            task["completed"] = True
            return jsonify(task)

    return jsonify({"error": "Task not found"}), 404
