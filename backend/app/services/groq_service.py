from groq import Groq

from app.core.config import GROQ_API_KEY

client = Groq(api_key=GROQ_API_KEY)


def generate_hcp_summary(hcp_data: dict):
    prompt = f"""
You are an AI assistant for a Healthcare CRM.

Generate a professional summary of this Healthcare Professional.

Name: {hcp_data['name']}
Specialty: {hcp_data['specialty']}
Hospital: {hcp_data['hospital']}
City: {hcp_data['city']}
Email: {hcp_data['email']}

Keep it under 120 words.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.4,
    )

    return response.choices[0].message.content