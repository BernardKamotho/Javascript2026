import json

person = {
    "Name": "Bernard James",
    "Age": 70,
    "isRegistered": True
}

# Convert dictionary to JSON string (like stringify in JavaScript)
person_string = json.dumps(person)

print(person_string)

# What is the difference between a dictionary in python, an object in javascript and a json data when dealing with APIs