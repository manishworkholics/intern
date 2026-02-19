export const getAllCategoryAPI = async () => {
  const res = await fetch("http://localhost:3000/api/v1/get-category");
  return res.json();
};

export const deleteCategoryAPI = async (id) => {
  const res = await fetch(
    `http://localhost:3000/api/v1/delete-category/${id}`,
    {
      method: "DELETE",
    }
  );
  return res.json();
};

export const updateCategoryAPI = async (id, updatedData) => {
  const res = await fetch(
    `http://localhost:3000/api/v1/update-category/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    }
  );
  return res.json();
};

export const addCategoryAPI = async (data) => {
  const res = await fetch("http://localhost:3000/api/v1/add-category", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};
