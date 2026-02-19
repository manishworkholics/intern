export const getCategoryAPI = async () => {
  const res = await fetch("http://localhost:3000/api/v1/get-category");
  // console.log(res.json().nameHindi);
  return res.json();
};
