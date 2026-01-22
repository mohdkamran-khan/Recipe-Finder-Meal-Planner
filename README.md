# 🍴 Recipe Finder & Meal Planner

A responsive React app that lets users:

- Search recipes, cuisine, ingredients using Spoonacular API

- View detailed information (ingredients, time, servings, nutrition, step-by-step instructions)

- Save favorite recipes

- Plan weekly meals (assign recipes to days)

Built with Vite, React, Tailwind CSS, and deployed using modern frontend practices.

## 🚀 Live Demo

View deployed project: https://recipe-finder-meal-planner-909wtvw7j-mohd-kamran-khans-projects.vercel.app/

## 🧠 Features

#### ✅ Search recipes by name or ingredients
#### ✅ Trending recipes on load
#### ✅ Detailed recipe modal with:

- Rich formatted summary

- Ingredients

- Nutrition info

- Step-by-step instructions

- Add to weekly meal plan

#### ✅ Save favorites (localStorage)
#### ✅ Weekly meal planner (assign recipes to days)
#### ✅ Responsive UI
#### ✅ Accessible and keyboard navigable modal

## 🎯 Screenshots
<img width="2880" height="2484" alt="trending" src="https://github.com/user-attachments/assets/3b5836db-fc5f-440f-a0ab-592e5e2ee457" />
<img width="2880" height="1894" alt="search" src="https://github.com/user-attachments/assets/f3a2d203-8eca-4aac-9902-d154992fd521" />
<img width="2048" height="1680" alt="modal" src="https://github.com/user-attachments/assets/df28f5a1-d106-470f-b0dc-21276cfcde35" />
<img width="2048" height="2176" alt="planner" src="https://github.com/user-attachments/assets/a8e8358c-b93a-456b-b7f1-e5a1bff86f0d" />
<img width="2048" height="1680" alt="favorites" src="https://github.com/user-attachments/assets/c839f053-9b0c-44bd-8167-347af0c99cbd" />

## 📂 Tech Stack

- Layer	Technologies
- Framework	React (Vite)
- Styling	Tailwind CSS
- API	Spoonacular API
- Deployment	Vercel
- State	React Hooks + localStorage

## 🛠 Installation

### 1️⃣ Clone the repo:

```bash
git clone https://github.com/mohdkamran-khan/Recipe-Finder-Meal-Planner.git
cd Recipe-Finder-Meal-Planner
```

### 2️⃣ Install dependencies:

```bash
npm install
```

### 3️⃣ 🧪 Running Locally

Create a .env file in root:

```bash
VITE_SPOONACULAR_API_KEY=your_api_key_here
```

### 4️⃣ Start dev server:

```bash
npm run dev
```

### 5️⃣ Open in browser:

```bash
http://localhost:5173
```

📌 Environment Variables

Your Spoonacular API key must be available as:

```bash
VITE_SPOONACULAR_API_KEY:Your_API_KEY
```

📌 This must start with VITE_ for Vite to expose it to the client.

## 📦 Available Scripts

- Start development server

```bash
npm run dev
```	

## 🧠 API Usage

- Spoonacular Endpoints Used
- Search recipes
- GET /recipes/complexSearch
- Random recipes (trending)

```bash
GET /recipes/random?number=12
```

Include addRecipeInformation=true to fetch full details:

```bash
?addRecipeInformation=true
```

## 🧾 Folder Structure

```pgsql
src/
├── components/
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   ├── RecipeCard.jsx
│   └── RecipeModal.jsx
├── pages/
│   ├── Home.jsx
│   ├── Favorites.jsx
│   └── MealPlanner.jsx
├── services/
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

## 📦 Disclaimer

Spoonacular free API keys have rate limits.
If the app stops loading data, it may be due to quota exhaustion.

## 📧 Contributing

Contributions are welcome. If you want to contribute:

1. Fork the repo
2. Create a feature branch `git checkout -b feature/your-feature`
3. Commit your changes `git commit -m "feat: add ..."`
4. Push and open a pull request

## 📄 License

```
This project is open-source and available under the [MIT License]
```

## 👨🏻‍💻 Author

Mohd Kamran Khan | You can reach me at: [mohdkamrankhan.dev@gmail.com]

🌐 **Portfolio:** [mohdkamran-khan.github.io/KAMRAN-portfolio](https://mohdkamran-khan.github.io/KAMRAN-portfolio/) 

---
