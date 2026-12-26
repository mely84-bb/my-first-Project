
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #f3f5fa;
    color: #252b42;
    min-height: 100vh;
    padding: 30px 20px;
}

header {
    text-align: center;
    margin-bottom: 35px;
}

header h1 {
    font-size: 34px;
    color: #303f9f;
    margin-bottom: 10px;
}

header p {
    color: #777;
    font-size: 16px;
}

main {
    max-width: 650px;
    margin: auto;
}

#task-section {
    background-color: white;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
}

#task-form {
    display: flex;
    gap: 10px;
}

#task-input {
    flex: 1;
    min-width: 0;
    padding: 14px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 15px;
    outline: none;
}

#task-input:focus {
    border-color: #303f9f;
}

button {
    cursor: pointer;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    transition: 0.2s;
}

#add-button {
    padding: 14px 20px;
    background-color: #303f9f;
    color: white;
}

#add-button:hover {
    background-color: #1a237e;
}

#error-message {
    color: #dc2626;
    font-size: 13px;
    margin-top: 10px;
    min-height: 18px;
}

#task-info {
    margin: 20px 0;
}

#items-remaining {
    color: #555;
    font-size: 14px;
    font-weight: bold;
}

#filter-buttons {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

.filter-button {
    padding: 9px 16px;
    background-color: #eef0ff;
    color: #303f9f;
}

.filter-button:hover {
    background-color: #dfe3ff;
}

.filter-button.active {
    background-color: #303f9f;
    color: white;
}

#task-list {
    list-style: none;
}

.task-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 15px;
    margin-bottom: 10px;
    background-color: #f8f9ff;
    border-radius: 9px;
    border: 1px solid #eee;
}

.task-toggle {
    width: 18px;
    height: 18px;
    cursor: pointer;
    accent-color: #303f9f;
}

.task-text {
    flex: 1;
    overflow-wrap: anywhere;
    font-size: 15px;
}

.task-item.completed .task-text {
    text-decoration: line-through;
    color: #999;
}

.delete-button {
    background-color: #fee2e2;
    color: #b91c1c;
    padding: 8px 12px;
}

.delete-button:hover {
    background-color: #fecaca;
}

#task-list:empty::after {
    content: "No tasks to display.";
    display: block;
    text-align: center;
    color: #999;
    padding: 25px 0;
}

@media (max-width: 500px) {
    body {
        padding: 20px 12px;
    }

    #task-section {
        padding: 20px;
    }

    #task-form {
        flex-direction: column;
    }

    #add-button {
        width: 100%;
    }

    #filter-buttons {
        gap: 6px;
    }

    .filter-button {
        flex: 1;
        padding: 9px 5px;
    }
}
