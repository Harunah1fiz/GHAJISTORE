const state = {
  category: {},
};

const createSimpleProduct = function (data) {
  const category = data;
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    imageUrl: category.category_image,
    productCount: category.product_count,
    activeProducts: category.active_products,
    totalProfit: Number(category.total_profit).toFixed(2),
  };
};

export async function getCategory(id) {
  try {
    const res = await fetch(`categories/${id}/quick-view`);
    const data = await res.json();
    console.log(data);
    const result = createSimpleProduct(data);
    state.category = result;
    return result;
  } catch (err) {
    console.error("Error fetching category:", err);
  }
}


export async function editCategory(id, data) {
    try {
        const res = await fetch(`categories/${id}/edit`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(
                result.error || `Failed to edit category: ${res.status}`
            );
        }

        console.log("Category updated:", result);

        return result.category;

    } catch (err) {
        console.error("Error editing category:", err);
        throw err;
    }
}
