export async function fetchAllPages(fetchPage) {
  const limit = 50;
  const items = [];
  let page = 1;

  while (true) {
    const result = await fetchPage({ limit, page });
    if (!Array.isArray(result.items) || !Number.isInteger(result.total) || result.total < 0) {
      throw new Error('Некоректна відповідь каталогу');
    }
    items.push(...result.items);
    if (items.length >= result.total) return { items, total: result.total };
    if (result.items.length === 0) throw new Error('Не вдалося завантажити повний каталог');
    page += 1;
  }
}
