const getAllNewsAPI = async () => {
  const res = await fetch("http://localhost:3000/api/v1/news/get-all-news");
  return res.json();
};

const getSingleNewsAPI = async () => {
  const res = await fetch(`http://localhost:3000/api/v1/news/get-news/${id}`, {
    method: "GET",
  });
  return res.json();
};

const deleteNewsAPI = async (id) => {
  const res = await fetch(
    `http://localhost:3000/api/v1/news/delete-news/${id}`,
    {
      method: "DELETE",
    },
  );
  return res.json();
};

const updateNewsAPI = async () => {
  const res = await fetch(
    `http://localhost:3000/api/v1/news/update-news/${id}`,
    {
      method: "PUT",
    },
  );
  return res.json();
};

const addNewsAPI = async () => {
  const res = await fetch("http://localhost:3000/api/v1/news/add-news");
  return res.json();
};
