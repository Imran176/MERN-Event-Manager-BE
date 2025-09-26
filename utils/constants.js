const STATIC_CATEGORIES = [
  {
    name: "work",
    displayName: "Work",
  },
  {
    name: "personal",
    displayName: "Personal",
  },
  {
    name: "education",
    displayName: "Education",
  },
  {
    name: "health",
    displayName: "Health",
  },
  {
    name: "social",
    displayName: "Social",
  },
  {
    name: "other",
    displayName: "Other",
  },
];

// Helper function to get category by name
const getCategoryByName = (name) => {
  return STATIC_CATEGORIES.find((cat) => cat.name === name);
};

// Helper function to validate category
const isValidCategory = (categoryName) => {
  return STATIC_CATEGORIES.some((cat) => cat.name === categoryName);
};

module.exports = {
  STATIC_CATEGORIES,
  getCategoryByName,
  isValidCategory,
};
