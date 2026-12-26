# Rule-Based-Query-Tagger

A lightweight, interactive web application that automatically classifies user queries into different categories using keyword matching and a rule-based scoring system.

Users can enter a query, and the application analyzes its keywords to identify the most relevant category.

## 🚀 Features

- **Automatic Query Classification:** Classifies user queries into predefined categories.
- **Keyword Matching:** Uses predefined strong and normal keywords to identify relevant topics.
- **Weighted Scoring System:** Strong keywords receive 3 points, while normal keywords receive 1 point.
- **Multiple Categories:** Supports Internship, Partnership, Event, and Tech categories.
- **General Classification:** Assigns the General category when no predefined keywords match.
- **Matched Keywords:** Displays the keywords responsible for the classification.
- **Score Breakdown:** Shows the scores of all categories.
- **Query History:** Maintains a history of previously classified queries during the current session.
- **Example Queries:** Provides sample queries for quick testing.
- **Clear Option:** Allows users to clear the input and reset the result display.
- **Input Validation:** Displays an error message when the user submits an empty query.

## 🛠️ Technologies Used

- **HTML5** – For webpage structure and content.
- **CSS3** – For styling, layout, and user interface design.
- **JavaScript (Vanilla JS)** – For keyword matching, classification logic, scoring, and DOM manipulation.

## 📂 Project Structure

```text
Rule-Based-Query-Tagger/
│
├── index.html       # Main HTML structure
├── style.css        # Styling and UI design
├── script.js        # Query classification logic
└── README.md        # Project documentation
```

## ⚙️ How It Works

The application follows a rule-based keyword matching approach.

1. The user enters a query in the text area.
2. JavaScript analyzes the query using predefined keyword rules.
3. Keywords are divided into two types:
   - **Strong Keywords:** Each match contributes 3 points.
   - **Normal Keywords:** Each match contributes 1 point.
4. The application calculates the score for each category.
5. The category with the highest score is selected.
6. If no keywords match, the query is classified as General.
7. The result displays the selected category, matched keywords, and category-wise scores.
8. The classified query is added to the history table.

### Available Categories

| Category | Example Keywords |
|---|---|
| Internship | internship, placement, resume, hiring |
| Partnership | partnership, sponsor, collaboration, proposal |
| Event | hackathon, workshop, webinar, seminar |
| Tech | software, bug, server, database, programming |
| General | Queries without matching keywords |

## 💻 Installation and Usage

Follow these steps to run the project locally:

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY-NAME.git
```

**2. Navigate to the project folder**

```bash
cd YOUR-REPOSITORY-NAME
```

**3. Run the application**

Open `index.html` in your preferred web browser.

No additional dependencies or installations are required.

## 🧪 Example Queries

Try entering the following queries:

- "How can I apply for an internship?"
- "My website shows a server error."
- "When is the next hackathon?"
- "We would like to sponsor your college."
- "What are your office timings?"

The application will automatically classify each query based on its matching keywords.

## 🔮 Future Improvements

- Add more classification categories.
- Improve keyword matching and text preprocessing.
- Introduce advanced Natural Language Processing (NLP).
- Store query history using Local Storage or a database.
- Develop a backend API for query classification.
- Add an admin dashboard to manage classification rules.
- Implement machine learning-based query classification.

## 👨‍💻 Author

**SUMAN NANDI**

GitHub: [https://github.com/sumannandi2k25/Rule_Based_Querry_Tagger](https://github.com/sumannandi2k25/Rule_Based_Querry_Tagger)

---

⭐ If you find this project interesting, consider giving it a star!

