# Use official Python runtime
FROM python:3.9-slim

# Set working directory
WORKDIR /app

# Install dependencies
RUN pip install flask 

# Copy the application code
COPY app.py .

# Expose the microservice port
EXPOSE 8000

# Run the Flask app
CMD ["python", "app.py"]