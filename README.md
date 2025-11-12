# promobranding-form-backend

this is the port http://31.97.207.196:5000 endpoint

API Endpoint Documentation🚀 Endpoint: Form Submission (POST)This document outlines the method, URL, and required data structure for submitting a new form entry to your backend application.DetailValueMethodPOSTBase URLhttp://31.97.207.196:5000Path/api/form/addFull Endpointhttp://31.97.207.196:5000/api/form/addPurposeCreates and saves a new form inquiry document in the MongoDB database.📝 Request Body (JSON)The request body must be a JSON object containing the inquiry data. Fields marked as Required must be present and correctly formatted for the submission to succeed.FieldTypeRequiredValidation NotesDescriptionplatformStringYesN/ASource of the inquiry (e.g., 'Website', 'Facebook').nameStringYesN/AFull name of the inquirer.phoneStringYesMin 10, Max 15 characters.Contact phone number.emailStringYesMust be a valid email format.Contact email address.placeStringYesN/ALocation or city of the inquirer.messageStringYesN/AThe message or detailed inquiry from the user.productStringNoN/AThe specific product or service the user is inquiring about (optional).🛠️ Example Request (using cURL)This cURL command demonstrates how to send a complete, valid inquiry form submission to your endpoint.curl -X POST '[http://31.97.207.196:5000/api/form/add](http://31.97.207.196:5000/api/form/add)' \
-H 'Content-Type: application/json' \
-d '{
"platform": "Landing Page V2",
"name": "Aalekh Sharma",
"phone": "9876543210",
"email": "aalekh@example.com",
"product": "Brand Strategy Workshop",
"place": "New Delhi, India",
"message": "We need help finalizing our Q4 marketing campaign brief."
}'
🟢 Success and 🔴 Error ResponsesHTTP 201 CreatedStatus: 201Description: The form entry was successfully saved and the email notification was dispatched.Example Body:{
"success": true,
"message": "Inquiry submitted successfully and notification email sent."
}
HTTP 400 Bad Request (Validation Error)Status: 400Description: A required field is missing, or a field (like phone) failed validation (e.g., too short).Example Body:{
"error": "Mongoose Validation Error",
"details": "Phone number must be at least 10 characters long."
}
HTTP 409 Conflict (Duplicate Key Error)Status: 409Description: Occurs if a field with a unique: true constraint (like email) is submitted with a value that already exists in the database.Example Body:{
"error": "Duplicate Submission",
"message": "An inquiry from this email address has already been recorded."
}
