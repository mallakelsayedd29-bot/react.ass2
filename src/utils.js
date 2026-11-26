// the api responses are wrapped like { success, message, data, meta }
// these helpers just pull out what the pages need

export function getId(item) {
  return item?._id || item?.id
}

export function getAuthor(item) {
  return item?.user || item?.author || item?.createdBy || item?.commentCreator || {}
}

export function getList(res, key) {
  const data = res.data?.data
  if (Array.isArray(data)) return data
  return data?.[key] || data?.posts || data?.comments || data?.items || []
}

export function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getInitial(name) {
  return (name || '?').charAt(0).toUpperCase()
}
