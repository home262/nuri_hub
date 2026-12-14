import { useEffect, useMemo, useState } from 'react';
import {
  Activity, Apple, ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, Flame, Globe2, Leaf, LogIn, LogOut, Menu, Moon,
  Plus, Search, Sun, Trash2, UserRound, UserPlus, Utensils, Wallet, X
} from 'lucide-react';

type Food = {
  id: number;
  name: string;
  category: string;
  description?: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fiberPer100g?: number;
  sugarPer100g?: number;
  originCountry?: string;
};
type Profile = {
  name: string;
  country: string;
  age: number;
  weight: number;
  height: number;
  activity: string;
  goal: string;
  sex: string;
  dietaryPreferences: string[];
  allergies: string;
};
type BudgetSettings = { amount: number; country: string; currency: string };
type DemoAccount = { email: string; name: string; createdAt: string };
type SignupForm = {
  name: string;
  email: string;
  country: string;
  goal: string;
  sex: string;
  age: string;
  weight: string;
  height: string;
  activity: string;
  dietaryPreferences: string[];
  allergies: string;
};
type Entry = { id: string; food: Food; grams: number; meal: string; date: string };
type Page = 'Welcome' | 'Sign in' | 'Create account' | 'Overview' | 'Food library' | 'Food details' | 'Meal log' | 'Budget' | 'Profile settings';
type Totals = { calories: number; protein: number; carbs: number; fat: number; sugar: number; fiber: number };
type BudgetMeal = {
  name: string;
  description: string;
  ingredients: { name: string; grams: number }[];
  estimatedCostUsd: number;
  difficulty: 'Easy' | 'Moderate';
  prepTimeMinutes: number;
  preparation: string;
};

const API = import.meta.env.VITE_API_URL || '/api';
const dietaryPreferenceOptions = [
  'Vegetarian', 'Vegan', 'Pescatarian', 'Dairy-free', 'Gluten-free', 'Nut-free'
];
const blankProfile: Profile = {
  name: '', country: 'United States', age: 0, weight: 0, height: 0, activity: 'moderate', goal: 'maintain',
  sex: 'female', dietaryPreferences: [], allergies: ''
};
const blankSignup: SignupForm = {
  name: '', email: '', country: 'United States', goal: 'maintain', sex: 'female', age: '',
  weight: '', height: '', activity: 'moderate', dietaryPreferences: [], allergies: ''
};
const defaultBudget: BudgetSettings = { amount: 10, country: 'United States', currency: 'USD' };
const countries = [
  { country: 'United States', currency: 'USD' },
  { country: 'United Kingdom', currency: 'GBP' },
  { country: 'Canada', currency: 'CAD' },
  { country: 'India', currency: 'INR' },
  { country: 'Nigeria', currency: 'NGN' },
  { country: 'Kenya', currency: 'KES' },
  { country: 'Egypt', currency: 'EGP' }
];
const currencies = ['USD', 'GBP', 'CAD', 'INR', 'NGN', 'KES', 'EGP'];
const illustrativeCurrencyFactors: Record<string, number> = {
  USD: 1, GBP: 0.8, CAD: 1.36, INR: 84, NGN: 1500, KES: 130, EGP: 50
};
const budgetMeals: BudgetMeal[] = [
  {
    name: 'Banana oat bowl',
    description: 'A simple warm breakfast with whole-grain oats, banana, and milk.',
    ingredients: [{ name: 'Oats', grams: 50 }, { name: 'Banana', grams: 80 }, { name: 'Whole milk', grams: 150 }],
    estimatedCostUsd: 0.52, difficulty: 'Easy', prepTimeMinutes: 10,
    preparation: 'Simmer the oats with milk until soft. Slice the banana over the bowl.'
  },
  {
    name: 'Lentil and rice bowl',
    description: 'Cooked lentils and rice with fresh tomato for a straightforward pantry meal.',
    ingredients: [{ name: 'Lentils, cooked', grams: 150 }, { name: 'White rice, cooked', grams: 120 }, { name: 'Tomato', grams: 80 }],
    estimatedCostUsd: 0.68, difficulty: 'Easy', prepTimeMinutes: 10,
    preparation: 'Warm the cooked lentils and rice. Dice the tomato and serve on top.'
  },
  {
    name: 'Egg and tomato toast',
    description: 'Eggs, whole-wheat toast, and tomato make a quick savory plate.',
    ingredients: [{ name: 'Eggs', grams: 100 }, { name: 'Whole wheat bread', grams: 60 }, { name: 'Tomato', grams: 60 }],
    estimatedCostUsd: 0.82, difficulty: 'Easy', prepTimeMinutes: 12,
    preparation: 'Cook the eggs to preference. Toast the bread and serve with sliced tomato.'
  },
  {
    name: 'Chicken quinoa bowl',
    description: 'Chicken, quinoa, and broccoli in a compact cooked-grain meal.',
    ingredients: [{ name: 'Chicken breast', grams: 120 }, { name: 'Quinoa, cooked', grams: 120 }, { name: 'Broccoli', grams: 80 }, { name: 'Olive oil', grams: 5 }],
    estimatedCostUsd: 1.65, difficulty: 'Moderate', prepTimeMinutes: 25,
    preparation: 'Cook the chicken through and steam the broccoli. Serve with cooked quinoa and a measured drizzle of oil.'
  },
  {
    name: 'Tuna avocado rice bowl',
    description: 'Tuna with brown rice, avocado, and cool cucumber.',
    ingredients: [{ name: 'Tuna, canned in water', grams: 100 }, { name: 'Brown rice, cooked', grams: 130 }, { name: 'Avocado', grams: 40 }, { name: 'Cucumber', grams: 60 }],
    estimatedCostUsd: 1.5, difficulty: 'Easy', prepTimeMinutes: 10,
    preparation: 'Drain the tuna. Slice the avocado and cucumber, then serve with warm or chilled rice.'
  },
  {
    name: 'Lentil spinach rice',
    description: 'Lentils and spinach served with brown rice.',
    ingredients: [{ name: 'Lentils, cooked', grams: 150 }, { name: 'Spinach', grams: 60 }, { name: 'Tomato', grams: 80 }, { name: 'Brown rice, cooked', grams: 100 }],
    estimatedCostUsd: 0.8, difficulty: 'Easy', prepTimeMinutes: 15,
    preparation: 'Warm the lentils and rice together. Fold in spinach until wilted and finish with diced tomato.'
  },
  {
    name: 'Tofu broccoli rice',
    description: 'Firm tofu with broccoli and brown rice.',
    ingredients: [{ name: 'Tofu, firm', grams: 150 }, { name: 'Broccoli', grams: 100 }, { name: 'Brown rice, cooked', grams: 100 }, { name: 'Olive oil', grams: 4 }],
    estimatedCostUsd: 1.35, difficulty: 'Moderate', prepTimeMinutes: 20,
    preparation: 'Pan-sear tofu with the measured oil. Steam broccoli and serve alongside cooked rice.'
  },
  {
    name: 'Cottage cheese blueberry oats',
    description: 'Cottage cheese, blueberries, and oats in a no-cook bowl.',
    ingredients: [{ name: 'Cottage cheese, 2%', grams: 100 }, { name: 'Blueberries', grams: 80 }, { name: 'Oats', grams: 30 }],
    estimatedCostUsd: 1.25, difficulty: 'Easy', prepTimeMinutes: 5,
    preparation: 'Spoon cottage cheese into a bowl. Add washed blueberries and oats.'
  },
  {
    name: 'Black bean sweet potato plate',
    description: 'Black beans with baked sweet potato and tomato.',
    ingredients: [{ name: 'Black beans, cooked', grams: 120 }, { name: 'Sweet potato, baked', grams: 120 }, { name: 'Tomato', grams: 60 }],
    estimatedCostUsd: 0.95, difficulty: 'Moderate', prepTimeMinutes: 35,
    preparation: 'Bake the sweet potato until tender. Warm the beans and serve with diced tomato.'
  },
  {
    name: 'Chickpea broccoli rice',
    description: 'Chickpeas, broccoli, and brown rice for a plant-based bowl.',
    ingredients: [{ name: 'Chickpeas, cooked', grams: 150 }, { name: 'Broccoli', grams: 50 }, { name: 'Brown rice, cooked', grams: 90 }],
    estimatedCostUsd: 0.9, difficulty: 'Easy', prepTimeMinutes: 12,
    preparation: 'Warm the chickpeas and rice. Steam broccoli until bright green and serve together.'
  }
];
const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
const emptyTotals: Totals = { calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0 };
const fmt = (n: number) => Math.round(n).toLocaleString();
const localDate = (date = new Date()) =>
  [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
const parseDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};
const friendlyDate = (value: string) =>
  parseDate(value).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function loadBudget(): BudgetSettings {
  const saved = readStorage<unknown>('nuri-budget', defaultBudget);
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return { ...defaultBudget };
  const value = saved as Partial<BudgetSettings>;
  return {
    amount: Number.isFinite(Number(value.amount)) && Number(value.amount) > 0 ? Number(value.amount) : defaultBudget.amount,
    country: typeof value.country === 'string' && value.country.trim() ? value.country : defaultBudget.country,
    currency: currencies.includes(String(value.currency)) ? String(value.currency) : defaultBudget.currency
  };
}

function loadDemoAccount(): DemoAccount | null {
  const account = readStorage<unknown>('nuri-demo-account', null);
  if (!account || typeof account !== 'object' || Array.isArray(account)) return null;
  const value = account as Partial<DemoAccount>;
  return typeof value.email === 'string' && typeof value.name === 'string'
    ? { email: value.email, name: value.name, createdAt: typeof value.createdAt === 'string' ? value.createdAt : '' }
    : null;
}

function loadDemoSession(): boolean {
  return readStorage<unknown>('nuri-demo-signed-in', false) === true;
}

function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency, maximumFractionDigits: 2 }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

function loadProfile(): Profile {
  const value = readStorage<unknown>('nuri-profile', {});
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ...blankProfile };
  const saved = value as Record<string, unknown>;
  const savedPreferences = saved.dietaryPreferences;
  const normalizePreference = (item: string) =>
    dietaryPreferenceOptions.find(option => option.toLowerCase() === item.trim().toLowerCase());
  const dietaryPreferences = Array.isArray(savedPreferences)
    ? savedPreferences.filter((item): item is string => typeof item === 'string')
      .map(normalizePreference).filter((item): item is string => Boolean(item))
    : typeof savedPreferences === 'string'
      ? savedPreferences.split(/[,;]/).map(normalizePreference).filter((item): item is string => Boolean(item))
      : [];
  return {
    ...blankProfile,
    name: typeof saved.name === 'string' ? saved.name : '',
    country: countries.some(item => item.country === saved.country) ? String(saved.country) : blankProfile.country,
    age: Number.isFinite(Number(saved.age)) ? Number(saved.age) : 0,
    weight: Number.isFinite(Number(saved.weight)) ? Number(saved.weight) : 0,
    height: Number.isFinite(Number(saved.height)) ? Number(saved.height) : 0,
    activity: ['sedentary', 'light', 'moderate', 'active'].includes(String(saved.activity)) ? String(saved.activity) : 'moderate',
    goal: ['maintain', 'lose', 'gain'].includes(String(saved.goal)) ? String(saved.goal) : 'maintain',
    sex: ['female', 'male'].includes(String(saved.sex)) ? String(saved.sex) : 'female',
    dietaryPreferences,
    allergies: typeof saved.allergies === 'string' ? saved.allergies : ''
  };
}

function isFood(value: unknown): value is Food {
  if (!value || typeof value !== 'object') return false;
  const food = value as Partial<Food>;
  return typeof food.id === 'number' && typeof food.name === 'string' &&
    (food.category === undefined || typeof food.category === 'string') &&
    typeof food.caloriesPer100g === 'number' && Number.isFinite(food.caloriesPer100g) &&
    typeof food.proteinPer100g === 'number' && Number.isFinite(food.proteinPer100g) &&
    typeof food.carbsPer100g === 'number' && Number.isFinite(food.carbsPer100g) &&
    typeof food.fatPer100g === 'number' && Number.isFinite(food.fatPer100g) &&
    (food.description === undefined || food.description === null || typeof food.description === 'string') &&
    (food.originCountry === undefined || food.originCountry === null || typeof food.originCountry === 'string');
}

function loadEntries(): Entry[] {
  const saved = readStorage<unknown>('nuri-meals', []);
  if (!Array.isArray(saved)) return [];
  return saved.filter((entry): entry is Entry =>
    Boolean(entry && typeof entry === 'object' && isFood((entry as Entry).food) &&
      typeof (entry as Entry).id === 'string' && typeof (entry as Entry).grams === 'number' &&
      Number.isFinite((entry as Entry).grams) && (entry as Entry).grams > 0 &&
      typeof (entry as Entry).date === 'string' && meals.includes((entry as Entry).meal))
  );
}

function nutrition(food: Food, grams: number): Totals {
  const portion = grams / 100;
  return {
    calories: food.caloriesPer100g * portion,
    protein: food.proteinPer100g * portion,
    carbs: food.carbsPer100g * portion,
    fat: food.fatPer100g * portion,
    sugar: (food.sugarPer100g || 0) * portion,
    fiber: (food.fiberPer100g || 0) * portion
  };
}

function recipeNutrition(recipe: BudgetMeal, catalog: Food[]): Totals | null {
  const foodsByName = new Map(catalog.map(food => [food.name, food]));
  return recipe.ingredients.reduce<Totals | null>((total, ingredient) => {
    const food = foodsByName.get(ingredient.name);
    if (!total || !food) return null;
    const portion = nutrition(food, ingredient.grams);
    return {
      calories: total.calories + portion.calories,
      protein: total.protein + portion.protein,
      carbs: total.carbs + portion.carbs,
      fat: total.fat + portion.fat,
      sugar: total.sugar + portion.sugar,
      fiber: total.fiber + portion.fiber
    };
  }, { ...emptyTotals });
}

function recipeMatchesFoodPreferences(recipe: BudgetMeal, profile: Profile): boolean {
  const ingredients = recipe.ingredients.map(item => item.name.toLowerCase());
  const hasAny = (terms: string[]) => ingredients.some(name => terms.some(term => name.includes(term)));
  const preferences = new Set(profile.dietaryPreferences);

  const meatOrFish = ['chicken', 'beef', 'pork', 'lamb', 'turkey', 'tuna', 'salmon', 'fish'];
  const dairy = ['milk', 'yogurt', 'cheese', 'cottage'];
  const eggs = ['egg'];
  const glutenSources = ['wheat', 'bread', 'barley', 'rye'];
  const nuts = ['almond', 'peanut', 'cashew', 'walnut', 'pistachio', 'hazelnut'];

  if (preferences.has('Vegan') && hasAny([...meatOrFish, ...dairy, ...eggs])) return false;
  if (preferences.has('Vegetarian') && hasAny(meatOrFish)) return false;
  if (preferences.has('Pescatarian') && hasAny(['chicken', 'beef', 'pork', 'lamb', 'turkey'])) return false;
  if (preferences.has('Dairy-free') && hasAny(dairy)) return false;
  if (preferences.has('Gluten-free') && hasAny(glutenSources)) return false;
  if (preferences.has('Nut-free') && hasAny(nuts)) return false;

  const allergyTerms = profile.allergies.toLowerCase().split(/[,;\n]/).map(item => item.trim()).filter(Boolean);
  const allergenAliases: Record<string, string[]> = {
    dairy: dairy, milk: dairy, lactose: dairy,
    egg: eggs, eggs,
    nuts, 'tree nuts': nuts, almond: ['almond'], almonds: ['almond'],
    peanut: ['peanut'], peanuts: ['peanut'],
    fish: ['fish', 'tuna', 'salmon'], tuna: ['tuna'], salmon: ['salmon'],
    soy: ['tofu', 'soy'], soya: ['tofu', 'soy'],
    gluten: glutenSources, wheat: ['wheat', 'bread'],
    chickpea: ['chickpea'], chickpeas: ['chickpea'],
    lentil: ['lentil'], lentils: ['lentil']
  };
  return !allergyTerms.some(allergen => {
    const terms = allergenAliases[allergen] || [allergen];
    return hasAny(terms);
  });
}

function Circle({ label, value, target, color }: { label: string; value: number; target: number; color: string }) {
  const progress = target > 0 ? Math.min(value / target, 1) : 0;
  const [arcProgress, setArcProgress] = useState(0);
  useEffect(() => { setArcProgress(progress); }, [progress]);
  const circumference = 2 * Math.PI * 35;
  return (
    <div className="circle-stat">
      <div className="ring" role="img" aria-label={`${label}: ${fmt(value)} of ${target ? fmt(target) : 'no'} grams`}>
        <svg viewBox="0 0 84 84" aria-hidden="true">
          <circle className="ring-track" cx="42" cy="42" r="35" />
          <circle className="ring-fill" cx="42" cy="42" r="35" stroke={color}
            strokeDasharray={circumference} strokeDashoffset={circumference * (1 - arcProgress)} />
        </svg>
        <span>{Math.round(progress * 100)}<small>%</small></span>
      </div>
      <div><b>{label}</b><p>{fmt(value)} <span>/ {target ? `${fmt(target)} g` : 'set a target'}</span></p></div>
    </div>
  );
}

const foodPhotos: Record<string, string> = {
  Apple: '/foods/photos/apple.webp',
  Banana: '/foods/photos/banana.webp',
  Orange: '/foods/photos/orange.webp',
  'White rice, cooked': '/foods/photos/white-rice.webp',
  Oats: '/foods/photos/oats.webp',
  'Chicken breast': '/foods/photos/chicken-breast.webp',
  Eggs: '/foods/photos/eggs.webp',
  'Whole milk': '/foods/photos/whole-milk.webp',
  'Plain yogurt': '/foods/photos/plain-yogurt.webp',
  'Lentils, cooked': '/foods/photos/lentils.webp',
  Potato: '/foods/photos/potato.webp',
  'Whole wheat bread': '/foods/photos/whole-wheat-bread.webp',
  Salmon: '/foods/photos/salmon.webp',
  Almonds: '/foods/photos/almonds.webp',
  Tomato: '/foods/photos/tomato.webp',
  Broccoli: '/foods/photos/broccoli.webp',
  'Chickpeas, cooked': '/foods/photos/chickpeas-cooked.jpg',
  'Black beans, cooked': '/foods/photos/black-beans-cooked.jpg',
  Avocado: '/foods/photos/avocado.jpg',
  Carrot: '/foods/photos/carrot.jpg',
  Spinach: '/foods/photos/spinach.jpg',
  'Tofu, firm': '/foods/photos/tofu-firm.jpg',
  'Quinoa, cooked': '/foods/photos/quinoa-cooked.jpg',
  'Sweet potato, baked': '/foods/photos/sweet-potato-baked.jpg',
  Blueberries: '/foods/photos/blueberries.jpg',
  'Tuna, canned in water': '/foods/photos/tuna-canned-in-water.jpg',
  'Cottage cheese, 2%': '/foods/photos/cottage-cheese-2.jpg',
  'Olive oil': '/foods/photos/olive-oil.jpg',
  Cucumber: '/foods/photos/cucumber.jpg',
  'Brown rice, cooked': '/foods/photos/brown-rice-cooked.jpg'
};

/**
 * Unmapped photo file names are derived from the item name: "Tofu, firm" -> tofu-firm.webp.
 * The explicit map above also supports locally bundled JPG photos.
 * Food photos live in  frontend/public/foods/photos/  and finished-meal photos in
 * frontend/public/foods/meals/.  Add a file with the right name and it is picked up
 * automatically (no code change). See frontend/public/foods/PHOTOS.md for the full list.
 */
const slugify = (text: string) => text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const foodPhotoPathFor = (name: string) => `/foods/photos/${slugify(name)}.webp`;
const mealPhotoPathFor = (name: string) => `/foods/meals/${slugify(name)}.webp`;
/** Image files that failed to load once. Remembered so each missing file is requested only once per visit. */
const missingPhotos = new Set<string>();

function FoodArtwork({ food, className = '' }: { food: Food; className?: string }) {
  const category = food.category?.toLowerCase() || 'other';
  const art = category.includes('fruit') ? 'fruit'
    : category.includes('grain') ? 'grains'
      : category.includes('protein') ? 'protein'
        : category.includes('dairy') ? 'dairy'
          : category.includes('legume') ? 'legumes'
            : category.includes('nut') ? 'nuts'
              : category.includes('vegetable') ? 'vegetables' : 'other';
  const photo = foodPhotos[food.name] || foodPhotoPathFor(food.name);
  const [, forceRender] = useState(0);
  if (missingPhotos.has(photo)) {
    return (
      <div className={`food-art-illustration ${art} ${className}`.trim()} role="img" aria-label={`${food.name} illustration`}>
        <span className="food-art-orbit food-art-orbit-one" />
        <span className="food-art-orbit food-art-orbit-two" />
        <span className="food-art-icon" aria-hidden="true"><Utensils size={28} /></span>
        <span className="food-art-name">{food.name}</span>
        <span className="food-art-category">Local illustration · {food.category || 'food'}</span>
      </div>
    );
  }
  return (
    <img
      className={`food-art ${className}`}
      src={photo}
      alt={`${food.name} food photograph`}
      loading="lazy"
      decoding="async"
      onError={() => { missingPhotos.add(photo); forceRender(count => count + 1); }}
    />
  );
}

/**
 * Photo of the finished meal (frontend/public/foods/meals/<meal-name>.webp).
 * When a finished-dish photo is missing, the preview uses the recipe's actual
 * ingredients and their matching food photos or named local illustrations.
 */
function MealArtwork({ recipe, catalog, fallback = 'ingredients', className = '' }: { recipe: BudgetMeal; catalog: Food[]; fallback?: 'ingredients' | 'none'; className?: string }) {
  const dishPhoto = mealPhotoPathFor(recipe.name);
  const [, forceRender] = useState(0);

  if (!missingPhotos.has(dishPhoto)) {
    return (
      <div className={`meal-artwork meal-artwork-dish ${className}`.trim()}>
        <img
          src={dishPhoto}
          alt={`Photograph of ${recipe.name}`}
          decoding="async"
          onError={() => { missingPhotos.add(dishPhoto); forceRender(count => count + 1); }}
        />
      </div>
    );
  }
  if (fallback === 'none') return null;

  const ingredients = recipe.ingredients
    .map(item => catalog.find(food => food.name === item.name))
    .filter((food): food is Food => Boolean(food))
    .slice(0, 3);
  return (
    <div className="meal-artwork meal-artwork-photos" role="img" aria-label={`${recipe.name} ingredient photos`}>
      {ingredients.map((food, index) => (
        <span className={`meal-photo-tile meal-photo-tile-${index + 1}`} key={`${recipe.name}-${food.name}`}>
          <FoodArtwork food={food} className="food-art-compact" />
        </span>
      ))}
      <span className="meal-artwork-caption">Ingredient preview</span>
    </div>
  );
}

function App() {
  const [page, setPage] = useState<Page>(() => readStorage('nuri-landing-seen', false) ? 'Overview' : 'Welcome');
  const [dark, setDark] = useState(() => {
    const savedTheme = readStorage<unknown>('nuri-theme', 'light');
    return savedTheme === 'dark' || savedTheme === true;
  });
  const [profile, setProfile] = useState<Profile>(loadProfile);
  const [entries, setEntries] = useState<Entry[]>(loadEntries);
  const [budgetForm, setBudgetForm] = useState<BudgetSettings>(loadBudget);
  const [demoAccount, setDemoAccount] = useState<DemoAccount | null>(loadDemoAccount);
  const [demoSignedIn, setDemoSignedIn] = useState(loadDemoSession);
  const [signupForm, setSignupForm] = useState<SignupForm>(() => ({ ...blankSignup }));
  const [signupStep, setSignupStep] = useState(0);
  const [signInEmail, setSignInEmail] = useState('');
  const [authError, setAuthError] = useState('');
  const [budgetError, setBudgetError] = useState('');
  const [budgetSaved, setBudgetSaved] = useState(false);
  const [foods, setFoods] = useState<Food[]>([]);
  const [foodsLoading, setFoodsLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [detailFood, setDetailFood] = useState<Food | null>(null);
  const [selectedBudgetMeal, setSelectedBudgetMeal] = useState<BudgetMeal | null>(null);
  const [grams, setGrams] = useState(100);
  const [meal, setMeal] = useState('Breakfast');
  const [selectedDate, setSelectedDate] = useState(localDate());
  const [addOpen, setAddOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [notice, setNotice] = useState('');
  const [profileError, setProfileError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const today = localDate();
  const isCompleteProfile = profile.age >= 13 && profile.age <= 100 &&
    profile.weight >= 25 && profile.weight <= 300 && profile.height >= 100 && profile.height <= 230;
  const todaysEntries = entries.filter(entry => entry.date === selectedDate);
  const totals = useMemo(() => todaysEntries.reduce((sum, entry) => {
    const item = nutrition(entry.food, entry.grams);
    return {
      calories: sum.calories + item.calories, protein: sum.protein + item.protein,
      carbs: sum.carbs + item.carbs, fat: sum.fat + item.fat,
      sugar: sum.sugar + item.sugar, fiber: sum.fiber + item.fiber
    };
  }, { ...emptyTotals }), [todaysEntries]);

  const targets = useMemo(() => {
    if (!isCompleteProfile) return { calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0 };
    const weight = Number(profile.weight);
    const base = 10 * weight + 6.25 * Number(profile.height) - 5 * Number(profile.age) +
      (profile.sex === 'male' ? 5 : -161);
    const activity = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 }[profile.activity] || 1.55;
    const calories = Math.round(base * activity *
      (profile.goal === 'lose' ? 0.85 : profile.goal === 'gain' ? 1.1 : 1));
    return {
      calories,
      protein: Math.round(weight * (profile.goal === 'gain' ? 1.8 : 1.6)),
      carbs: Math.round(calories * 0.45 / 4),
      fat: Math.round(calories * 0.3 / 9),
      sugar: Math.round(calories * 0.1 / 4)
    };
  }, [profile, isCompleteProfile]);

  const filteredFoods = useMemo(() => foods.filter(food =>
    `${food.name} ${food.category}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [foods, query]);
  const availableBudgetMeals = useMemo(() =>
    budgetMeals.filter(recipe => recipe.ingredients.every(ingredient => foods.some(food => food.name === ingredient.name)) &&
      recipeMatchesFoodPreferences(recipe, profile)),
  [foods, profile.dietaryPreferences, profile.allergies]);
  const mealRecommendations = useMemo(() => budgetMeals.flatMap(recipe => {
    if (!recipeMatchesFoodPreferences(recipe, profile)) return [];
    const values = recipeNutrition(recipe, foods);
    if (!values) return [];
    const categories: string[] = [];
    if (values.protein >= 20) categories.push('Higher protein');
    if (values.calories <= 350) categories.push('Lower calorie');
    if (values.protein >= 15 && values.carbs >= 30 && values.fat <= 25) categories.push('Balanced macros');
    return categories.map(category => ({ recipe, category, values }));
  }), [foods, profile.dietaryPreferences, profile.allergies]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (!saveStorage('nuri-theme', dark ? 'dark' : 'light')) setNotice('Your browser could not save the theme preference.');
  }, [dark]);

  useEffect(() => {
    if (!saveStorage('nuri-profile', profile)) setNotice('Your browser could not save profile changes.');
  }, [profile]);

  useEffect(() => {
    if (!saveStorage('nuri-meals', entries)) setNotice('Your browser could not save meal changes.');
  }, [entries]);

  useEffect(() => {
    let active = true;
    setFoodsLoading(true);
    setApiError('');
    fetch(`${API}/foods`)
      .then(response => {
        if (!response.ok) throw new Error(`Food library could not be loaded (HTTP ${response.status}).`);
        return response.json() as Promise<unknown>;
      })
      .then(data => {
        if (!Array.isArray(data) || !data.every(isFood)) throw new Error('The food service returned an unexpected response.');
        if (active) setFoods(data);
      })
      .catch(error => {
        if (active) setApiError(error instanceof Error ? error.message : 'Food library could not be loaded.');
      })
      .finally(() => {
        if (active) setFoodsLoading(false);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!addOpen && !selectedBudgetMeal) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAddOpen(false);
        setSelectedBudgetMeal(null);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [addOpen, selectedBudgetMeal]);

  function navigate(next: Page) {
    setPage(next);
    setMobileOpen(false);
    if (next === 'Overview' || next === 'Food library') setSelectedDate(today);
    if (next === 'Overview') saveStorage('nuri-landing-seen', true);
  }

  function openFood(food: Food) {
    setDetailFood(food);
    setPage('Food details');
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }

  function addFood(food: Food, amount: number, destination: string) {
    if (!Number.isFinite(amount) || amount <= 0 || amount > 2000) {
      setNotice('Enter a serving size between 1 and 2,000 grams.');
      return;
    }
    setEntries(current => [{
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      food, grams: amount, meal: destination, date: selectedDate
    }, ...current]);
    setNotice(`${food.name} added to ${destination.toLowerCase()}.`);
    setSelectedFood(null);
    setAddOpen(false);
  }

  function removeEntry(id: string) {
    setEntries(current => current.filter(entry => entry.id !== id));
  }

  function saveProfile() {
    if (profile.age < 13 || profile.age > 100) {
      setProfileError('Enter an age between 13 and 100.');
      return;
    }
    if (profile.weight < 25 || profile.weight > 300) {
      setProfileError('Enter a weight between 25 and 300 kg.');
      return;
    }
    if (profile.height < 100 || profile.height > 230) {
      setProfileError('Enter a height between 100 and 230 cm.');
      return;
    }
    setProfileError('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  }

  function startSignup() {
    setSignupStep(0);
    setSignupForm({
      ...blankSignup,
      name: profile.name,
      email: demoAccount?.email || '',
      country: profile.country,
      goal: profile.goal,
      sex: profile.sex,
      age: profile.age ? String(profile.age) : '',
      weight: profile.weight ? String(profile.weight) : '',
      height: profile.height ? String(profile.height) : '',
      activity: profile.activity,
      dietaryPreferences: [...profile.dietaryPreferences],
      allergies: profile.allergies
    });
    setAuthError('');
    navigate('Create account');
  }

  function toggleSignupPreference(preference: string) {
    setSignupForm(current => ({
      ...current,
      dietaryPreferences: current.dietaryPreferences.includes(preference)
        ? current.dietaryPreferences.filter(item => item !== preference)
        : [...current.dietaryPreferences, preference]
    }));
  }

  function toggleProfilePreference(preference: string) {
    setProfile(current => ({
      ...current,
      dietaryPreferences: current.dietaryPreferences.includes(preference)
        ? current.dietaryPreferences.filter(item => item !== preference)
        : [...current.dietaryPreferences, preference]
    }));
  }

  function continueSignup() {
    const age = Number(signupForm.age);
    if (signupStep === 0 && (!signupForm.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupForm.email.trim()) ||
      age < 13 || age > 100 || !countries.some(item => item.country === signupForm.country))) {
      setAuthError('Enter your name, a valid email, an age from 13 to 100, and a country.');
      return;
    }
    if (signupStep === 1 && (Number(signupForm.weight) < 25 || Number(signupForm.weight) > 300 ||
      Number(signupForm.height) < 100 || Number(signupForm.height) > 230)) {
      setAuthError('Enter a weight from 25 to 300 kg and a height from 100 to 230 cm.');
      return;
    }
    setAuthError('');
    setSignupStep(current => Math.min(current + 1, 2));
  }

  function createDemoAccount(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = signupForm.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthError('Enter a valid email address.');
      return;
    }
    if (demoAccount && email !== demoAccount.email.toLowerCase()) {
      setAuthError('This browser already has a demo profile. Sign in with its saved email before continuing.');
      return;
    }
    if (Number(signupForm.age) < 13 || Number(signupForm.age) > 100 ||
      Number(signupForm.weight) < 25 || Number(signupForm.weight) > 300 ||
      Number(signupForm.height) < 100 || Number(signupForm.height) > 230) {
      setAuthError('Check that age, weight, and height are within the displayed ranges.');
      return;
    }
    if (!signupForm.name.trim() || !countries.some(item => item.country === signupForm.country)) {
      setAuthError('Enter your name and choose a supported country.');
      return;
    }
    const account: DemoAccount = {
      email,
      name: signupForm.name.trim(),
      createdAt: new Date().toISOString()
    };
    const nextProfile: Profile = {
      ...profile,
      name: account.name,
      country: signupForm.country,
      age: Number(signupForm.age),
      weight: Number(signupForm.weight),
      height: Number(signupForm.height),
      activity: signupForm.activity,
      goal: signupForm.goal,
      sex: signupForm.sex,
      dietaryPreferences: [...signupForm.dietaryPreferences],
      allergies: signupForm.allergies.trim()
    };
    if (!saveStorage('nuri-demo-account', account) ||
      !saveStorage('nuri-demo-signed-in', true) ||
      !saveStorage('nuri-profile', nextProfile)) {
      setAuthError('This browser could not save your demo profile. Check local storage space and try again.');
      return;
    }
    setDemoAccount(account);
    setDemoSignedIn(true);
    setProfile(nextProfile);
    setAuthError('');
    navigate('Overview');
  }

  function signInDemo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = signInEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthError('Enter a valid email address.');
      return;
    }
    if (!demoAccount || email !== demoAccount.email.toLowerCase()) {
      setAuthError('No local demo profile matches that email. Create a demo profile on this device first.');
      return;
    }
    if (!saveStorage('nuri-demo-signed-in', true)) {
      setAuthError('This browser could not save the demo sign-in state.');
      return;
    }
    setDemoSignedIn(true);
    setAuthError('');
    navigate('Overview');
  }

  function signOutDemo() {
    try {
      localStorage.removeItem('nuri-demo-signed-in');
    } catch {
      setNotice('Could not clear the local demo sign-in state.');
      return;
    }
    setDemoSignedIn(false);
    navigate('Welcome');
  }

  function saveBudget(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!Number.isFinite(budgetForm.amount) || budgetForm.amount <= 0 ||
      !budgetForm.country.trim() || !currencies.includes(budgetForm.currency)) {
      setBudgetError('Enter a positive budget, country, and supported currency.');
      return;
    }
    if (!saveStorage('nuri-budget', budgetForm)) {
      setBudgetError('Your browser could not save budget preferences.');
      return;
    }
    setBudgetError('');
    setBudgetSaved(true);
    window.setTimeout(() => setBudgetSaved(false), 2500);
  }

  function changeDate(offset: number) {
    const next = parseDate(selectedDate);
    next.setDate(next.getDate() + offset);
    if (localDate(next) <= today) setSelectedDate(localDate(next));
  }

  const nav = [
    { name: 'Overview' as Page, icon: Activity },
    { name: 'Food library' as Page, icon: Apple },
    { name: 'Meal log' as Page, icon: Utensils },
    { name: 'Budget' as Page, icon: Wallet },
    { name: 'Profile settings' as Page, icon: UserRound }
  ];

  return (
    <div className={`app-shell ${sidebarHidden ? 'sidebar-hidden' : ''}`}>
      <aside className={`sidebar ${mobileOpen ? 'shown' : ''}`}>
        <div className="brand">
          <button className="sidebar-collapse icon-btn" aria-label="Collapse sidebar" title="Collapse sidebar"
            onClick={() => setSidebarHidden(true)}><Menu size={18} /></button>
          <button className="brand-home" onClick={() => navigate('Welcome')} aria-label="NuriHub home">
            <span className="brand-mark"><Leaf size={19} /></span>
            <span>Nuri<span>Hub</span><small>Nutrition, made clear</small></span>
          </button>
          <button className="close-mobile icon-btn" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X size={18} /></button>
        </div>
        <div className="nav-label">YOUR SPACE</div>
        <nav aria-label="Main navigation">
          {nav.map(({ name, icon: Icon }) => (
            <button key={name} className={`nav-item ${page === name || (page === 'Food details' && name === 'Food library') ? 'active' : ''}`}
              onClick={() => navigate(name)}>
              <Icon size={18} />{name}
              {name === 'Food library' && <span className="nav-count">{foodsLoading ? '…' : foods.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="tip-card">
            <span className="tip-icon"><Leaf size={16} /></span>
            <b>Small steps add up</b>
            <p>Build healthy habits one meal at a time.</p>
            <button onClick={() => navigate('Food library')}>Explore foods <ArrowRight size={14} /></button>
          </div>
          <div className="user-mini">
            <div className="avatar">{profile.name ? profile.name[0].toUpperCase() : 'N'}</div>
            <div><b>{profile.name || (demoSignedIn && demoAccount ? demoAccount.name : 'Your profile')}</b><small>{demoSignedIn ? 'Local demo profile' : isCompleteProfile ? 'Saved on this device' : 'Set up your profile'}</small></div>
          </div>
          {demoSignedIn
            ? <button className="nav-item signout-nav" onClick={signOutDemo}><LogOut size={17} /> Sign out</button>
            : <button className="nav-item signout-nav" onClick={() => navigate('Sign in')}><LogIn size={17} /> Demo sign in</button>}
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={19} /></button>
          {sidebarHidden && <button className="icon-btn sidebar-restore" aria-label="Expand sidebar" title="Expand sidebar"
            aria-expanded="false" onClick={() => setSidebarHidden(false)}><Menu size={19} /></button>}
          <div className="crumb"><span>NuriHub</span><span>/</span><b>{page}</b></div>
          <div className="top-actions">
            <button className="icon-btn" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setDark(value => !value)}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {demoSignedIn
              ? <button className="auth-top-action" onClick={signOutDemo}><LogOut size={15} /> Sign out</button>
              : <button className="auth-top-action" onClick={() => navigate('Sign in')}><LogIn size={15} /> Sign in</button>}
            <button className="top-avatar" aria-label="Open profile settings" title="Profile settings"
              onClick={() => navigate('Profile settings')}>{profile.name ? profile.name[0].toUpperCase() : 'N'}</button>
          </div>
        </header>

        {page === 'Welcome' && (
          <section className="landing content">
            <div className="landing-copy">
              <div className="eyebrow"><span className="live-dot" /> A CALMER WAY TO UNDERSTAND FOOD</div>
              <h1>Make room for <em>well-informed</em> everyday choices.</h1>
              <p className="subtitle">NuriHub brings food nutrition, simple meal tracking, and personal estimates together in one personal, offline-friendly space.</p>
              <div className="landing-actions">
                <button className="primary-btn" onClick={() => navigate('Overview')}>Open your dashboard <ArrowRight size={16} /></button>
                <button className="quiet-btn" onClick={() => navigate('Food library')}>Browse foods <ArrowDown size={15} /></button>
                <button className="quiet-btn" onClick={() => navigate('Sign in')}><LogIn size={15} /> Sign in</button>
                <button className="quiet-btn" onClick={startSignup}><UserPlus size={15} /> Create a demo profile</button>
              </div>
              <div className="landing-note"><Check size={15} /> Your profile and food log stay in this browser</div>
            </div>
            <div className="landing-art" aria-label="Illustration of colorful foods">
              <div className="art-sun" />
              <div className="art-circle"><FoodArtwork food={{ id: 0, name: 'Fresh foods', category: 'Fruit', caloriesPer100g: 0, proteinPer100g: 0, carbsPer100g: 0, fatPer100g: 0 }} /></div>
              <div className="art-label art-label-top"><span className="art-label-icon"><Leaf size={15} /></span><span><b>Food facts</b><small>Per 100 grams</small></span></div>
              <div className="art-label art-label-bottom"><span className="art-label-icon"><Activity size={15} /></span><span><b>Your daily view</b><small>Based on your own log</small></span></div>
              <span className="art-stem art-stem-one" /><span className="art-stem art-stem-two" />
            </div>
            <div className="feature-strip">
              <article><span><BookOpen size={19} /></span><h2>Explore foods</h2><p>Browse a local catalog with clear nutrition values.</p></article>
              <article><span><Utensils size={19} /></span><h2>Track your meals</h2><p>Log portions and see your daily totals update.</p></article>
              <article><span><Activity size={19} /></span><h2>Understand your targets</h2><p>See transparent estimates from the details you choose to enter.</p></article>
            </div>
            <p className="landing-disclaimer">Nutrition estimates and sample food values are educational, not medical advice.</p>
          </section>
        )}

        {page === 'Sign in' && (
          <section className="auth-page content">
            <div className="auth-illustration">
              <span className="auth-illustration-icon"><Leaf size={26} /></span>
              <div className="section-kicker">WELCOME BACK</div>
              <h1>Your personal nutrition space.</h1>
              <p>Continue your local demo profile to see saved meals, targets, and budget preferences.</p>
              <div className="auth-local-note"><Globe2 size={16} /><span>Stored on this browser. No server account or password.</span></div>
            </div>
            <form className="auth-card" onSubmit={signInDemo}>
              <div className="section-kicker">LOCAL DEMO ACCESS</div>
              <h2>Sign in</h2>
              <p className="auth-intro">Use the email address saved when you created your demo profile on this device.</p>
              <label className="field-label">Email address
                <input type="email" autoComplete="email" value={signInEmail} required
                  onChange={event => { setSignInEmail(event.target.value); setAuthError(''); }}
                  placeholder="you@example.com" />
              </label>
              {authError && <p className="form-error" role="alert">{authError}</p>}
              <button className="primary-btn auth-submit" type="submit"><LogIn size={16} /> Continue to NuriHub</button>
              <p className="auth-switch">New to NuriHub? <button type="button" onClick={startSignup}>Create a local demo profile</button></p>
              <p className="auth-disclaimer">Demo only: this email-based flow is not authentication. There is no password, account server, or security protection.</p>
            </form>
          </section>
        )}

        {page === 'Create account' && (
          <section className="auth-signup content">
            <button className="back-link" onClick={() => navigate('Welcome')}><ArrowLeft size={16} /> Back to welcome</button>
            <div className="signup-heading">
              <span className="auth-illustration-icon"><UserPlus size={23} /></span>
              <div><div className="section-kicker">A PERSONAL START</div><h1>Create your demo profile</h1><p className="subtitle">Your details stay in this browser and help personalize the dashboard and budget guide.</p></div>
            </div>
            <form className="card signup-form" onSubmit={createDemoAccount}>
              <div className="signup-progress" role="group" aria-label="Profile setup progress">
                {['Basics', 'Measurements', 'Preferences'].map((step, index) => (
                  <span key={step} className={index === signupStep ? 'current' : index < signupStep ? 'complete' : ''}>
                    <i>{index < signupStep ? <Check size={12} /> : index + 1}</i>{step}
                  </span>
                ))}
              </div>
              <div key={signupStep} className="signup-step" aria-live="polite">
                <div className="signup-section-heading"><UserRound size={17} /><div><b>{['Your basics', 'Your measurements', 'Your preferences'][signupStep]}</b><span>{['Name, age, and country', 'Used for optional nutrition estimates', 'Set your goal, food preferences, and ingredients to avoid'][signupStep]}</span></div></div>
                <div className="signup-grid">
                  {signupStep === 0 && <>
                    <label className="field-label">Name
                      <input value={signupForm.name} maxLength={80} required autoComplete="name" placeholder="Your name"
                        onChange={event => setSignupForm({ ...signupForm, name: event.target.value })} />
                    </label>
                    <label className="field-label">Email address
                      <input type="email" value={signupForm.email} required autoComplete="email" placeholder="you@example.com"
                        onChange={event => setSignupForm({ ...signupForm, email: event.target.value })} />
                    </label>
                    <label className="field-label">Age
                      <span className="unit-input"><input type="number" min="13" max="100" required value={signupForm.age} placeholder="22"
                        onChange={event => setSignupForm({ ...signupForm, age: event.target.value })} /><span>years</span></span>
                    </label>
                    <label className="field-label">Country
                      <select value={signupForm.country} onChange={event => setSignupForm({ ...signupForm, country: event.target.value })}>
                        {countries.map(item => <option key={item.country} value={item.country}>{item.country}</option>)}
                      </select>
                    </label>
                  </>}
                  {signupStep === 1 && <>
                    <label className="field-label">Weight
                      <span className="unit-input"><input type="number" min="25" max="300" step="0.1" required value={signupForm.weight} placeholder="65"
                        onChange={event => setSignupForm({ ...signupForm, weight: event.target.value })} /><span>kg</span></span>
                    </label>
                    <label className="field-label">Height
                      <span className="unit-input"><input type="number" min="100" max="230" required value={signupForm.height} placeholder="170"
                        onChange={event => setSignupForm({ ...signupForm, height: event.target.value })} /><span>cm</span></span>
                    </label>
                  </>}
                  {signupStep === 2 && <>
                    <label className="field-label">Goal
                      <select value={signupForm.goal} onChange={event => setSignupForm({ ...signupForm, goal: event.target.value })}>
                        <option value="maintain">Maintain weight</option><option value="lose">Gradual weight loss</option><option value="gain">Gradual weight gain</option>
                      </select>
                    </label>
                    <label className="field-label">Sex used for estimate
                      <select value={signupForm.sex} onChange={event => setSignupForm({ ...signupForm, sex: event.target.value })}>
                        <option value="female">Female</option><option value="male">Male</option>
                      </select>
                    </label>
                    <label className="field-label">Activity level
                      <select value={signupForm.activity} onChange={event => setSignupForm({ ...signupForm, activity: event.target.value })}>
                        <option value="sedentary">Mostly sitting</option><option value="light">Light activity</option>
                        <option value="moderate">Moderate activity</option><option value="active">Very active</option>
                      </select>
                    </label>
                    <div className="signup-preferences full-span">
                      <div className="preference-heading"><b>Food preferences</b><span>Choose any that apply. Leave empty for no restrictions.</span></div>
                      <div className="preference-chips">
                        {dietaryPreferenceOptions.map(preference => (
                          <button key={preference} type="button" className={`preference-chip ${signupForm.dietaryPreferences.includes(preference) ? 'selected' : ''}`}
                            aria-pressed={signupForm.dietaryPreferences.includes(preference)} onClick={() => toggleSignupPreference(preference)}>{preference}</button>
                        ))}
                      </div>
                    </div>
                    <label className="field-label full-span">Allergies or ingredients to avoid
                      <input value={signupForm.allergies} maxLength={160} placeholder="e.g. peanuts, milk, soy"
                        onChange={event => setSignupForm({ ...signupForm, allergies: event.target.value })} />
                      <span className="field-hint">Separate items with commas. This basic filter cannot guarantee allergy safety. Always check labels and cross-contact.</span>
                    </label>
                  </>}
                </div>
              </div>
              {authError && <p className="form-error" role="alert">{authError}</p>}
              <div className="signup-actions">
                {signupStep > 0 && <button type="button" className="quiet-btn" onClick={() => { setSignupStep(step => step - 1); setAuthError(''); }}><ArrowLeft size={15} /> Back</button>}
                {signupStep < 2
                  ? <button type="button" className="primary-btn" onClick={continueSignup}>Continue <ArrowRight size={15} /></button>
                  : <button className="primary-btn" type="submit"><Check size={16} /> Save local demo profile</button>}
                {signupStep === 0 && <button type="button" className="quiet-btn" onClick={() => navigate('Sign in')}>Already have a profile? Sign in</button>}
              </div>
              <p className="auth-disclaimer">Demo profile only: saved in local browser storage, with no server account, password, or security protection. Do not enter sensitive personal information.</p>
            </form>
          </section>
        )}

        {page === 'Overview' && (
          <section className="content">
            <div className="welcome-row">
              <div>
                <div className="eyebrow"><span className="live-dot" /> YOUR DAILY SNAPSHOT</div>
                <h1>{profile.name ? `Good day, ${profile.name.trim().split(/\s+/)[0]}` : 'A clearer view of your day'}</h1>
                <p className="subtitle">A little more awareness can make every meal count.</p>
              </div>
              <div className="date-pill"><span className="date-icon"><Clock3 size={17} /></span><div><small>TODAY</small><b>{friendlyDate(today)}</b></div></div>
            </div>

            {apiError && <div className="alert" role="alert"><CircleHelp size={18} /><span>{apiError} Check that NuriHub is running on this computer.</span><button onClick={() => window.location.reload()}>Retry</button></div>}
            {!isCompleteProfile && <div className="profile-prompt"><span><UserRound size={17} /></span><div><b>Set up your profile for personal targets</b><p>Age, height, and weight are stored only in this browser.</p></div><button onClick={() => navigate('Profile settings')}>Complete profile <ArrowRight size={15} /></button></div>}

            <div className="dashboard-grid">
              <section className="card calorie-card">
                <div className="card-heading"><div><div className="section-kicker">ENERGY INTAKE</div><h2>Calories</h2></div><span className="card-icon peach"><Flame size={18} /></span></div>
                <div className="calorie-main"><div><strong>{fmt(totals.calories)}</strong><span>kcal consumed</span></div><div className="calorie-target">of <b>{targets.calories ? fmt(targets.calories) : '—'}</b><br />{targets.calories ? 'daily target' : 'complete your profile'}</div></div>
                <div className="progress-track"><div style={{ width: `${targets.calories ? Math.min(100, totals.calories / targets.calories * 100) : 0}%` }} /></div>
                <div className="progress-label"><span><i />{targets.calories ? `${fmt(Math.max(0, targets.calories - totals.calories))} kcal remaining` : 'Your target will appear here'}</span><b>{targets.calories ? Math.min(100, Math.round(totals.calories / targets.calories * 100)) : 0}%</b></div>
                <div className="calorie-footer"><span><ArrowDown size={14} /> Based on your profile</span><button onClick={() => navigate('Profile settings')}>Edit target <ArrowRight size={14} /></button></div>
              </section>
              <section className="card macro-card">
                <div className="card-heading"><div><div className="section-kicker">NUTRIENT BREAKDOWN</div><h2>Daily nutrients</h2></div><button className="text-action" onClick={() => navigate('Profile settings')}>Targets <ArrowRight size={14} /></button></div>
                <div className="macro-grid">
                  <Circle label="Protein" value={totals.protein} target={targets.protein} color="var(--nutrient-protein)" />
                  <Circle label="Carbohydrates" value={totals.carbs} target={targets.carbs} color="var(--nutrient-carbs)" />
                  <Circle label="Fat" value={totals.fat} target={targets.fat} color="var(--nutrient-fat)" />
                  <Circle label="Sugar" value={totals.sugar} target={targets.sugar} color="var(--nutrient-sugar)" />
                </div>
                <div className="macro-note"><span className="note-check"><Check size={11} /></span><span>Targets are estimates based on the profile you provide.</span><button aria-label="About nutrient targets" onClick={() => setNotice('Nutrition targets are educational estimates, not medical advice.')}><CircleHelp size={15} /></button></div>
              </section>
            </div>

            <div className="section-row"><div><div className="section-kicker">YOUR FOOD LOG</div><h2 className="section-title">Today's meals <span className="entry-count">{todaysEntries.length} {todaysEntries.length === 1 ? 'entry' : 'entries'}</span></h2></div><button className="primary-btn" onClick={() => { setSelectedFood(null); setAddOpen(true); }}><Plus size={17} /> Add food</button></div>
            <MealRows entries={todaysEntries} onAdd={mealName => { setMeal(mealName); setSelectedFood(null); setAddOpen(true); }} onRemove={removeEntry} />

            <section className="recommendations-section">
              <div className="section-row"><div><div className="section-kicker">MEAL IDEAS FROM THE FOOD LIBRARY</div><h2 className="section-title">Try a meal idea</h2></div><button className="text-action" onClick={() => navigate('Budget')}>Budget guide <ArrowRight size={14} /></button></div>
              {foodsLoading
                ? <div className="state-box compact-state" role="status"><span className="loader" /><h2>Preparing meal ideas</h2><p>Calculating portions from the local food catalog.</p></div>
                : apiError
                  ? <div className="state-box compact-state error-state" role="alert"><CircleHelp size={24} /><h2>Meal ideas unavailable</h2><p>Refresh the food catalog to calculate meal nutrition.</p><button className="secondary-btn" onClick={() => window.location.reload()}>Try again</button></div>
                  : foods.length === 0 || mealRecommendations.length === 0
                    ? <div className="state-box compact-state"><BookOpen size={24} /><h2>No meal ideas match your preferences</h2><p>Try changing your dietary preferences or ingredients to avoid in Profile settings. The food library is still available.</p><button className="secondary-btn" onClick={() => navigate('Profile settings')}>Adjust preferences</button></div>
                    : <div className="recommendation-groups">{['Higher protein', 'Lower calorie', 'Balanced macros'].map(category => {
                      const recipes = mealRecommendations.filter(item => item.category === category);
                      return <section className="recommendation-group" key={category}>
                        <div className="recommendation-group-heading"><h3>{category}</h3><span>{category === 'Higher protein' ? 'At least 20 g protein per serving' : category === 'Lower calorie' ? 'Up to 350 kcal per serving' : 'Protein, carbohydrates, and fat from catalog values'}</span></div>
                        {recipes.length
                          ? <div className="recommendation-cards">{recipes.map(({ recipe, values }) => (
                            <button className="card recommendation-card" key={`${category}-${recipe.name}`} onClick={() => setSelectedBudgetMeal(recipe)}>
                              <MealArtwork recipe={recipe} catalog={foods} />
                              <span className="recommendation-card-top"><span><Utensils size={16} /></span><small>{recipe.prepTimeMinutes} min · {recipe.difficulty.toLowerCase()}</small></span>
                              <b>{recipe.name}</b>
                              <span className="recommendation-nutrition">{fmt(values.calories)} kcal · {values.protein.toFixed(1)} g protein · {values.carbs.toFixed(1)} g carbs</span>
                              <span className="recommendation-more">Ingredients & preparation <ArrowRight size={13} /></span>
                            </button>
                          ))}</div>
                          : <p className="recommendation-empty">No curated meal currently meets this category's guide.</p>}
                      </section>;
                    })}</div>}
              <p className="recommendation-note">These simple meal groupings use calculated portions of the foods shown in your local catalog. They are not health or treatment advice.</p>
            </section>

            <div className="bottom-grid">
              <section className="card insight-card"><div className="insight-art"><Leaf size={31} /></div><div><div className="section-kicker">A GENTLE REMINDER</div><h3>Progress over perfection.</h3><p>Your log is here to help you learn, not judge. Nutrition needs vary from person to person.</p></div></section>
              <button className="browse-card" onClick={() => navigate('Food library')}><span className="browse-icon"><BookOpen size={20} /></span><span><small>CURIOUS ABOUT A FOOD?</small><b>Explore the food library</b><em>Browse nutrition facts per 100g</em></span><ArrowRight size={18} /></button>
            </div>
          </section>
        )}

        {page === 'Food library' && (
          <section className="content">
            <div className="eyebrow"><span className="live-dot" /> NUTRITION REFERENCE</div>
            <h1 className="page-title">Food library</h1>
            <p className="subtitle">Explore everyday foods and their approximate nutrition per 100 grams.</p>
            <div className="library-toolbar"><label className="searchbox"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search foods or categories..." aria-label="Search foods" /><kbd>⌘ K</kbd></label><span className="result-count">{foodsLoading ? 'Loading foods…' : `${filteredFoods.length} foods`}</span></div>
            {foodsLoading ? <div className="state-box" role="status"><span className="loader" /><h2>Loading the food library</h2><p>Getting the local catalog ready.</p></div>
              : apiError ? <div className="state-box error-state" role="alert"><CircleHelp size={28} /><h2>Food library unavailable</h2><p>{apiError} Your saved meals remain available on this device.</p><button className="secondary-btn" onClick={() => window.location.reload()}>Try again</button></div>
                : filteredFoods.length === 0 ? <div className="state-box"><Search size={26} /><h2>{foods.length ? 'No foods match that search' : 'No foods in the library yet'}</h2><p>{foods.length ? 'Try another food or category.' : 'The local food catalog has not been seeded yet.'}</p>{query && <button className="secondary-btn" onClick={() => setQuery('')}>Clear search</button>}</div>
                  : <div className="food-grid">{filteredFoods.map(food => <FoodCard key={food.id} food={food} onOpen={() => openFood(food)} onAdd={() => { setSelectedFood(food); setAddOpen(true); }} />)}</div>}
          </section>
        )}

        {page === 'Food details' && detailFood && (
          <section className="content details-content">
            <button className="back-link" onClick={() => navigate('Food library')}><ArrowLeft size={16} /> Back to food library</button>
            <div className="food-detail-card card">
              <div className="detail-art"><FoodArtwork food={detailFood} /></div>
              <div className="detail-copy">
                <div className="eyebrow"><span className="category-tag">{detailFood.category || 'Food'}</span> NUTRITION PER 100G</div>
                <h1>{detailFood.name}</h1>
                <p className="subtitle">{detailFood.description || 'Nutrition information is approximate and provided for general reference.'}</p>
                <div className="detail-nutrients">
                  <div><span>Energy</span><b>{fmt(detailFood.caloriesPer100g)} <small>kcal</small></b></div>
                  <div className="nutrient-protein"><span>Protein</span><b>{detailFood.proteinPer100g} <small>g</small></b></div>
                  <div className="nutrient-carbs"><span>Carbohydrates</span><b>{detailFood.carbsPer100g} <small>g</small></b></div>
                  <div className="nutrient-fat"><span>Fat</span><b>{detailFood.fatPer100g} <small>g</small></b></div>
                  <div><span>Fiber</span><b>{detailFood.fiberPer100g || 0} <small>g</small></b></div>
                  <div className="nutrient-sugar"><span>Sugar</span><b>{detailFood.sugarPer100g || 0} <small>g</small></b></div>
                </div>
                <div className="detail-add">
                  <h2>Add to your meal</h2>
                  <div className="form-row">
                    <label className="field-label">Serving size <div className="unit-input"><input type="number" min="1" max="2000" value={grams} onChange={event => setGrams(Number(event.target.value))} /><span>grams</span></div></label>
                    <label className="field-label">Meal <select value={meal} onChange={event => setMeal(event.target.value)}>{meals.map(item => <option key={item}>{item}</option>)}</select></label>
                  </div>
                  <button className="primary-btn" onClick={() => addFood(detailFood, Number(grams), meal)}><Plus size={16} /> Add to {meal.toLowerCase()}</button>
                </div>
                <p className="data-note">Food values are approximate and may vary by preparation and source.</p>
              </div>
            </div>
          </section>
        )}

        {page === 'Meal log' && (
          <section className="content">
            <div className="eyebrow"><span className="live-dot" /> YOUR PERSONAL JOURNAL</div>
            <h1 className="page-title">Meal log</h1>
            <p className="subtitle">Review entries saved in this browser and update your daily totals.</p>
            <div className="date-navigation">
              <button className="icon-btn" aria-label="Previous day" onClick={() => changeDate(-1)}><ChevronLeft size={19} /></button>
              <div><b>{selectedDate === today ? 'Today' : friendlyDate(selectedDate)}</b><span>{friendlyDate(selectedDate)}</span></div>
              <button className="icon-btn" aria-label="Next day" disabled={selectedDate === today} onClick={() => changeDate(1)}><ChevronRight size={19} /></button>
              {selectedDate !== today && <button className="quiet-btn" onClick={() => setSelectedDate(today)}>Today</button>}
              <button className="primary-btn" onClick={() => { setSelectedDate(today); setSelectedFood(null); setAddOpen(true); }}><Plus size={16} /> Add food</button>
            </div>
            <section className="card log-summary">
              <div><span>Energy</span><b>{fmt(totals.calories)} <small>kcal</small></b><em>{targets.calories ? `of ${fmt(targets.calories)} kcal` : 'Add profile details for a target'}</em></div>
              <div><span>Protein</span><b>{totals.protein.toFixed(1)} <small>g</small></b></div>
              <div><span>Carbohydrates</span><b>{totals.carbs.toFixed(1)} <small>g</small></b></div>
              <div><span>Fat</span><b>{totals.fat.toFixed(1)} <small>g</small></b></div>
            </section>
            <MealRows entries={todaysEntries} onAdd={mealName => { setMeal(mealName); setSelectedFood(null); setAddOpen(true); }} onRemove={removeEntry} />
            {todaysEntries.length === 0 && <div className="empty-log"><span><Utensils size={20} /></span><h2>No meals logged for this day</h2><p>Choose a food and portion to start your journal.</p><button className="secondary-btn" onClick={() => navigate('Food library')}>Browse foods <ArrowRight size={15} /></button></div>}
            <p className="storage-note"><Check size={14} /> Your meal log is saved locally in this browser. It is not synced to another device.</p>
          </section>
        )}

        {page === 'Budget' && (
          <section className="content budget-content">
            <div className="eyebrow"><span className="live-dot" /> SIMPLE, LOCAL ESTIMATES</div>
            <h1 className="page-title">Meal budget guide</h1>
            <p className="subtitle">Compare a few meals made from foods in the local catalog. These sample costs are illustrative, not live store prices.</p>
            <div className="budget-layout">
              <form className="card budget-form" onSubmit={saveBudget}>
                <div className="card-heading"><div><div className="section-kicker">YOUR PREFERENCES</div><h2>Budget per meal</h2></div><span className="card-icon mint"><Wallet size={18} /></span></div>
                <label className="field-label">Budget amount <span className="unit-input"><input type="number" min="0.01" max="1000000" step="0.01" required value={budgetForm.amount || ''}
                  onChange={event => setBudgetForm({ ...budgetForm, amount: Number(event.target.value) || 0 })} /><span>per meal</span></span></label>
                <label className="field-label">Country
                  <select value={budgetForm.country} onChange={event => {
                    const selectedCountry = countries.find(item => item.country === event.target.value);
                    setBudgetForm({ ...budgetForm, country: event.target.value, currency: selectedCountry?.currency || budgetForm.currency });
                  }}>{countries.map(item => <option key={item.country} value={item.country}>{item.country}</option>)}</select>
                </label>
                <label className="field-label">Currency
                  <select value={budgetForm.currency} onChange={event => setBudgetForm({ ...budgetForm, currency: event.target.value })}>
                    {currencies.map(currency => <option key={currency} value={currency}>{currency}</option>)}
                  </select>
                </label>
                {budgetError && <p className="form-error" role="alert">{budgetError}</p>}
                <div className="profile-actions"><button className="primary-btn" type="submit"><Check size={15} /> Save budget</button>{budgetSaved && <span role="status">Saved on this device</span>}</div>
                <p className="budget-caveat">Sample currency estimates use fixed demo conversion factors. They are not exchange rates or local price data.</p>
              </form>
              <div className="budget-results">
                <div className="budget-results-heading"><div><div className="section-kicker">CURATED MEAL IDEAS</div><h2>Affordable options</h2></div><span className="budget-region"><Globe2 size={14} />{budgetForm.country} · {budgetForm.currency}</span></div>
                {foodsLoading ? <div className="state-box" role="status"><span className="loader" /><h2>Preparing meal ideas</h2><p>Loading the local food catalog.</p></div>
                  : apiError ? <div className="state-box error-state" role="alert"><CircleHelp size={25} /><h2>Local food catalog unavailable</h2><p>Start the NuriHub backend to see catalog-based meal ideas.</p></div>
                    : availableBudgetMeals.length === 0 ? <div className="state-box"><BookOpen size={24} /><h2>No meals match these settings</h2><p>Try adjusting your food preferences or allergy list in Profile settings.</p><button className="secondary-btn" onClick={() => navigate('Profile settings')}>Adjust preferences</button></div>
                      : <div className="budget-meals">{availableBudgetMeals.map(recipe => {
                      const recipeValues = recipeNutrition(recipe, foods);
                      if (!recipeValues) return null;
                      const factor = illustrativeCurrencyFactors[budgetForm.currency] || 1;
                      const estimatedCost = Math.round(recipe.estimatedCostUsd * factor * 100) / 100;
                      const fits = estimatedCost <= budgetForm.amount;
                      return <article className="card budget-meal-card" role="button" tabIndex={0} aria-label={`View ${recipe.name} ingredients and preparation`}
                        key={recipe.name} onClick={() => setSelectedBudgetMeal(recipe)}
                        onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedBudgetMeal(recipe); } }}>
                        <MealArtwork recipe={recipe} catalog={foods} />
                        <div className="budget-meal-top"><span className="budget-meal-icon"><Utensils size={17} /></span><span className={`budget-fit ${fits ? 'fits' : 'over'}`}>{fits ? 'Within budget' : 'Over budget'}</span></div>
                        <h3>{recipe.name}</h3><p>{recipe.description}</p>
                        <div className="budget-ingredients">{recipe.ingredients.map(item => <span key={item.name}>{item.name}<small>{item.grams} g</small></span>)}</div>
                        <div className="budget-meal-bottom"><span>Estimated cost</span><b>{formatCurrency(estimatedCost, budgetForm.currency)}</b></div>
                        <div className="budget-meal-meta"><span>{fmt(recipeValues.calories)} kcal per serving</span><span>{recipe.prepTimeMinutes} min · {recipe.difficulty}</span></div>
                        <div className={`budget-explanation ${fits ? 'fits' : 'over'}`}>{fits
                          ? `Estimated below your ${formatCurrency(budgetForm.amount, budgetForm.currency)} per-meal budget for ${budgetForm.country}.`
                          : `Estimated above your ${formatCurrency(budgetForm.amount, budgetForm.currency)} per-meal budget; adjust portions or choose another idea.`}</div>
                        <span className="budget-meal-open">View ingredients and steps <ArrowRight size={13} /></span>
                      </article>;
                    })}</div>}
                <p className="budget-source-note">Nutrition totals are calculated from catalog entries and listed portions. Costs are rounded classroom estimates, not store quotes or live exchange rates.</p>
              </div>
            </div>
          </section>
        )}

        {page === 'Profile settings' && (
          <section className="content profile-content">
            <div className="eyebrow"><span className="live-dot" /> PERSONAL SETTINGS</div>
            <h1 className="page-title">Profile settings</h1>
            <p className="subtitle">Your details stay on this device and help estimate daily nutrition targets.</p>
            <div className="profile-layout">
              <section className="card profile-form">
                <div className="card-heading"><div><div className="section-kicker">ABOUT YOU</div><h2>Personal details</h2></div><span className="card-icon mint"><UserRound size={18} /></span></div>
                <label className="field-label">Name <input value={profile.name} maxLength={80} placeholder="How should we call you?" onChange={event => setProfile({ ...profile, name: event.target.value })} /></label>
                <label className="field-label">Country <select value={profile.country} onChange={event => setProfile({ ...profile, country: event.target.value })}>{countries.map(item => <option key={item.country} value={item.country}>{item.country}</option>)}</select></label>
                <div className="form-row">
                  <label className="field-label">Age <div className="unit-input"><input type="number" min="13" max="100" value={profile.age || ''} onChange={event => setProfile({ ...profile, age: Number(event.target.value) || 0 })} /><span>years</span></div></label>
                  <label className="field-label">Sex used for estimate <select value={profile.sex} onChange={event => setProfile({ ...profile, sex: event.target.value })}><option value="female">Female</option><option value="male">Male</option></select></label>
                </div>
                <div className="form-row">
                  <label className="field-label">Weight <div className="unit-input"><input type="number" min="25" max="300" step="0.1" value={profile.weight || ''} onChange={event => setProfile({ ...profile, weight: Number(event.target.value) || 0 })} /><span>kg</span></div></label>
                  <label className="field-label">Height <div className="unit-input"><input type="number" min="100" max="230" value={profile.height || ''} onChange={event => setProfile({ ...profile, height: Number(event.target.value) || 0 })} /><span>cm</span></div></label>
                </div>
                <label className="field-label">Activity level <select value={profile.activity} onChange={event => setProfile({ ...profile, activity: event.target.value })}><option value="sedentary">Mostly sitting</option><option value="light">Light activity (1–3 days/week)</option><option value="moderate">Moderate activity (3–5 days/week)</option><option value="active">Very active (6–7 days/week)</option></select></label>
                <label className="field-label">Your goal <select value={profile.goal} onChange={event => setProfile({ ...profile, goal: event.target.value })}><option value="maintain">Maintain my weight</option><option value="lose">Gradual weight loss</option><option value="gain">Gradual weight gain</option></select></label>
                <div className="profile-preferences">
                  <div className="preference-heading"><b>Food preferences</b><span>These help filter meal ideas.</span></div>
                  <div className="preference-chips">
                    {dietaryPreferenceOptions.map(preference => (
                      <button key={preference} type="button" className={`preference-chip ${profile.dietaryPreferences.includes(preference) ? 'selected' : ''}`}
                        aria-pressed={profile.dietaryPreferences.includes(preference)} onClick={() => toggleProfilePreference(preference)}>{preference}</button>
                    ))}
                  </div>
                </div>
                <label className="field-label">Allergies or ingredients to avoid
                  <input value={profile.allergies} maxLength={160} placeholder="e.g. peanuts, milk, soy" onChange={event => setProfile({ ...profile, allergies: event.target.value })} />
                  <span className="field-hint">Separate items with commas. This basic filter cannot guarantee allergy safety; always check labels and cross-contact.</span>
                </label>
                {profileError && <p className="form-error" role="alert">{profileError}</p>}
                <div className="profile-actions"><button className="primary-btn" onClick={saveProfile}><Check size={15} /> Save profile</button>{savedNotice && <span role="status">Saved on this device</span>}</div>
                <div className="saved-note"><span><Check size={12} /></span> Saved automatically on this device</div>
              </section>
              <section className="card target-card">
                <div className="section-kicker">YOUR ESTIMATED TARGETS</div><h2>Daily nutrition</h2>
                <p className="target-intro">{targets.calories ? 'Personalized estimates update as your details change.' : 'Enter a valid age, weight, and height to see an estimate.'}</p>
                <div className="target-cal"><div className="target-flame"><Flame size={18} /></div><div><small>ENERGY</small><b>{targets.calories ? fmt(targets.calories) : '—'} <span>kcal / day</span></b></div></div>
                <div className="target-line"><span><i className="target-p" />Protein</span><b>{targets.protein ? `${targets.protein}g` : '—'}</b></div>
                <div className="target-line"><span><i className="target-c" />Carbohydrates</span><b>{targets.carbs ? `${targets.carbs}g` : '—'}</b></div>
                <div className="target-line"><span><i className="target-f" />Fat</span><b>{targets.fat ? `${targets.fat}g` : '—'}</b></div>
                <div className="target-line"><span><i className="target-s" />Sugar limit</span><b>{targets.sugar ? `${targets.sugar}g` : '—'}</b></div>
                {isCompleteProfile && <div className="bmi-line"><span>Estimated BMI</span><b>{(profile.weight / ((profile.height / 100) ** 2)).toFixed(1)}</b></div>}
                <div className="disclaimer"><CircleHelp size={16} /><p>These estimates are for education, not medical advice. Consult a qualified professional for personal guidance.</p></div>
              </section>
            </div>
            <button className="danger-link" onClick={() => {
              if (window.confirm('Clear your profile and meal history from this device?')) {
                setProfile(blankProfile);
                setEntries([]);
                setProfileError('');
              }
            }}><Trash2 size={15} /> Clear local profile and meal history</button>
          </section>
        )}
      </main>

      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      {notice && <div className="toast" role="status"><span><Check size={13} /></span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={15} /></button></div>}
      <footer className="app-footer"><span><Leaf size={14} /> NuriHub</span><span>Built for everyday wellbeing · Educational use only</span></footer>

      {selectedBudgetMeal && (() => {
        const values = recipeNutrition(selectedBudgetMeal, foods);
        const factor = illustrativeCurrencyFactors[budgetForm.currency] || 1;
        const cost = Math.round(selectedBudgetMeal.estimatedCostUsd * factor * 100) / 100;
        const fits = cost <= budgetForm.amount;
        return (
          <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedBudgetMeal(null); }}>
            <section className="add-modal meal-details-modal" role="dialog" aria-modal="true" aria-labelledby="meal-details-title">
              <div className="modal-head"><div><div className="section-kicker">CURATED MEAL</div><h2 id="meal-details-title">{selectedBudgetMeal.name}</h2></div><button className="icon-btn" onClick={() => setSelectedBudgetMeal(null)} aria-label="Close meal details"><X size={19} /></button></div>
              <MealArtwork recipe={selectedBudgetMeal} catalog={foods} fallback="none" className="meal-artwork-hero" />
              <p className="meal-details-description">{selectedBudgetMeal.description}</p>
              <div className="meal-details-meta"><span><Clock3 size={15} />{selectedBudgetMeal.prepTimeMinutes} minutes</span><span><Activity size={15} />{selectedBudgetMeal.difficulty} preparation</span></div>
              {values && <div className="meal-details-nutrition"><b>{fmt(values.calories)} kcal</b><span>{values.protein.toFixed(1)} g protein</span><span>{values.carbs.toFixed(1)} g carbohydrates</span><span>{values.fat.toFixed(1)} g fat</span></div>}
              <h3>Ingredients</h3>
              <ul className="meal-details-ingredients">{selectedBudgetMeal.ingredients.map(item => <li key={item.name}><span>{item.name}</span><b>{item.grams} g</b></li>)}</ul>
              <h3>Preparation</h3>
              <p className="meal-details-preparation">{selectedBudgetMeal.preparation}</p>
              <div className={`meal-details-cost ${fits ? 'fits' : 'over'}`}><span>Estimated cost · {budgetForm.country} · {budgetForm.currency}</span><b>{formatCurrency(cost, budgetForm.currency)}</b><small>{fits ? `Within your ${formatCurrency(budgetForm.amount, budgetForm.currency)} per-meal budget.` : `Above your ${formatCurrency(budgetForm.amount, budgetForm.currency)} per-meal budget.`}</small></div>
              <p className="budget-caveat">Illustrative portion estimate only; not a current store price or exchange-rate quote.</p>
            </section>
          </div>
        );
      })()}

      {addOpen && (
        <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget) setAddOpen(false); }}>
          <section className="add-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-head"><div><div className="section-kicker">FOOD JOURNAL</div><h2 id="modal-title">Add to your day</h2></div><button className="icon-btn" onClick={() => setAddOpen(false)} aria-label="Close dialog"><X size={19} /></button></div>
            {!selectedFood ? <>
              <label className="searchbox modal-search"><Search size={18} /><input autoFocus placeholder="Find a food..." value={query} onChange={event => setQuery(event.target.value)} aria-label="Find a food" /></label>
              {foodsLoading ? <p className="modal-empty">Loading foods…</p> : apiError ? <p className="modal-empty" role="alert">{apiError}</p> : filteredFoods.length === 0 ? <p className="modal-empty">No foods match your search.</p> : <div className="modal-food-list">{filteredFoods.slice(0, 10).map(food => <button key={food.id} className="modal-food" onClick={() => setSelectedFood(food)}><span className="mini-food"><Apple size={17} /></span><span><b>{food.name}</b><small>{fmt(food.caloriesPer100g)} kcal per 100g</small></span><ArrowRight size={16} /></button>)}</div>}
            </> : <>
              <div className="selected-food"><span className="mini-food"><Apple size={18} /></span><div><b>{selectedFood.name}</b><small>{fmt(nutrition(selectedFood, Number(grams)).calories)} kcal for this serving</small></div><button className="text-action" onClick={() => setSelectedFood(null)}>Change</button></div>
              <label className="field-label">Serving size <div className="unit-input"><input autoFocus type="number" min="1" max="2000" value={grams} onChange={event => setGrams(Number(event.target.value))} /><span>grams</span></div></label>
              <label className="field-label">Add to <select value={meal} onChange={event => setMeal(event.target.value)}>{meals.map(item => <option key={item}>{item}</option>)}</select></label>
              <div className="nutrition-preview"><span>{fmt(nutrition(selectedFood, Number(grams)).calories)} <small>kcal</small></span><span>{nutrition(selectedFood, Number(grams)).protein.toFixed(1)}g <small>protein</small></span><span>{nutrition(selectedFood, Number(grams)).carbs.toFixed(1)}g <small>carbs</small></span></div>
              <button className="primary-btn full-btn" onClick={() => addFood(selectedFood, Number(grams), meal)}><Plus size={16} /> Add to {meal.toLowerCase()}</button>
            </>}
          </section>
        </div>
      )}
    </div>
  );
}

function FoodCard({ food, onOpen, onAdd }: { food: Food; onOpen: () => void; onAdd: () => void }) {
  return (
    <article className="food-card">
      <button className="food-card-open" onClick={onOpen} aria-label={`View ${food.name} details`}><FoodArtwork food={food} /><span className="food-view-label">View details <ArrowRight size={13} /></span></button>
      <div className="food-copy">
        <div className="food-meta"><span>{food.category || 'FOOD'}</span><span className="energy"><Flame size={13} />{fmt(food.caloriesPer100g)} kcal</span></div>
        <button className="food-name" onClick={onOpen}>{food.name}</button>
        <div className="food-macros"><span><i className="dot-protein" />{food.proteinPer100g}g protein</span><span><i className="dot-carbs" />{food.carbsPer100g}g carbs</span><span><i className="dot-fat" />{food.fatPer100g}g fat</span></div>
        <button className="food-add" onClick={onAdd}>Add to today <Plus size={14} /></button>
      </div>
    </article>
  );
}

function MealRows({ entries, onAdd, onRemove }: { entries: Entry[]; onAdd: (meal: string) => void; onRemove: (id: string) => void }) {
  return (
    <div className="meal-list">
      {meals.map((name, index) => {
        const items = entries.filter(entry => entry.meal === name);
        const calories = items.reduce((sum, entry) => sum + nutrition(entry.food, entry.grams).calories, 0);
        return (
          <div className="meal-row" key={name}>
            <div className={`meal-symbol meal-${index}`}><Utensils size={17} /></div>
            <div className="meal-info"><div><b>{name}</b><span>{items.length ? `${items.length} ${items.length === 1 ? 'food' : 'foods'}` : 'No foods logged'}</span></div>
              {items.length > 0 && <div className="meal-items">{items.map(entry => <span className="logged-food" key={entry.id}>{entry.food.name} <small>{entry.grams}g</small><button aria-label={`Remove ${entry.food.name} from ${name}`} onClick={() => onRemove(entry.id)}><X size={12} /></button></span>)}</div>}
            </div>
            <div className="meal-calories">{items.length ? `${fmt(calories)} kcal` : '—'}</div>
            <button className="add-meal icon-btn" onClick={() => onAdd(name)} aria-label={`Add food to ${name}`}><Plus size={16} /></button>
          </div>
        );
      })}
    </div>
  );
}

export default App;
