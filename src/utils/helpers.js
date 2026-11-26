// pull a readable message out of an axios error
export function getErrorMessage(err) {
  const data = err?.response?.data;
  if (!data) return err?.message || "Something went wrong";
  if (Array.isArray(data.errors) && data.errors.length) return data.errors.join(", ");
  if (typeof data.errors === "string" && data.errors) return data.errors;
  return data.message || "Something went wrong";
}

// the api wraps everything in { success, message, data }
// find the first array inside data (posts, comments, ...)
export function getList(res) {
  const data = res.data?.data;
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const key = Object.keys(data).find((k) => Array.isArray(data[k]));
    if (key) return data[key];
  }
  return [];
}

export function getPost(res) {
  const data = res.data?.data;
  return data?.post || data;
}

export function getUser(res) {
  const data = res.data?.data;
  return data?.user || data;
}

export function getId(item) {
  return item?._id || item?.id;
}

// posts and comments may name the author differently
export function getAuthor(item) {
  const author = item?.user || item?.author || item?.createdBy || item?.commentCreator;
  if (!author) return {};
  // sometimes it is only the id
  if (typeof author === "string") return { _id: author };
  return author;
}

export function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
